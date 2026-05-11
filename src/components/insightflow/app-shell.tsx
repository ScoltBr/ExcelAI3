import { Link, useLocation } from "@tanstack/react-router";
import {
  BarChart3,
  Brain,
  FileUp,
  LayoutDashboard,
  LogOut,
  Settings,
  Shield,
  Sparkles,
  ChevronRight,
  Bell,
  Search,
} from "lucide-react";
import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarGroup,
  SidebarGroupContent,
  SidebarGroupLabel,
  SidebarHeader,
  SidebarInset,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarProvider,
  SidebarTrigger,
} from "@/components/ui/sidebar";
import { Button } from "@/components/ui/button";
import { useAuth } from "@/hooks/use-auth";
import { motion, AnimatePresence } from "framer-motion";
import { Input } from "@/components/ui/input";

const navItems = [
  { to: "/app", label: "Visão Geral", icon: LayoutDashboard },
  { to: "/app/uploads", label: "Upload de Dados", icon: FileUp },
  { to: "/app/dashboards", label: "Meus Dashboards", icon: BarChart3 },
  { to: "/app/editor", label: "Editor de BI", icon: Sparkles },
  { to: "/app/ai-chat", label: "IA Analytics", icon: Brain },
];

const secondaryNav = [
  { to: "/app/settings", label: "Configurações", icon: Settings },
  { to: "/app/admin", label: "Gestão", icon: Shield },
];

