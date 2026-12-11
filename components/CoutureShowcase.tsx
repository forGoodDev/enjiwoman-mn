"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { CATALOG_STATS, PRODUCTS } from "@/lib/catalog";
import { ProductCard } from "./ProductCard";

const TABS = [
  { id: "shuba", label: "Enji -Шуба (117)" },
  { id: "suits", label: "Хослол & Пиджак" },
  { id: "shoes", label: "Гутал & Ботинк (51)" },
  { id: "silk", label: "Дан дээл & Торгон" },
  { id: "shirts", label: "Срочка & Ноосон" },
  { id: "sale", label: `Хямдрал (${CATALOG_STATS.onSaleProducts})` },
];

export function CoutureShowcase() {
  const [tab, setTab] = useState("shuba");

  const items = useMemo(() => {
    if (tab === "shuba") return PRODUCTS.filter((p) => p.inStock && p.categoryIds.includes(211043)).slice(0, 8);
    if (tab === "suits") {
      return PRODUCTS.filter(
        (p) => p.inStock && (p.categoryIds.includes(94642) || p.categoryIds.includes(90314)),
      ).slice(0, 8);
    }
    if (tab === "shoes") return PRODUCTS.filter((p) => p.inStock && p.categoryIds.includes(244882)).slice(0, 8);
    if (tab === "silk") {
      return PRODUCTS.filter(
        (p) => p.inStock && (p.categoryIds.includes(73301) || p.categoryIds.includes(51495)),
      ).slice(0, 8);
    }
    if (tab === "shirts") {
      return PRODUCTS.filter(
        (p) => p.inStock && (p.categoryIds.includes(45588) || p.categoryIds.includes(141264)),
      ).slice(0, 8);
    }
    return PRODUCTS.filter((p) => p.inStock && p.salePrice !== null).slice(0, 8);
  }, [tab]);

  return (
    <section className="section-block" aria-labelledby="couture-heading">
      <div className="container">
        <div className="section-head">
          <div>
            <span className="eyebrow">Enji Woman · Шилдэг сонголт</span>
            <h2 id="couture-heading" className="section-title">
              Улирлын онцлох загварууд
            </h2>
          </div>
          <Link href="/catalog" className="btn btn-salon">
            Бүх {CATALOG_STATS.totalProducts} загвар <ArrowRight size={15} />
          </Link>
        </div>

        <div className="morph-tab-row" role="tablist" aria-label="Хувцасны ангилал">
          {TABS.map((t) => {
            const active = tab === t.id;
            return (
              <button
                key={t.id}
                type="button"
                role="tab"
                aria-selected={active}
                className={`morph-tab-btn${active ? " active" : ""}`}
                onClick={() => setTab(t.id)}
              >
                {active && (
                  <motion.span
                    layoutId="enji-active-pill"
                    className="morph-tab-pill"
                    transition={{ type: "spring", stiffness: 360, damping: 30 }}
                  />
                )}
                {t.label}
              </button>
            );
          })}
        </div>

        <AnimatePresence mode="wait">
          <motion.div
            key={tab}
            className="product-grid"
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.24 }}
          >
            {items.map((p) => (
              <ProductCard key={p.id} product={p} />
            ))}
          </motion.div>
        </AnimatePresence>
      </div>
    </section>
  );
}
