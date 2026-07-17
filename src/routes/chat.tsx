import { createFileRoute } from "@tanstack/react-router";
import { ChatView } from "@/components/ChatView";

export const Route = createFileRoute("/chat")({
  head: () => ({ meta: [{ title: "AI Chat · Kryx AI" }] }),
  component: () => <ChatView />,
});