export function AppShell({ children }: { children: React.ReactNode }) {
  const location = useLocation();
  const { user, signOut } = useAuth();

  return (
    <SidebarProvider>
      <div className="flex min-h-screen w-full premium-grid selection:bg-primary/30">
        <Sidebar collapsible="icon" variant="floating" className="border-r border-border/40">
          <SidebarHeader className="p-4">
            <Link to="/" className="flex items-center gap-3 rounded-2xl p-2 transition-colors hover:bg-card/50">
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-primary to-secondary text-white shadow-lg">
                <Sparkles className="h-5 w-5" />
              </div>
              <div className="min-w-0 transition-opacity group-data-[collapsible=icon]:opacity-0">
                <p className="truncate text-sm font-bold tracking-tight text-foreground">InsightFlow</p>
                <p className="text-[10px] uppercase font-bold tracking-widest text-primary/80">Pro Edition</p>
              </div>
            </Link>
          </SidebarHeader>

          <SidebarContent className="px-2">
            <SidebarGroup>
              <SidebarGroupLabel className="px-4 text-[10px] uppercase font-bold tracking-widest text-muted-foreground/60 mb-2">Menu Principal</SidebarGroupLabel>
              <SidebarGroupContent>
                <SidebarMenu className="gap-1">
                  {navItems.map((item) => {
                    const active =
                      location.pathname === item.to ||
                      (item.to !== "/app" && location.pathname.startsWith(item.to));

                    return (
                      <SidebarMenuItem key={item.to}>
                        <SidebarMenuButton asChild isActive={active} tooltip={item.label} className="h-11 rounded-xl transition-all duration-200">
                          <Link to={item.to} className="flex items-center gap-3 px-4">
                            <item.icon className={`h-4 w-4 ${active ? 'text-primary' : 'text-muted-foreground'}`} />
                            <span className="font-medium">{item.label}</span>
                            {active && (
                              <motion.div 
                                layoutId="active-nav"
                                className="ml-auto h-1.5 w-1.5 rounded-full bg-primary"
                              />
                            )}
                          </Link>
                        </SidebarMenuButton>
                      </SidebarMenuItem>
                    );
                  })}
                </SidebarMenu>
              </SidebarGroupContent>
            </SidebarGroup>

            <SidebarGroup className="mt-4">
              <SidebarGroupLabel className="px-4 text-[10px] uppercase font-bold tracking-widest text-muted-foreground/60 mb-2">Preferências</SidebarGroupLabel>
              <SidebarGroupContent>
                <SidebarMenu className="gap-1">
                  {secondaryNav.map((item) => {
                    const active = location.pathname.startsWith(item.to);
                    return (
                      <SidebarMenuItem key={item.to}>
                        <SidebarMenuButton asChild isActive={active} tooltip={item.label} className="h-11 rounded-xl">
                          <Link to={item.to} className="flex items-center gap-3 px-4">
                            <item.icon className="h-4 w-4 text-muted-foreground" />
                            <span className="font-medium">{item.label}</span>
                          </Link>
                        </SidebarMenuButton>
                      </SidebarMenuItem>
                    );
                  })}
                </SidebarMenu>
              </SidebarGroupContent>
            </SidebarGroup>
          </SidebarContent>

          <SidebarFooter className="p-4">
            <div className="glass-panel group-data-[collapsible=icon]:p-2 rounded-[1.5rem] p-4 transition-all duration-300 border-border/40">
              <div className="flex items-center gap-3 mb-4 group-data-[collapsible=icon]:hidden">
                <div className="relative">
                  <div className="h-10 w-10 rounded-xl bg-gradient-to-tr from-primary/20 to-secondary/20 border border-primary/20 flex items-center justify-center">
                    <span className="text-xs font-bold text-primary">JD</span>
                  </div>
                  <div className="absolute -bottom-1 -right-1 h-3.5 w-3.5 rounded-full bg-success border-2 border-background" />
                </div>
                <div className="min-w-0">
                  <p className="truncate text-[13px] font-bold text-foreground">
                    {user?.email?.split('@')[0] ?? "Dashboard User"}
                  </p>
                  <p className="text-[10px] text-muted-foreground font-medium uppercase tracking-wider">Plano Enterprise</p>
                </div>
              </div>
              <Button 
                variant="glass" 
                size="sm" 
                className="w-full h-10 rounded-xl text-xs gap-2 border-none bg-primary/5 hover:bg-red-500/10 hover:text-red-500 transition-all active:scale-95" 
                onClick={signOut}
              >
                <LogOut className="h-3.5 w-3.5" />
                <span className="group-data-[collapsible=icon]:hidden font-bold uppercase tracking-widest text-[10px]">Sair</span>
              </Button>
            </div>
          </SidebarFooter>

        </Sidebar>

        <SidebarInset className="bg-transparent">
          <header className="sticky top-0 z-30 flex h-16 shrink-0 items-center gap-2 border-b border-border/40 bg-background/60 backdrop-blur-xl px-6">
            <div className="flex flex-1 items-center gap-4">
              <SidebarTrigger className="h-9 w-9 rounded-xl border border-border/40 hover:bg-card" />
              <div className="relative hidden max-w-md w-full md:block">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                <Input 
                  placeholder="Pesquisar métricas, arquivos ou relatórios..." 
                  className="h-10 pl-10 rounded-xl bg-card/50 border-border/40 focus:ring-primary/20 transition-all"
                />
              </div>
            </div>
            
            <div className="flex items-center gap-3">
              <Button variant="ghost" size="icon" className="h-9 w-9 rounded-xl border border-border/40 text-muted-foreground relative">
                <Bell className="h-4 w-4" />
                <span className="absolute top-2 right-2 h-1.5 w-1.5 rounded-full bg-red-500" />
              </Button>
              <div className="h-8 w-[1px] bg-border/40 mx-1" />
              <Button variant="hero" size="sm" className="h-10 rounded-xl px-4 font-semibold text-xs shadow-lg shadow-primary/20" asChild>
                <Link to="/app/uploads">
                  <Sparkles className="mr-2 h-3.5 w-3.5" />
                  Insight Rápido
                </Link>
              </Button>
            </div>
          </header>
          
          <main className="relative flex-1 overflow-y-auto overflow-x-hidden p-6 md:p-8">
            <AnimatePresence mode="wait">
              <motion.div
                key={location.pathname}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.2 }}
                className="mx-auto max-w-7xl"
              >
                {children}
              </motion.div>
            </AnimatePresence>
          </main>
        </SidebarInset>
      </div>
    </SidebarProvider>
  );
}
