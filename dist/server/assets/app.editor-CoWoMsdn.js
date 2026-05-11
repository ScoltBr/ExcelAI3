import { W as jsxRuntimeExports } from "./server-DiCKCl20.js";
import "node:async_hooks";
import "node:stream/web";
import "node:stream";
function EditorPage() {
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-4", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx("h1", { className: "text-xl font-semibold", children: "Editor visual drag-and-drop" }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "grid gap-4 md:grid-cols-3", children: ["Cards KPI", "Gráfico de linha", "Gráfico de barras", "Pizza", "Área", "Heatmap"].map((widget) => /* @__PURE__ */ jsxRuntimeExports.jsxs("article", { className: "glass-panel cursor-grab rounded-2xl p-4 active:cursor-grabbing", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm font-medium", children: widget }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "mt-1 text-xs text-muted-foreground", children: "Arraste para reorganizar e redimensionar." })
    ] }, widget)) })
  ] });
}
export {
  EditorPage as component
};
