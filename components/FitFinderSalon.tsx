"use client";

import { useMemo, useState } from "react";
import { CheckCircle2, Ruler, Sparkles } from "lucide-react";
import { getProductsByCategory } from "@/lib/catalog";
import { ProductCard } from "./ProductCard";

type FitPref = "fitted" | "comfort" | "oversize";

export function FitFinderSalon() {
  const [height, setHeight] = useState(164);
  const [weight, setWeight] = useState(58);
  const [pref, setPref] = useState<FitPref>("comfort");

  const recommendation = useMemo(() => {
    const score = weight + (height - 160) * 0.35 + (pref === "oversize" ? 6 : pref === "fitted" ? -4 : 0);
    if (score < 54) {
      return {
        size: "XS – S",
        note: "Таны нуруу, биеийн хэлбэрийг нарийн тодотгох S размер хамгийн цэвэрхэн сууна.",
      };
    }
    if (score < 64) {
      return {
        size: "M",
        note: "Өвлийн ноосон цамц дээр ч барихгүй, хөдөлгөөнд маш тухтай M размер тохирно.",
      };
    }
    if (score < 74) {
      return {
        size: "L",
        note: "Мөр болон ханцуйны хэсэгт тав тухтай, эрхэмсэг суулттай L размер сонгоорой.",
      };
    }
    return {
      size: "XL",
      note: "Чөлөөтэй, дулаахан бөгөөд биед эвтэйхэн XL размер хамгийн тохиромжтой.",
    };
  }, [height, weight, pref]);

  const curatedCoats = useMemo(() => {
    const coats = getProductsByCategory(211043, 8);
    const offset = pref === "oversize" ? 2 : pref === "fitted" ? 0 : 1;
    return coats.slice(offset, offset + 4);
  }, [pref]);

  return (
    <section id="fit-finder" className="section-block salon-dark" aria-labelledby="fit-heading">
      <div className="container">
        <div className="section-head">
          <div>
            <span className="eyebrow" style={{ color: "var(--c-gold-bright)" }}>
              Тав тухтай сонголт · 10 секундын хэмжээ тооцоолуур
            </span>
            <h2 id="fit-heading" className="section-title">
              Миний биед төгс таарах хэмжээг олох
            </h2>
          </div>
          <p style={{ margin: 0, maxWidth: "46ch", fontSize: "0.88rem", color: "var(--ink-light-muted)" }}>
            Онлайнаар шуба, хослол сонгохдоо размер эргэлзэх шаардлагагүй — өндөр, жингээ
            тохируулаад өөрт яг таарах хэмжээгээ шууд хараарай.
          </p>
        </div>

        <div className="fit-grid">
          <div className="fit-panel">
            <div>
              <div style={{ display: "flex", justifyContent: "space-between", fontSize: "0.84rem", marginBottom: "0.35rem" }}>
                <span>Өндөр</span>
                <strong style={{ color: "var(--c-gold-bright)" }}>{height} см</strong>
              </div>
              <input
                type="range"
                min={148}
                max={182}
                value={height}
                onChange={(e) => setHeight(Number(e.target.value))}
                className="fit-range"
              />
            </div>

            <div>
              <div style={{ display: "flex", justifyContent: "space-between", fontSize: "0.84rem", marginBottom: "0.35rem" }}>
                <span>Жин</span>
                <strong style={{ color: "var(--c-gold-bright)" }}>{weight} кг</strong>
              </div>
              <input
                type="range"
                min={42}
                max={95}
                value={weight}
                onChange={(e) => setWeight(Number(e.target.value))}
                className="fit-range"
              />
            </div>

            <div>
              <span style={{ display: "block", fontSize: "0.82rem", marginBottom: "0.5rem" }}>
                Дуртай өмсөлт:
              </span>
              <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: "0.5rem" }}>
                {[
                  { id: "fitted" as const, label: "Бие барьсан" },
                  { id: "comfort" as const, label: "Тухтай" },
                  { id: "oversize" as const, label: "Чөлөөт" },
                ].map((opt) => (
                  <button
                    key={opt.id}
                    type="button"
                    onClick={() => setPref(opt.id)}
                    className={pref === opt.id ? "btn btn-gold" : "btn btn-glass-light"}
                    style={{ minHeight: "38px", padding: "0.35rem 0.5rem", fontSize: "0.74rem" }}
                  >
                    {opt.label}
                  </button>
                ))}
              </div>
            </div>

            <div
              style={{
                padding: "1.1rem",
                borderRadius: "12px",
                background: "linear-gradient(135deg, rgba(238, 194, 114, 0.16), rgba(204, 34, 93, 0.16))",
                border: "1px solid var(--c-gold-bright)",
                display: "grid",
                gap: "0.35rem",
              }}
            >
              <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
                <span style={{ display: "inline-flex", alignItems: "center", gap: "0.4rem", fontSize: "0.74rem", fontWeight: 700, color: "var(--c-gold-bright)" }}>
                  <Ruler size={14} /> САНАЛ БОЛГОХ РАЗМЕР
                </span>
                <strong className="serif-font" style={{ fontSize: "1.65rem", color: "#ffffff" }}>
                  {recommendation.size}
                </strong>
              </div>
              <p style={{ margin: 0, fontSize: "0.82rem", color: "var(--ink-light-muted)" }}>
                <CheckCircle2 size={13} color="#64e0b1" style={{ display: "inline", verticalAlign: "-2px" }} />{" "}
                {recommendation.note}
              </p>
            </div>
          </div>

          <div>
            <div style={{ display: "flex", alignItems: "center", gap: "0.45rem", marginBottom: "0.95rem", fontSize: "0.82rem", color: "var(--c-gold-bright)", fontWeight: 700 }}>
              <Sparkles size={15} /> {recommendation.size} размерт төгс зохицох Enji Шуба загварууд
            </div>
            <div
              className="product-grid"
              style={{ gridTemplateColumns: "repeat(2, minmax(0, 1fr))", color: "var(--ink-primary)" }}
            >
              {curatedCoats.map((p) => (
                <ProductCard key={p.id} product={p} />
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
