import { createFileRoute } from "@tanstack/react-router";
import { ChatView } from "@/components/ChatView";
import history from "@/data/mock/history.json";

export const Route = createFileRoute("/chat/$id")({
  head: () => ({ meta: [{ title: "Chat · Kryx AI" }] }),
  component: ChatRestored,
});

function ChatRestored() {
  const { id } = Route.useParams();
  const session = history.find((h) => h.id === id);
  return <ChatView restoredTitle={session?.title} />;
}
