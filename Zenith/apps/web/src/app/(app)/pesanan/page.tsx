import { OrderList } from "@/components/orders/OrderList"
import { listOrders } from "@/services/orders"

export const metadata = { title: "Pesanan" }

export default async function PesananPage() {
  return <OrderList orders={await listOrders()} />
}
