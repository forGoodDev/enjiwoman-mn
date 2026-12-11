import type { Metadata } from "next";
import { Cormorant_Garamond, Manrope } from "next/font/google";
import "./globals.css";
import { STORE } from "@/lib/store";
import { StoreProvider } from "@/context/StoreContext";
import { ScrollBar } from "@/components/ScrollBar";
import { SiteHeader } from "@/components/SiteHeader";
import { SiteFooter } from "@/components/SiteFooter";
import { CartDrawer } from "@/components/CartDrawer";
import { QuickViewModal } from "@/components/QuickViewModal";
import { DemoCheckoutModal } from "@/components/DemoCheckoutModal";
import { BoutiqueConcierge } from "@/components/BoutiqueConcierge";

const cormorant = Cormorant_Garamond({
  subsets: ["latin", "cyrillic"],
  weight: ["500", "600", "700"],
  variable: "--font-cormorant",
  display: "swap",
});

const manrope = Manrope({
  subsets: ["latin", "cyrillic"],
  weight: ["400", "500", "600", "700", "800"],
  variable: "--font-manrope",
  display: "swap",
});

export const metadata: Metadata = {
  title: `${STORE.name} — Дур булаам дулаан гоёл`,
  description: STORE.taglineMn,
};

const THEME_INIT_SCRIPT = `
(function(){
  try {
    var saved = localStorage.getItem('enjiwoman-theme');
    var theme = (saved === 'day' || saved === 'night')
      ? saved
      : (new Date().getHours() >= 6 && new Date().getHours() < 19 ? 'day' : 'night');
    document.documentElement.dataset.theme = theme;
  } catch (e) {}
})();
`;

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="mn"
      className={`${cormorant.variable} ${manrope.variable}`}
      suppressHydrationWarning
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: THEME_INIT_SCRIPT }} />
      </head>
      <body>
        <StoreProvider>
          <ScrollBar />
          <SiteHeader />
          <main>{children}</main>
          <SiteFooter />
          <CartDrawer />
          <QuickViewModal />
          <DemoCheckoutModal />
          <BoutiqueConcierge />
        </StoreProvider>
      </body>
    </html>
  );
}
