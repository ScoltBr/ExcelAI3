import { createFileRoute, Link } from "@tanstack/react-router";
import { 
  Area, 
  AreaChart, 
  CartesianGrid, 
  ResponsiveContainer, 
  Tooltip, 
  XAxis,
  YAxis,
} from "recharts";
import { 
  TrendingUp, 
  Users, 
  PhoneCall, 
  Clock,
  AlertTriangle,
  Activity,
  ArrowUpRight,
  ArrowDownRight,
  FileText,
  CheckCircle2,
} from "lucide-react";
import { uploadsHistory, kpis, callVolumeData } from "@/lib/mock-data";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";

export const Route = createFileRoute("/app/")({ component: AppOverview });

function AppOverview() {
  const kpiIcons = [PhoneCall, Clock, AlertTriangle, Activity];

  return (
    <div className="space-y-8 pb-10">
      <header className="flex flex-col gap-2 md:flex-row md:items-center md:justify-between">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Painel de Controle</h1>
          <p className="text-muted-foreground">Bem-vindo ao seu centro de inteligência de dados.</p>
        </div>
        <div className="flex items-center gap-2">
          <Button variant="glass" size="sm" className="h-10 rounded-xl px-4">Exportar PDF</Button>
          <Button variant="hero" size="sm" className="h-10 rounded-xl px-4">Nova Meta</Button>
        </div>
      </header>

      <section className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        {kpis.map((item, idx) => {
          const Icon = kpiIcons[idx % kpiIcons.length];
          const isPositive = !item.delta.includes("-");
          
          return (
            <motion.article 
              key={item.label} 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: idx * 0.1 }}
              className="glass-panel relative overflow-hidden rounded-3xl p-6 shadow-sm transition-all hover:shadow-xl hover:shadow-primary/5 group"
            >
              <div className="flex items-center justify-between">
                <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-primary/10 text-primary transition-colors group-hover:bg-primary group-hover:text-white">
                  <Icon className="h-6 w-6" />
                </div>
                <div className={`flex items-center gap-1 text-xs font-bold ${isPositive ? 'text-success' : 'text-red-500'}`}>
                  {isPositive ? <ArrowUpRight className="h-3 w-3" /> : <ArrowDownRight className="h-3 w-3" />}
                  {item.delta}
                </div>
              </div>
              <div className="mt-4">
                <p className="text-sm font-medium text-muted-foreground">{item.label}</p>
                <p className="text-2xl font-bold tracking-tight mt-1">{item.value}</p>
              </div>
              <div className="absolute bottom-0 left-0 h-1 w-full bg-gradient-to-r from-transparent via-primary/20 to-transparent opacity-0 transition-opacity group-hover:opacity-100" />
            </motion.article>
          );
        })}
      </section>

      <div className="grid gap-6 lg:grid-cols-3">
        <motion.article 
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          className="glass-panel lg:col-span-2 rounded-3xl p-6 shadow-sm"
        >
          <div className="flex items-center justify-between mb-8">
            <div>
              <h2 className="text-xl font-bold tracking-tight">Volume de Chamadas</h2>
              <p className="text-sm text-muted-foreground">Distribuição do volume de chamadas ao longo do dia.</p>
            </div>
            <select className="bg-card/50 border border-border/40 rounded-xl px-3 py-1.5 text-xs font-medium focus:ring-2 ring-primary/20 outline-none">
              <option>Hoje</option>
              <option>Ontem</option>
            </select>
          </div>
          
          <div className="h-[350px] w-full">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={callVolumeData}>
                <defs>
                  <linearGradient id="colorRevenue" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="var(--color-primary)" stopOpacity={0.3}/>
                    <stop offset="95%" stopColor="var(--color-primary)" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="var(--color-border)" opacity={0.5} />
                <XAxis 
                  dataKey="time" 
                  axisLine={false} 
                  tickLine={false} 
                  tick={{ fill: 'var(--color-muted-foreground)', fontSize: 12 }}
                  dy={10}
                />
                <YAxis 
                  axisLine={false} 
                  tickLine={false} 
                  tick={{ fill: 'var(--color-muted-foreground)', fontSize: 12 }}
                  tickFormatter={(val) => `${val}`}
                />
                <Tooltip 
                  contentStyle={{ 
                    backgroundColor: 'var(--color-card)', 
                    borderRadius: '16px', 
                    border: '1px solid var(--color-border)',
                    boxShadow: '0 10px 15px -3px rgb(0 0 0 / 0.1)'
                  }}
                  itemStyle={{ color: 'var(--color-primary)', fontWeight: 'bold' }}
                />
                <Area 
                  type="monotone" 
                  dataKey="calls" 
                  stroke="var(--color-primary)" 
                  strokeWidth={3}
                  fillOpacity={1} 
                  fill="url(#colorRevenue)" 
                />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </motion.article>

        <motion.article 
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          className="glass-panel rounded-3xl p-6 shadow-sm border-primary/10 flex flex-col"
        >
          <div className="flex items-center gap-2 mb-6">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-secondary/10 text-secondary">
              <FileText className="h-5 w-5" />
            </div>
            <div>
              <h2 className="text-lg font-bold">Arquivos Recentes</h2>
              <p className="text-xs text-muted-foreground">Últimos relatórios processados</p>
            </div>
          </div>

          <div className="space-y-4 flex-1">
            {uploadsHistory.map((upload) => (
              <div 
                key={upload.id} 
                className="group relative flex items-center justify-between p-4 rounded-2xl border border-border/40 bg-card/40 transition-all hover:bg-card/70"
              >
                <div className="flex items-center gap-3">
                  <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-primary/5 text-primary">
                    <CheckCircle2 className="h-4 w-4" />
                  </div>
                  <div>
                    <p className="text-sm font-medium text-foreground">{upload.file}</p>
                    <p className="text-xs text-muted-foreground mt-0.5">{upload.createdAt}</p>
                  </div>
                </div>
                <div className="text-right">
                  <p className="text-xs font-bold text-success">{upload.status}</p>
                  <p className="text-[10px] text-muted-foreground mt-0.5">{upload.rows} linhas</p>
                </div>
              </div>
            ))}
          </div>

          <div className="mt-6">
            <Button variant="hero" className="w-full rounded-xl h-10 text-xs" asChild>
              <Link to="/app/uploads">Novo Upload</Link>
            </Button>
          </div>
        </motion.article>
      </div>
    </div>
  );
}
