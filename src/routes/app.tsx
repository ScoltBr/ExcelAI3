import { Outlet, createFileRoute } from "@tanstack/react-router";
import { AppShell } from "@/components/insightflow/app-shell";
import { ProtectedView } from "@/components/insightflow/protected-view";

export const Route = createFileRoute("/app")({ component: AppLayout });

function AppLayout() {
  return (
    <ProtectedView>
      <AppShell>
        <Outlet />
      </AppShell>
    </ProtectedView>
  );
}
