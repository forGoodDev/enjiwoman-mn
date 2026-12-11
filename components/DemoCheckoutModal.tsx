"use client";

import { useState, type FormEvent } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  Building2,
  CheckCircle2,
  CreditCard,
  ShieldCheck,
  Sparkles,
  Truck,
  X,
} from "lucide-react";
import { STORE, formatMnt, formatSplit } from "@/lib/store";
import { useStore } from "@/context/StoreContext";

type DeliveryMethod = "ub-delivery" | "pickup-global" | "pickup-sunday";
type PaymentMethod =
  | "qpay"
  | "storepay"
  | "pocket-zero"
  | "sono"
  | "lendpay";
type EbarimtType = "individual" | "organization";

const PAYMENT_OPTIONS: { id: PaymentMethod; label: string; note: string }[] = [
  { id: "qpay", label: "QPay (Бүх банк)", note: "Шууд QR баталгаажуулалт" },
  { id: "storepay", label: "StorePay", note: "4 хувааж · 0% хүү" },
  { id: "pocket-zero", label: "Pocket Zero", note: "2–6 хувааж төлөх" },
  { id: "sono", label: "Sono App", note: "Урьдчилгаагүй лизинг" },
  { id: "lendpay", label: "LendPay / Simple", note: "Шуурхай зээлийн эрх" },
];

