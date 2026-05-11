import { W as jsxRuntimeExports } from "./server-DiCKCl20.js";
import { L as Link } from "./router-jhp45tEd.js";
import { B as Button } from "./button-CrXYwRsy.js";
import { k as kpis, f as faqItems } from "./mock-data-B3RCqVbC.js";
import { S as Sparkles } from "./sparkles-W_lKM67E.js";
import { c as createLucideIcon, m as motion } from "./proxy-B68YtwVa.js";
import { Z as Zap } from "./zap-CboLCM0q.js";
import { A as ArrowRight } from "./arrow-right-cDOgdtcz.js";
import { B as Brain } from "./brain-B0dc4mx-.js";
import { P as PanelsTopLeft, L as Lock, G as Globe } from "./panels-top-left-DNRIe0ou.js";
import { S as ShieldCheck } from "./shield-check-D5aYL39p.js";
import { P as Plus } from "./plus-BpNW9ycK.js";
import "node:async_hooks";
import "node:stream/web";
import "node:stream";
const __iconNode$2 = [
  [
    "path",
    {
      d: "M6 22a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h8a2.4 2.4 0 0 1 1.704.706l3.588 3.588A2.4 2.4 0 0 1 20 8v12a2 2 0 0 1-2 2z",
      key: "1oefj6"
    }
  ],
  ["path", { d: "M14 2v5a1 1 0 0 0 1 1h5", key: "wfsgrz" }],
  ["path", { d: "M8 13h2", key: "yr2amv" }],
  ["path", { d: "M14 13h2", key: "un5t4a" }],
  ["path", { d: "M8 17h2", key: "2yhykz" }],
  ["path", { d: "M14 17h2", key: "10kma7" }]
];
const FileSpreadsheet = createLucideIcon("file-spreadsheet", __iconNode$2);
const __iconNode$1 = [
  ["path", { d: "m12 14 4-4", key: "9kzdfg" }],
  ["path", { d: "M3.34 19a10 10 0 1 1 17.32 0", key: "19p75a" }]
];
const Gauge = createLucideIcon("gauge", __iconNode$1);
const __iconNode = [
  [
    "path",
    {
      d: "M4.037 4.688a.495.495 0 0 1 .651-.651l16 6.5a.5.5 0 0 1-.063.947l-6.124 1.58a2 2 0 0 0-1.438 1.435l-1.579 6.126a.5.5 0 0 1-.947.063z",
      key: "edeuup"
    }
  ]
];
const MousePointer2 = createLucideIcon("mouse-pointer-2", __iconNode);
const fadeInUp = {
  initial: {
    opacity: 0,
    y: 20
  },
  animate: {
    opacity: 1,
    y: 0
  },
  transition: {
    duration: 0.6,
    ease: [0.22, 1, 0.36, 1]
  }
};
function LandingPage() {
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "min-h-screen bg-[#0F172A] text-[#E5E7EB] selection:bg-primary/30", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "fixed inset-0 pointer-events-none z-0", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "absolute top-0 left-1/4 w-[500px] h-[500px] bg-primary/10 rounded-full blur-[120px] opacity-50" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "absolute bottom-0 right-1/4 w-[600px] h-[600px] bg-secondary/10 rounded-full blur-[140px] opacity-40" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "premium-grid absolute inset-0 opacity-[0.15]" })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("header", { className: "sticky top-0 z-50 border-b border-border/40 bg-background/60 backdrop-blur-xl", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mx-auto flex w-full max-w-7xl items-center justify-between px-6 py-4", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs(Link, { to: "/", className: "flex items-center gap-2.5 text-lg font-bold tracking-tight", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-primary to-secondary text-white shadow-lg shadow-primary/20", children: /* @__PURE__ */ jsxRuntimeExports.jsx(Sparkles, { className: "h-5 w-5" }) }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: "InsightFlow AI" })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("nav", { className: "hidden md:flex items-center gap-8 text-sm font-medium text-muted-foreground", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("a", { href: "#features", className: "hover:text-foreground transition-colors", children: "Funcionalidades" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("a", { href: "#how-it-works", className: "hover:text-foreground transition-colors", children: "Como funciona" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("a", { href: "#pricing", className: "hover:text-foreground transition-colors", children: "Preços" })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-3", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(Button, { variant: "ghost", size: "sm", asChild: true, className: "hidden sm:inline-flex", children: /* @__PURE__ */ jsxRuntimeExports.jsx(Link, { to: "/login", children: "Entrar" }) }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(Button, { variant: "hero", size: "sm", asChild: true, children: /* @__PURE__ */ jsxRuntimeExports.jsx(Link, { to: "/signup", children: "Testar Grátis" }) })
      ] })
    ] }) }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("main", { className: "relative z-10", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("section", { className: "relative overflow-hidden px-6 pb-24 pt-24 md:pb-32 md:pt-32", children: /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "mx-auto max-w-7xl", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid gap-16 lg:grid-cols-[1.1fr_0.9fr] lg:items-center", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs(motion.div, { initial: "initial", animate: "animate", variants: {
          animate: {
            transition: {
              staggerChildren: 0.1
            }
          }
        }, className: "space-y-8", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs(motion.div, { variants: fadeInUp, className: "inline-flex items-center gap-2 rounded-full border border-primary/20 bg-primary/10 px-4 py-1.5 text-xs font-semibold text-primary", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(Zap, { className: "h-3.5 w-3.5" }),
            "Geração de dashboards em segundos com GPT-4o"
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs(motion.h1, { variants: fadeInUp, className: "text-5xl font-extrabold leading-[1.1] tracking-tight md:text-6xl lg:text-7xl", children: [
            "Transforme planilhas Excel em ",
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "bg-gradient-to-r from-primary via-secondary to-primary bg-[length:200%_auto] bg-clip-text text-transparent animate-gradient", children: "dashboards inteligentes" }),
            " com IA"
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(motion.p, { variants: fadeInUp, className: "max-w-xl text-lg text-muted-foreground md:text-xl leading-relaxed", children: "Faça upload do seu Excel e receba análises visuais automáticas em segundos. Insights profundos sem fórmulas complexas." }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs(motion.div, { variants: fadeInUp, className: "flex flex-wrap gap-4 pt-4", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(Button, { variant: "hero", size: "xl", asChild: true, children: /* @__PURE__ */ jsxRuntimeExports.jsxs(Link, { to: "/signup", children: [
              "Começar agora",
              /* @__PURE__ */ jsxRuntimeExports.jsx(ArrowRight, { className: "ml-2 h-5 w-5" })
            ] }) }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(Button, { variant: "glass", size: "xl", asChild: true, children: /* @__PURE__ */ jsxRuntimeExports.jsx(Link, { to: "/login", children: "Ver demonstração" }) })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(motion.div, { variants: fadeInUp, className: "grid grid-cols-2 gap-4 pt-8 md:grid-cols-4", children: kpis.slice(0, 4).map((item) => /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "glass-panel group rounded-2xl p-4 transition-all hover:border-primary/40", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-[10px] font-bold uppercase tracking-wider text-muted-foreground/70", children: item.label }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "mt-1.5 text-xl font-bold tracking-tight", children: item.value }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "mt-1 inline-block text-[10px] font-bold text-success", children: item.delta })
          ] }, item.label)) })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs(motion.div, { initial: {
          opacity: 0,
          scale: 0.9,
          x: 20
        }, animate: {
          opacity: 1,
          scale: 1,
          x: 0
        }, transition: {
          duration: 0.8,
          ease: [0.22, 1, 0.36, 1],
          delay: 0.2
        }, className: "relative", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "absolute -inset-0.5 rounded-[2.5rem] bg-gradient-to-br from-primary/30 to-secondary/30 blur-2xl opacity-50" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "glass-panel relative rounded-[2.2rem] border-border/50 p-3 shadow-2xl", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "overflow-hidden rounded-[1.8rem] border border-border/40 bg-background/80", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between border-b border-border/40 bg-muted/30 px-5 py-3", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex gap-1.5", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "h-2.5 w-2.5 rounded-full bg-destructive/40" }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "h-2.5 w-2.5 rounded-full bg-yellow-500/40" }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "h-2.5 w-2.5 rounded-full bg-success/40" })
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "text-[10px] font-medium text-muted-foreground tracking-widest uppercase", children: "sales_data_q3.xlsx" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "h-4 w-4 rounded-md bg-muted/50" })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "p-6", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between mb-6", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("h4", { className: "text-sm font-bold", children: "Faturamento Consolidado" }),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex gap-2", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "h-6 w-12 rounded-lg bg-primary/20" }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "h-6 w-6 rounded-lg bg-muted/40" })
                ] })
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "grid grid-cols-3 gap-3 mb-6", children: [1, 2, 3].map((i) => /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "h-16 rounded-xl bg-muted/20 animate-pulse" }, i)) }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-4", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "h-32 rounded-2xl bg-gradient-to-t from-primary/10 to-transparent flex items-end gap-2 p-4", children: [40, 70, 45, 90, 65, 80, 55, 85].map((h, i) => /* @__PURE__ */ jsxRuntimeExports.jsx(motion.div, { initial: {
                  height: 0
                }, animate: {
                  height: `${h}%`
                }, transition: {
                  duration: 1,
                  delay: 0.5 + i * 0.1
                }, className: "flex-1 rounded-t-lg bg-primary/40" }, i)) }),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex justify-between items-center px-2", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "h-2 w-24 rounded-full bg-muted/30" }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "h-2 w-12 rounded-full bg-muted/30" })
                ] })
              ] })
            ] })
          ] }) })
        ] })
      ] }) }) }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("section", { id: "how-it-works", className: "py-24 bg-muted/20 border-y border-border/40", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mx-auto max-w-7xl px-6", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "text-center max-w-2xl mx-auto mb-16 space-y-4", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "text-3xl font-bold md:text-4xl", children: "Do Excel ao Dashboard em 3 passos" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-muted-foreground", children: "Esqueça tabelas dinâmicas e fórmulas complicadas. Deixe a nossa IA fazer o trabalho pesado por você." })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "grid gap-8 md:grid-cols-3", children: [{
          icon: FileSpreadsheet,
          title: "1. Upload do Arquivo",
          desc: "Arraste seu arquivo .xlsx ou .csv. Suportamos grandes volumes de dados sem lentidão.",
          color: "text-primary"
        }, {
          icon: Brain,
          title: "2. Análise Instantânea",
          desc: "Nossa IA detecta automaticamente padrões, anomalias e as melhores métricas para o seu negócio.",
          color: "text-secondary"
        }, {
          icon: PanelsTopLeft,
          title: "3. Dashboard Pronto",
          desc: "Receba visualizações profissionais prontas para apresentação e tomada de decisão estratégica.",
          color: "text-success"
        }].map((item, idx) => /* @__PURE__ */ jsxRuntimeExports.jsxs(motion.div, { initial: {
          opacity: 0,
          y: 20
        }, whileInView: {
          opacity: 1,
          y: 0
        }, viewport: {
          once: true
        }, transition: {
          delay: idx * 0.1
        }, className: "glass-panel group rounded-3xl p-8 relative overflow-hidden", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: `mb-6 flex h-14 w-14 items-center justify-center rounded-2xl bg-muted/50 ${item.color}`, children: /* @__PURE__ */ jsxRuntimeExports.jsx(item.icon, { className: "h-7 w-7" }) }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "text-xl font-bold mb-3", children: item.title }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-muted-foreground leading-relaxed", children: item.desc })
        ] }, item.title)) })
      ] }) }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("section", { id: "features", className: "py-24", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mx-auto max-w-7xl px-6", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-col md:flex-row justify-between items-end gap-6 mb-16", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "max-w-xl space-y-4 text-left", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "text-3xl font-bold md:text-4xl tracking-tight", children: "Análises que levam sua empresa ao próximo nível" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-muted-foreground", children: "Potencialize sua gestão com ferramentas que antes estavam disponíveis apenas para grandes corporações." })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(Button, { variant: "outline", className: "rounded-full", children: "Ver todas as funções" })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "grid gap-6 md:grid-cols-2 lg:grid-cols-3", children: [{
          icon: Gauge,
          title: "Detecção de Tendências",
          desc: "Saiba exatamente para onde seus números estão indo antes mesmo de acontecer."
        }, {
          icon: ShieldCheck,
          title: "Qualidade de Dados",
          desc: "Identificamos e limpamos inconsistências em suas planilhas automaticamente."
        }, {
          icon: MousePointer2,
          title: "Editor Drag-and-Drop",
          desc: "Personalize seus dashboards com facilidade total. Mude tudo em um clique."
        }, {
          icon: Lock,
          title: "Segurança Enterprise",
          desc: "Seus dados são criptografados e nunca compartilhados. Privacidade total."
        }, {
          icon: Globe,
          title: "Compartilhamento",
          desc: "Gere links de acesso para sua equipe ou clientes com controle de permissão."
        }, {
          icon: Plus,
          title: "Múltiplas Fontes",
          desc: "Conecte diferentes planilhas e cruze dados para visões ainda mais profundas."
        }].map((benefit, idx) => /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "glass-panel group p-6 rounded-2xl border-transparent hover:border-border/60 transition-all", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-4 mb-4", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "p-2 rounded-xl bg-primary/10 text-primary", children: /* @__PURE__ */ jsxRuntimeExports.jsx(benefit.icon, { className: "h-5 w-5" }) }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("h4", { className: "font-bold", children: benefit.title })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm text-muted-foreground leading-relaxed", children: benefit.desc })
        ] }, benefit.title)) })
      ] }) }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("section", { id: "pricing", className: "py-24 bg-muted/10 border-t border-border/40", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mx-auto max-w-7xl px-6", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "text-center max-w-2xl mx-auto mb-16 space-y-4", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "text-3xl font-bold md:text-4xl", children: "Planos flexíveis para seu crescimento" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-muted-foreground", children: "Comece grátis e escale conforme sua necessidade de análise aumenta." })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "grid gap-8 md:grid-cols-3", children: [{
          name: "Starter",
          price: "R$ 0",
          desc: "Perfeito para iniciantes e pequenos projetos.",
          features: ["3 Dashboards", "10 Uploads/mês", "Análise básica", "Exportação PNG"]
        }, {
          name: "Pro",
          price: "R$ 149",
          desc: "A escolha ideal para times em crescimento.",
          features: ["Dashboards ilimitados", "200 Uploads/mês", "IA Avançada", "Exportação PDF/Excel", "Links compartilháveis"],
          popular: true
        }, {
          name: "Enterprise",
          price: "Sob consulta",
          desc: "Poder total para grandes corporações.",
          features: ["Customização total", "SSO & SAML", "Suporte 24/7", "Treinamento IA", "Infra dedicada"]
        }].map((plan) => /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: `glass-panel group p-8 rounded-[2rem] relative overflow-hidden flex flex-col ${plan.popular ? "border-primary/50 ring-1 ring-primary/20" : ""}`, children: [
          plan.popular && /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "absolute top-0 right-0 bg-primary text-white text-[10px] font-bold px-4 py-1.5 rounded-bl-xl tracking-wider uppercase", children: "Mais popular" }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mb-8", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm font-bold text-muted-foreground uppercase tracking-widest mb-2", children: plan.name }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-baseline gap-1", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-4xl font-extrabold", children: plan.price }),
              plan.price !== "Sob consulta" && /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-sm text-muted-foreground", children: "/mês" })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "mt-4 text-sm text-muted-foreground leading-relaxed", children: plan.desc })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("ul", { className: "space-y-4 mb-10 flex-1", children: plan.features.map((f) => /* @__PURE__ */ jsxRuntimeExports.jsxs("li", { className: "flex items-center gap-3 text-sm", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "h-5 w-5 rounded-full bg-success/20 flex items-center justify-center", children: /* @__PURE__ */ jsxRuntimeExports.jsx(Plus, { className: "h-3 w-3 text-success rotate-45" }) }),
            f
          ] }, f)) }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(Button, { variant: plan.popular ? "hero" : "glass", className: "w-full rounded-2xl py-6", asChild: true, children: /* @__PURE__ */ jsxRuntimeExports.jsx(Link, { to: "/signup", children: plan.price === "R$ 0" ? "Começar Grátis" : "Assinar agora" }) })
        ] }, plan.name)) })
      ] }) }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("section", { className: "py-24 max-w-4xl mx-auto px-6", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "text-3xl font-bold mb-12 text-center", children: "Perguntas Frequentes" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "space-y-4", children: faqItems.map((faq) => /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "glass-panel group rounded-3xl p-6 hover:border-border/60 transition-colors", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("h3", { className: "text-lg font-bold mb-3 flex items-center gap-3", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "h-1.5 w-1.5 rounded-full bg-primary" }),
            faq.question
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm text-muted-foreground leading-relaxed pl-4.5", children: faq.answer })
        ] }, faq.question)) })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("section", { className: "py-24 px-6", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mx-auto max-w-5xl glass-panel signature-glow rounded-[3rem] p-12 md:p-20 text-center overflow-hidden", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "absolute top-0 right-0 -mr-20 -mt-20 w-80 h-80 bg-primary/20 rounded-full blur-[80px]" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "text-4xl font-extrabold md:text-5xl mb-6 leading-tight", children: "Pronto para dar vida aos seus dados?" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xl text-muted-foreground mb-10 max-w-2xl mx-auto", children: "Junte-se a centenas de gestores que transformaram sua maneira de analisar negócios." }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(Button, { variant: "hero", size: "xl", asChild: true, className: "rounded-2xl px-12", children: /* @__PURE__ */ jsxRuntimeExports.jsx(Link, { to: "/signup", children: "Começar Gratuitamente Agora" }) })
      ] }) })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("footer", { className: "border-t border-border/40 py-16 bg-muted/10 relative z-10", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mx-auto max-w-7xl px-6 grid gap-12 md:grid-cols-4 lg:grid-cols-5", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "col-span-2 lg:col-span-2 space-y-6", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs(Link, { to: "/", className: "flex items-center gap-2.5 text-lg font-bold tracking-tight", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-primary to-secondary text-white shadow-lg", children: /* @__PURE__ */ jsxRuntimeExports.jsx(Sparkles, { className: "h-5 w-5" }) }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: "InsightFlow AI" })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm text-muted-foreground max-w-xs leading-relaxed", children: "A próxima geração de analytics empresarial movida por inteligência artificial generativa." }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-4 pt-2", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "h-9 w-9 rounded-xl bg-muted/50 border border-border/60 hover:border-primary/50 transition-colors cursor-pointer" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "h-9 w-9 rounded-xl bg-muted/50 border border-border/60 hover:border-primary/50 transition-colors cursor-pointer" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "h-9 w-9 rounded-xl bg-muted/50 border border-border/60 hover:border-primary/50 transition-colors cursor-pointer" })
          ] })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("h4", { className: "font-bold text-sm uppercase tracking-widest mb-6", children: "Produto" }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("ul", { className: "space-y-4 text-sm text-muted-foreground", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("li", { children: /* @__PURE__ */ jsxRuntimeExports.jsx(Link, { to: "/", children: "Funcionalidades" }) }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("li", { children: /* @__PURE__ */ jsxRuntimeExports.jsx(Link, { to: "/", children: "Integrações" }) }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("li", { children: /* @__PURE__ */ jsxRuntimeExports.jsx(Link, { to: "/", children: "Dashboard IA" }) }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("li", { children: /* @__PURE__ */ jsxRuntimeExports.jsx(Link, { to: "/", children: "API Reference" }) })
          ] })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("h4", { className: "font-bold text-sm uppercase tracking-widest mb-6", children: "Empresa" }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("ul", { className: "space-y-4 text-sm text-muted-foreground", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("li", { children: /* @__PURE__ */ jsxRuntimeExports.jsx(Link, { to: "/", children: "Sobre nós" }) }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("li", { children: /* @__PURE__ */ jsxRuntimeExports.jsx(Link, { to: "/", children: "Blog" }) }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("li", { children: /* @__PURE__ */ jsxRuntimeExports.jsx(Link, { to: "/", children: "Carreiras" }) }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("li", { children: /* @__PURE__ */ jsxRuntimeExports.jsx(Link, { to: "/", children: "Contato" }) })
          ] })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("h4", { className: "font-bold text-sm uppercase tracking-widest mb-6", children: "Legal" }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("ul", { className: "space-y-4 text-sm text-muted-foreground", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("li", { children: /* @__PURE__ */ jsxRuntimeExports.jsx(Link, { to: "/", children: "Privacidade" }) }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("li", { children: /* @__PURE__ */ jsxRuntimeExports.jsx(Link, { to: "/", children: "Termos de uso" }) }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("li", { children: /* @__PURE__ */ jsxRuntimeExports.jsx(Link, { to: "/", children: "Segurança" }) }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("li", { children: /* @__PURE__ */ jsxRuntimeExports.jsx(Link, { to: "/", children: "Cookies" }) })
          ] })
        ] })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mx-auto max-w-7xl px-6 mt-16 pt-8 border-t border-border/40 flex flex-col md:flex-row justify-between items-center gap-4 text-xs text-muted-foreground", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { children: [
          "© ",
          (/* @__PURE__ */ new Date()).getFullYear(),
          " InsightFlow AI. Todos os direitos reservados."
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-6", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-1.5", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(ShieldCheck, { className: "h-3.5 w-3.5 text-success" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: "GDPR Compliant" })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-1.5", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(Lock, { className: "h-3.5 w-3.5 text-success" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: "SSL Secured" })
          ] })
        ] })
      ] })
    ] })
  ] });
}
export {
  LandingPage as component
};
