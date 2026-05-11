import { W as jsxRuntimeExports } from "./server-DiCKCl20.js";
import { B as Button } from "./button-CrXYwRsy.js";
import { S as Settings, B as Bell } from "./settings-b52r41EU.js";
import { U as User } from "./user-Ck-bJcaN.js";
import { L as Lock, G as Globe, P as PanelsTopLeft } from "./panels-top-left-DNRIe0ou.js";
import { c as createLucideIcon, m as motion } from "./proxy-B68YtwVa.js";
import "node:async_hooks";
import "node:stream/web";
import "node:stream";
const __iconNode$1 = [
  ["rect", { width: "20", height: "14", x: "2", y: "5", rx: "2", key: "ynyp8z" }],
  ["line", { x1: "2", x2: "22", y1: "10", y2: "10", key: "1b3vmo" }]
];
const CreditCard = createLucideIcon("credit-card", __iconNode$1);
const __iconNode = [
  [
    "path",
    {
      d: "M12 22a1 1 0 0 1 0-20 10 9 0 0 1 10 9 5 5 0 0 1-5 5h-2.25a1.75 1.75 0 0 0-1.4 2.8l.3.4a1.75 1.75 0 0 1-1.4 2.8z",
      key: "e79jfc"
    }
  ],
  ["circle", { cx: "13.5", cy: "6.5", r: ".5", fill: "currentColor", key: "1okk4w" }],
  ["circle", { cx: "17.5", cy: "10.5", r: ".5", fill: "currentColor", key: "f64h9f" }],
  ["circle", { cx: "6.5", cy: "12.5", r: ".5", fill: "currentColor", key: "qy21gx" }],
  ["circle", { cx: "8.5", cy: "7.5", r: ".5", fill: "currentColor", key: "fotxhn" }]
];
const Palette = createLucideIcon("palette", __iconNode);
function SettingsPage() {
  const sections = [{
    label: "Perfil",
    desc: "Informações pessoais e avatar",
    icon: User
  }, {
    label: "Conta",
    desc: "Configurações de login e segurança",
    icon: Lock
  }, {
    label: "Assinatura",
    desc: "Gerencie seu plano e cobrança",
    icon: CreditCard,
    badge: "Growth"
  }, {
    label: "Notificações",
    desc: "Alertas de IA e sistema",
    icon: Bell
  }, {
    label: "Personalização",
    desc: "Temas e interface",
    icon: Palette
  }, {
    label: "Integrações",
    desc: "Conecte apps externos",
    icon: Globe
  }, {
    label: "Workspace",
    desc: "Gestão da equipe",
    icon: PanelsTopLeft
  }];
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-8 pb-10", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("header", { className: "flex items-center gap-3", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex h-12 w-12 items-center justify-center rounded-2xl bg-primary/10 text-primary", children: /* @__PURE__ */ jsxRuntimeExports.jsx(Settings, { className: "h-6 w-6" }) }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("h1", { className: "text-3xl font-bold tracking-tight", children: "Configurações" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-muted-foreground", children: "Personalize sua experiência no InsightFlow." })
      ] })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid gap-8 lg:grid-cols-[280px_1fr]", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("aside", { className: "space-y-1", children: sections.map((section, idx) => /* @__PURE__ */ jsxRuntimeExports.jsxs("button", { className: `group flex w-full items-center justify-between rounded-2xl px-4 py-3 transition-all hover:bg-card/80 ${idx === 0 ? "bg-card border border-border/40 shadow-sm" : ""}`, children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-3", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(section.icon, { className: `h-4 w-4 ${idx === 0 ? "text-primary" : "text-muted-foreground"}` }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: `text-sm font-medium ${idx === 0 ? "text-foreground" : "text-muted-foreground"}`, children: section.label })
        ] }),
        section.badge && /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-[10px] font-bold uppercase tracking-widest text-primary bg-primary/5 px-2 py-0.5 rounded-md", children: section.badge })
      ] }, section.label)) }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs(motion.div, { initial: {
        opacity: 0,
        x: 20
      }, animate: {
        opacity: 1,
        x: 0
      }, className: "glass-panel rounded-[2.5rem] p-8 shadow-sm", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between mb-8 border-b border-border/40 pb-6", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "text-xl font-bold tracking-tight", children: "Perfil Público" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm text-muted-foreground", children: "Como outros membros verão você no workspace." })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(Button, { variant: "hero", size: "sm", className: "rounded-xl px-6 h-10", children: "Salvar Alterações" })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-6", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-6", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "relative group", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "h-24 w-24 rounded-3xl bg-gradient-to-br from-primary/20 to-secondary/20 flex items-center justify-center border-2 border-dashed border-primary/40 group-hover:border-primary transition-colors cursor-pointer", children: /* @__PURE__ */ jsxRuntimeExports.jsx(User, { className: "h-10 w-10 text-primary/60 group-hover:text-primary transition-colors" }) }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "absolute -bottom-2 -right-2 h-8 w-8 rounded-xl bg-card border border-border/40 shadow-lg flex items-center justify-center text-muted-foreground hover:text-primary cursor-pointer transition-colors", children: /* @__PURE__ */ jsxRuntimeExports.jsx(Palette, { className: "h-4 w-4" }) })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex-1 space-y-1", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm font-bold", children: "Foto do Perfil" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground max-w-sm", children: "Recomendamos uma imagem quadrada de pelo menos 400x400px. Máximo de 2MB." })
            ] })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid gap-4 md:grid-cols-2", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-2", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("label", { className: "text-xs font-bold uppercase tracking-widest text-muted-foreground px-1", children: "Nome Completo" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("input", { className: "h-11 w-full rounded-xl border border-border/60 bg-card/40 px-4 text-sm focus:ring-2 ring-primary/20 outline-none transition-all", defaultValue: "Dashboard User" })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-2", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("label", { className: "text-xs font-bold uppercase tracking-widest text-muted-foreground px-1", children: "Cargo" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("input", { className: "h-11 w-full rounded-xl border border-border/60 bg-card/40 px-4 text-sm focus:ring-2 ring-primary/20 outline-none transition-all", defaultValue: "Analista de Dados Senior" })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-2 md:col-span-2", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("label", { className: "text-xs font-bold uppercase tracking-widest text-muted-foreground px-1", children: "Bio" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("textarea", { className: "w-full rounded-xl border border-border/60 bg-card/40 px-4 py-3 text-sm focus:ring-2 ring-primary/20 outline-none transition-all min-h-[100px]", defaultValue: "Transformando números em decisões estratégicas no InsightFlow." })
            ] })
          ] })
        ] })
      ] })
    ] })
  ] });
}
export {
  SettingsPage as component
};
