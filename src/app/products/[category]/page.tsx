import type { Metadata } from "next";
import { notFound } from "next/navigation";
import ProductLibrary from "@/components/products/ProductLibrary";
import { categories, getCategory } from "@/data/products";

type Props = { params: Promise<{ category: string }> };

export function generateStaticParams() {
  return categories.map((c) => ({ category: c.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const category = getCategory((await params).category);
  return { title: category ? `${category.name} | NPAAS Engineers` : "Products | NPAAS Engineers" };
}

export default async function CategoryPage({ params }: Props) {
  const { category } = await params;
  if (!getCategory(category)) notFound();
  return <ProductLibrary key={category} category={category} />;
}
