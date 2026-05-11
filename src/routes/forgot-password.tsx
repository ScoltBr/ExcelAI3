import { useState } from "react";
import { createFileRoute, Link } from "@tanstack/react-router";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { sendResetPassword } from "@/lib/auth";

export const Route = createFileRoute("/forgot-password")({ component: ForgotPasswordPage });

function ForgotPasswordPage() {
  const [email, setEmail] = useState("");

  return (
    <div className="flex min-h-screen items-center justify-center px-4">
      <form
        onSubmit={async (e) => {
          e.preventDefault();
          const { error } = await sendResetPassword(email);
          if (error) return toast.error(error.message);
          toast.success("Email de recuperação enviado.");
        }}
        className="glass-panel w-full max-w-md rounded-2xl p-6 space-y-4"
      >
        <h1 className="text-2xl font-bold">Recuperar senha</h1>
        <input
          className="h-11 w-full rounded-2xl border border-input bg-background px-3"
          placeholder="Seu email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          required
        />
        <Button type="submit" variant="hero" className="w-full">
          Enviar link
        </Button>
        <Link to="/login" className="text-sm text-muted-foreground">
          Voltar para login
        </Link>
      </form>
    </div>
  );
}
