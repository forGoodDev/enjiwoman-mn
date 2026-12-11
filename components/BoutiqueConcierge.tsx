"use client";

import { useState, type FormEvent } from "react";
import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import {
  Calendar,
  CheckCircle2,
  Crown,
  MessageCircle,
  Phone,
  Ruler,
  Sparkles,
  X,
} from "lucide-react";
import { STORE } from "@/lib/store";
import { useStore } from "@/context/StoreContext";

type TabId = "stylist" | "fitting" | "care";

const FAQ_ANSWERS: { q: string; a: string }[] = [
  {
    q: "Эко булган шуба өвлийн хүйтэнд хэр дулаан бэ?",
    a: "Enji Brand-ийн 17 жилийн туршлагаар бүтээгдсэн 4 давхар дулаалгатай Эко булган шуба нь Монголын -35°C хүйтэнд хөнгөн, амьсгалдаг атлаа маш дулаан байдаг.",
  },
  {
    q: "Хэдэн апп-аар хувааж төлөх боломжтой вэ?",
    a: "StorePay, Pocket Zero, Sono, LendPay, MonPay, Simple, OmniPay, Money-T гэсэн 8 апп-аар урьдчилгаагүй, хүүгүй хувааж төлнө.",
  },
  {
    q: "Хүргэлт болон размер солиулах нөхцөл?",
    a: "150,000₮-с дээш захиалга УБ хотод үнэгүй хүргэгдэнэ. Хэмжээ таарахгүй бол 48 цагийн дотор Global Mall 4F болон Sunday Plaza 7F салбарт үнэгүй солиулна.",
  },
];

