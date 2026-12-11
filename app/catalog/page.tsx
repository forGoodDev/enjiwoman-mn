import { Suspense } from "react";
import type { Metadata } from "next";
import { CatalogView } from "@/components/CatalogView";
import { STORE } from "@/lib/store";

export const metadata: Metadata = {
  title: `Бүх цуглуулга — ${STORE.name}`,
  description:
    "Эко булган шуба, Япон торгон кардиган, дан дээл, эмэгтэй хослол болон гутлын бүх бэлэн загварууд.",
};

export default function CatalogPage() {
  return (
    <Suspense
      fallback={
        <section className="section-block">
          <div className="container">
            <p style={{ color: "var(--ink-secondary)" }}>Цуглуулгыг ачаалж байна...</p>
          </div>
        </section>
      }
    >
      <CatalogView />
    </Suspense>
  );
}
