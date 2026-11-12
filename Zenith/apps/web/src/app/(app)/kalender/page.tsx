import { CalendarView } from "@/components/calendar/CalendarView"
import { listEvents } from "@/services/collaboration"

export const metadata = { title: "Kalender" }

export default async function KalenderPage() {
  return <CalendarView events={await listEvents()} />
}
