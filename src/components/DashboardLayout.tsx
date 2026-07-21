import { Outlet, useRouterState } from "@tanstack/react-router";
import { Sidebar } from "./Sidebar";

export function DashboardLayout() {
  const pathname = useRouterState({ select: (s) => s.location.pathname });
  // Login page has its own layout — no sidebar
  if (pathname === "/login") return <Outlet />;

  return (
    <div className="flex min-h-screen w-full">
      <Sidebar />
      <main className="flex-1 min-w-0">
        <Outlet />
      </main>
    </div>
  );
}
