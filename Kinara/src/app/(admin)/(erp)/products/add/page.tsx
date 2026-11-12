import type { Metadata } from "next";
import PageBreadcrumb from "@/components/common/PageBreadCrumb";
import ProductForm from "@/components/products/ProductForm";

export const metadata: Metadata = { title: "Tambah Produk" };

export default function Page() {
  return (
    <div>
      <PageBreadcrumb pageTitle="Tambah Produk" />
      <ProductForm />
    </div>
  );
}
