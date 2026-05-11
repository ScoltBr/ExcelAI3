import { useState, useRef, useEffect } from "react";
import { createFileRoute } from "@tanstack/react-router";
import { Button } from "@/components/ui/button";
import { 
  Send, 
  Brain, 
  Sparkles, 
  User, 
  Bot, 
  RefreshCcw,
  Plus,
  MessageSquare,
  Search
} from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { Input } from "@/components/ui/input";

export const Route = createFileRoute("/app/ai-chat")({ component: AiChatPage });

function AiChatPage() {
  const [messages, setMessages] = useState([
    { 
      role: "assistant", 
      content: "Olá! Sou seu assistente analítico. Posso ajudar você a entender tendências, identificar gargalos ou criar visualizações personalizadas. O que vamos analisar hoje?",
      timestamp: "10:00"
    },
  ]);
  const [question, setQuestion] = useState("");
  const [isTyping, setIsTyping] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages, isTyping]);

  const handleSend = (e: React.FormEvent) => {
    e.preventDefault();
    if (!question.trim() || isTyping) return;

    const userMsg = { role: "user", content: question, timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }) };
    setMessages((prev) => [...prev, userMsg]);
    setQuestion("");
    setIsTyping(true);

    // Mock AI Response
    setTimeout(() => {
      const responses = [
        "Analisei os dados de vendas do último trimestre e notei que o segmento de eletrônicos cresceu 12%, impulsionado principalmente pela categoria de wearables.",
        "Com base nos dados importados, recomendo focar em retenção no próximo mês, já que a taxa de churn subiu levemente (0.5%) entre usuários do plano Basic.",
        "Gerei um novo gráfico de dispersão correlacionando tempo de uso e satisfação do cliente. Posso adicioná-lo ao seu dashboard principal?",
      ];
      const aiMsg = { 
        role: "assistant", 
        content: responses[Math.floor(Math.random() * responses.length)],
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
      };
      setMessages((prev) => [...prev, aiMsg]);
      setIsTyping(false);
    }, 1500);
  };

  return (
    <div className="flex h-[calc(100vh-12rem)] gap-6">
      {/* Sidebar de Chats */}
      <aside className="hidden w-64 flex-col gap-4 lg:flex">
        <Button variant="hero" className="w-full rounded-2xl h-11 justify-start gap-2 px-4 shadow-lg shadow-primary/10">
          <Plus className="h-4 w-4" />
          Novo Chat
        </Button>
        
        <div className="flex-1 space-y-2 overflow-y-auto pr-2">
          <p className="text-[10px] uppercase font-bold tracking-widest text-muted-foreground/60 px-2 mt-4">Recentes</p>
          {[
            "Análise de Churn Q3",
            "Performance de Vendas",
            "Previsão de Receita",
            "Segmentação de Clientes"
          ].map((chat, i) => (
            <button 
              key={chat}
              className={`flex w-full items-center gap-3 rounded-xl px-3 py-2.5 text-sm transition-all hover:bg-card/80 text-left ${i === 0 ? 'bg-card border border-border/40 text-foreground font-medium' : 'text-muted-foreground'}`}
            >
              <MessageSquare className="h-4 w-4" />
              <span className="truncate">{chat}</span>
            </button>
          ))}
        </div>

        <div className="glass-panel rounded-2xl p-4 bg-primary/5 border-primary/10">
          <div className="flex items-center gap-2 mb-2">
            <Sparkles className="h-4 w-4 text-primary" />
            <p className="text-xs font-bold uppercase tracking-widest text-primary">Dica Pro</p>
          </div>
          <p className="text-[11px] leading-relaxed text-muted-foreground">
            Tente perguntar: "Qual a projeção de faturamento para os próximos 6 meses baseada no histórico?"
          </p>
        </div>
      </aside>

      {/* Main Chat Area */}
      <article className="flex flex-1 flex-col glass-panel rounded-[2.5rem] shadow-sm overflow-hidden border-border/40">
        <header className="flex items-center justify-between border-b border-border/40 bg-card/30 px-6 py-4">
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-primary to-secondary text-white">
              <Brain className="h-6 w-6" />
            </div>
            <div>
              <h2 className="text-sm font-bold">IA Analytics</h2>
              <div className="flex items-center gap-1.5">
                <span className="h-1.5 w-1.5 rounded-full bg-success animate-pulse" />
                <span className="text-[10px] text-muted-foreground uppercase font-bold tracking-widest">Online • Engine v4.0</span>
              </div>
            </div>
          </div>
          <Button variant="ghost" size="icon" className="h-9 w-9 rounded-xl border border-border/40">
            <RefreshCcw className="h-4 w-4 text-muted-foreground" />
          </Button>
        </header>

        <div 
          ref={scrollRef}
          className="flex-1 overflow-y-auto p-6 space-y-6 scroll-smooth"
        >
          {messages.map((m, i) => (
            <motion.div 
              key={i} 
              initial={{ opacity: 0, y: 10, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              className={`flex gap-4 ${m.role === "user" ? "flex-row-reverse" : ""}`}
            >
              <div className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-xl ${
                m.role === "user" ? "bg-primary text-white" : "bg-card border border-border/40 text-primary"
              }`}>
                {m.role === "user" ? <User className="h-5 w-5" /> : <Bot className="h-5 w-5" />}
              </div>
              
              <div className={`flex max-w-[80%] flex-col gap-1.5 ${m.role === "user" ? "items-end" : ""}`}>
                <div className={`rounded-2xl px-4 py-3 text-sm leading-relaxed shadow-sm ${
                  m.role === "user" 
                    ? "bg-primary text-white rounded-tr-none" 
                    : "bg-card border border-border/40 rounded-tl-none"
                }`}>
                  {m.content}
                </div>
                <span className="text-[10px] text-muted-foreground uppercase font-bold tracking-widest px-1">
                  {m.timestamp}
                </span>
              </div>
            </motion.div>
          ))}

          {isTyping && (
            <div className="flex gap-4">
              <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-card border border-border/40 text-primary">
                <Bot className="h-5 w-5" />
              </div>
              <div className="flex items-center gap-1.5 rounded-2xl bg-card border border-border/40 px-4 py-3">
                <span className="h-1.5 w-1.5 animate-bounce rounded-full bg-primary/40 [animation-delay:-0.3s]" />
                <span className="h-1.5 w-1.5 animate-bounce rounded-full bg-primary/40 [animation-delay:-0.15s]" />
                <span className="h-1.5 w-1.5 animate-bounce rounded-full bg-primary/40" />
              </div>
            </div>
          )}
        </div>

        <footer className="p-6 pt-0 bg-transparent">
          <form
            onSubmit={handleSend}
            className="relative flex items-center"
          >
            <div className="absolute left-4 flex gap-2">
              <Button type="button" variant="ghost" size="icon" className="h-8 w-8 rounded-lg text-muted-foreground">
                <Search className="h-4 w-4" />
              </Button>
            </div>
            <Input
              className="h-14 w-full rounded-2xl border-border/60 bg-card/50 pl-14 pr-16 focus:ring-primary/20 transition-all text-sm"
              value={question}
              onChange={(e) => setQuestion(e.target.value)}
              placeholder="Digite sua dúvida sobre os dados..."
            />
            <div className="absolute right-2 flex gap-2">
              <Button 
                variant="hero" 
                type="submit" 
                size="icon" 
                className="h-10 w-10 rounded-xl shadow-lg shadow-primary/20"
                disabled={!question.trim() || isTyping}
              >
                <Send className="h-4 w-4" />
              </Button>
            </div>
          </form>
          <p className="mt-3 text-center text-[10px] text-muted-foreground uppercase font-bold tracking-widest">
            InsightFlow AI pode cometer erros. Verifique informações importantes.
          </p>
        </footer>
      </article>
    </div>
  );
}
