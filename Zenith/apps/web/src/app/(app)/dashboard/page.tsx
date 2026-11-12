import { DashboardView } from "@/components/dashboard/DashboardView"
import { listNotifications } from "@/services/collaboration"
import { getDashboardSummary } from "@/services/dashboard"
import { listOrders } from "@/services/orders"
import { listProjects } from "@/services/projects"

export const metadata = { title: "Dashboard" }

export default async function DashboardPage() {
  const [summary, orders, projects, notifications] = await Promise.all([
    getDashboardSummary(),
    listOrders(),
    listProjects(),
    listNotifications(),
  ])

  return (
    <DashboardView
      summary={summary}
      recentOrders={orders.slice(0, 6)}
      activeProjects={projects.filter((p) => p.status === "Berjalan")}
      notifications={notifications}
    />
  )
}
