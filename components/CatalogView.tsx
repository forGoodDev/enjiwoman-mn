"use client";

import { useMemo, useState } from "react";
import { useSearchParams } from "next/navigation";
import { RotateCcw, Search } from "lucide-react";
import { CATEGORIES, PRODUCTS } from "@/lib/catalog";
import { getEffectivePrice } from "@/lib/store";
import { useStore } from "@/context/StoreContext";
import { ProductCard } from "./ProductCard";

type SortKey = "featured" | "price-asc" | "price-desc" | "stock-desc";

export function CatalogView() {
  const sp = useSearchParams();
  const { wishlistIds } = useStore();

  const [query, setQuery] = useState("");
  const [catId, setCatId] = useState<string>(sp.get("category") ?? "all");
  const [onlySale, setOnlySale] = useState<boolean>(sp.get("sale") === "1");
  const [onlyInStock, setOnlyInStock] = useState<boolean>(true);
  const [onlyWish, setOnlyWish] = useState<boolean>(sp.get("wishlist") === "1");
  const [sort, setSort] = useState<SortKey>("featured");
  const [limit, setLimit] = useState<number>(24);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    const catNum = catId === "all" ? null : Number(catId);

    const list = PRODUCTS.filter((p) => {
      if (catNum && !p.categoryIds.includes(catNum)) return false;
      if (onlySale && p.salePrice === null) return false;
      if (onlyInStock && !p.inStock) return false;
      if (onlyWish && !wishlistIds.includes(p.id)) return false;
      if (q) {
        const hay = `${p.name} ${p.sku} ${p.categoryName} ${p.shortDescription}`.toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });

    const out = [...list];
    if (sort === "price-asc") {
      out.sort((a, b) => getEffectivePrice(a.price, a.salePrice) - getEffectivePrice(b.price, b.salePrice));
    } else if (sort === "price-desc") {
      out.sort((a, b) => getEffectivePrice(b.price, b.salePrice) - getEffectivePrice(a.price, a.salePrice));
    } else if (sort === "stock-desc") {
      out.sort((a, b) => b.stock - a.stock);
    }
    return out;
  }, [query, catId, onlySale, onlyInStock, onlyWish, wishlistIds, sort]);

  const shown = filtered.slice(0, limit);

  const reset = () => {
    setQuery("");
    setCatId("all");
    setOnlySale(false);
    setOnlyInStock(true);
    setOnlyWish(false);
    setSort("featured");
    setLimit(24);
  };

  return (
    <section className="section-block">
      <div className="container">
        <div className="section-head">
          <div>
            <span className="eyebrow">ENJI WOMAN BOUTIQUE · Бүх цуглуулга</span>
            <h1 className="section-title">Бүх загвар ба бэлэн үлдэгдэл</h1>
          </div>
          <p style={{ margin: 0, color: "var(--ink-secondary)", fontSize: "0.9rem" }}>
            Нийт <strong>{filtered.length}</strong> загвар илэрлээ
          </p>
        </div>

        <div className="controls-panel">
          <div className="controls-row">
            <label style={{ position: "relative", display: "block" }}>
              <Search size={16} style={{ position: "absolute", left: "0.85rem", top: "50%", transform: "translateY(-50%)", color: "var(--ink-secondary)" }} />
              <input
                type="search"
                className="field-input"
                style={{ paddingLeft: "2.45rem" }}
                placeholder="Шуба, дээл, хослол, ботинк, код хайх..."
                value={query}
                onChange={(e) => {
                  setQuery(e.target.value);
                  setLimit(24);
                }}
              />
            </label>

            <select className="field-select" aria-label="Эрэмбэлэх" value={sort} onChange={(e) => setSort(e.target.value as SortKey)}>
              <option value="featured">Онцлох загвар эхэндээ</option>
              <option value="price-asc">Үнэ: Багаас их</option>
              <option value="price-desc">Үнэ: Ихээс бага</option>
              <option value="stock-desc">Үлдэгдэл ихтэй</option>
            </select>
          </div>

          <div className="chip-row">
            <button type="button" className={`filter-chip${catId === "all" ? " active" : ""}`} onClick={() => { setCatId("all"); setLimit(24); }}>
              Бүгд ({PRODUCTS.length})
            </button>
            {CATEGORIES.map((c) => (
              <button key={c.id} type="button" className={`filter-chip${catId === String(c.id) ? " active" : ""}`} onClick={() => { setCatId(String(c.id)); setLimit(24); }}>
                {c.name} ({c.count})
              </button>
            ))}
          </div>

          <div className="chip-row">
            <button type="button" className={`filter-chip${onlySale ? " active" : ""}`} onClick={() => setOnlySale((v) => !v)}>Хямдралтай</button>
            <button type="button" className={`filter-chip${onlyInStock ? " active" : ""}`} onClick={() => setOnlyInStock((v) => !v)}>Бэлэн байгаа</button>
            <button type="button" className={`filter-chip${onlyWish ? " active" : ""}`} onClick={() => setOnlyWish((v) => !v)}>Хадгалсан ({wishlistIds.length})</button>
            <button type="button" className="filter-chip" onClick={reset}>
              <RotateCcw size={12} style={{ display: "inline", verticalAlign: "-2px" }} /> Цэвэрлэх
            </button>
          </div>
        </div>

        {shown.length === 0 ? (
          <div style={{ padding: "3rem", textAlign: "center", background: "var(--bg-surface)", borderRadius: "var(--radius-md)" }}>
            <p style={{ margin: "0 0 1rem" }}>Сонгосон шүүлтүүрт тохирох загвар олдсонгүй.</p>
            <button type="button" className="btn btn-salon" onClick={reset}>Бүх загвар үзэх</button>
          </div>
        ) : (
          <>
            <div className="product-grid">
              {shown.map((p) => (
                <ProductCard key={p.id} product={p} />
              ))}
            </div>
            {filtered.length > shown.length && (
              <div style={{ textAlign: "center", marginTop: "2.2rem" }}>
                <button type="button" className="btn btn-salon" onClick={() => setLimit((n) => n + 24)}>
                  Цааш үзэх ({shown.length} / {filtered.length})
                </button>
              </div>
            )}
          </>
        )}
      </div>
    </section>
  );
}
