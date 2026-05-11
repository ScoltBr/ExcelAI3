import { r as reactExports, W as jsxRuntimeExports } from "./server-DiCKCl20.js";
import { B as Button } from "./button-CrXYwRsy.js";
import { I as Input } from "./input-BBvo0oYp.js";
import { P as Plus } from "./plus-BpNW9ycK.js";
import { c as createLucideIcon, m as motion } from "./proxy-B68YtwVa.js";
import { S as Sparkles } from "./sparkles-W_lKM67E.js";
import { B as Brain } from "./brain-B0dc4mx-.js";
import { U as User } from "./user-Ck-bJcaN.js";
import { S as Search } from "./search-UUmTN-jV.js";
import "node:async_hooks";
import "node:stream/web";
import "node:stream";
const __iconNode$3 = [
  ["path", { d: "M12 8V4H8", key: "hb8ula" }],
  ["rect", { width: "16", height: "12", x: "4", y: "8", rx: "2", key: "enze0r" }],
  ["path", { d: "M2 14h2", key: "vft8re" }],
  ["path", { d: "M20 14h2", key: "4cs60a" }],
  ["path", { d: "M15 13v2", key: "1xurst" }],
  ["path", { d: "M9 13v2", key: "rq6x2g" }]
];
const Bot = createLucideIcon("bot", __iconNode$3);
const __iconNode$2 = [
  [
    "path",
    {
      d: "M22 17a2 2 0 0 1-2 2H6.828a2 2 0 0 0-1.414.586l-2.202 2.202A.71.71 0 0 1 2 21.286V5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2z",
      key: "18887p"
    }
  ]
];
const MessageSquare = createLucideIcon("message-square", __iconNode$2);
const __iconNode$1 = [
  ["path", { d: "M21 12a9 9 0 0 0-9-9 9.75 9.75 0 0 0-6.74 2.74L3 8", key: "14sxne" }],
  ["path", { d: "M3 3v5h5", key: "1xhq8a" }],
  ["path", { d: "M3 12a9 9 0 0 0 9 9 9.75 9.75 0 0 0 6.74-2.74L21 16", key: "1hlbsb" }],
  ["path", { d: "M16 16h5v5", key: "ccwih5" }]
];
const RefreshCcw = createLucideIcon("refresh-ccw", __iconNode$1);
const __iconNode = [
  [
    "path",
    {
      d: "M14.536 21.686a.5.5 0 0 0 .937-.024l6.5-19a.496.496 0 0 0-.635-.635l-19 6.5a.5.5 0 0 0-.024.937l7.93 3.18a2 2 0 0 1 1.112 1.11z",
      key: "1ffxy3"
    }
  ],
  ["path", { d: "m21.854 2.147-10.94 10.939", key: "12cjpa" }]
];
const Send = createLucideIcon("send", __iconNode);
function AiChatPage() {
  const [messages, setMessages] = reactExports.useState([{
    role: "assistant",
    content: "Olá! Sou seu assistente analítico. Posso ajudar você a entender tendências, identificar gargalos ou criar visualizações personalizadas. O que vamos analisar hoje?",
    timestamp: "10:00"
  }]);
  const [question, setQuestion] = reactExports.useState("");
  const [isTyping, setIsTyping] = reactExports.useState(false);
  const scrollRef = reactExports.useRef(null);
  reactExports.useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages, isTyping]);
  const handleSend = (e) => {
    e.preventDefault();
    if (!question.trim() || isTyping) return;
    const userMsg = {
      role: "user",
      content: question,
      timestamp: (/* @__PURE__ */ new Date()).toLocaleTimeString([], {
        hour: "2-digit",
        minute: "2-digit"
      })
    };
    setMessages((prev) => [...prev, userMsg]);
    setQuestion("");
    setIsTyping(true);
    setTimeout(() => {
      const responses = ["Analisei os dados de vendas do último trimestre e notei que o segmento de eletrônicos cresceu 12%, impulsionado principalmente pela categoria de wearables.", "Com base nos dados importados, recomendo focar em retenção no próximo mês, já que a taxa de churn subiu levemente (0.5%) entre usuários do plano Basic.", "Gerei um novo gráfico de dispersão correlacionando tempo de uso e satisfação do cliente. Posso adicioná-lo ao seu dashboard principal?"];
      const aiMsg = {
        role: "assistant",
        content: responses[Math.floor(Math.random() * responses.length)],
        timestamp: (/* @__PURE__ */ new Date()).toLocaleTimeString([], {
          hour: "2-digit",
          minute: "2-digit"
        })
      };
      setMessages((prev) => [...prev, aiMsg]);
      setIsTyping(false);
    }, 1500);
  };
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex h-[calc(100vh-12rem)] gap-6", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("aside", { className: "hidden w-64 flex-col gap-4 lg:flex", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs(Button, { variant: "hero", className: "w-full rounded-2xl h-11 justify-start gap-2 px-4 shadow-lg shadow-primary/10", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(Plus, { className: "h-4 w-4" }),
        "Novo Chat"
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex-1 space-y-2 overflow-y-auto pr-2", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-[10px] uppercase font-bold tracking-widest text-muted-foreground/60 px-2 mt-4", children: "Recentes" }),
        ["Análise de Churn Q3", "Performance de Vendas", "Previsão de Receita", "Segmentação de Clientes"].map((chat, i) => /* @__PURE__ */ jsxRuntimeExports.jsxs("button", { className: `flex w-full items-center gap-3 rounded-xl px-3 py-2.5 text-sm transition-all hover:bg-card/80 text-left ${i === 0 ? "bg-card border border-border/40 text-foreground font-medium" : "text-muted-foreground"}`, children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(MessageSquare, { className: "h-4 w-4" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "truncate", children: chat })
        ] }, chat))
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "glass-panel rounded-2xl p-4 bg-primary/5 border-primary/10", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2 mb-2", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(Sparkles, { className: "h-4 w-4 text-primary" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs font-bold uppercase tracking-widest text-primary", children: "Dica Pro" })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-[11px] leading-relaxed text-muted-foreground", children: 'Tente perguntar: "Qual a projeção de faturamento para os próximos 6 meses baseada no histórico?"' })
      ] })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("article", { className: "flex flex-1 flex-col glass-panel rounded-[2.5rem] shadow-sm overflow-hidden border-border/40", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("header", { className: "flex items-center justify-between border-b border-border/40 bg-card/30 px-6 py-4", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-3", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-primary to-secondary text-white", children: /* @__PURE__ */ jsxRuntimeExports.jsx(Brain, { className: "h-6 w-6" }) }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "text-sm font-bold", children: "IA Analytics" }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-1.5", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "h-1.5 w-1.5 rounded-full bg-success animate-pulse" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-[10px] text-muted-foreground uppercase font-bold tracking-widest", children: "Online • Engine v4.0" })
            ] })
          ] })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(Button, { variant: "ghost", size: "icon", className: "h-9 w-9 rounded-xl border border-border/40", children: /* @__PURE__ */ jsxRuntimeExports.jsx(RefreshCcw, { className: "h-4 w-4 text-muted-foreground" }) })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { ref: scrollRef, className: "flex-1 overflow-y-auto p-6 space-y-6 scroll-smooth", children: [
        messages.map((m, i) => /* @__PURE__ */ jsxRuntimeExports.jsxs(motion.div, { initial: {
          opacity: 0,
          y: 10,
          scale: 0.98
        }, animate: {
          opacity: 1,
          y: 0,
          scale: 1
        }, className: `flex gap-4 ${m.role === "user" ? "flex-row-reverse" : ""}`, children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: `flex h-9 w-9 shrink-0 items-center justify-center rounded-xl ${m.role === "user" ? "bg-primary text-white" : "bg-card border border-border/40 text-primary"}`, children: m.role === "user" ? /* @__PURE__ */ jsxRuntimeExports.jsx(User, { className: "h-5 w-5" }) : /* @__PURE__ */ jsxRuntimeExports.jsx(Bot, { className: "h-5 w-5" }) }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: `flex max-w-[80%] flex-col gap-1.5 ${m.role === "user" ? "items-end" : ""}`, children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: `rounded-2xl px-4 py-3 text-sm leading-relaxed shadow-sm ${m.role === "user" ? "bg-primary text-white rounded-tr-none" : "bg-card border border-border/40 rounded-tl-none"}`, children: m.content }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-[10px] text-muted-foreground uppercase font-bold tracking-widest px-1", children: m.timestamp })
          ] })
        ] }, i)),
        isTyping && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex gap-4", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-card border border-border/40 text-primary", children: /* @__PURE__ */ jsxRuntimeExports.jsx(Bot, { className: "h-5 w-5" }) }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-1.5 rounded-2xl bg-card border border-border/40 px-4 py-3", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "h-1.5 w-1.5 animate-bounce rounded-full bg-primary/40 [animation-delay:-0.3s]" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "h-1.5 w-1.5 animate-bounce rounded-full bg-primary/40 [animation-delay:-0.15s]" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "h-1.5 w-1.5 animate-bounce rounded-full bg-primary/40" })
          ] })
        ] })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("footer", { className: "p-6 pt-0 bg-transparent", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("form", { onSubmit: handleSend, className: "relative flex items-center", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "absolute left-4 flex gap-2", children: /* @__PURE__ */ jsxRuntimeExports.jsx(Button, { type: "button", variant: "ghost", size: "icon", className: "h-8 w-8 rounded-lg text-muted-foreground", children: /* @__PURE__ */ jsxRuntimeExports.jsx(Search, { className: "h-4 w-4" }) }) }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(Input, { className: "h-14 w-full rounded-2xl border-border/60 bg-card/50 pl-14 pr-16 focus:ring-primary/20 transition-all text-sm", value: question, onChange: (e) => setQuestion(e.target.value), placeholder: "Digite sua dúvida sobre os dados..." }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "absolute right-2 flex gap-2", children: /* @__PURE__ */ jsxRuntimeExports.jsx(Button, { variant: "hero", type: "submit", size: "icon", className: "h-10 w-10 rounded-xl shadow-lg shadow-primary/20", disabled: !question.trim() || isTyping, children: /* @__PURE__ */ jsxRuntimeExports.jsx(Send, { className: "h-4 w-4" }) }) })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "mt-3 text-center text-[10px] text-muted-foreground uppercase font-bold tracking-widest", children: "InsightFlow AI pode cometer erros. Verifique informações importantes." })
      ] })
    ] })
  ] });
}
export {
  AiChatPage as component
};
