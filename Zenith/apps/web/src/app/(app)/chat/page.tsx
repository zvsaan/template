import { ChatView } from "@/components/chat/ChatView"
import { listThreads } from "@/services/collaboration"

export const metadata = { title: "Chat" }

export default async function ChatPage() {
  return <ChatView threads={await listThreads()} />
}