export function BoutiqueConcierge() {
  const { conciergeOpen, setConciergeOpen } = useStore();
  const [tab, setTab] = useState<TabId>("stylist");
  const [activeFaq, setActiveFaq] = useState(0);
  const [branch, setBranch] = useState<"global" | "sunday">("global");
  const [guestName, setGuestName] = useState("");
  const [guestPhone, setGuestPhone] = useState("");
  const [preferredTime, setPreferredTime] = useState("Өнөөдөр · 15:00");
  const [booked, setBooked] = useState(false);

  const handleBook = (e: FormEvent) => {
    e.preventDefault();
    setBooked(true);
  };

  return (
    <>
      <button
        type="button"
        className="concierge-fab"
        onClick={() => setConciergeOpen(!conciergeOpen)}
        aria-label="ENJI Стилист зөвлөх нээх"
      >
        <span
          style={{
            width: 32,
            height: 32,
            borderRadius: "50%",
            overflow: "hidden",
            border: "1.5px solid var(--c-gold-bright)",
            position: "relative",
            flexShrink: 0,
          }}
        >
          <Image
            src={STORE.logo}
            alt="Enji Concierge"
            fill
            sizes="32px"
            style={{ objectFit: "cover" }}
          />
        </span>
        <span>Стилист · Цаг захиалах</span>
      </button>

      <AnimatePresence>
        {conciergeOpen ? (
          <motion.aside
            className="concierge-panel"
            initial={{ opacity: 0, y: 18, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 14, scale: 0.96 }}
            transition={{ type: "spring", stiffness: 320, damping: 28 }}
            aria-label="ENJI Boutique Concierge"
          >
            {/* Dark Salon Header */}
            <div
              style={{
                padding: "0.95rem 1.05rem",
                background: "var(--bg-salon)",
                color: "var(--ink-light)",
                borderBottom: "1px solid var(--border-salon)",
                display: "flex",
                alignItems: "center",
                justifyContent: "space-between",
                gap: "0.75rem",
              }}
            >
              <div style={{ display: "flex", alignItems: "center", gap: "0.6rem" }}>
                <Crown size={18} style={{ color: "var(--c-gold-bright)" }} />
                <div>
                  <div
                    className="serif-font"
                    style={{ fontSize: "1.08rem", fontWeight: 700, lineHeight: 1.1 }}
                  >
                    ENJI VIP Concierge
                  </div>
                  <div style={{ fontSize: "0.68rem", color: "var(--ink-light-muted)" }}>
                    Global Mall 4F · Sunday Plaza 7F · {STORE.hours}
                  </div>
                </div>
              </div>
              <button
                type="button"
                onClick={() => setConciergeOpen(false)}
                aria-label="Хаах"
                style={{
                  width: 30,
                  height: 30,
                  borderRadius: "50%",
                  border: "1px solid var(--border-salon)",
                  background: "rgba(255,255,255,0.08)",
                  color: "var(--ink-light)",
                  display: "grid",
                  placeItems: "center",
                  cursor: "pointer",
                }}
              >
                <X size={15} />
              </button>
            </div>

            {/* 3 Tabs */}
            <div
              style={{
                display: "grid",
                gridTemplateColumns: "repeat(3, 1fr)",
                gap: "0.35rem",
                padding: "0.55rem 0.75rem",
                background: "var(--bg-elevated)",
                borderBottom: "1px solid var(--border-subtle)",
              }}
            >
              {[
                { id: "stylist" as const, label: "Зөвлөх", icon: MessageCircle },
                { id: "fitting" as const, label: "Өмсөж үзэх", icon: Calendar },
                { id: "care" as const, label: "Хэмжээ", icon: Ruler },
              ].map((item) => {
                const Icon = item.icon;
                const active = tab === item.id;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => setTab(item.id)}
                    style={{
                      display: "inline-flex",
                      alignItems: "center",
                      justifyContent: "center",
                      gap: "0.3rem",
                      padding: "0.42rem 0.4rem",
                      borderRadius: "999px",
                      border: active
                        ? "1px solid transparent"
                        : "1px solid var(--border-subtle)",
                      background: active ? "var(--royal-gradient)" : "var(--bg-surface)",
                      color: active ? "#ffffff" : "var(--ink-primary)",
                      fontSize: "0.72rem",
                      fontWeight: 700,
                      cursor: "pointer",
                    }}
                  >
                    <Icon size={13} />
                    {item.label}
                  </button>
                );
              })}
            </div>

            {/* Tab Body */}
            <div style={{ padding: "0.95rem 1.05rem", overflowY: "auto", display: "grid", gap: "0.75rem" }}>
              {tab === "stylist" ? (
                <>
                  <p style={{ margin: 0, fontSize: "0.8rem", color: "var(--ink-secondary)" }}>
                    Түгээмэл асуултаас сонгох эсвэл шууд стилисттэй утсаар холбогдоорой:
                  </p>
                  <div style={{ display: "grid", gap: "0.45rem" }}>
                    {FAQ_ANSWERS.map((item, idx) => (
                      <div
                        key={item.q}
                        style={{
                          borderRadius: "10px",
                          border:
                            activeFaq === idx
                              ? "1px solid var(--c-gold)"
                              : "1px solid var(--border-subtle)",
                          background: activeFaq === idx ? "var(--c-gold-soft)" : "var(--bg-canvas)",
                          overflow: "hidden",
                        }}
                      >
                        <button
                          type="button"
                          onClick={() => setActiveFaq(idx)}
                          style={{
                            width: "100%",
                            textAlign: "left",
                            padding: "0.6rem 0.75rem",
                            background: "transparent",
                            border: 0,
                            fontSize: "0.77rem",
                            fontWeight: 700,
                            cursor: "pointer",
                          }}
                        >
                          {item.q}
                        </button>
                        {activeFaq === idx ? (
                          <div
                            style={{
                              padding: "0 0.75rem 0.68rem",
                              fontSize: "0.76rem",
                              color: "var(--ink-secondary)",
                              lineHeight: 1.5,
                            }}
                          >
                            {item.a}
                          </div>
                        ) : null}
                      </div>
                    ))}
                  </div>
                  <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "0.5rem" }}>
                    <a href={STORE.phoneHref} className="btn btn-gold" style={{ minHeight: 38, fontSize: "0.75rem" }}>
                      <Phone size={14} />
                      {STORE.phone}
                    </a>
                    <a href={STORE.phoneAltHref} className="btn btn-outline" style={{ minHeight: 38, fontSize: "0.75rem" }}>
                      <Phone size={14} />
                      {STORE.phoneAlt}
                    </a>
                  </div>
                </>
              ) : null}

              {tab === "fitting" ? (
                booked ? (
                  <div
                    style={{
                      padding: "1rem",
                      borderRadius: "12px",
                      background: "var(--c-jade-soft)",
                      border: "1px solid color-mix(in srgb, var(--c-jade) 42%, transparent)",
                      display: "grid",
                      gap: "0.5rem",
                    }}
                  >
                    <div style={{ display: "flex", alignItems: "center", gap: "0.45rem" }}>
                      <CheckCircle2 size={18} style={{ color: "var(--c-jade)" }} />
                      <strong style={{ fontSize: "0.88rem" }}>
                        VIP өмсөж үзэх цаг бүртгэгдлээ (DEMO)
                      </strong>
                    </div>
                    <p style={{ margin: 0, fontSize: "0.77rem", color: "var(--ink-secondary)" }}>
                      {guestName || "Эрхэм үйлчлүүлэгч"} танд{" "}
                      <strong>
                        {branch === "global" ? "Global Mall 4 давхар" : "Sunday Plaza 7 давхар"}
                      </strong>{" "}
                      салбарт <strong>{preferredTime}</strong> цагт стилист бэлдэж хүлээнэ.
                    </p>
                    <button
                      type="button"
                      className="btn btn-outline"
                      style={{ minHeight: 36, fontSize: "0.74rem" }}
                      onClick={() => setBooked(false)}
                    >
                      Өөр цаг сонгох
                    </button>
                  </div>
                ) : (
                  <form onSubmit={handleBook} style={{ display: "grid", gap: "0.65rem" }}>
                    <div style={{ fontSize: "0.78rem", color: "var(--ink-secondary)" }}>
                      Салбар дээр ирж шуба, торгон кардиган тухтай өмсөж үзэх VIP цаг товлоорой:
                    </div>
                    <div className="chip-row">
                      <button
                        type="button"
                        className={`filter-chip ${branch === "global" ? "active" : ""}`}
                        onClick={() => setBranch("global")}
                      >
                        Global Mall 4F
                      </button>
                      <button
                        type="button"
                        className={`filter-chip ${branch === "sunday" ? "active" : ""}`}
                        onClick={() => setBranch("sunday")}
                      >
                        Sunday Plaza 7F
                      </button>
                    </div>
                    <input
                      className="field-input"
                      required
                      placeholder="Таны нэр"
                      value={guestName}
                      onChange={(e) => setGuestName(e.target.value)}
                    />
                    <input
                      className="field-input"
                      required
                      placeholder="Утасны дугаар"
                      value={guestPhone}
                      onChange={(e) => setGuestPhone(e.target.value)}
                    />
                    <select
                      className="field-select"
                      value={preferredTime}
                      onChange={(e) => setPreferredTime(e.target.value)}
                    >
                      <option>Өнөөдөр · 13:00</option>
                      <option>Өнөөдөр · 15:00</option>
                      <option>Өнөөдөр · 18:00</option>
                      <option>Маргааш · 12:00</option>
                      <option>Маргааш · 16:00</option>
                    </select>
                    <button type="submit" className="btn btn-ruby" style={{ minHeight: 40 }}>
                      <Sparkles size={15} />
                      VIP цаг захиалах
                    </button>
                  </form>
                )
              ) : null}

              {tab === "care" ? (
                <div style={{ display: "grid", gap: "0.65rem", fontSize: "0.77rem" }}>
                  <div
                    style={{
                      padding: "0.75rem",
                      borderRadius: "10px",
                      background: "var(--c-orchid-soft)",
                      border: "1px solid color-mix(in srgb, var(--c-orchid) 36%, transparent)",
                    }}
                  >
                    <strong style={{ display: "block", marginBottom: "0.3rem" }}>
                      Эмэгтэй хувцасны размерын баримжаа
                    </strong>
                    <div style={{ display: "grid", gap: "0.22rem", color: "var(--ink-secondary)" }}>
                      <span>• S (42–44): 45–54 кг · Цээж 84–88 см</span>
                      <span>• M (46): 55–63 кг · Цээж 89–94 см</span>
                      <span>• L (48): 64–72 кг · Цээж 95–100 см</span>
                      <span>• XL (50–52): 73–84 кг · Цээж 101–108 см</span>
                    </div>
                  </div>
                  <div
                    style={{
                      padding: "0.75rem",
                      borderRadius: "10px",
                      background: "var(--c-gold-soft)",
                      border: "1px solid var(--border-strong)",
                    }}
                  >
                    <strong style={{ display: "block", marginBottom: "0.3rem" }}>
                      Эко булган шуба & Япон торго арчилгаа
                    </strong>
                    <span style={{ color: "var(--ink-secondary)", lineHeight: 1.5 }}>
                      Халаагуураас хол сэрүүн өлгүүрт өлгөнө. Жилд 1 удаа мэргэжлийн хуурай
                      цэвэрлэгээнд өгөхөд өнгө, гялбаагаа олон жил хадгална.
                    </span>
                  </div>
                </div>
              ) : null}
            </div>
          </motion.aside>
        ) : null}
      </AnimatePresence>
    </>
  );
}
