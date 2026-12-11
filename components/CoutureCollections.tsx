import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { getProductById } from "@/lib/catalog";

const PILLARS = [
  {
    tone: "gold",
    tag: "117 загвар · Өвлийн дулаан гоёл",
    title: "Enji Эко Булган Шуба",
    desc: "Монголын өвөл болон эмэгтэй хүний биеийн хэлбэрт тусгайлан урласан дулаан шубанууд.",
    href: "/catalog?category=211043",
    productId: 551155,
    accent: "var(--c-gold)",
  },
  {
    tone: "jade",
    tag: "Япон торго · Баяр ёслол",
    title: "Дан Дээл & Торгон Кардиган",
    desc: "Япон тансаг торгоор урласан эмэгтэйлэг дээлэн платье, кардиган, монгол цамц.",
    href: "/catalog?category=73301",
    productId: 499173,
    accent: "var(--c-jade)",
  },
  {
    tone: "orchid",
    tag: "Оффис & Өдөр тутам",
    title: "Эмэгтэй Хослол & Пиджак",
    desc: "Өдөр тутмын ажил хэрэгч, чөлөөт дэгжин хослол ба пиджак цуглуулга.",
    href: "/catalog?category=94642",
    productId: 461156,
    accent: "var(--c-orchid)",
  },
  {
    tone: "ruby",
    tag: "51 загвар · Размер 36–39",
    title: "Лакан Түрийт, Ботинк & Туфль",
    desc: "Хөлд тухтай, чанартай гоёлын болон өвлийн дулаан гуталнууд.",
    href: "/catalog?category=244882",
    productId: 706256,
    accent: "var(--c-ruby)",
  },
];

export function CoutureCollections() {
  return (
    <section className="section-block alt" aria-labelledby="collections-heading">
      <div className="container">
        <div className="section-head">
          <div>
            <span className="eyebrow">Signature Collections · 13 Ангилал</span>
            <h2 id="collections-heading" className="section-title">
              Хэв маягаа сонгох
            </h2>
          </div>
          <Link href="/catalog" className="btn btn-outline">
            Бүх 308 загвар <ArrowUpRight size={15} />
          </Link>
        </div>

        <div className="collection-bento">
          {PILLARS.map((item) => {
            const p = getProductById(item.productId);
            return (
              <Link key={item.title} href={item.href} className={`couture-card ${item.tone}`}>
                <div className="couture-thumb">
                  {p && (
                    <Image
                      src={p.images[0]}
                      alt={item.title}
                      fill
                      sizes="(max-width: 560px) 90vw, 24vw"
                      style={{ objectFit: "cover", objectPosition: "center top" }}
                    />
                  )}
                </div>
                <small style={{ fontSize: "0.68rem", fontWeight: 800, letterSpacing: "0.08em", textTransform: "uppercase", color: item.accent }}>
                  {item.tag}
                </small>
                <h3 className="serif-font" style={{ fontSize: "1.28rem", fontWeight: 700, margin: "0.25rem 0 0.3rem" }}>
                  {item.title}
                </h3>
                <p style={{ margin: 0, fontSize: "0.8rem", color: "var(--ink-secondary)", lineHeight: 1.48 }}>
                  {item.desc}
                </p>
                <span style={{ display: "inline-flex", alignItems: "center", gap: "0.3rem", marginTop: "0.75rem", fontSize: "0.76rem", fontWeight: 800, color: item.accent }}>
                  Цуглуулга нээх <ArrowUpRight size={14} />
                </span>
              </Link>
            );
          })}
        </div>
      </div>
    </section>
  );
}
