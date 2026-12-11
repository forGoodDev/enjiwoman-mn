"use client";

import { useState, type MouseEvent } from "react";
import Image from "next/image";
import Link from "next/link";
import { AnimatePresence, motion, useMotionValue, useSpring } from "framer-motion";
import { ArrowRight, Calendar, Ruler, Sparkles } from "lucide-react";
import { STORE } from "@/lib/store";
import { CATALOG_STATS } from "@/lib/catalog";
import { useStore } from "@/context/StoreContext";

export function RoyalHero3D() {
  const { setConciergeOpen } = useStore();
  const [idx, setIdx] = useState(0);
  const current = STORE.campaigns[idx];

  const rawRx = useMotionValue(0);
  const rawRy = useMotionValue(0);
  const rx = useSpring(rawRx, { stiffness: 120, damping: 20 });
  const ry = useSpring(rawRy, { stiffness: 120, damping: 20 });

  const onMove = (e: MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width;
    const py = (e.clientY - rect.top) / rect.height;
    rawRx.set((0.5 - py) * 4);
    rawRy.set((px - 0.5) * 5.5);
  };

  const onLeave = () => {
    rawRx.set(0);
    rawRy.set(0);
  };

  return (
    <section className="hero-couture">
      <div className="container">
        <div
          className="hero-stage-perspective"
          onMouseMove={onMove}
          onMouseLeave={onLeave}
        >
          <motion.div
            className="hero-gilded-frame"
            style={{ rotateX: rx, rotateY: ry }}
          >
            <div className="hero-campaign-box">
              <AnimatePresence mode="wait">
                <motion.div
                  key={current.id}
                  initial={{ opacity: 0, scale: 1.02 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.99 }}
                  transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
                  style={{ position: "relative", width: "100%", height: "100%" }}
                >
                  <Image
                    src={current.image}
                    alt={current.title}
                    fill
                    priority
                    sizes="(max-width: 1320px) 100vw, 1280px"
                    style={{ objectFit: "cover", objectPosition: "center top" }}
                  />
                </motion.div>
              </AnimatePresence>
            </div>

            <div className="hero-chapter-bar" role="tablist" aria-label="Цуглуулгын кампанит зураг">
              {STORE.campaigns.map((camp, i) => (
                <button
                  key={camp.id}
                  type="button"
                  role="tab"
                  aria-selected={i === idx}
                  className={`chapter-pill${i === idx ? " active" : ""}`}
                  onClick={() => setIdx(i)}
                >
                  <div style={{ display: "flex", alignItems: "center", gap: "0.4rem", marginBottom: "0.18rem" }}>
                    <span style={{ width: "8px", height: "8px", borderRadius: "50%", background: camp.accent }} />
                    <small style={{ fontSize: "0.66rem", letterSpacing: "0.1em", textTransform: "uppercase", color: "var(--c-gold-bright)" }}>
                      0{i + 1} · {camp.tag.split("·")[0].trim()}
                    </small>
                  </div>
                  <strong style={{ display: "block", fontSize: "0.78rem", lineHeight: 1.25 }}>
                    {camp.title}
                  </strong>
                </button>
              ))}
            </div>
          </motion.div>
        </div>

        <div className="hero-bottom-dock">
          <div>
            <span className="eyebrow" style={{ color: "var(--c-gold-bright)" }}>
              Дур булаам дулаан гоёл · 17 жилийн туршлага
            </span>
            <h1 className="hero-headline">
              {current.title} — <span className="royal-foil">Enji Brand</span>
            </h1>
            <p style={{ margin: 0, fontSize: "0.88rem", color: "var(--ink-light-muted)", maxWidth: "56ch" }}>
              {current.subtitle}
            </p>
          </div>

          <div style={{ display: "flex", flexDirection: "column", gap: "0.85rem", alignItems: "flex-start" }}>
            <div style={{ display: "flex", flexWrap: "wrap", gap: "0.6rem" }}>
              <Link href={current.href} className="btn btn-gold">
                Цуглуулга үзэх <ArrowRight size={15} />
              </Link>
              <a href="#fit-finder" className="btn btn-ruby">
                <Ruler size={15} /> Миний хэмжээг олох
              </a>
              <button
                type="button"
                className="btn btn-glass-light"
                onClick={() => setConciergeOpen(true)}
              >
                <Calendar size={14} /> Өмсөж үзэх цаг
              </button>
            </div>

            <div style={{ display: "flex", flexWrap: "wrap", gap: "0.5rem 1rem", fontSize: "0.74rem", color: "var(--ink-light-muted)" }}>
              <span>
                <Sparkles size={12} color="var(--c-gold-bright)" style={{ display: "inline", verticalAlign: "-1px" }} />{" "}
                <strong style={{ color: "var(--c-gold-bright)" }}>{CATALOG_STATS.inStockProducts}</strong> бэлэн загвар
              </span>
              <span>· 8 апп-аар 0% хувааж төлөх</span>
              <span>· УБ бүх цэгт хүргэлттэй</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
