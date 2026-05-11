import { useEffect } from "react";
import { useNavigate } from "@tanstack/react-router";
import { Loader2 } from "lucide-react";
import { useAuth } from "@/hooks/use-auth";

export function ProtectedView({ children }: { children: React.ReactNode }) {
  const { loading, user } = useAuth();
  const navigate = useNavigate();

  useEffect(() => {
    if (!loading && !user) {
      navigate({ to: "/login" });
    }
  }, [loading, user, navigate]);

  if (loading || !user) {
    return (
      <div className="flex min-h-[50vh] items-center justify-center">
        <div className="glass-panel flex items-center gap-3 rounded-2xl px-5 py-4 text-muted-foreground">
          <Loader2 className="h-4 w-4 animate-spin" />
          Preparando seu workspace...
        </div>
      </div>
    );
  }

  return <>{children}</>;
}
