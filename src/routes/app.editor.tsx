import { createFileRoute } from "@tanstack/react-router";

export const Route = createFileRoute("/app/editor")({ component: EditorPage });

function EditorPage() {
  return (
    <div className="space-y-4">
      <h1 className="text-xl font-semibold">Editor visual drag-and-drop</h1>
      <div className="grid gap-4 md:grid-cols-3">
        {["Cards KPI", "Gráfico de linha", "Gráfico de barras", "Pizza", "Área", "Heatmap"].map(
          (widget) => (
            <article
              key={widget}
              className="glass-panel cursor-grab rounded-2xl p-4 active:cursor-grabbing"
            >
              <p className="text-sm font-medium">{widget}</p>
              <p className="mt-1 text-xs text-muted-foreground">
                Arraste para reorganizar e redimensionar.
              </p>
            </article>
          ),
        )}
      </div>
    </div>
  );
}
