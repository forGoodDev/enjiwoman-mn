import Image from "next/image";
import Link from "next/link";
import { Clock, ExternalLink, Mail, MapPin, Phone } from "lucide-react";
import { CATALOG_STATS, CATEGORIES } from "@/lib/catalog";
import { STORE } from "@/lib/store";

export function SiteFooter() {
  const topCats = CATEGORIES.slice(0, 6);

  return (
    <footer className="site-footer">
      <div className="container">
        <div className="footer-grid">
          {/* Brand Column */}
          <div>
            <Link href="/" className="brand-lockup" style={{ marginBottom: "0.85rem" }}>
              <span className="brand-crest">
                <Image
                  src={STORE.logo}
                  alt={STORE.name}
                  width={44}
                  height={44}
                  style={{ width: "100%", height: "100%", objectFit: "cover" }}
                />
              </span>
              <span className="brand-words">
                <strong>ENJI WOMAN</strong>
                <span>17 Жилийн Монгол Дизайнер</span>
              </span>
            </Link>
            <p
              style={{
                margin: "0 0 0.9rem",
                fontSize: "0.83rem",
                color: "var(--ink-light-muted)",
                lineHeight: 1.6,
              }}
            >
              {STORE.taglineMn}
            </p>
            <div style={{ display: "flex", flexWrap: "wrap", gap: "0.4rem" }}>
              {STORE.installmentApps.map((app) => (
                <span
                  key={app}
                  style={{
                    fontSize: "0.68rem",
                    fontWeight: 700,
                    padding: "0.22rem 0.58rem",
                    borderRadius: "999px",
                    border: "1px solid var(--border-salon)",
                    color: "var(--c-gold-bright)",
                    background: "rgba(255,255,255,0.05)",
                  }}
                >
                  {app}
                </span>
              ))}
            </div>
          </div>

          {/* Categories */}
          <div>
            <h3 className="footer-title">Цуглуулгууд</h3>
            <ul className="footer-list">
              <li>
                <Link href="/catalog">Бүх бүтээгдэхүүн ({CATALOG_STATS.totalProducts})</Link>
              </li>
              {topCats.map((cat) => (
                <li key={cat.id}>
                  <Link href={`/catalog?category=${cat.id}`}>
                    {cat.name} ({cat.count})
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Branches */}
          <div>
            <h3 className="footer-title">Салбар дэлгүүрүүд</h3>
            <ul className="footer-list">
              <li style={{ display: "flex", gap: "0.45rem", alignItems: "flex-start" }}>
                <MapPin size={15} style={{ color: "var(--c-gold-bright)", marginTop: 3, flexShrink: 0 }} />
                <span>
                  <strong style={{ color: "var(--ink-light)" }}>Төв салбар:</strong> {STORE.branchMain}
                </span>
              </li>
              <li style={{ display: "flex", gap: "0.45rem", alignItems: "flex-start" }}>
                <MapPin size={15} style={{ color: "var(--c-ruby)", marginTop: 3, flexShrink: 0 }} />
                <span>
                  <strong style={{ color: "var(--ink-light)" }}>Салбар 2:</strong> {STORE.branchSecond}
                </span>
              </li>
              <li style={{ display: "flex", gap: "0.45rem", alignItems: "center" }}>
                <Clock size={15} style={{ color: "var(--c-jade)", flexShrink: 0 }} />
                <span>{STORE.hours}</span>
              </li>
            </ul>
          </div>

          {/* Contact & Social */}
          <div>
            <h3 className="footer-title">Холбоо барих</h3>
            <ul className="footer-list">
              <li>
                <a href={STORE.phoneHref} style={{ display: "inline-flex", alignItems: "center", gap: "0.45rem" }}>
                  <Phone size={14} style={{ color: "var(--c-gold-bright)" }} />
                  {STORE.phone}
                </a>
              </li>
              <li>
                <a href={STORE.phoneAltHref} style={{ display: "inline-flex", alignItems: "center", gap: "0.45rem" }}>
                  <Phone size={14} style={{ color: "var(--c-gold-bright)" }} />
                  {STORE.phoneAlt}
                </a>
              </li>
              <li>
                <a href={`mailto:${STORE.email}`} style={{ display: "inline-flex", alignItems: "center", gap: "0.45rem" }}>
                  <Mail size={14} style={{ color: "var(--c-gold-bright)" }} />
                  {STORE.email}
                </a>
              </li>
              <li style={{ display: "flex", gap: "0.65rem", marginTop: "0.35rem" }}>
                <a
                  href={STORE.instagram}
                  target="_blank"
                  rel="noreferrer"
                  style={{
                    display: "inline-flex",
                    alignItems: "center",
                    gap: "0.3rem",
                    padding: "0.3rem 0.7rem",
                    borderRadius: "999px",
                    border: "1px solid var(--border-salon)",
                    fontSize: "0.74rem",
                  }}
                >
                  Instagram <ExternalLink size={12} />
                </a>
                <a
                  href={STORE.facebook}
                  target="_blank"
                  rel="noreferrer"
                  style={{
                    display: "inline-flex",
                    alignItems: "center",
                    gap: "0.3rem",
                    padding: "0.3rem 0.7rem",
                    borderRadius: "999px",
                    border: "1px solid var(--border-salon)",
                    fontSize: "0.74rem",
                  }}
                >
                  Facebook <ExternalLink size={12} />
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="footer-bottom">
          <span>© {new Date().getFullYear()} {STORE.name}. Бүх эрх хуулиар хамгаалагдсан.</span>
          <span>Улаанбаатар хотын бүх цэгт хүргэлттэй · 150,000₮-с дээш үнэгүй</span>
        </div>
      </div>
    </footer>
  );
}
