import { Link } from "@tanstack/react-router";
import { motion } from "framer-motion";
import {
  ArrowRight,
  Brain,
  ChartNoAxesCombined,
  Database,
  FileSpreadsheet,
  Gauge,
  ShieldCheck,
  Sparkles,
  Zap,
  Layout,
  MousePointer2,
  Lock,
  Globe,
  Plus,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { faqItems, kpis, generatedDashboards } from "@/lib/mock-data";
import { createFileRoute } from "@tanstack/react-router";

export const Route = createFileRoute("/")({
  component: LandingPage,
});

const fadeInUp = {
  initial: { opacity: 0, y: 20 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] },
};

function LandingPage() {
  return (
    <div className="min-h-screen bg-[#0F172A] text-[#E5E7EB] selection:bg-primary/30">
      {/* Background patterns */}
      <div className="fixed inset-0 pointer-events-none z-0">
        <div className="absolute top-0 left-1/4 w-[500px] h-[500px] bg-primary/10 rounded-full blur-[120px] opacity-50" />
        <div className="absolute bottom-0 right-1/4 w-[600px] h-[600px] bg-secondary/10 rounded-full blur-[140px] opacity-40" />
        <div className="premium-grid absolute inset-0 opacity-[0.15]" />
      </div>

      <header className="sticky top-0 z-50 border-b border-border/40 bg-background/60 backdrop-blur-xl">
        <div className="mx-auto flex w-full max-w-7xl items-center justify-between px-6 py-4">
          <Link to="/" className="flex items-center gap-2.5 text-lg font-bold tracking-tight">
            <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-primary to-secondary text-white shadow-lg shadow-primary/20">
              <Sparkles className="h-5 w-5" />
            </div>
            <span>InsightFlow AI</span>
          </Link>
          <nav className="hidden md:flex items-center gap-8 text-sm font-medium text-muted-foreground">
            <a href="#features" className="hover:text-foreground transition-colors">Funcionalidades</a>
            <a href="#how-it-works" className="hover:text-foreground transition-colors">Como funciona</a>
            <a href="#pricing" className="hover:text-foreground transition-colors">Preços</a>
          </nav>
          <div className="flex items-center gap-3">
            <Button variant="ghost" size="sm" asChild className="hidden sm:inline-flex">
              <Link to="/login">Entrar</Link>
            </Button>
            <Button variant="hero" size="sm" asChild>
              <Link to="/signup">Testar Grátis</Link>
            </Button>
          </div>
        </div>
      </header>

      <main className="relative z-10">
        {/* Hero Section */}
        <section className="relative overflow-hidden px-6 pb-24 pt-24 md:pb-32 md:pt-32">
          <div className="mx-auto max-w-7xl">
            <div className="grid gap-16 lg:grid-cols-[1.1fr_0.9fr] lg:items-center">
              <motion.div
                initial="initial"
                animate="animate"
                variants={{
                  animate: { transition: { staggerChildren: 0.1 } }
                }}
                className="space-y-8"
              >
                <motion.div variants={fadeInUp} className="inline-flex items-center gap-2 rounded-full border border-primary/20 bg-primary/10 px-4 py-1.5 text-xs font-semibold text-primary">
                  <Zap className="h-3.5 w-3.5" />
                  Geração de dashboards em segundos com GPT-4o
                </motion.div>
                <motion.h1 variants={fadeInUp} className="text-5xl font-extrabold leading-[1.1] tracking-tight md:text-6xl lg:text-7xl">
                  Transforme planilhas Excel em <span className="bg-gradient-to-r from-primary via-secondary to-primary bg-[length:200%_auto] bg-clip-text text-transparent animate-gradient">dashboards inteligentes</span> com IA
                </motion.h1>
                <motion.p variants={fadeInUp} className="max-w-xl text-lg text-muted-foreground md:text-xl leading-relaxed">
                  Faça upload do seu Excel e receba análises visuais automáticas em segundos. Insights profundos sem fórmulas complexas.
                </motion.p>
                <motion.div variants={fadeInUp} className="flex flex-wrap gap-4 pt-4">
                  <Button variant="hero" size="xl" asChild>
                    <Link to="/signup">
                      Começar agora
                      <ArrowRight className="ml-2 h-5 w-5" />
                    </Link>
                  </Button>
                  <Button variant="glass" size="xl" asChild>
                    <Link to="/login">Ver demonstração</Link>
                  </Button>
                </motion.div>
                <motion.div variants={fadeInUp} className="grid grid-cols-2 gap-4 pt-8 md:grid-cols-4">
                  {kpis.slice(0, 4).map((item) => (
                    <div key={item.label} className="glass-panel group rounded-2xl p-4 transition-all hover:border-primary/40">
                      <p className="text-[10px] font-bold uppercase tracking-wider text-muted-foreground/70">{item.label}</p>
                      <p className="mt-1.5 text-xl font-bold tracking-tight">{item.value}</p>
                      <span className="mt-1 inline-block text-[10px] font-bold text-success">{item.delta}</span>
                    </div>
                  ))}
                </motion.div>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, scale: 0.9, x: 20 }}
                animate={{ opacity: 1, scale: 1, x: 0 }}
                transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1], delay: 0.2 }}
                className="relative"
              >
                <div className="absolute -inset-0.5 rounded-[2.5rem] bg-gradient-to-br from-primary/30 to-secondary/30 blur-2xl opacity-50" />
                <div className="glass-panel relative rounded-[2.2rem] border-border/50 p-3 shadow-2xl">
                  <div className="overflow-hidden rounded-[1.8rem] border border-border/40 bg-background/80">
                    <div className="flex items-center justify-between border-b border-border/40 bg-muted/30 px-5 py-3">
                      <div className="flex gap-1.5">
                        <div className="h-2.5 w-2.5 rounded-full bg-destructive/40" />
                        <div className="h-2.5 w-2.5 rounded-full bg-yellow-500/40" />
                        <div className="h-2.5 w-2.5 rounded-full bg-success/40" />
                      </div>
                      <div className="text-[10px] font-medium text-muted-foreground tracking-widest uppercase">sales_data_q3.xlsx</div>
                      <div className="h-4 w-4 rounded-md bg-muted/50" />
                    </div>
                    <div className="p-6">
                      <div className="flex items-center justify-between mb-6">
                        <h4 className="text-sm font-bold">Faturamento Consolidado</h4>
                        <div className="flex gap-2">
                          <div className="h-6 w-12 rounded-lg bg-primary/20" />
                          <div className="h-6 w-6 rounded-lg bg-muted/40" />
                        </div>
                      </div>
                      <div className="grid grid-cols-3 gap-3 mb-6">
                        {[1, 2, 3].map(i => (
                          <div key={i} className="h-16 rounded-xl bg-muted/20 animate-pulse" />
                        ))}
                      </div>
                      <div className="space-y-4">
                        <div className="h-32 rounded-2xl bg-gradient-to-t from-primary/10 to-transparent flex items-end gap-2 p-4">
                          {[40, 70, 45, 90, 65, 80, 55, 85].map((h, i) => (
                            <motion.div
                              key={i}
                              initial={{ height: 0 }}
                              animate={{ height: `${h}%` }}
                              transition={{ duration: 1, delay: 0.5 + i * 0.1 }}
                              className="flex-1 rounded-t-lg bg-primary/40"
                            />
                          ))}
                        </div>
                        <div className="flex justify-between items-center px-2">
                          <div className="h-2 w-24 rounded-full bg-muted/30" />
                          <div className="h-2 w-12 rounded-full bg-muted/30" />
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </motion.div>
            </div>
          </div>
        </section>

        {/* How it works */}
        <section id="how-it-works" className="py-24 bg-muted/20 border-y border-border/40">
          <div className="mx-auto max-w-7xl px-6">
            <div className="text-center max-w-2xl mx-auto mb-16 space-y-4">
              <h2 className="text-3xl font-bold md:text-4xl">Do Excel ao Dashboard em 3 passos</h2>
              <p className="text-muted-foreground">Esqueça tabelas dinâmicas e fórmulas complicadas. Deixe a nossa IA fazer o trabalho pesado por você.</p>
            </div>
            <div className="grid gap-8 md:grid-cols-3">
              {[
                { icon: FileSpreadsheet, title: "1. Upload do Arquivo", desc: "Arraste seu arquivo .xlsx ou .csv. Suportamos grandes volumes de dados sem lentidão.", color: "text-primary" },
                { icon: Brain, title: "2. Análise Instantânea", desc: "Nossa IA detecta automaticamente padrões, anomalias e as melhores métricas para o seu negócio.", color: "text-secondary" },
                { icon: Layout, title: "3. Dashboard Pronto", desc: "Receba visualizações profissionais prontas para apresentação e tomada de decisão estratégica.", color: "text-success" },
              ].map((item, idx) => (
                <motion.div
                  key={item.title}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: idx * 0.1 }}
                  className="glass-panel group rounded-3xl p-8 relative overflow-hidden"
                >
                  <div className={`mb-6 flex h-14 w-14 items-center justify-center rounded-2xl bg-muted/50 ${item.color}`}>
                    <item.icon className="h-7 w-7" />
                  </div>
                  <h3 className="text-xl font-bold mb-3">{item.title}</h3>
                  <p className="text-muted-foreground leading-relaxed">{item.desc}</p>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* Benefits Section */}
        <section id="features" className="py-24">
          <div className="mx-auto max-w-7xl px-6">
            <div className="flex flex-col md:flex-row justify-between items-end gap-6 mb-16">
              <div className="max-w-xl space-y-4 text-left">
                <h2 className="text-3xl font-bold md:text-4xl tracking-tight">Análises que levam sua empresa ao próximo nível</h2>
                <p className="text-muted-foreground">Potencialize sua gestão com ferramentas que antes estavam disponíveis apenas para grandes corporações.</p>
              </div>
              <Button variant="outline" className="rounded-full">Ver todas as funções</Button>
            </div>
            <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
              {[
                { icon: Gauge, title: "Detecção de Tendências", desc: "Saiba exatamente para onde seus números estão indo antes mesmo de acontecer." },
                { icon: ShieldCheck, title: "Qualidade de Dados", desc: "Identificamos e limpamos inconsistências em suas planilhas automaticamente." },
                { icon: MousePointer2, title: "Editor Drag-and-Drop", desc: "Personalize seus dashboards com facilidade total. Mude tudo em um clique." },
                { icon: Lock, title: "Segurança Enterprise", desc: "Seus dados são criptografados e nunca compartilhados. Privacidade total." },
                { icon: Globe, title: "Compartilhamento", desc: "Gere links de acesso para sua equipe ou clientes com controle de permissão." },
                { icon: Plus, title: "Múltiplas Fontes", desc: "Conecte diferentes planilhas e cruze dados para visões ainda mais profundas." },
              ].map((benefit, idx) => (
                <div key={benefit.title} className="glass-panel group p-6 rounded-2xl border-transparent hover:border-border/60 transition-all">
                  <div className="flex items-center gap-4 mb-4">
                    <div className="p-2 rounded-xl bg-primary/10 text-primary">
                      <benefit.icon className="h-5 w-5" />
                    </div>
                    <h4 className="font-bold">{benefit.title}</h4>
                  </div>
                  <p className="text-sm text-muted-foreground leading-relaxed">{benefit.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Pricing */}
        <section id="pricing" className="py-24 bg-muted/10 border-t border-border/40">
          <div className="mx-auto max-w-7xl px-6">
            <div className="text-center max-w-2xl mx-auto mb-16 space-y-4">
              <h2 className="text-3xl font-bold md:text-4xl">Planos flexíveis para seu crescimento</h2>
              <p className="text-muted-foreground">Comece grátis e escale conforme sua necessidade de análise aumenta.</p>
            </div>
            <div className="grid gap-8 md:grid-cols-3">
              {[
                { name: "Starter", price: "R$ 0", desc: "Perfeito para iniciantes e pequenos projetos.", features: ["3 Dashboards", "10 Uploads/mês", "Análise básica", "Exportação PNG"] },
                { name: "Pro", price: "R$ 149", desc: "A escolha ideal para times em crescimento.", features: ["Dashboards ilimitados", "200 Uploads/mês", "IA Avançada", "Exportação PDF/Excel", "Links compartilháveis"], popular: true },
                { name: "Enterprise", price: "Sob consulta", desc: "Poder total para grandes corporações.", features: ["Customização total", "SSO & SAML", "Suporte 24/7", "Treinamento IA", "Infra dedicada"] },
              ].map((plan) => (
                <div key={plan.name} className={`glass-panel group p-8 rounded-[2rem] relative overflow-hidden flex flex-col ${plan.popular ? "border-primary/50 ring-1 ring-primary/20" : ""}`}>
                  {plan.popular && <div className="absolute top-0 right-0 bg-primary text-white text-[10px] font-bold px-4 py-1.5 rounded-bl-xl tracking-wider uppercase">Mais popular</div>}
                  <div className="mb-8">
                    <p className="text-sm font-bold text-muted-foreground uppercase tracking-widest mb-2">{plan.name}</p>
                    <div className="flex items-baseline gap-1">
                      <span className="text-4xl font-extrabold">{plan.price}</span>
                      {plan.price !== "Sob consulta" && <span className="text-sm text-muted-foreground">/mês</span>}
                    </div>
                    <p className="mt-4 text-sm text-muted-foreground leading-relaxed">{plan.desc}</p>
                  </div>
                  <ul className="space-y-4 mb-10 flex-1">
                    {plan.features.map(f => (
                      <li key={f} className="flex items-center gap-3 text-sm">
                        <div className="h-5 w-5 rounded-full bg-success/20 flex items-center justify-center">
                          <Plus className="h-3 w-3 text-success rotate-45" />
                        </div>
                        {f}
                      </li>
                    ))}
                  </ul>
                  <Button variant={plan.popular ? "hero" : "glass"} className="w-full rounded-2xl py-6" asChild>
                    <Link to="/signup">{plan.price === "R$ 0" ? "Começar Grátis" : "Assinar agora"}</Link>
                  </Button>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* FAQ Section */}
        <section className="py-24 max-w-4xl mx-auto px-6">
          <h2 className="text-3xl font-bold mb-12 text-center">Perguntas Frequentes</h2>
          <div className="space-y-4">
            {faqItems.map((faq) => (
              <div key={faq.question} className="glass-panel group rounded-3xl p-6 hover:border-border/60 transition-colors">
                <h3 className="text-lg font-bold mb-3 flex items-center gap-3">
                  <div className="h-1.5 w-1.5 rounded-full bg-primary" />
                  {faq.question}
                </h3>
                <p className="text-sm text-muted-foreground leading-relaxed pl-4.5">{faq.answer}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Final CTA */}
        <section className="py-24 px-6">
          <div className="mx-auto max-w-5xl glass-panel signature-glow rounded-[3rem] p-12 md:p-20 text-center overflow-hidden">
            <div className="absolute top-0 right-0 -mr-20 -mt-20 w-80 h-80 bg-primary/20 rounded-full blur-[80px]" />
            <h2 className="text-4xl font-extrabold md:text-5xl mb-6 leading-tight">Pronto para dar vida aos seus dados?</h2>
            <p className="text-xl text-muted-foreground mb-10 max-w-2xl mx-auto">Junte-se a centenas de gestores que transformaram sua maneira de analisar negócios.</p>
            <Button variant="hero" size="xl" asChild className="rounded-2xl px-12">
              <Link to="/signup">Começar Gratuitamente Agora</Link>
            </Button>
          </div>
        </section>
      </main>

      <footer className="border-t border-border/40 py-16 bg-muted/10 relative z-10">
        <div className="mx-auto max-w-7xl px-6 grid gap-12 md:grid-cols-4 lg:grid-cols-5">
          <div className="col-span-2 lg:col-span-2 space-y-6">
            <Link to="/" className="flex items-center gap-2.5 text-lg font-bold tracking-tight">
              <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-primary to-secondary text-white shadow-lg">
                <Sparkles className="h-5 w-5" />
              </div>
              <span>InsightFlow AI</span>
            </Link>
            <p className="text-sm text-muted-foreground max-w-xs leading-relaxed">
              A próxima geração de analytics empresarial movida por inteligência artificial generativa.
            </p>
            <div className="flex items-center gap-4 pt-2">
              <div className="h-9 w-9 rounded-xl bg-muted/50 border border-border/60 hover:border-primary/50 transition-colors cursor-pointer" />
              <div className="h-9 w-9 rounded-xl bg-muted/50 border border-border/60 hover:border-primary/50 transition-colors cursor-pointer" />
              <div className="h-9 w-9 rounded-xl bg-muted/50 border border-border/60 hover:border-primary/50 transition-colors cursor-pointer" />
            </div>
          </div>
          <div>
            <h4 className="font-bold text-sm uppercase tracking-widest mb-6">Produto</h4>
            <ul className="space-y-4 text-sm text-muted-foreground">
              <li><Link to="/">Funcionalidades</Link></li>
              <li><Link to="/">Integrações</Link></li>
              <li><Link to="/">Dashboard IA</Link></li>
              <li><Link to="/">API Reference</Link></li>
            </ul>
          </div>
          <div>
            <h4 className="font-bold text-sm uppercase tracking-widest mb-6">Empresa</h4>
            <ul className="space-y-4 text-sm text-muted-foreground">
              <li><Link to="/">Sobre nós</Link></li>
              <li><Link to="/">Blog</Link></li>
              <li><Link to="/">Carreiras</Link></li>
              <li><Link to="/">Contato</Link></li>
            </ul>
          </div>
          <div>
            <h4 className="font-bold text-sm uppercase tracking-widest mb-6">Legal</h4>
            <ul className="space-y-4 text-sm text-muted-foreground">
              <li><Link to="/">Privacidade</Link></li>
              <li><Link to="/">Termos de uso</Link></li>
              <li><Link to="/">Segurança</Link></li>
              <li><Link to="/">Cookies</Link></li>
            </ul>
          </div>
        </div>
        <div className="mx-auto max-w-7xl px-6 mt-16 pt-8 border-t border-border/40 flex flex-col md:flex-row justify-between items-center gap-4 text-xs text-muted-foreground">
          <p>© {new Date().getFullYear()} InsightFlow AI. Todos os direitos reservados.</p>
          <div className="flex items-center gap-6">
             <div className="flex items-center gap-1.5">
                <ShieldCheck className="h-3.5 w-3.5 text-success" />
                <span>GDPR Compliant</span>
             </div>
             <div className="flex items-center gap-1.5">
                <Lock className="h-3.5 w-3.5 text-success" />
                <span>SSL Secured</span>
             </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
