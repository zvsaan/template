import { PricingView } from "@/components/pricing/PricingView"
import { listPlans } from "@/services/collaboration"

export const metadata = { title: "Harga" }

export default async function HargaPage() {
  return <PricingView plans={await listPlans()} />
}
