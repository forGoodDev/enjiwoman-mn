import { mkdir, writeFile } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";

const BASE_URL = "https://enjiwoman.mn";
const ROOT = fileURLToPath(new URL("..", import.meta.url));
const OUT_FILE = path.join(ROOT, "data", "catalog.json");

function cleanText(text) {
  if (!text) return "";
  return String(text)
    .normalize("NFKC")
    .replace(/\r\n/g, "\n")
    .replace(/[ \t]+/g, " ")
    .replace(/\n{3,}/g, "\n\n")
    .trim();
}

function slugify(text) {
  return cleanText(text)
    .toLowerCase()
    .replace(/[^a-z0-9\u0400-\u04ff]+/g, "-")
    .replace(/^-|-$/g, "");
}

async function fetchNextData(url) {
  const res = await fetch(url, {
    headers: {
      "User-Agent": "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36",
      Accept: "text/html,application/xhtml+xml",
    },
  });
  if (!res.ok) throw new Error(`HTTP ${res.status} fetching ${url}`);
  const html = await res.text();
  const match = html.match(/<script id="__NEXT_DATA__"[^>]*>([\s\S]*?)<\/script>/);
  if (!match) throw new Error(`No __NEXT_DATA__ found at ${url}`);
  return JSON.parse(match[1]).props.pageProps;
}

function parseMoney(value) {
  if (value === null || value === undefined || value === "") return null;
  const num = Math.round(Number(value));
  return Number.isFinite(num) && num > 0 ? num : null;
}

function parseImages(rawImages, fallbackImage) {
  const urls = [];
  const add = (u) => {
    if (typeof u === "string" && u.startsWith("https://cdn.zochil.shop/")) {
      urls.push(u);
    }
  };
  if (typeof rawImages === "string" && rawImages.trim().startsWith("[")) {
    try {
      const parsed = JSON.parse(rawImages);
      for (const entry of parsed) add(typeof entry === "string" ? entry : entry?.url);
    } catch {
      // ignore invalid json
    }
  } else if (Array.isArray(rawImages)) {
    for (const entry of rawImages) add(typeof entry === "string" ? entry : entry?.url);
  }
  if (urls.length === 0) add(fallbackImage);
  return [...new Set(urls)];
}

