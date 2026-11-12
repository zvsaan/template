import type { Metadata } from "next";
import { notFound } from "next/navigation";
import PageBreadcrumb from "@/components/common/PageBreadCrumb";
import InvoiceDetail from "@/components/invoice/InvoiceDetail";
import { pesanan, pesananByInvoice } from "@/data/orders";

type Props = { params: Promise<{ nomor: string }> };

export function generateStaticParams() {
  return pesanan.map((p) => ({ nomor: p.invoice.nomor }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { nomor } = await params;
  return { title: `Invoice ${nomor}` };
}

export default async function Page({ params }: Props) {
  const { nomor } = await params;
  const data = pesananByInvoice(nomor);
  if (!data) notFound();

  return (
    <div>
      <div className="print:hidden">
        <PageBreadcrumb pageTitle={`Invoice ${nomor}`} />
      </div>
      <InvoiceDetail pesanan={data} />
    </div>
  );
}
