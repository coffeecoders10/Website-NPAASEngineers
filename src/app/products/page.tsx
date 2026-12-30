import type { Metadata } from "next";
import ProductLibrary from "@/components/products/ProductLibrary";

export const metadata: Metadata = { title: "Products | NPAAS Engineers" };

export default function ProductsPage() {
  return <ProductLibrary />;
}
