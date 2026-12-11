export const STORE = {
  id: 7644,
  name: "ENJI WOMAN BOUTIQUE",
  shortName: "Enji",
  taglineMn:
    "Дур булаам дулаан гоёл — 17 жилийн туршлагатай Монгол дизайнерын ур ухаанаар урласан Эко булган шуба, Япон торгон кардиган ба эмэгтэйлэг хослолууд.",
  logo: "https://cdn.zochil.shop/74c0da97-b4b4-4f3a-a470-2c5829048f70.jpg",
  campaigns: [
    {
      id: "eco-fur",
      tag: "Luxury Eco Fur · Global Mall 4F",
      title: "17 жилийн туршлагатай Эко Булган Шуба",
      subtitle: "Монголын өвлийн эрс тэс уур амьсгал, эмэгтэй хүний биеийн хэлбэрт төгс тохирсон 117 загвар.",
      image: "https://cdn.zochil.shop/9893ce77-e077-4f37-9c2c-741c70ea2070.jpg",
      href: "/catalog?category=211043",
      accent: "#e8b966",
    },
    {
      id: "royal-heritage",
      tag: "Монгол Дизайнер · Шинэ цуглуулга",
      title: "Тансаг өнгө, эрхэмсэг дулаан гоёл",
      subtitle: "Сувдан цагаан, бадмаараг ягаан, шампань өнгийн хязгаарлагдмал тоотой загварууд.",
      image: "https://cdn.zochil.shop/d8e0f136-bc17-4247-9bf9-ea77b80e2c35.jpg",
      href: "/catalog?category=211043",
      accent: "#f25086",
    },
    {
      id: "silk-cardigan",
      tag: "Япон торго · Олон Look",
      title: "Япон торгоор урласан Кардиган ба Дан Дээл",
      subtitle: "Баяр ёслол болон өдөр тутмын гоёмсог дүр төрхөд тав тухтай, хөнгөн тансаг мэдрэмж.",
      image: "https://cdn.zochil.shop/430dc4b1-e7c4-473f-8a0a-8c186d51b74b.jpg",
      href: "/catalog?category=73301",
      accent: "#3fd1a6",
    },
    {
      id: "winter-gala",
      tag: "Sunday Plaza 7F · Өвлийн Гоёл",
      title: "Онцгой үдшийн өөртөө итгэлтэй дүр төрх",
      subtitle: "StorePay, Pocket Zero, Sono, LendPay зэрэг 8 апп-аар хувааж төлөх тав тухтай нөхцөл.",
      image: "https://cdn.zochil.shop/f5a251cc-8b44-4119-a0dd-1c983af0b271.jpg",
      href: "/catalog?category=244882",
      accent: "#c46eff",
    },
  ],
  phone: "7272-0007",
  phoneHref: "tel:+97672720007",
  phoneAlt: "7555-7077",
  phoneAltHref: "tel:+97675557077",
  email: "enjishuree1@gmail.com",
  branchMain: "ХУД Солонгос элчингийн баруун талд, GLOBAL MALL 4 давхар",
  branchSecond: "БЗД, Sunday Plaza 4 давхар 4104 & 7 давхар 700а-12",
  hours: "Өдөр бүр 10:00 – 20:00",
  website: "https://enjiwoman.mn",
  facebook: "https://www.facebook.com/EnjiWomanBoutique",
  instagram: "https://www.instagram.com/enji_woman_boutique/",
  installmentApps: [
    "StorePay",
    "Pocket Zero",
    "Sono",
    "LendPay",
    "MonPay",
    "Simple",
    "OmniPay",
    "Money-T",
  ],
  deliveryRule: "Улаанбаатар хотын бүх цэгт хүргэлттэй. 150,000₮-с дээш захиалга хүргэлт үнэгүй.",
  deliveryFee: 6000,
  freeDeliveryThreshold: 150000,
} as const;

export function formatMnt(amount: number): string {
  return `${Math.round(amount).toLocaleString("en-US")}₮`;
}

export function formatSplit(amount: number, parts = 4): string {
  return formatMnt(Math.ceil(amount / parts));
}

export function getDiscountPercent(price: number, salePrice: number | null): number | null {
  if (!salePrice || salePrice >= price) return null;
  return Math.round(((price - salePrice) / price) * 100);
}

export function getEffectivePrice(price: number, salePrice: number | null): number {
  return salePrice && salePrice < price ? salePrice : price;
}

export function getStockBadge(stock: number, hasInventory: boolean): {
  label: string;
  tone: "ok" | "low" | "out";
} {
  if (!hasInventory) return { label: "Бэлэн байгаа", tone: "ok" };
  if (stock <= 0) return { label: "Дууссан", tone: "out" };
  if (stock <= 5) return { label: `Цөөн · ${stock} ш`, tone: "low" };
  return { label: `Бэлэн · ${stock} ш`, tone: "ok" };
}