export function DemoCheckoutModal() {
  const {
    checkoutOpen,
    setCheckoutOpen,
    cart,
    cartCount,
    cartSubtotal,
    wardrobeDiscount,
    vipPointsEarned,
    clearCart,
  } = useStore();

  const [fullName, setFullName] = useState("");
  const [phone, setPhone] = useState("");
  const [delivery, setDelivery] = useState<DeliveryMethod>("ub-delivery");
  const [address, setAddress] = useState("");
  const [payment, setPayment] = useState<PaymentMethod>("qpay");
  const [ebarimt, setEbarimt] = useState<EbarimtType>("individual");
  const [orgTin, setOrgTin] = useState("");
  const [submittedOrder, setSubmittedOrder] = useState<{
    code: string;
    total: number;
    methodLabel: string;
    deliveryLabel: string;
  } | null>(null);

  const afterDiscount = Math.max(0, cartSubtotal - wardrobeDiscount);
  const deliveryFee =
    delivery === "ub-delivery" && afterDiscount < STORE.freeDeliveryThreshold
      ? STORE.deliveryFee
      : 0;
  const grandTotal = afterDiscount + deliveryFee;

  const handleClose = () => {
    setCheckoutOpen(false);
    setSubmittedOrder(null);
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const digits = phone.replace(/\D/g, "");
    const seed =
      ((grandTotal % 8999) +
        (Number(digits.slice(-4) || "1042") % 8999) +
        cartCount * 73) %
      9000;
    const orderCode = `ENJI-DEMO-${1000 + seed}`;
    const chosenPay =
      PAYMENT_OPTIONS.find((p) => p.id === payment)?.label ?? "QPay";
    const deliveryLabel =
      delivery === "ub-delivery"
        ? `УБ хүргэлт · ${address || "Хаяг баталгаажуулах"}`
        : delivery === "pickup-global"
          ? "Global Mall 4 давхар — Өөрийн биеэр авах"
          : "Sunday Plaza 7 давхар 700а-12 — Өөрийн биеэр авах";

    setSubmittedOrder({
      code: orderCode,
      total: grandTotal,
      methodLabel: chosenPay,
      deliveryLabel,
    });
    clearCart();
  };

  return (
    <AnimatePresence>
      {checkoutOpen ? (
        <motion.div
          className="overlay-backdrop centered"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={handleClose}
          role="dialog"
          aria-modal="true"
          aria-label="Захиалга баталгаажуулах"
        >
          <motion.div
            className="modal-panel"
            initial={{ opacity: 0, scale: 0.94, y: 18 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 12 }}
            transition={{ type: "spring", stiffness: 310, damping: 28 }}
            onClick={(e) => e.stopPropagation()}
            style={{ padding: "1.45rem" }}
          >
            {/* Header */}
            <div
              style={{
                display: "flex",
                alignItems: "flex-start",
                justifyContent: "space-between",
                gap: "1rem",
                paddingBottom: "0.95rem",
                borderBottom: "1px solid var(--border-subtle)",
              }}
            >
              <div>
                <span className="eyebrow">DEMO / СИМУЛЯЦИ · Бодит төлбөр татахгүй</span>
                <h2
                  className="serif-font"
                  style={{ margin: "0.3rem 0 0", fontSize: "1.55rem" }}
                >
                  {submittedOrder
                    ? "Захиалгын загвар үүслээ"
                    : "ENJI VIP Захиалга баталгаажуулах"}
                </h2>
              </div>
              <button
                type="button"
                onClick={handleClose}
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
                  flexShrink: 0,
                }}
              >
                <X size={16} />
              </button>
            </div>

            {submittedOrder ? (
              <div style={{ paddingTop: "1.2rem", display: "grid", gap: "1rem" }}>
                <div
                  style={{
                    padding: "1.2rem",
                    borderRadius: "var(--radius-md)",
                    background: "var(--c-jade-soft)",
                    border: "1px solid color-mix(in srgb, var(--c-jade) 42%, transparent)",
                    display: "grid",
                    gap: "0.45rem",
                  }}
                >
                  <div style={{ display: "flex", alignItems: "center", gap: "0.55rem" }}>
                    <CheckCircle2 size={22} style={{ color: "var(--c-jade)" }} />
                    <strong style={{ fontSize: "1.02rem" }}>
                      Захиалгын код: {submittedOrder.code}
                    </strong>
                  </div>
                  <p style={{ margin: 0, fontSize: "0.84rem", color: "var(--ink-secondary)" }}>
                    Энэ нь <strong>DEMO / СИМУЛЯЦИ</strong> баталгаажуулалт тул таны данснаас
                    төлбөр татагдахгүй. Бодит захиалгын үед QPay QR болон eBarimt баримт автоматаар
                    үүсэж, {STORE.phone} дугаараас зөвлөх холбогдоно.
                  </p>
                </div>

                <div
                  style={{
                    padding: "1rem",
                    borderRadius: "var(--radius-sm)",
                    background: "var(--bg-canvas)",
                    border: "1px solid var(--border-subtle)",
                    display: "grid",
                    gap: "0.45rem",
                    fontSize: "0.85rem",
                  }}
                >
                  <div style={{ display: "flex", justifyContent: "space-between" }}>
                    <span style={{ color: "var(--ink-secondary)" }}>Хүргэлт / Салбар</span>
                    <strong>{submittedOrder.deliveryLabel}</strong>
                  </div>
                  <div style={{ display: "flex", justifyContent: "space-between" }}>
                    <span style={{ color: "var(--ink-secondary)" }}>Төлбөрийн хэлбэр</span>
                    <strong>{submittedOrder.methodLabel}</strong>
                  </div>
                  <div style={{ display: "flex", justifyContent: "space-between" }}>
                    <span style={{ color: "var(--ink-secondary)" }}>Нийт дүн</span>
                    <strong style={{ fontSize: "1.05rem", color: "var(--c-ruby)" }}>
                      {formatMnt(submittedOrder.total)}
                    </strong>
                  </div>
                </div>

                <button
                  type="button"
                  className="btn btn-gold"
                  onClick={handleClose}
                  style={{ width: "100%" }}
                >
                  Дэлгүүр рүү буцах
                </button>
              </div>
            ) : (
              <form
                onSubmit={handleSubmit}
                style={{ paddingTop: "1rem", display: "grid", gap: "1.05rem" }}
              >
                {/* Order Summary Ribbon */}
                <div
                  style={{
                    padding: "0.85rem 1rem",
                    borderRadius: "var(--radius-sm)",
                    background: "var(--c-gold-soft)",
                    border: "1px solid var(--border-strong)",
                    display: "grid",
                    gap: "0.3rem",
                    fontSize: "0.82rem",
                  }}
                >
                  <div style={{ display: "flex", justifyContent: "space-between" }}>
                    <span>Сонгосон бүтээгдэхүүн ({cartCount} ш)</span>
                    <strong>{formatMnt(cartSubtotal)}</strong>
                  </div>
                  {wardrobeDiscount > 0 ? (
                    <div
                      style={{
                        display: "flex",
                        justifyContent: "space-between",
                        color: "var(--c-ruby)",
                      }}
                    >
                      <span>Wardrobe Set хөнгөлөлт</span>
                      <strong>-{formatMnt(wardrobeDiscount)}</strong>
                    </div>
                  ) : null}
                  <div style={{ display: "flex", justifyContent: "space-between" }}>
                    <span>Хүргэлтийн төлбөр</span>
                    <strong style={{ color: deliveryFee === 0 ? "var(--status-ok)" : undefined }}>
                      {deliveryFee === 0 ? "Үнэгүй" : formatMnt(deliveryFee)}
                    </strong>
                  </div>
                  <div
                    style={{
                      display: "flex",
                      justifyContent: "space-between",
                      paddingTop: "0.35rem",
                      borderTop: "1px solid var(--border-subtle)",
                      fontSize: "0.96rem",
                    }}
                  >
                    <strong>Нийт төлөх</strong>
                    <strong>{formatMnt(grandTotal)}</strong>
                  </div>
                  <div
                    style={{
                      fontSize: "0.73rem",
                      color: "var(--ink-secondary)",
                      display: "flex",
                      justifyContent: "space-between",
                      flexWrap: "wrap",
                      gap: "0.35rem",
                    }}
                  >
                    <span>4 хувааж төлвөл: {formatSplit(grandTotal, 4)} / сар</span>
                    <span>+{formatMnt(vipPointsEarned)} VIP оноо</span>
                  </div>
                </div>

                {/* Customer Info */}
                <div
                  style={{
                    display: "grid",
                    gridTemplateColumns: "repeat(auto-fit, minmax(210px, 1fr))",
                    gap: "0.7rem",
                  }}
                >
                  <label style={{ display: "grid", gap: "0.3rem", fontSize: "0.76rem", fontWeight: 700 }}>
                    Захиалагчийн нэр
                    <input
                      className="field-input"
                      required
                      placeholder="Жишээ: Б.Энхжин"
                      value={fullName}
                      onChange={(e) => setFullName(e.target.value)}
                    />
                  </label>
                  <label style={{ display: "grid", gap: "0.3rem", fontSize: "0.76rem", fontWeight: 700 }}>
                    Утасны дугаар
                    <input
                      className="field-input"
                      required
                      type="tel"
                      placeholder="9911-XXXX"
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                    />
                  </label>
                </div>

                {/* Delivery / Salon Pickup */}
                <div style={{ display: "grid", gap: "0.5rem" }}>
                  <span style={{ fontSize: "0.76rem", fontWeight: 700 }}>
                    Хүлээн авах хэлбэр
                  </span>
                  <div className="chip-row">
                    <button
                      type="button"
                      className={`filter-chip ${delivery === "ub-delivery" ? "active" : ""}`}
                      onClick={() => setDelivery("ub-delivery")}
                    >
                      <Truck size={13} style={{ display: "inline", marginRight: 5 }} />
                      УБ хотын бүх цэгт хүргэлт
                    </button>
                    <button
                      type="button"
                      className={`filter-chip ${delivery === "pickup-global" ? "active" : ""}`}
                      onClick={() => setDelivery("pickup-global")}
                    >
                      <Building2 size={13} style={{ display: "inline", marginRight: 5 }} />
                      Global Mall 4F (Үнэгүй)
                    </button>
                    <button
                      type="button"
                      className={`filter-chip ${delivery === "pickup-sunday" ? "active" : ""}`}
                      onClick={() => setDelivery("pickup-sunday")}
                    >
                      <Building2 size={13} style={{ display: "inline", marginRight: 5 }} />
                      Sunday Plaza 7F (Үнэгүй)
                    </button>
                  </div>

                  {delivery === "ub-delivery" ? (
                    <input
                      className="field-input"
                      required
                      placeholder="Дүүрэг, хороо, байр, орц, давхар, тоот..."
                      value={address}
                      onChange={(e) => setAddress(e.target.value)}
                    />
                  ) : (
                    <div
                      style={{
                        fontSize: "0.78rem",
                        color: "var(--ink-secondary)",
                        padding: "0.55rem 0.8rem",
                        borderRadius: "8px",
                        background: "var(--bg-canvas)",
                        border: "1px solid var(--border-subtle)",
                      }}
                    >
                      {delivery === "pickup-global" ? STORE.branchMain : STORE.branchSecond} ·{" "}
                      {STORE.hours}
                    </div>
                  )}
                </div>

                {/* Payment Options */}
                <div style={{ display: "grid", gap: "0.5rem" }}>
                  <span style={{ fontSize: "0.76rem", fontWeight: 700 }}>
                    Төлбөрийн хэлбэр (QPay & 8 хуваах апп)
                  </span>
                  <div
                    style={{
                      display: "grid",
                      gridTemplateColumns: "repeat(auto-fit, minmax(170px, 1fr))",
                      gap: "0.45rem",
                    }}
                  >
                    {PAYMENT_OPTIONS.map((opt) => {
                      const active = payment === opt.id;
                      return (
                        <button
                          key={opt.id}
                          type="button"
                          onClick={() => setPayment(opt.id)}
                          style={{
                            textAlign: "left",
                            padding: "0.6rem 0.75rem",
                            borderRadius: "10px",
                            border: active
                              ? "1.5px solid var(--c-ruby)"
                              : "1px solid var(--border-subtle)",
                            background: active ? "var(--c-ruby-soft)" : "var(--bg-canvas)",
                            cursor: "pointer",
                          }}
                        >
                          <div
                            style={{
                              fontSize: "0.78rem",
                              fontWeight: 800,
                              display: "flex",
                              alignItems: "center",
                              gap: "0.35rem",
                            }}
                          >
                            <CreditCard size={13} />
                            {opt.label}
                          </div>
                          <div style={{ fontSize: "0.69rem", color: "var(--ink-secondary)" }}>
                            {opt.note}
                          </div>
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* eBarimt */}
                <div style={{ display: "grid", gap: "0.45rem" }}>
                  <span style={{ fontSize: "0.76rem", fontWeight: 700 }}>eBarimt төрөл</span>
                  <div className="chip-row">
                    <button
                      type="button"
                      className={`filter-chip ${ebarimt === "individual" ? "active" : ""}`}
                      onClick={() => setEbarimt("individual")}
                    >
                      Хувь хүн
                    </button>
                    <button
                      type="button"
                      className={`filter-chip ${ebarimt === "organization" ? "active" : ""}`}
                      onClick={() => setEbarimt("organization")}
                    >
                      Байгууллага (Регистр)
                    </button>
                  </div>
                  {ebarimt === "organization" ? (
                    <input
                      className="field-input"
                      placeholder="Байгууллагын ТТД / Регистрийн дугаар"
                      value={orgTin}
                      onChange={(e) => setOrgTin(e.target.value)}
                    />
                  ) : null}
                </div>

                <div
                  style={{
                    display: "flex",
                    alignItems: "center",
                    gap: "0.45rem",
                    fontSize: "0.74rem",
                    color: "var(--ink-secondary)",
                  }}
                >
                  <ShieldCheck size={15} style={{ color: "var(--c-jade)", flexShrink: 0 }} />
                  <span>
                    Энэ нь урьдчилан үзүүлэх <strong>DEMO / СИМУЛЯЦИ</strong> захиалга бөгөөд
                    бодит төлбөр татагдахгүй.
                  </span>
                </div>

                <button
                  type="submit"
                  className="btn btn-ruby"
                  disabled={cart.length === 0}
                  style={{ width: "100%" }}
                >
                  <Sparkles size={16} />
                  DEMO захиалга үүсгэх ({formatMnt(grandTotal)})
                </button>
              </form>
            )}
          </motion.div>
        </motion.div>
      ) : null}
    </AnimatePresence>
  );
}
