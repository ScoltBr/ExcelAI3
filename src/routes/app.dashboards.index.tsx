import { useState, useEffect } from "react";
import { createFileRoute, Link } from "@tanstack/react-router";
import { 
  BarChart3, 
  PieChart as PieChartIcon, 
  LineChart, 
  Plus,
  Clock,
  User as UserIcon,
  Search,
  LayoutGrid,
  List,
  Sparkles,
  Trash2
} from "lucide-react";
import { generatedDashboards } from "@/lib/mock-data";
import { Button } from "@/components/ui/button";
import { motion } from "framer-motion";
import { Input } from "@/components/ui/input";

export const Route = createFileRoute("/app/dashboards/")({
  component: DashboardsIndexPage,
});

interface Dashboard {
  id: string;
  title: string;
  updatedAt: string;
  widgets: number;
  owner: string;
  isNew?: boolean;
}

function DashboardsIndexPage() {
  const [list, setList] = useState<Dashboard[]>([]);

  useEffect(() => {
    if (typeof window === "undefined") return;
    
    // Load existing list or use default
    const stored = sessionStorage.getItem("insightflow_dashboards");
    let currentList: Dashboard[] = [...(generatedDashboards as Dashboard[])];
    if (stored) {
      try {
        currentList = JSON.parse(stored);
      } catch (e) {
        console.error("Failed to parse dashboards list", e);
      }
    }
    
    const isNew = sessionStorage.getItem("new_dashboard_generated");
    const fileName = sessionStorage.getItem("new_dashboard_filename");
    const newId = sessionStorage.getItem("new_dashboard_generated_id");
    
    if (isNew) {
      const newDash: Dashboard = {
        id: newId || `DASH-${Math.floor(Math.random() * 1000)}`,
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
    
    // Find all keys starting with analysis_ and remove them
    Object.keys(sessionStorage).forEach(key => {
      if (key.startsWith("analysis_")) {
        sessionStorage.removeItem(key);
      }
    });

    // Reset the main list
    sessionStorage.removeItem("insightflow_dashboards");
    setList([...(generatedDashboards as Dashboard[])]);
  };

  return (
    <div className="space-y-8 pb-10">
      <header className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Meus Dashboards</h1>
          <p className="text-muted-foreground">Gerencie e visualize suas análises salvas.</p>
        </div>
        <div className="flex items-center gap-2">
          <Button 
            variant="ghost" 
            className="rounded-xl h-11 px-4 text-muted-foreground hover:text-destructive hover:bg-destructive/10 gap-2"
            onClick={handleClearHistory}
          >
            <Trash2 className="h-4 w-4" />
            Limpar Histórico
          </Button>
          <Button variant="hero" className="rounded-2xl h-11 px-6 shadow-lg shadow-primary/20" asChild>
            <Link to="/app/uploads">
              <Plus className="mr-2 h-4 w-4" />
              Importar Relatório
            </Link>
          </Button>
        </div>
      </header>

      <div className="flex flex-col gap-4 md:flex-row md:items-center justify-between">
        <div className="relative max-w-sm w-full">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
          <Input placeholder="Filtrar dashboards..." className="pl-10 rounded-xl bg-card/50 border-border/40" />
        </div>
        <div className="flex items-center gap-2 bg-card/30 p-1 rounded-xl border border-border/40">
          <Button variant="ghost" size="icon" className="h-8 w-8 rounded-lg bg-card shadow-sm border border-border/40 text-primary">
            <LayoutGrid className="h-4 w-4" />
          </Button>
          <Button variant="ghost" size="icon" className="h-8 w-8 rounded-lg text-muted-foreground">
            <List className="h-4 w-4" />
          </Button>
        </div>
      </div>

      <section className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {list.map((dash, idx) => (
          <motion.article 
            key={dash.id} 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: idx * 0.1 }}
            className={`group glass-panel overflow-hidden rounded-[2.5rem] border-border/40 transition-all hover:shadow-2xl hover:shadow-primary/5 ${dash.isNew ? 'ring-2 ring-primary/40' : ''}`}
          >
            {/* Mock Thumbnail */}
            <div className="relative h-48 w-full bg-card/50 overflow-hidden border-b border-border/40">
              {dash.isNew && (
                <div className="absolute top-4 left-4 z-10 flex items-center gap-1.5 bg-primary px-3 py-1 rounded-full shadow-lg shadow-primary/40 animate-pulse">
                  <Sparkles className="h-3 w-3 text-white" />
                  <span className="text-[10px] font-bold text-white uppercase tracking-widest">Novo</span>
                </div>
              )}
              <div className="absolute inset-0 flex items-center justify-center opacity-20 transition-transform group-hover:scale-110">
                {idx % 3 === 0 ? <BarChart3 className="h-24 w-24" /> : idx % 3 === 1 ? <PieChartIcon className="h-24 w-24" /> : <LineChart className="h-24 w-24" />}
              </div>
              <div className="absolute inset-0 bg-gradient-to-t from-background via-transparent to-transparent" />
              <div className="absolute bottom-4 left-4 right-4 flex justify-between items-end">
                <span className="text-[10px] uppercase font-bold tracking-widest bg-primary/20 text-primary px-2 py-1 rounded-md backdrop-blur-md">
                  {dash.widgets} Widgets
                </span>
              </div>
            </div>

            <div className="p-6">
              <h2 className="text-lg font-bold group-hover:text-primary transition-colors">{dash.title}</h2>
              <div className="mt-4 flex flex-col gap-2">
                <div className="flex items-center gap-2 text-xs text-muted-foreground">
                  <Clock className="h-3.5 w-3.5" />
                  Atualizado em {dash.updatedAt}
                </div>
                <div className="flex items-center gap-2 text-xs text-muted-foreground">
                  <UserIcon className="h-3.5 w-3.5" />
                  {dash.owner}
                </div>
              </div>
              <Button variant="glass" className="w-full mt-6 rounded-xl h-10 group/btn" asChild>
                <Link to="/app/dashboards/$dashboardId" params={{ dashboardId: dash.id }}>
                  Abrir Relatório
                  <Plus className="ml-2 h-3.5 w-3.5 transition-transform group-hover/btn:rotate-90" />
                </Link>
              </Button>
            </div>
          </motion.article>
        ))}

        {/* Empty State / Add New */}
        <Link 
          to="/app/uploads" 
          className="flex flex-col items-center justify-center gap-4 rounded-[2.5rem] border-2 border-dashed border-border/60 bg-card/10 p-12 transition-all hover:bg-card/20 hover:border-primary/40 group"
        >
          <div className="flex h-16 w-16 items-center justify-center rounded-[1.5rem] bg-card border border-border/60 text-muted-foreground group-hover:bg-primary group-hover:text-white group-hover:border-primary transition-all shadow-sm">
            <Plus className="h-8 w-8" />
          </div>
          <div className="text-center">
            <p className="font-bold text-foreground">Novo Dashboard</p>
            <p className="text-xs text-muted-foreground mt-1">Crie uma visualização do zero</p>
          </div>
        </Link>
      </section>
    </div>
  );
}
