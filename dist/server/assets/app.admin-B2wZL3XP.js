import { W as jsxRuntimeExports } from "./server-DiCKCl20.js";
import { S as ShieldCheck } from "./shield-check-D5aYL39p.js";
import { U as Users, D as DollarSign } from "./users-B4Soa5dG.js";
import { T as TrendingDown } from "./trending-down-GYUCZ8L1.js";
import { F as FileUp } from "./file-up-CArChXvp.js";
import { c as createLucideIcon, m as motion } from "./proxy-B68YtwVa.js";
import { A as Activity } from "./activity-Br0_DLZG.js";
import "node:async_hooks";
import "node:stream/web";
import "node:stream";
const __iconNode$2 = [
  ["path", { d: "M5 21v-6", key: "1hz6c0" }],
  ["path", { d: "M12 21V9", key: "uvy0l4" }],
  ["path", { d: "M19 21V3", key: "11j9sm" }]
];
const ChartNoAxesColumnIncreasing = createLucideIcon("chart-no-axes-column-increasing", __iconNode$2);
const __iconNode$1 = [
  ["path", { d: "M12 19h8", key: "baeox8" }],
  ["path", { d: "m4 17 6-6-6-6", key: "1yngyt" }]
];
const Terminal = createLucideIcon("terminal", __iconNode$1);
const __iconNode = [
  [
    "path",
    {
      d: "M19 7V4a1 1 0 0 0-1-1H5a2 2 0 0 0 0 4h15a1 1 0 0 1 1 1v4h-3a2 2 0 0 0 0 4h3a1 1 0 0 0 1-1v-2a1 1 0 0 0-1-1",
      key: "18etb6"
    }
  ],
  ["path", { d: "M3 5v14a2 2 0 0 0 2 2h15a1 1 0 0 0 1-1v-4", key: "xoc0q4" }]
];
const Wallet = createLucideIcon("wallet", __iconNode);
function AdminAnalyticsPage() {
  const cards = [{
    label: "Usuários totais",
    value: "1.284",
    icon: Users,
    delta: "+12%"
  }, {
    label: "MRR",
    value: "R$ 94.200",
    icon: DollarSign,
    delta: "+8.4%"
  }, {
    label: "Churn",
    value: "2,1%",
    icon: TrendingDown,
    delta: "-0.4%"
  }, {
    label: "Uploads",
    value: "42.118",
    icon: FileUp,
    delta: "+24%"
  }, {
    label: "Dashboards",
    value: "8.904",
    icon: ChartNoAxesColumnIncreasing,
    delta: "+18%"
  }, {
    label: "Receita mensal",
    value: "R$ 131.000",
    icon: Wallet,
    delta: "+9.2%"
  }];
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-8 pb-10", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("header", { className: "flex items-center gap-3", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex h-12 w-12 items-center justify-center rounded-2xl bg-primary/10 text-primary", children: /* @__PURE__ */ jsxRuntimeExports.jsx(ShieldCheck, { className: "h-6 w-6" }) }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("h1", { className: "text-3xl font-bold tracking-tight", children: "Admin Analytics" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-muted-foreground", children: "Visão geral do ecossistema InsightFlow." })
      ] })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("section", { className: "grid gap-4 md:grid-cols-2 lg:grid-cols-3", children: cards.map((item, idx) => /* @__PURE__ */ jsxRuntimeExports.jsxs(motion.article, { initial: {
      opacity: 0,
      scale: 0.95
    }, animate: {
      opacity: 1,
      scale: 1
    }, transition: {
      delay: idx * 0.05
    }, className: "glass-panel group rounded-3xl p-6 shadow-sm hover:shadow-xl hover:shadow-primary/5 transition-all", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between mb-4", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex h-10 w-10 items-center justify-center rounded-xl bg-card border border-border/40 text-muted-foreground group-hover:text-primary transition-colors", children: /* @__PURE__ */ jsxRuntimeExports.jsx(item.icon, { className: "h-5 w-5" }) }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-xs font-bold text-success bg-success/10 px-2 py-1 rounded-lg", children: item.delta })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm font-medium text-muted-foreground", children: item.label }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "mt-1 text-2xl font-bold tracking-tight", children: item.value })
    ] }, item.label)) }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("article", { className: "glass-panel rounded-3xl p-6 shadow-sm", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-3 mb-6", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(Activity, { className: "h-5 w-5 text-primary" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "text-xl font-bold tracking-tight", children: "Status do Sistema" })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "space-y-3 font-mono text-xs", children: [{
        type: "info",
        msg: "Pipeline de upload saudável em us-east-1",
        time: "Agora"
      }, {
        type: "warn",
        msg: "2 tentativas de reprocessamento detectadas em ETL-Worker-4",
        time: "5 min atrás"
      }, {
        type: "info",
        msg: "Sincronização de faturamento concluída (Stripe)",
        time: "12 min atrás"
      }, {
        type: "info",
        msg: "Novo usuário registrado: marli@insightflow.ai",
        time: "1h atrás"
      }].map((log, i) => /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-4 p-3 rounded-xl border border-border/20 bg-card/20 group hover:bg-card/40 transition-colors", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: `h-2 w-2 rounded-full ${log.type === "info" ? "bg-primary" : "bg-orange-500"}` }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-[10px] font-bold uppercase tracking-widest text-muted-foreground w-20", children: log.type }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "flex-1 text-foreground/80", children: log.msg }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-[10px] text-muted-foreground", children: log.time })
      ] }, i)) }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mt-6 flex items-center gap-2 p-3 rounded-2xl bg-card/40 border border-border/40 text-xs text-muted-foreground", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(Terminal, { className: "h-4 w-4" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: 'Console de desenvolvedor ativo. Digite "/" para comandos rápidos.' })
      ] })
    ] })
  ] });
}
export {
  AdminAnalyticsPage as component
};
