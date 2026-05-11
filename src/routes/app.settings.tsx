import { createFileRoute } from "@tanstack/react-router";
import { 
  User, 
  Settings as SettingsIcon, 
  CreditCard, 
  Bell, 
  Lock, 
  Globe,
  Palette,
  Layout,
  ChevronRight
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { motion } from "framer-motion";

export const Route = createFileRoute("/app/settings")({ component: SettingsPage });

function SettingsPage() {
  const sections = [
    { label: "Perfil", desc: "Informações pessoais e avatar", icon: User },
    { label: "Conta", desc: "Configurações de login e segurança", icon: Lock },
    { label: "Assinatura", desc: "Gerencie seu plano e cobrança", icon: CreditCard, badge: "Growth" },
    { label: "Notificações", desc: "Alertas de IA e sistema", icon: Bell },
    { label: "Personalização", desc: "Temas e interface", icon: Palette },
    { label: "Integrações", desc: "Conecte apps externos", icon: Globe },
    { label: "Workspace", desc: "Gestão da equipe", icon: Layout },
  ];

  return (
    <div className="space-y-8 pb-10">
      <header className="flex items-center gap-3">
        <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-primary/10 text-primary">
          <SettingsIcon className="h-6 w-6" />
        </div>
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Configurações</h1>
          <p className="text-muted-foreground">Personalize sua experiência no InsightFlow.</p>
        </div>
      </header>

      <div className="grid gap-8 lg:grid-cols-[280px_1fr]">
        <aside className="space-y-1">
          {sections.map((section, idx) => (
            <button 
              key={section.label}
              className={`group flex w-full items-center justify-between rounded-2xl px-4 py-3 transition-all hover:bg-card/80 ${idx === 0 ? 'bg-card border border-border/40 shadow-sm' : ''}`}
            >
              <div className="flex items-center gap-3">
                <section.icon className={`h-4 w-4 ${idx === 0 ? 'text-primary' : 'text-muted-foreground'}`} />
                <span className={`text-sm font-medium ${idx === 0 ? 'text-foreground' : 'text-muted-foreground'}`}>{section.label}</span>
              </div>
              {section.badge && (
                <span className="text-[10px] font-bold uppercase tracking-widest text-primary bg-primary/5 px-2 py-0.5 rounded-md">
                  {section.badge}
                </span>
              )}
            </button>
          ))}
        </aside>

        <motion.div 
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          className="glass-panel rounded-[2.5rem] p-8 shadow-sm"
        >
          <div className="flex items-center justify-between mb-8 border-b border-border/40 pb-6">
            <div>
              <h2 className="text-xl font-bold tracking-tight">Perfil Público</h2>
              <p className="text-sm text-muted-foreground">Como outros membros verão você no workspace.</p>
            </div>
            <Button variant="hero" size="sm" className="rounded-xl px-6 h-10">Salvar Alterações</Button>
          </div>

          <div className="space-y-6">
            <div className="flex items-center gap-6">
              <div className="relative group">
                <div className="h-24 w-24 rounded-3xl bg-gradient-to-br from-primary/20 to-secondary/20 flex items-center justify-center border-2 border-dashed border-primary/40 group-hover:border-primary transition-colors cursor-pointer">
                  <User className="h-10 w-10 text-primary/60 group-hover:text-primary transition-colors" />
                </div>
                <div className="absolute -bottom-2 -right-2 h-8 w-8 rounded-xl bg-card border border-border/40 shadow-lg flex items-center justify-center text-muted-foreground hover:text-primary cursor-pointer transition-colors">
                  <Palette className="h-4 w-4" />
                </div>
              </div>
              <div className="flex-1 space-y-1">
                <p className="text-sm font-bold">Foto do Perfil</p>
                <p className="text-xs text-muted-foreground max-w-sm">Recomendamos uma imagem quadrada de pelo menos 400x400px. Máximo de 2MB.</p>
              </div>
            </div>

            <div className="grid gap-4 md:grid-cols-2">
              <div className="space-y-2">
                <label className="text-xs font-bold uppercase tracking-widest text-muted-foreground px-1">Nome Completo</label>
                <input className="h-11 w-full rounded-xl border border-border/60 bg-card/40 px-4 text-sm focus:ring-2 ring-primary/20 outline-none transition-all" defaultValue="Dashboard User" />
              </div>
              <div className="space-y-2">
                <label className="text-xs font-bold uppercase tracking-widest text-muted-foreground px-1">Cargo</label>
                <input className="h-11 w-full rounded-xl border border-border/60 bg-card/40 px-4 text-sm focus:ring-2 ring-primary/20 outline-none transition-all" defaultValue="Analista de Dados Senior" />
              </div>
              <div className="space-y-2 md:col-span-2">
                <label className="text-xs font-bold uppercase tracking-widest text-muted-foreground px-1">Bio</label>
                <textarea className="w-full rounded-xl border border-border/60 bg-card/40 px-4 py-3 text-sm focus:ring-2 ring-primary/20 outline-none transition-all min-h-[100px]" defaultValue="Transformando números em decisões estratégicas no InsightFlow." />
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  );
}
