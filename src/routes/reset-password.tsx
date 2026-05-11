import { useEffect, useState } from "react";
import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { updatePassword } from "@/lib/auth";

export const Route = createFileRoute("/reset-password")({ component: ResetPasswordPage });

function ResetPasswordPage() {
  const navigate = useNavigate();
  const [password, setPassword] = useState("");
  const recoveryMode =
    typeof window !== "undefined" && window.location.hash.includes("type=recovery");

  useEffect(() => {
    if (!recoveryMode) {
      toast.error("Link inválido de recuperação.");
      navigate({ to: "/forgot-password" });
    }
  }, [recoveryMode, navigate]);

  return (
    <div className="flex min-h-screen items-center justify-center px-4">
      <form
        onSubmit={async (e) => {
          e.preventDefault();
          const { error } = await updatePassword(password);
          if (error) return toast.error(error.message);
          toast.success("Senha atualizada com sucesso");
          navigate({ to: "/login" });
        }}
        className="glass-panel w-full max-w-md rounded-2xl p-6 space-y-4"
      >
        <h1 className="text-2xl font-bold">Definir nova senha</h1>
        <input
          className="h-11 w-full rounded-2xl border border-input bg-background px-3"
          placeholder="Nova senha"
          type="password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          required
          minLength={8}
        />
        <Button type="submit" variant="hero" className="w-full">
          Salvar senha
        </Button>
      </form>
    </div>
  );
}
