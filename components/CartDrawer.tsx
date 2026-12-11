"use client";

import Image from "next/image";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import { Minus, Plus, ShoppingBag, Sparkles, Trash2, X } from "lucide-react";
import { useStore } from "@/context/StoreContext";
import { formatMnt, formatSplit, STORE } from "@/lib/store";

export function CartDrawer() {
  const {
    cart,
    cartCount,
    cartSubtotal,
    wardrobeDiscount,
    vipPointsEarned,
    cartOpen,
    setCartOpen,
    setCheckoutOpen,
    updateQuantity,
    removeFromCart,
  } = useStore();

  const net = Math.max(0, cartSubtotal - wardrobeDiscount);
  const toFreeShip = Math.max(0, STORE.freeDeliveryThreshold - net);
  const pct = Math.min(100, Math.round((net / STORE.freeDeliveryThreshold) * 100));
  const shipFee = net === 0 || net >= STORE.freeDeliveryThreshold ? 0 : STORE.deliveryFee;
  const total = net + shipFee;

  return (
    <AnimatePresence>
      {cartOpen && (
        <motion.div
          className="overlay-backdrop"
          role="dialog"
          aria-modal="true"
          aria-label="Сагс"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={(e) => {
            if (e.target === e.currentTarget) setCartOpen(false);
          }}
        >
          <motion.div
            className="drawer-panel"
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ type: "spring", stiffness: 320, damping: 34 }}
          >
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", padding: "1.1rem 1.35rem", background: "var(--bg-salon)", color: "var(--ink-light)", borderBottom: "1px solid var(--border-salon)" }}>
              <div style={{ display: "flex", alignItems: "center", gap: "0.55rem" }}>
                <ShoppingBag size={17} color="var(--c-gold-bright)" />
                <strong style={{ fontSize: "0.88rem" }}>Таны сагс ({cartCount})</strong>
              </div>
              <button type="button" onClick={() => setCartOpen(false)} className="glass-pill" style={{ height: "34px", padding: "0 0.55rem" }} aria-label="Хаах"><X size={16} /></button>
            </div>

            <div style={{ padding: "0.8rem 1.35rem", background: "var(--bg-elevated)", borderBottom: "1px solid var(--border-subtle)", fontSize: "0.78rem" }}>
              {net === 0 ? (
                <span>150,000₮+ УБ бүх цэгт үнэгүй · 2+ загвар -10% · 3+ гардероб -15%</span>
              ) : toFreeShip > 0 ? (
                <span>Үнэгүй хүргэлт авахад <strong>{formatMnt(toFreeShip)}</strong> дутуу байна.</span>
              ) : (
                <strong style={{ color: "var(--status-ok)" }}>УБ хотын бүх цэгт үнэгүй хүргэлт нээгдлээ!</strong>
              )}
              <div className="reward-track">
                <div className="reward-fill" style={{ width: `${pct}%` }} />
              </div>
            </div>

            <div style={{ flex: 1, overflowY: "auto", padding: "1.1rem 1.35rem", display: "grid", gap: "0.9rem", alignContent: "start" }}>
              {cart.length === 0 ? (
                <div style={{ textAlign: "center", padding: "3rem 1rem", color: "var(--ink-secondary)" }}>
                  <p style={{ margin: "0 0 1.2rem" }}>Таны сагс одоогоор хоосон байна.</p>
                  <Link href="/catalog" className="btn btn-salon" onClick={() => setCartOpen(false)}>Загварууд үзэх</Link>
                </div>
              ) : (
                cart.map((item) => (
                  <div key={item.key} style={{ display: "grid", gridTemplateColumns: "68px 1fr", gap: "0.85rem", paddingBottom: "0.9rem", borderBottom: "1px solid var(--border-subtle)" }}>
                    <div style={{ position: "relative", width: "68px", height: "88px", background: "#1c0f17", borderRadius: "8px", overflow: "hidden" }}>
                      <Image src={item.image} alt={item.name} fill sizes="72px" style={{ objectFit: "cover", objectPosition: "center top" }} />
                    </div>
                    <div style={{ display: "flex", flexDirection: "column", gap: "0.2rem" }}>
                      <div style={{ display: "flex", justifyContent: "space-between", gap: "0.4rem" }}>
                        <Link href={`/products/${item.productId}`} onClick={() => setCartOpen(false)} className="serif-font" style={{ fontWeight: 700, fontSize: "1.05rem", lineHeight: 1.2 }}>
                          {item.name}
                        </Link>
                        <button type="button" onClick={() => removeFromCart(item.key)} aria-label="Устгах" style={{ border: "none", background: "transparent", cursor: "pointer", padding: 0, color: "var(--ink-secondary)" }}>
                          <Trash2 size={14} />
                        </button>
                      </div>
                      <span style={{ fontSize: "0.72rem", color: "var(--ink-secondary)" }}>Размер: {item.selectedSize}</span>
                      <strong style={{ fontSize: "0.9rem" }}>{formatMnt(item.unitPrice * item.quantity)}</strong>
                      <div style={{ display: "flex", alignItems: "center", gap: "0.45rem", marginTop: "0.2rem" }}>
                        <button type="button" className="filter-chip" style={{ padding: "0.2rem 0.55rem" }} onClick={() => updateQuantity(item.key, -1)}><Minus size={11} /></button>
                        <span style={{ minWidth: "20px", textAlign: "center", fontWeight: 700, fontSize: "0.82rem" }}>{item.quantity}</span>
                        <button type="button" className="filter-chip" style={{ padding: "0.2rem 0.55rem" }} disabled={item.quantity >= item.maxStock} onClick={() => updateQuantity(item.key, 1)}><Plus size={11} /></button>
                      </div>
                    </div>
                  </div>
                ))
              )}
            </div>

            {cart.length > 0 && (
              <div style={{ padding: "1.1rem 1.35rem", borderTop: "1px solid var(--border-strong)", background: "var(--bg-elevated)", display: "grid", gap: "0.4rem" }}>
                <div style={{ display: "flex", justifyContent: "space-between", fontSize: "0.84rem" }}>
                  <span>Барааны дүн</span>
                  <span>{formatMnt(cartSubtotal)}</span>
                </div>
                {wardrobeDiscount > 0 && (
                  <div style={{ display: "flex", justifyContent: "space-between", fontSize: "0.84rem", color: "var(--status-ok)", fontWeight: 700 }}>
                    <span>Гардероб хөнгөлөлт ({cartCount >= 3 ? "-15%" : "-10%"})</span>
                    <span>-{formatMnt(wardrobeDiscount)}</span>
                  </div>
                )}
                <div style={{ display: "flex", justifyContent: "space-between", fontSize: "0.84rem" }}>
                  <span>УБ хүргэлт</span>
                  <span>{shipFee === 0 ? "Үнэгүй" : formatMnt(shipFee)}</span>
                </div>
                <div style={{ display: "flex", justifyContent: "space-between", fontWeight: 800, fontSize: "1.06rem", paddingTop: "0.35rem", borderTop: "1px solid var(--border-subtle)" }}>
                  <span>Нийт дүн</span>
                  <span>{formatMnt(total)}</span>
                </div>
                <div style={{ fontSize: "0.74rem", color: "var(--ink-secondary)" }}>
                  4 хувааж төлөх: <strong>4 × {formatSplit(total, 4)}</strong> ·{" "}
                  <span style={{ color: "var(--c-ruby)", fontWeight: 700 }}>
                    <Sparkles size={12} style={{ display: "inline" }} /> +{formatMnt(vipPointsEarned)} VIP оноо
                  </span>
                </div>
                <button
                  type="button"
                  className="btn btn-ruby"
                  style={{ width: "100%", marginTop: "0.3rem" }}
                  onClick={() => {
                    setCartOpen(false);
                    setCheckoutOpen(true);
                  }}
                >
                  Захиалга баталгаажуулах (Демо)
                </button>
              </div>
            )}
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
