import { createFileRoute } from "@tanstack/react-router";
import { 
  Users, 
  DollarSign, 
  TrendingDown, 
  FileUp, 
  BarChart, 
  Wallet,
  ShieldCheck,
  Activity,
  Terminal
} from "lucide-react";
import { motion } from "framer-motion";

export const Route = createFileRoute("/app/admin")({ component: AdminAnalyticsPage });

function AdminAnalyticsPage() {
  const cards = [
    { label: "Usuários totais", value: "1.284", icon: Users, delta: "+12%" },
    { label: "MRR", value: "R$ 94.200", icon: DollarSign, delta: "+8.4%" },
    { label: "Churn", value: "2,1%", icon: TrendingDown, delta: "-0.4%" },
    { label: "Uploads", value: "42.118", icon: FileUp, delta: "+24%" },
    { label: "Dashboards", value: "8.904", icon: BarChart, delta: "+18%" },
    { label: "Receita mensal", value: "R$ 131.000", icon: Wallet, delta: "+9.2%" },
  ];

  return (
    <div className="space-y-8 pb-10">
      <header className="flex items-center gap-3">
        <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-primary/10 text-primary">
          <ShieldCheck className="h-6 w-6" />
        </div>
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Admin Analytics</h1>
          <p className="text-muted-foreground">Visão geral do ecossistema InsightFlow.</p>
        </div>
      </header>

      <section className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
        {cards.map((item, idx) => (
          <motion.article 
            key={item.label} 
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: idx * 0.05 }}
            className="glass-panel group rounded-3xl p-6 shadow-sm hover:shadow-xl hover:shadow-primary/5 transition-all"
          >
            <div className="flex items-center justify-between mb-4">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-card border border-border/40 text-muted-foreground group-hover:text-primary transition-colors">
                <item.icon className="h-5 w-5" />
              </div>
              <span className="text-xs font-bold text-success bg-success/10 px-2 py-1 rounded-lg">{item.delta}</span>
            </div>
            <p className="text-sm font-medium text-muted-foreground">{item.label}</p>
            <p className="mt-1 text-2xl font-bold tracking-tight">{item.value}</p>
          </motion.article>
        ))}
      </section>

      <article className="glass-panel rounded-3xl p-6 shadow-sm">
        <div className="flex items-center gap-3 mb-6">
          <Activity className="h-5 w-5 text-primary" />
          <h2 className="text-xl font-bold tracking-tight">Status do Sistema</h2>
        </div>
        
        <div className="space-y-3 font-mono text-xs">
          {[
            { type: "info", msg: "Pipeline de upload saudável em us-east-1", time: "Agora" },
            { type: "warn", msg: "2 tentativas de reprocessamento detectadas em ETL-Worker-4", time: "5 min atrás" },
            { type: "info", msg: "Sincronização de faturamento concluída (Stripe)", time: "12 min atrás" },
            { type: "info", msg: "Novo usuário registrado: marli@insightflow.ai", time: "1h atrás" },
          ].map((log, i) => (
            <div key={i} className="flex items-center gap-4 p-3 rounded-xl border border-border/20 bg-card/20 group hover:bg-card/40 transition-colors">
              <span className={`h-2 w-2 rounded-full ${log.type === 'info' ? 'bg-primary' : 'bg-orange-500'}`} />
              <span className="text-[10px] font-bold uppercase tracking-widest text-muted-foreground w-20">{log.type}</span>
              <span className="flex-1 text-foreground/80">{log.msg}</span>
              <span className="text-[10px] text-muted-foreground">{log.time}</span>
            </div>
          ))}
        </div>
        
        <div className="mt-6 flex items-center gap-2 p-3 rounded-2xl bg-card/40 border border-border/40 text-xs text-muted-foreground">
          <Terminal className="h-4 w-4" />
          <span>Console de desenvolvedor ativo. Digite "/" para comandos rápidos.</span>
        </div>
      </article>
    </div>
  );
}
