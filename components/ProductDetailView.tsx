"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowLeft, Calendar, Check, Heart, ShoppingBag, Sparkles, Truck } from "lucide-react";
import { getDefaultSizesForProduct, type Product } from "@/lib/catalog";
import { formatMnt, formatSplit, getDiscountPercent, getEffectivePrice, getStockBadge, STORE } from "@/lib/store";
import { useStore } from "@/context/StoreContext";
import { ProductCard } from "./ProductCard";

export function ProductDetailView({
  product,
  related,
}: {
  product: Product;
  related: Product[];
}) {
  const { addToCart, setCheckoutOpen, toggleWishlist, isWishlisted, setConciergeOpen } = useStore();
  const sizes = getDefaultSizesForProduct(product);
  const [imgIdx, setImgIdx] = useState(0);
  const [size, setSize] = useState(sizes[1] ?? sizes[0] ?? "M");

  const saved = isWishlisted(product.id);
  const price = getEffectivePrice(product.price, product.salePrice);
  const discount = getDiscountPercent(product.price, product.salePrice);
  const stock = getStockBadge(product.stock, product.hasInventory);

  return (
    <section className="section-block">
      <div className="container">
        <div style={{ marginBottom: "1.3rem" }}>
          <Link href="/catalog" style={{ display: "inline-flex", alignItems: "center", gap: "0.45rem", fontSize: "0.84rem", color: "var(--ink-secondary)" }}>
            <ArrowLeft size={15} /> Каталог руу буцах
          </Link>
        </div>

        <div className="pdp-grid">
          <div>
            <div className="pdp-main-img">
              <Image src={product.images[imgIdx] ?? product.images[0]} alt={product.name} fill priority sizes="(max-width: 900px) 100vw, 46vw" style={{ objectFit: "cover", objectPosition: "center top" }} />
            </div>
            {product.images.length > 1 && (
              <div className="pdp-thumbs">
                {product.images.slice(0, 5).map((u, i) => (
                  <button key={u} type="button" className={`pdp-thumb${imgIdx === i ? " active" : ""}`} onClick={() => setImgIdx(i)}>
                    <Image src={u} alt={`${product.name} ${i + 1}`} fill sizes="100px" style={{ objectFit: "cover", objectPosition: "center top" }} />
                  </button>
                ))}
              </div>
            )}
          </div>

          <div>
            <span className="eyebrow">{product.categoryName} · {product.sku}</span>
            <h1 className="section-title" style={{ marginTop: "0.5rem" }}>{product.name}</h1>

            <div style={{ display: "flex", alignItems: "baseline", gap: "0.75rem", margin: "1rem 0 0.4rem" }}>
              <strong style={{ fontSize: "1.75rem" }}>{formatMnt(price)}</strong>
              {product.salePrice !== null && (
                <>
                  <span className="price-old" style={{ fontSize: "1rem" }}>{formatMnt(product.price)}</span>
                  {discount !== null && <span className="tag-pill sale">-{discount}%</span>}
                </>
              )}
            </div>

            <div style={{ padding: "0.8rem 1rem", background: "var(--bg-surface)", border: "1px solid var(--border-strong)", borderRadius: "10px", fontSize: "0.82rem", margin: "0.6rem 0 1rem" }}>
              <strong>Хувааж төлөх (0% хүү · 8 апп):</strong>{" "}
              StorePay / PocketZero: <strong style={{ color: "var(--c-ruby)" }}>4 × {formatSplit(price, 4)}</strong> · Sono / LendPay: <strong>6 × {formatSplit(price, 6)}</strong>
            </div>

            <p className={`stock-text ${stock.tone}`} style={{ margin: "0 0 0.4rem", fontSize: "0.88rem" }}>
              <Check size={14} style={{ display: "inline", verticalAlign: "-2px" }} /> {stock.label} (Нийт үлдэгдэл: {product.stock} ш)
            </p>
            <p style={{ margin: "0 0 1.1rem", fontSize: "0.8rem", color: "var(--ink-secondary)" }}>
              <Sparkles size={13} color="var(--c-gold)" style={{ display: "inline", verticalAlign: "-2px" }} />{" "}
              +{formatMnt(Math.round(price * 0.05))} ENJI VIP оноо · 2+ загвар авбал -10%
            </p>

            <div style={{ marginBottom: "1.1rem" }}>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", fontSize: "0.76rem", fontWeight: 700, marginBottom: "0.45rem" }}>
                <span>РАЗМЕР СОНГОХ: <strong>{size}</strong></span>
                <Link href="/#fit-finder" style={{ color: "var(--c-ruby)", textDecoration: "underline" }}>
                  Миний хэмжээг тооцоолох
                </Link>
              </div>
              <div className="chip-row">
                {sizes.map((s) => (
                  <button key={s} type="button" className={`filter-chip${size === s ? " active" : ""}`} onClick={() => setSize(s)}>
                    {s}
                  </button>
                ))}
              </div>
            </div>

            <div style={{ display: "flex", flexWrap: "wrap", gap: "0.65rem", margin: "1.1rem 0" }}>
              <button type="button" className="btn btn-salon" style={{ flex: "1 1 190px" }} disabled={!product.inStock} onClick={() => addToCart(product, size, true)}>
                <ShoppingBag size={16} /> Сагсанд нэмэх
              </button>
              <button
                type="button"
                className="btn btn-ruby"
                style={{ flex: "1 1 165px" }}
                disabled={!product.inStock}
                onClick={() => {
                  addToCart(product, size, false);
                  setCheckoutOpen(true);
                }}
              >
                Шууд захиалах (Демо)
              </button>
              <button type="button" className="btn btn-outline" onClick={() => toggleWishlist(product.id)} aria-label="Хадгалах">
                <Heart size={16} fill={saved ? "currentColor" : "none"} />
              </button>
            </div>

            {product.shortDescription && (
              <p style={{ margin: "1rem 0", fontSize: "0.9rem", color: "var(--ink-secondary)", whiteSpace: "pre-line" }}>
                {product.shortDescription}
              </p>
            )}

            <div style={{ display: "grid", gap: "0.6rem", padding: "1.05rem", background: "var(--bg-surface)", border: "1px solid var(--border-subtle)", borderRadius: "12px", fontSize: "0.82rem", color: "var(--ink-secondary)" }}>
              <div style={{ display: "flex", gap: "0.55rem" }}>
                <Truck size={16} color="var(--c-gold)" style={{ flexShrink: 0, marginTop: "2px" }} />
                <span>{STORE.deliveryRule}</span>
              </div>
              <button type="button" className="btn btn-outline" style={{ width: "100%", minHeight: "38px" }} onClick={() => setConciergeOpen(true)}>
                <Calendar size={14} /> Global Mall 4F / Sunday Plaza-д өмсөж үзэх цаг авах
              </button>
            </div>
          </div>
        </div>

        {related.length > 0 && (
          <div style={{ marginTop: "3.6rem" }}>
            <div className="section-head">
              <div>
                <span className="eyebrow">Хослуулан өмсөх</span>
                <h2 className="section-title">Төстэй загварууд</h2>
              </div>
            </div>
            <div className="product-grid">
              {related.map((p) => (
                <ProductCard key={p.id} product={p} />
              ))}
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
