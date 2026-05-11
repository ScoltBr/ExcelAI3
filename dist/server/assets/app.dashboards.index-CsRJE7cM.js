import { r as reactExports, W as jsxRuntimeExports } from "./server-DiCKCl20.js";
import { L as Link } from "./router-jhp45tEd.js";
import { g as generatedDashboards } from "./mock-data-B3RCqVbC.js";
import { B as Button } from "./button-CrXYwRsy.js";
import { I as Input } from "./input-BBvo0oYp.js";
import { c as createLucideIcon, m as motion } from "./proxy-B68YtwVa.js";
import { P as Plus } from "./plus-BpNW9ycK.js";
import { S as Search } from "./search-UUmTN-jV.js";
import { S as Sparkles } from "./sparkles-W_lKM67E.js";
import { C as ChartColumn } from "./chart-column-DM00d8w7.js";
import { C as Clock } from "./clock-DjscnNQ_.js";
import { U as User } from "./user-Ck-bJcaN.js";
import "node:async_hooks";
import "node:stream/web";
import "node:stream";
const __iconNode$4 = [
  ["path", { d: "M3 3v16a2 2 0 0 0 2 2h16", key: "c24i48" }],
  ["path", { d: "m19 9-5 5-4-4-3 3", key: "2osh9i" }]
];
const ChartLine = createLucideIcon("chart-line", __iconNode$4);
const __iconNode$3 = [
  [
    "path",
    {
      d: "M21 12c.552 0 1.005-.449.95-.998a10 10 0 0 0-8.953-8.951c-.55-.055-.998.398-.998.95v8a1 1 0 0 0 1 1z",
      key: "pzmjnu"
    }
  ],
  ["path", { d: "M21.21 15.89A10 10 0 1 1 8 2.83", key: "k2fpak" }]
];
const ChartPie = createLucideIcon("chart-pie", __iconNode$3);
const __iconNode$2 = [
  ["rect", { width: "7", height: "7", x: "3", y: "3", rx: "1", key: "1g98yp" }],
  ["rect", { width: "7", height: "7", x: "14", y: "3", rx: "1", key: "6d4xhi" }],
  ["rect", { width: "7", height: "7", x: "14", y: "14", rx: "1", key: "nxv5o0" }],
  ["rect", { width: "7", height: "7", x: "3", y: "14", rx: "1", key: "1bb6yr" }]
];
const LayoutGrid = createLucideIcon("layout-grid", __iconNode$2);
const __iconNode$1 = [
  ["path", { d: "M3 5h.01", key: "18ugdj" }],
  ["path", { d: "M3 12h.01", key: "nlz23k" }],
  ["path", { d: "M3 19h.01", key: "noohij" }],
  ["path", { d: "M8 5h13", key: "1pao27" }],
  ["path", { d: "M8 12h13", key: "1za7za" }],
  ["path", { d: "M8 19h13", key: "m83p4d" }]
];
const List = createLucideIcon("list", __iconNode$1);
const __iconNode = [
  ["path", { d: "M10 11v6", key: "nco0om" }],
  ["path", { d: "M14 11v6", key: "outv1u" }],
  ["path", { d: "M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6", key: "miytrc" }],
  ["path", { d: "M3 6h18", key: "d0wm0j" }],
  ["path", { d: "M8 6V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2", key: "e791ji" }]
];
const Trash2 = createLucideIcon("trash-2", __iconNode);
function DashboardsIndexPage() {
  const [list, setList] = reactExports.useState([]);
  reactExports.useEffect(() => {
    if (typeof window === "undefined") return;
    const stored = sessionStorage.getItem("insightflow_dashboards");
    let currentList = stored ? JSON.parse(stored) : [...generatedDashboards];
    const isNew = sessionStorage.getItem("new_dashboard_generated");
    const fileName = sessionStorage.getItem("new_dashboard_filename");
    const newId = sessionStorage.getItem("new_dashboard_generated_id");
    if (isNew) {
      const newDash = {
        id: newId || `DASH-${Math.floor(Math.random() * 1e3)}`,
        title: fileName || "Relatório de Vendas Detectado",
        updatedAt: "Agora mesmo",
        widgets: 14,
        owner: "InsightFlow AI",
        isNew: true
      };
      currentList = [newDash, ...currentList];
      sessionStorage.setItem("insightflow_dashboards", JSON.stringify(currentList));
      sessionStorage.removeItem("new_dashboard_generated");
      sessionStorage.removeItem("new_dashboard_filename");
      sessionStorage.removeItem("new_dashboard_generated_id");
    }
    setList(currentList);
  }, []);
  const handleClearHistory = () => {
    if (typeof window === "undefined") return;
    Object.keys(sessionStorage).forEach((key) => {
      if (key.startsWith("analysis_")) {
        sessionStorage.removeItem(key);
      }
    });
    sessionStorage.removeItem("insightflow_dashboards");
    setList([...generatedDashboards]);
  };
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-8 pb-10", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("header", { className: "flex flex-col gap-4 md:flex-row md:items-center md:justify-between", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("h1", { className: "text-3xl font-bold tracking-tight", children: "Meus Dashboards" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-muted-foreground", children: "Gerencie e visualize suas análises salvas." })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs(Button, { variant: "ghost", className: "rounded-xl h-11 px-4 text-muted-foreground hover:text-destructive hover:bg-destructive/10 gap-2", onClick: handleClearHistory, children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(Trash2, { className: "h-4 w-4" }),
          "Limpar Histórico"
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(Button, { variant: "hero", className: "rounded-2xl h-11 px-6 shadow-lg shadow-primary/20", asChild: true, children: /* @__PURE__ */ jsxRuntimeExports.jsxs(Link, { to: "/app/uploads", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(Plus, { className: "mr-2 h-4 w-4" }),
          "Importar Relatório"
        ] }) })
      ] })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-col gap-4 md:flex-row md:items-center justify-between", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "relative max-w-sm w-full", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(Search, { className: "absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(Input, { placeholder: "Filtrar dashboards...", className: "pl-10 rounded-xl bg-card/50 border-border/40" })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2 bg-card/30 p-1 rounded-xl border border-border/40", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(Button, { variant: "ghost", size: "icon", className: "h-8 w-8 rounded-lg bg-card shadow-sm border border-border/40 text-primary", children: /* @__PURE__ */ jsxRuntimeExports.jsx(LayoutGrid, { className: "h-4 w-4" }) }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(Button, { variant: "ghost", size: "icon", className: "h-8 w-8 rounded-lg text-muted-foreground", children: /* @__PURE__ */ jsxRuntimeExports.jsx(List, { className: "h-4 w-4" }) })
      ] })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("section", { className: "grid gap-6 md:grid-cols-2 lg:grid-cols-3", children: [
      list.map((dash, idx) => /* @__PURE__ */ jsxRuntimeExports.jsxs(motion.article, { initial: {
        opacity: 0,
        y: 20
      }, animate: {
        opacity: 1,
        y: 0
      }, transition: {
        delay: idx * 0.1
      }, className: `group glass-panel overflow-hidden rounded-[2.5rem] border-border/40 transition-all hover:shadow-2xl hover:shadow-primary/5 ${dash.isNew ? "ring-2 ring-primary/40" : ""}`, children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "relative h-48 w-full bg-card/50 overflow-hidden border-b border-border/40", children: [
          dash.isNew && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "absolute top-4 left-4 z-10 flex items-center gap-1.5 bg-primary px-3 py-1 rounded-full shadow-lg shadow-primary/40 animate-pulse", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(Sparkles, { className: "h-3 w-3 text-white" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-[10px] font-bold text-white uppercase tracking-widest", children: "Novo" })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "absolute inset-0 flex items-center justify-center opacity-20 transition-transform group-hover:scale-110", children: idx % 3 === 0 ? /* @__PURE__ */ jsxRuntimeExports.jsx(ChartColumn, { className: "h-24 w-24" }) : idx % 3 === 1 ? /* @__PURE__ */ jsxRuntimeExports.jsx(ChartPie, { className: "h-24 w-24" }) : /* @__PURE__ */ jsxRuntimeExports.jsx(ChartLine, { className: "h-24 w-24" }) }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "absolute inset-0 bg-gradient-to-t from-background via-transparent to-transparent" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "absolute bottom-4 left-4 right-4 flex justify-between items-end", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "text-[10px] uppercase font-bold tracking-widest bg-primary/20 text-primary px-2 py-1 rounded-md backdrop-blur-md", children: [
            dash.widgets,
            " Widgets"
          ] }) })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "p-6", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "text-lg font-bold group-hover:text-primary transition-colors", children: dash.title }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mt-4 flex flex-col gap-2", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2 text-xs text-muted-foreground", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(Clock, { className: "h-3.5 w-3.5" }),
              "Atualizado em ",
              dash.updatedAt
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2 text-xs text-muted-foreground", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(User, { className: "h-3.5 w-3.5" }),
              dash.owner
            ] })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(Button, { variant: "glass", className: "w-full mt-6 rounded-xl h-10 group/btn", asChild: true, children: /* @__PURE__ */ jsxRuntimeExports.jsxs(Link, { to: "/app/dashboards/$dashboardId", params: {
            dashboardId: dash.id
          }, children: [
            "Abrir Relatório",
            /* @__PURE__ */ jsxRuntimeExports.jsx(Plus, { className: "ml-2 h-3.5 w-3.5 transition-transform group-hover/btn:rotate-90" })
          ] }) })
        ] })
      ] }, dash.id)),
      /* @__PURE__ */ jsxRuntimeExports.jsxs(Link, { to: "/app/uploads", className: "flex flex-col items-center justify-center gap-4 rounded-[2.5rem] border-2 border-dashed border-border/60 bg-card/10 p-12 transition-all hover:bg-card/20 hover:border-primary/40 group", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex h-16 w-16 items-center justify-center rounded-[1.5rem] bg-card border border-border/60 text-muted-foreground group-hover:bg-primary group-hover:text-white group-hover:border-primary transition-all shadow-sm", children: /* @__PURE__ */ jsxRuntimeExports.jsx(Plus, { className: "h-8 w-8" }) }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "text-center", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-bold text-foreground", children: "Novo Dashboard" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground mt-1", children: "Crie uma visualização do zero" })
        ] })
      ] })
    ] })
  ] });
}
export {
  DashboardsIndexPage as component
};
