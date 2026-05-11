import { r as reactExports, W as jsxRuntimeExports } from "./server-DiCKCl20.js";
import { L as Link, t as toast } from "./router-jhp45tEd.js";
import { B as Button } from "./button-CrXYwRsy.js";
import { c as sendResetPassword } from "./auth-B2ks_bUE.js";
import "node:async_hooks";
import "node:stream/web";
import "node:stream";
import "./client-uM2GXs3M.js";
import "./tslib.es6-BPJ5d8es.js";
function ForgotPasswordPage() {
  const [email, setEmail] = reactExports.useState("");
  return /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex min-h-screen items-center justify-center px-4", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("form", { onSubmit: async (e) => {
    e.preventDefault();
    const {
      error
    } = await sendResetPassword(email);
    if (error) return toast.error(error.message);
    toast.success("Email de recuperação enviado.");
  }, className: "glass-panel w-full max-w-md rounded-2xl p-6 space-y-4", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx("h1", { className: "text-2xl font-bold", children: "Recuperar senha" }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("input", { className: "h-11 w-full rounded-2xl border border-input bg-background px-3", placeholder: "Seu email", value: email, onChange: (e) => setEmail(e.target.value), required: true }),
    /* @__PURE__ */ jsxRuntimeExports.jsx(Button, { type: "submit", variant: "hero", className: "w-full", children: "Enviar link" }),
    /* @__PURE__ */ jsxRuntimeExports.jsx(Link, { to: "/login", className: "text-sm text-muted-foreground", children: "Voltar para login" })
  ] }) });
}
export {
  ForgotPasswordPage as component
};
