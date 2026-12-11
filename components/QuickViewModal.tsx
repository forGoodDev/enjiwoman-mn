"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowRight, Check, Heart, ShoppingBag, Sparkles, X } from "lucide-react";
import { getDefaultSizesForProduct, type Product } from "@/lib/catalog";
import {
  formatMnt,
  formatSplit,
  getDiscountPercent,
  getEffectivePrice,
  getStockBadge,
} from "@/lib/store";
import { useStore } from "@/context/StoreContext";

function QuickViewContent({
  product,
  onClose,
}: {
  product: Product;
  onClose: () => void;
}) {
  const { addToCart, isWishlisted, toggleWishlist } = useStore();
  const sizes = getDefaultSizesForProduct(product);
  const [selectedSize, setSelectedSize] = useState(sizes[0] ?? "M");
  const [activeImage, setActiveImage] = useState(0);
  const [added, setAdded] = useState(false);

  const effectivePrice = getEffectivePrice(product.price, product.salePrice);
  const discount = getDiscountPercent(product.price, product.salePrice);
  const stockBadge = getStockBadge(product.stock, product.hasInventory);
  const wishlisted = isWishlisted(product.id);
  const imgs = product.images.length > 0 ? product.images : [];

  const handleAdd = () => {
    if (!product.inStock) return;
    addToCart(product, selectedSize, true);
    setAdded(true);
    onClose();
  };

  return (
    <motion.div
      className="modal-panel"
      initial={{ opacity: 0, scale: 0.94, y: 18 }}
      animate={{ opacity: 1, scale: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.95, y: 12 }}
      transition={{ type: "spring", stiffness: 320, damping: 28 }}
      onClick={(e) => e.stopPropagation()}
      style={{ width: "min(780px, 100%)", padding: "1.35rem" }}
    >
      <div
        style={{
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          gap: "0.75rem",
          paddingBottom: "0.9rem",
          marginBottom: "1.1rem",
          borderBottom: "1px solid var(--border-subtle)",
        }}
      >
        <span className="eyebrow">Түргэн үзэх · {product.categoryName}</span>
        <button
          type="button"
          onClick={onClose}
          aria-label="Хаах"
          style={{
            width: 34,
            height: 34,
            borderRadius: "50%",
            border: "1px solid var(--border-strong)",
            background: "var(--bg-canvas)",
            display: "grid",
            placeItems: "center",
            cursor: "pointer",
          }}
        >
          <X size={16} />
        </button>
      </div>

      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(250px, 1fr))",
          gap: "1.35rem",
          alignItems: "start",
        }}
      >
        {/* Photo viewer */}
        <div>
          <div className="pdp-main-img">
            {imgs[activeImage] ? (
              <Image
                src={imgs[activeImage]}
                alt={product.name}
                fill
                sizes="(max-width: 768px) 92vw, 340px"
                style={{ objectFit: "cover", objectPosition: "top center" }}
              />
            ) : null}
            {discount ? (
              <span
                className="tag-pill sale"
                style={{ position: "absolute", top: "0.65rem", left: "0.65rem" }}
              >
                -{discount}%
              </span>
            ) : null}
          </div>

          {imgs.length > 1 ? (
            <div className="pdp-thumbs" style={{ gridTemplateColumns: "repeat(4, minmax(0, 1fr))" }}>
              {imgs.slice(0, 4).map((src, idx) => (
                <button
                  key={src}
                  type="button"
                  className={`pdp-thumb ${activeImage === idx ? "active" : ""}`}
                  onClick={() => setActiveImage(idx)}
                  aria-label={`Зураг ${idx + 1}`}
                >
                  <Image
                    src={src}
                    alt={`${product.name} ${idx + 1}`}
                    fill
                    sizes="80px"
                    style={{ objectFit: "cover", objectPosition: "top center" }}
                  />
                </button>
              ))}
            </div>
          ) : null}
        </div>

        {/* Details & Size picker */}
        <div style={{ display: "grid", gap: "0.85rem" }}>
          <div>
            <h3
              className="serif-font"
              style={{ margin: 0, fontSize: "1.55rem", lineHeight: 1.15 }}
            >
              {product.name}
            </h3>
            <div
              style={{
                display: "flex",
                alignItems: "center",
                gap: "0.65rem",
                marginTop: "0.4rem",
                fontSize: "0.76rem",
                color: "var(--ink-secondary)",
              }}
            >
              <span>Код: {product.sku}</span>
              <span>·</span>
              <span className={`stock-text ${stockBadge.tone}`}>{stockBadge.label}</span>
            </div>
          </div>

          <div
            style={{
              padding: "0.85rem 1rem",
              borderRadius: "var(--radius-sm)",
              background: "var(--c-gold-soft)",
              border: "1px solid var(--border-strong)",
            }}
          >
            <div style={{ display: "flex", alignItems: "baseline", gap: "0.6rem" }}>
              <strong style={{ fontSize: "1.35rem", fontWeight: 800 }}>
                {formatMnt(effectivePrice)}
              </strong>
              {discount ? (
                <span className="price-old">{formatMnt(product.price)}</span>
              ) : null}
            </div>
            <div
              style={{
                marginTop: "0.28rem",
                fontSize: "0.76rem",
                color: "var(--ink-secondary)",
                display: "flex",
                alignItems: "center",
                gap: "0.35rem",
              }}
            >
              <Sparkles size={13} style={{ color: "var(--c-ruby)" }} />
              <span>
                4× <strong>{formatSplit(effectivePrice, 4)}</strong> эсвэл 6×{" "}
                <strong>{formatSplit(effectivePrice, 6)}</strong> (StorePay · Pocket Zero · Sono)
              </span>
            </div>
          </div>

          {product.shortDescription ? (
            <p
              style={{
                margin: 0,
                fontSize: "0.84rem",
                color: "var(--ink-secondary)",
                lineHeight: 1.55,
              }}
            >
              {product.shortDescription}
            </p>
          ) : null}

          <div>
            <div
              style={{
                display: "flex",
                justifyContent: "space-between",
                fontSize: "0.76rem",
                fontWeight: 700,
                marginBottom: "0.45rem",
              }}
            >
              <span>Размер сонгох</span>
              <span style={{ color: "var(--c-ruby)" }}>Сонгосон: {selectedSize}</span>
            </div>
            <div className="chip-row">
              {sizes.map((size) => (
                <button
                  key={size}
                  type="button"
                  className={`filter-chip ${selectedSize === size ? "active" : ""}`}
                  onClick={() => setSelectedSize(size)}
                >
                  {size}
                </button>
              ))}
            </div>
          </div>

          <div
            style={{
              display: "grid",
              gridTemplateColumns: "1fr auto",
              gap: "0.55rem",
              marginTop: "0.25rem",
            }}
          >
            <button
              type="button"
              className="btn btn-ruby"
              disabled={!product.inStock}
              onClick={handleAdd}
            >
              {added ? <Check size={16} /> : <ShoppingBag size={16} />}
              {product.inStock ? "Сагсанд нэмэх" : "Дууссан"}
            </button>
            <button
              type="button"
              className="btn btn-outline"
              aria-label="Хүслийн жагсаалтад хадгалах"
              onClick={() => toggleWishlist(product.id)}
              style={{
                paddingInline: "0.9rem",
                color: wishlisted ? "var(--c-ruby)" : undefined,
              }}
            >
              <Heart size={16} fill={wishlisted ? "currentColor" : "none"} />
            </button>
          </div>

          <Link
            href={`/products/${product.id}`}
            onClick={onClose}
            className="btn btn-outline"
            style={{ width: "100%" }}
          >
            Дэлгэрэнгүй хуудас үзэх
            <ArrowRight size={15} />
          </Link>
        </div>
      </div>
    </motion.div>
  );
}

export function QuickViewModal() {
  const { quickViewProduct, setQuickViewProduct } = useStore();

  return (
    <AnimatePresence>
      {quickViewProduct ? (
        <motion.div
          className="overlay-backdrop centered"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={() => setQuickViewProduct(null)}
          role="dialog"
          aria-modal="true"
          aria-label="Бүтээгдэхүүн түргэн үзэх"
        >
          <QuickViewContent
            key={quickViewProduct.id}
            product={quickViewProduct}
            onClose={() => setQuickViewProduct(null)}
          />
        </motion.div>
      ) : null}
    </AnimatePresence>
  );
}
