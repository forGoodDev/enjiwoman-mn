"use client";

import { useState, type FormEvent } from "react";
import { CheckCircle2, Clock, CreditCard, MapPin, Phone, Sparkles } from "lucide-react";
import { STORE } from "@/lib/store";

export function SalonTrustBand() {
  const [contact, setContact] = useState("");
  const [joined, setJoined] = useState(false);

  const join = (e: FormEvent) => {
    e.preventDefault();
    if (contact.trim()) setJoined(true);
  };

  return (
    <section className="section-block alt" aria-labelledby="salon-heading">
      <div className="container">
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))",
            gap: "1.5rem",
          }}
        >
          <div
            style={{
              padding: "1.65rem",
              borderRadius: "var(--radius-md)",
              background: "var(--bg-surface)",
              border: "1.5px solid var(--border-strong)",
              display: "grid",
              gap: "0.95rem",
            }}
          >
            <div>
              <span className="eyebrow">Салбар дэлгүүрүүд &amp; Хувааж төлөх</span>
              <h2 id="salon-heading" className="section-title" style={{ fontSize: "1.65rem" }}>
                Хүрэлцэн ирж өмсөж үзэхэд таатай орчин
              </h2>
            </div>

            <div style={{ display: "grid", gap: "0.65rem", fontSize: "0.86rem", color: "var(--ink-secondary)" }}>
              <div style={{ display: "flex", gap: "0.55rem" }}>
                <MapPin size={17} color="var(--c-ruby)" style={{ flexShrink: 0, marginTop: "2px" }} />
                <span><strong>Төв салбар:</strong> {STORE.branchMain}</span>
              </div>
              <div style={{ display: "flex", gap: "0.55rem" }}>
                <MapPin size={17} color="var(--c-orchid)" style={{ flexShrink: 0, marginTop: "2px" }} />
                <span><strong>Салбар 2:</strong> {STORE.branchSecond}</span>
              </div>
              <div style={{ display: "flex", gap: "0.55rem" }}>
                <Clock size={17} color="var(--c-gold)" style={{ flexShrink: 0, marginTop: "2px" }} />
                <span>{STORE.hours} · Утас: <a href={STORE.phoneHref}><strong>{STORE.phone}</strong></a>, <a href={STORE.phoneAltHref}><strong>{STORE.phoneAlt}</strong></a></span>
              </div>
              <div style={{ display: "flex", gap: "0.55rem" }}>
                <CreditCard size={17} color="var(--c-jade)" style={{ flexShrink: 0, marginTop: "2px" }} />
                <span>8 зээлийн апп-аар хувааж төлөх боломжтой:</span>
              </div>
            </div>

            <div style={{ display: "flex", flexWrap: "wrap", gap: "0.4rem" }}>
              {STORE.installmentApps.map((app) => (
                <span key={app} className="tag-pill gold">
                  {app}
                </span>
              ))}
            </div>
          </div>

          <div
            style={{
              padding: "1.65rem",
              borderRadius: "var(--radius-md)",
              background: "linear-gradient(145deg, #271022 0%, #190c16 100%)",
              color: "var(--ink-light)",
              border: "1.5px solid var(--border-salon)",
              display: "flex",
              flexDirection: "column",
              justifyContent: "space-between",
              gap: "1.1rem",
            }}
          >
            <div>
              <span className="eyebrow" style={{ color: "var(--c-gold-bright)" }}>
                ENJI VIP Club · Эрхэмсэг бүсгүйчүүдийн клуб
              </span>
              <h3 className="section-title" style={{ fontSize: "1.65rem" }}>
                Шинэ цуглуулгын урилга ба 5% VIP оноо
              </h3>
              <p style={{ margin: "0.6rem 0 0", fontSize: "0.88rem", color: "var(--ink-light-muted)" }}>
                Хязгаарлагдмал тоотой Эко булган шуба болон Япон торгон шинэ загваруудыг
                хамгийн түрүүнд захиалж, анхны худалдан авалтдаа тусгай эрх эдлээрэй.
              </p>
            </div>

            {joined ? (
              <div style={{ padding: "1rem", borderRadius: "10px", background: "rgba(238, 194, 114, 0.16)", border: "1px solid var(--c-gold-bright)", fontSize: "0.86rem" }}>
                <strong style={{ display: "flex", alignItems: "center", gap: "0.4rem", color: "var(--c-gold-bright)" }}>
                  <CheckCircle2 size={17} /> ENJI VIP бүртгэл амжилттай!
                </strong>
                <span>{contact} — Анхны эрхийн код: <strong>ENJI10</strong></span>
              </div>
            ) : (
              <form onSubmit={join} style={{ display: "flex", flexWrap: "wrap", gap: "0.6rem" }}>
                <input
                  required
                  className="field-input"
                  style={{ flex: "1 1 200px", background: "rgba(255,255,255,0.08)", borderColor: "var(--border-salon)", color: "var(--ink-light)" }}
                  placeholder="Утасны дугаар эсвэл имэйл..."
                  value={contact}
                  onChange={(e) => setContact(e.target.value)}
                />
                <button type="submit" className="btn btn-gold">
                  <Sparkles size={15} /> Нэгдэх
                </button>
              </form>
            )}

            <div style={{ display: "flex", alignItems: "center", gap: "0.5rem", fontSize: "0.76rem", color: "var(--ink-light-muted)" }}>
              <Phone size={13} color="var(--c-gold-bright)" /> Шууд зөвлөгөө: {STORE.phone} · {STORE.phoneAlt}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
