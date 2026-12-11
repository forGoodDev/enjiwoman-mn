import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { PRODUCTS, getProductById, getRelatedProducts } from "@/lib/catalog";
import { STORE, formatMnt, getEffectivePrice } from "@/lib/store";
import { ProductDetailView } from "@/components/ProductDetailView";

export function generateStaticParams() {
  return PRODUCTS.map((p) => ({ id: String(p.id) }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ id: string }>;
}): Promise<Metadata> {
  const { id } = await params;
  const product = getProductById(Number(id));
  if (!product) {
    return { title: `Бүтээгдэхүүн олдсонгүй — ${STORE.name}` };
  }
  const price = formatMnt(getEffectivePrice(product.price, product.salePrice));
  return {
    title: `${product.name} (${price}) — ${STORE.name}`,
    description: product.shortDescription || STORE.taglineMn,
  };
}

export default async function ProductDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const product = getProductById(Number(id));
  if (!product) {
    notFound();
  }
  const related = getRelatedProducts(product, 4);
  return <ProductDetailView product={product} related={related} />;
}
