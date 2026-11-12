import { InvoiceView } from "@/components/orders/InvoiceView"
import { listOrders } from "@/services/orders"

export const metadata = { title: "Invoice" }

export default async function InvoicePage({ searchParams }: { searchParams: Promise<{ nomor?: string }> }) {
  const [{ nomor }, orders] = await Promise.all([searchParams, listOrders()])
  const tersedia = orders.filter((o) => o.status !== "Dibatalkan")
  return <InvoiceView orders={tersedia} initialNomor={nomor ?? tersedia[0]?.nomor} />
}
