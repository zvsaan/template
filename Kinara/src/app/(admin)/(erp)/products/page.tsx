import type { Metadata } from "next";
import PageBreadcrumb from "@/components/common/PageBreadCrumb";
import ProductList from "@/components/products/ProductList";

export const metadata: Metadata = { title: "Produk" };

export default function Page() {
  return (
    <div>
      <PageBreadcrumb pageTitle="Produk" />
      <ProductList />
    </div>
  );
}