async function run() {
  console.log("Fetching ENJI WOMAN BOUTIQUE catalog...");
  const page1 = await fetchNextData(`${BASE_URL}/products?page=1`);
  const shop = page1.shop ?? {};
  const rawCategories = Array.isArray(page1.categories) ? page1.categories : [];
  const bestsellerIds = new Set(
    (Array.isArray(page1.bestsellerIds) ? page1.bestsellerIds : []).map((id) => Number(id)),
  );
  const totalCount = Number(page1.totalCount || 0);
  const perPage = Math.max(1, (page1.products || []).length);
  const totalPages = Math.min(30, Math.ceil(totalCount / perPage) || 15);

  const productsById = new Map();
  const ingest = (items) => {
    let added = 0;
    for (const p of items || []) {
      if (!p || typeof p.id !== "number") continue;
      if (!productsById.has(p.id)) {
        productsById.set(p.id, p);
        added += 1;
      }
    }
    return added;
  };
  ingest(page1.products);
  console.log(`Page 1/${totalPages}: ${page1.products?.length ?? 0} items`);

  const pageNums = [];
  for (let p = 2; p <= totalPages; p += 1) pageNums.push(p);

  for (let i = 0; i < pageNums.length; i += 4) {
    const batch = pageNums.slice(i, i + 4);
    const results = await Promise.all(
      batch.map(async (n) => {
        const data = await fetchNextData(`${BASE_URL}/products?page=${n}`);
        return { n, items: data.products || [] };
      }),
    );
    for (const r of results) {
      const added = ingest(r.items);
      console.log(`Page ${r.n}/${totalPages}: ${r.items.length} items (${added} new)`);
    }
  }

  const categories = [];
  const catMap = new Map();
  for (const c of rawCategories) {
    if (!c || c.status === "disabled") continue;
    const cat = {
      id: c.id,
      name: cleanText(c.name),
      slug: `cat-${c.id}`,
      image:
        typeof c.image === "string" && c.image.startsWith("https://cdn.zochil.shop/")
          ? c.image
          : null,
      count: 0,
    };
    categories.push(cat);
    catMap.set(cat.id, cat);
    for (const ch of Array.isArray(c.children) ? c.children : []) {
      if (!ch || ch.status === "disabled") continue;
      catMap.set(ch.id, cat);
    }
  }

  const nowMs = Date.now();
  const products = [];

  for (const raw of productsById.values()) {
    if (raw.status && raw.status !== "enabled") continue;
    const price = parseMoney(raw.price);
    if (!price) continue;
    const images = parseImages(raw.images, raw.image);
    if (images.length === 0) continue;

    const directSale = parseMoney(raw.sale_price);
    const campaignSale = parseMoney(raw.sale_campaign_price);
    const cStart = raw.sale_start_at ? Date.parse(raw.sale_start_at) : null;
    const cEnd = raw.sale_expire_at ? Date.parse(raw.sale_expire_at) : null;
    const campaignActive =
      campaignSale &&
      campaignSale < price &&
      (!cStart || nowMs >= cStart) &&
      (!cEnd || nowMs <= cEnd);
    const activeSale =
      directSale && directSale < price ? directSale : campaignActive ? campaignSale : null;

    const stock =
      typeof raw.total_stock === "number"
        ? Math.max(0, raw.total_stock)
        : typeof raw.stock === "number"
          ? Math.max(0, raw.stock)
          : 0;

    const rawCatIds = [
      ...new Set(
        [
          ...(Array.isArray(raw.category_ids) ? raw.category_ids : []),
          ...(Array.isArray(raw.categories) ? raw.categories : []),
          raw.category_id,
        ].filter((id) => typeof id === "number"),
      ),
    ];

    const matchedParents = new Set();
    for (const id of rawCatIds) {
      const parent = catMap.get(id);
      if (parent && !matchedParents.has(parent.id)) {
        matchedParents.add(parent.id);
        parent.count += 1;
      }
    }
    const primaryCat =
      rawCatIds.map((id) => catMap.get(id)).find(Boolean) ?? null;

    const options = Array.isArray(raw.all_options)
      ? raw.all_options
          .filter((o) => o && o.title && Array.isArray(o.values) && o.values.length > 0)
          .map((o) => ({
            title: cleanText(o.title),
            values: o.values.map((v) => cleanText(v)).filter(Boolean),
          }))
      : [];

    const name = cleanText(raw.name);
    products.push({
      id: raw.id,
      slug: `${raw.id}-${slugify(name).slice(0, 60)}`,
      name,
      sku: cleanText(raw.sku) || `ENJI-${raw.id}`,
      price,
      salePrice: activeSale,
      stock,
      hasInventory: Boolean(raw.has_inventory),
      inStock: !raw.has_inventory || stock > 0,
      categoryId: primaryCat?.id ?? null,
      categoryName: primaryCat?.name ?? "Enji Collection",
      categoryIds: [...matchedParents],
      shortDescription: cleanText(raw.short_description),
      images: images.slice(0, 6),
      options,
      featured: Boolean(raw.featured),
      bestseller: bestsellerIds.has(raw.id),
      createdAt: raw.created_at ?? null,
    });
  }

  products.sort(
    (a, b) =>
      Number(b.inStock) - Number(a.inStock) ||
      Number(b.bestseller) - Number(a.bestseller) ||
      b.id - a.id,
  );

  const nonEmptyCategories = categories.filter((c) => c.count > 0);
  const totalStockUnits = products.reduce((sum, p) => sum + p.stock, 0);
  const inStockProducts = products.filter((p) => p.inStock).length;

  const output = {
    importedAt: new Date().toISOString(),
    source: BASE_URL,
    shop: {
      id: shop.id ?? 7644,
      name: cleanText(shop.name || "ENJI WOMAN BOUTIQUE"),
      logo: shop.logo || "https://cdn.zochil.shop/74c0da97-b4b4-4f3a-a470-2c5829048f70.jpg",
      description: cleanText(shop.description || ""),
      phone: cleanText(shop.phone || "72720007"),
      email: cleanText(shop.email || "enjishuree1@gmail.com"),
      address: cleanText(shop.address || ""),
      facebookUrl: shop.facebook_url || "https://www.facebook.com/EnjiWomanBoutique",
      instagramUrl: shop.instagram_url || "https://www.instagram.com/enji_woman_boutique/",
      deliveryRule: cleanText(shop.delivery_rule || ""),
      paymentRule: cleanText(shop.payment_rule || ""),
    },
    stats: {
      totalProducts: products.length,
      inStockProducts,
      outOfStockProducts: products.length - inStockProducts,
      totalStockUnits,
      onSaleProducts: products.filter((p) => p.salePrice !== null).length,
      bestsellerCount: products.filter((p) => p.bestseller).length,
      categoryCount: nonEmptyCategories.length,
    },
    categories: nonEmptyCategories,
    products,
  };

  await mkdir(path.dirname(OUT_FILE), { recursive: true });
  await writeFile(OUT_FILE, `${JSON.stringify(output, null, 2)}\n`, "utf8");
  console.log("Imported ENJI WOMAN BOUTIQUE catalog:", JSON.stringify(output.stats));
  console.log("Categories:", nonEmptyCategories.map((c) => `${c.name}(${c.count})`).join(", "));
}

run().catch((err) => {
  console.error(err);
  process.exit(1);
});
