import type { AppNotification, CalendarEvent, ChatThread, User } from "@zenith/shared"

import { chatThreads, events, notifications, plans } from "@/data/collaboration"
import { users } from "@/data/users"

export interface ThreadRow extends ChatThread {
  user: User
}

export async function listEvents(): Promise<CalendarEvent[]> {
  return events
}

export async function listThreads(): Promise<ThreadRow[]> {
  return chatThreads.map((t) => ({ ...t, user: users.find((u) => u.id === t.userId)! }))
}

export async function listNotifications(): Promise<AppNotification[]> {
  return notifications
}

export async function listPlans() {
  return plans
}
