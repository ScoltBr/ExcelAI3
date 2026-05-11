import { r as reactExports, W as jsxRuntimeExports } from "./server-DiCKCl20.js";
import { u as useNavigate, t as toast } from "./router-jhp45tEd.js";
import { B as Button } from "./button-CrXYwRsy.js";
import { u as updatePassword } from "./auth-B2ks_bUE.js";
import "node:async_hooks";
import "node:stream/web";
import "node:stream";
import "./client-uM2GXs3M.js";
import "./tslib.es6-BPJ5d8es.js";
function ResetPasswordPage() {
  const navigate = useNavigate();
  const [password, setPassword] = reactExports.useState("");
  const recoveryMode = typeof window !== "undefined" && window.location.hash.includes("type=recovery");
  reactExports.useEffect(() => {
    if (!recoveryMode) {
      toast.error("Link inválido de recuperação.");
      navigate({
        to: "/forgot-password"
      });
    }
  }, [recoveryMode, navigate]);
  return /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex min-h-screen items-center justify-center px-4", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("form", { onSubmit: async (e) => {
    e.preventDefault();
    const {
      error
    } = await updatePassword(password);
    if (error) return toast.error(error.message);
    toast.success("Senha atualizada com sucesso");
    navigate({
      to: "/login"
    });
  }, className: "glass-panel w-full max-w-md rounded-2xl p-6 space-y-4", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx("h1", { className: "text-2xl font-bold", children: "Definir nova senha" }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("input", { className: "h-11 w-full rounded-2xl border border-input bg-background px-3", placeholder: "Nova senha", type: "password", value: password, onChange: (e) => setPassword(e.target.value), required: true, minLength: 8 }),
    /* @__PURE__ */ jsxRuntimeExports.jsx(Button, { type: "submit", variant: "hero", className: "w-full", children: "Salvar senha" })
  ] }) });
}
export {
  ResetPasswordPage as component
};
