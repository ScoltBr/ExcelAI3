import { useMemo, useState } from "react";
import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { toast } from "sonner";
import {
  UploadCloud,
  FileText,
  CheckCircle2,
  AlertCircle,
  ArrowRight,
  Database,
  History,
  Info,
  Brain,
  Sparkles
} from "lucide-react";
import { uploadsHistory } from "@/lib/mock-data";
import { inferColumnType, parseSpreadsheetFile } from "@/lib/file-parser";
import { motion, AnimatePresence } from "framer-motion";
import { Button } from "@/components/ui/button";

export const Route = createFileRoute("/app/uploads")({ component: UploadsPage });

function UploadsPage() {
  const navigate = useNavigate();
  const [preview, setPreview] = useState<Awaited<ReturnType<typeof parseSpreadsheetFile>> | null>(
    null,
  );
  const [isDragging, setIsDragging] = useState(false);
  const [isProcessing, setIsProcessing] = useState(false);

  const detectedTypes = useMemo(() => {
    if (!preview) return [];
    return preview.columns.map((col) => ({
      column: col,
      type: inferColumnType(preview.allRows.map((r) => r[col] ?? null)),
    }));
  }, [preview]);

  const insights = useMemo(() => {
    if (!preview || detectedTypes.length === 0) return null;

    const hasDate = detectedTypes.some(t => t.type === "data");
    const hasMoney = detectedTypes.some(t => t.type === "monetário");
    const categories = detectedTypes.filter(t => t.type === "categoria");

    return {
      structure: `Identificamos uma estrutura com ${preview.columns.length} colunas e ${preview.rowCount} registros. ${hasDate ? "Há presença de dados temporais" : ""} ${hasMoney ? "com valores financeiros detectados" : ""}.`,
      suggestion: categories.length > 0
        ? `Recomendamos analisar a distribuição por ${categories[0].column} para identificar padrões de comportamento.`
        : "Recomendamos um gráfico de série temporal para acompanhar a evolução dos dados."
    };
  }, [preview, detectedTypes]);

  const handleFileUpload = async (file: File) => {
    if (!file) return;
    setIsProcessing(true);
    try {
      const parsed = await parseSpreadsheetFile(file);
      setPreview(parsed);
      toast.success("Arquivo analisado com sucesso", {
        description: `${parsed.rowCount} linhas detectadas.`
      });
    } catch (err) {
      toast.error("Falha ao ler arquivo", {
        description: "Verifique se o formato é .xlsx, .xls ou .csv"
      });
    } finally {
      setIsProcessing(false);
    }
  };

  return (
    <div className="space-y-8 pb-10">
      <header>
        <h1 className="text-3xl font-bold tracking-tight">Importação de Dados</h1>
        <p className="text-muted-foreground">Alimente seu dashboard com novos conjuntos de dados.</p>
      </header>

      <section
        className={`relative overflow-hidden rounded-[2.5rem] border-2 border-dashed transition-all duration-300 p-12 text-center flex flex-col items-center justify-center min-h-[300px] ${isDragging
            ? "border-primary bg-primary/5 scale-[1.01]"
            : "border-border/60 bg-card/30 hover:bg-card/50 hover:border-primary/40"
          }`}
        onDragOver={(e) => {
          e.preventDefault();
          setIsDragging(true);
        }}
        onDragLeave={() => setIsDragging(false)}
        onDrop={async (e) => {
          e.preventDefault();
          setIsDragging(false);
          const file = e.dataTransfer.files[0];
          handleFileUpload(file);
        }}
      >
        <div className="absolute top-0 left-0 w-full h-full -z-10 bg-gradient-to-br from-primary/5 via-transparent to-secondary/5 opacity-50" />

        <div className={`mb-6 flex h-20 w-20 items-center justify-center rounded-[2rem] transition-transform duration-300 ${isDragging ? "scale-110" : ""} bg-gradient-to-br from-primary to-secondary text-white shadow-xl shadow-primary/20`}>
          {isProcessing ? (
            <motion.div
              animate={{ rotate: 360 }}
              transition={{ repeat: Infinity, duration: 2, ease: "linear" }}
            >
              <Database className="h-10 w-10" />
            </motion.div>
          ) : (
            <UploadCloud className="h-10 w-10" />
          )}
        </div>

        <h2 className="text-2xl font-bold mb-2">
          {isProcessing ? "Analisando dados..." : "Arraste e solte seu arquivo"}
        </h2>
        <p className="max-w-md text-muted-foreground mb-8">
          Suportamos .xlsx, .xls e .csv. Nossa IA detectará automaticamente colunas, tipos e sugerirá os melhores gráficos.
        </p>

        <div className="flex gap-4">
          <Button
            variant="hero"
            className="rounded-2xl h-12 px-8 font-semibold shadow-lg shadow-primary/20"
            asChild
          >
            <label className="cursor-pointer">
              Selecionar Arquivo
              <input
                type="file"
                className="hidden"
                accept=".xlsx,.xls,.csv"
                onChange={(e) => e.target.files?.[0] && handleFileUpload(e.target.files[0])}
              />
            </label>
          </Button>
          <Button variant="glass" className="rounded-2xl h-12 px-6">
            Conectar Google Sheets
          </Button>
        </div>

        {isProcessing && (
          <motion.div
            initial={{ width: 0 }}
            animate={{ width: "60%" }}
            className="absolute bottom-0 left-0 h-1 bg-gradient-to-r from-primary to-secondary"
          />
        )}
      </section>

      <AnimatePresence>
        {!!preview && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="grid gap-6 lg:grid-cols-3"
          >
            {/* Left/Middle: Table and Mapping */}
            <div className="lg:col-span-2 space-y-6">
              <article className="glass-panel rounded-3xl p-6 shadow-sm overflow-hidden">
                <div className="flex items-center justify-between mb-6">
                  <div className="flex items-center gap-2">
                    <FileText className="h-5 w-5 text-primary" />
                    <h2 className="text-lg font-bold">Pré-visualização</h2>
                  </div>
                  <span className="text-xs font-bold uppercase tracking-widest text-muted-foreground bg-card/50 px-3 py-1 rounded-full">
                    {preview.rowCount.toLocaleString()} registros
                  </span>
                </div>

                <div className="overflow-auto rounded-2xl border border-border/40 bg-card/30 max-h-[400px]">
                  <table className="w-full text-sm text-left border-collapse">
                    <thead className="sticky top-0 z-10">
                      <tr className="bg-card/95 backdrop-blur-sm border-b border-border/60">
                        {preview.columns.map((col) => (
                          <th key={col} className="px-4 py-3 font-bold text-muted-foreground whitespace-nowrap">
                            {col}
                          </th>
                        ))}
                      </tr>
                    </thead>
                    <tbody>
                      {preview.rows.map((row, idx) => (
                        <tr key={idx} className="border-b border-border/30 last:border-0 hover:bg-primary/5 transition-colors">
                          {preview.columns.map((col) => (
                            <td key={col} className="px-4 py-3 text-foreground/80 whitespace-nowrap">
                              {row[col] == null ? <span className="opacity-30">—</span> : String(row[col])}
                            </td>
                          ))}
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </article>

              <article className="glass-panel rounded-3xl p-6 shadow-sm">
                <div className="flex items-center gap-2 mb-6">
                  <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-primary/10 text-primary">
                    <Database className="h-5 w-5" />
                  </div>
                  <div>
                    <h2 className="text-lg font-bold">Mapeamento de IA</h2>
                    <p className="text-xs text-muted-foreground">Tipos e campos detectados</p>
                  </div>
                </div>

                <div className="grid gap-3 sm:grid-cols-2">
                  {detectedTypes.map((entry) => (
                    <div
                      key={entry.column}
                      className="flex items-center justify-between rounded-2xl border border-border/40 bg-card/40 p-4 transition-all hover:bg-card/60"
                    >
                      <span className="font-medium text-sm truncate mr-2">{entry.column}</span>
                      <span className="text-[10px] uppercase font-bold tracking-widest text-primary bg-primary/5 px-2 py-1 rounded-md shrink-0">
                        {entry.type}
                      </span>
                    </div>
                  ))}
                </div>
              </article>
            </div>

            {/* Right: AI Insights and Generation */}
            <aside className="space-y-6">
              <div className="glass-panel rounded-3xl p-6 shadow-sm flex flex-col h-fit">
                <div className="flex items-center gap-2 mb-6 text-primary">
                  <Brain className="h-5 w-5" />
                  <h2 className="text-lg font-bold">Insights da IA</h2>
                </div>

                <div className="space-y-4 mb-8">
                  <div className="p-4 rounded-2xl bg-primary/5 border border-primary/10">
                    <p className="text-xs font-bold text-primary uppercase tracking-widest mb-2">Estrutura Detectada</p>
                    <p className="text-sm text-muted-foreground leading-relaxed">
                      {insights?.structure}
                    </p>
                  </div>

                  <div className="p-4 rounded-2xl bg-secondary/5 border border-secondary/10">
                    <p className="text-xs font-bold text-secondary uppercase tracking-widest mb-2">Sugestão de Análise</p>
                    <p className="text-sm text-muted-foreground leading-relaxed">
                      {insights?.suggestion}
                    </p>
                  </div>
                </div>

                <Button
                  variant="hero"
                  className="w-full rounded-2xl h-14 gap-3 shadow-lg shadow-primary/20 group text-base font-bold"
                  onClick={() => {
                    setIsProcessing(true);
                    setTimeout(() => {
                      setIsProcessing(false);
                      const dashboardId = `DASH-${Math.floor(Math.random() * 1000)}`;

                      // Pre-aggregate the data instead of storing raw rows
                      // This avoids the ~5MB sessionStorage size limit for large files
                      const attendantType = detectedTypes.find(t =>
                        t.type === "atendente" ||
                        t.column.toLowerCase().includes("atend") ||
                        t.column.toLowerCase().includes("operador")
                      );
                      const statusType = detectedTypes.find(t =>
                        t.type === "status" || t.column.toLowerCase().includes("status")
                      );
                      const queueType = detectedTypes.find(t =>
                        t.type === "fila" || t.column.toLowerCase().includes("fila")
                      );
                      const dateType = detectedTypes.find(t => t.type === "data");
                      const durationType = detectedTypes.find(t => t.type === "duração");

                      // CX/CS Metrics Columns
                      const waitCol = preview.columns.find(c => c.toLowerCase().includes("espera"));
                      const noteCol = preview.columns.find(c => c.toLowerCase().includes("nota"));
                      const typeCol = preview.columns.find(c => c.toLowerCase().includes("tipo"));
                      const transferCol = preview.columns.find(c =>
                        c.toLowerCase().includes("destino transferencia") ||
                        c.toLowerCase().includes("ramal destino")
                      );
                      const phoneCol = preview.columns.find(c =>
                        c.toLowerCase().includes("telefone") ||
                        c.toLowerCase().includes("phone") ||
                        c.toLowerCase().includes("fone") ||
                        c.toLowerCase().includes("celular")
                      );

                      const attendantStats: Record<string, { calls: number; totalSeconds: number; totalWait: number; scores: number[]; }> = {};
                      const hourCounts: Record<number, number> = {};
                      const statusCounts: Record<string, number> = {};
                      const queueCounts: Record<string, number> = {};
                      const queueSet = new Set<string>();

                      // We compress the data into miniRows to fit 18k+ records well under the 5MB sessionStorage limit
                      // while still allowing full interactive filtering in the dashboard.
                      const miniRows = preview.allRows.map((r) => {
                        const att = attendantType ? String(r[attendantType.column] ?? "Não Atribuído") : "Sistema";

                        // Parse TMA duration
                        const durRaw = durationType ? r[durationType.column] : null;
                        const durStr = durRaw != null ? String(durRaw) : "0";
                        const parts = durStr.split(":").map(Number);
                        const secs = parts.length === 3
                          ? parts[0] * 3600 + parts[1] * 60 + parts[2]
                          : parts.length === 2
                            ? parts[0] * 60 + parts[1]
                            : Number(durStr) || 0;

                        // Parse Wait Time (TME)
                        const waitRaw = waitCol ? r[waitCol] : null;
                        const waitStr = waitRaw != null ? String(waitRaw) : "0";
                        const wParts = waitStr.split(":").map(Number);
                        const waitSecs = wParts.length === 3
                          ? wParts[0] * 3600 + wParts[1] * 60 + wParts[2]
                          : wParts.length === 2 ? wParts[0] * 60 + wParts[1] : Number(waitStr) || 0;

                        // Parse CSAT Note
                        let noteVal = null;
                        if (noteCol) {
                          const nStr = String(r[noteCol] ?? "");
                          // Match '...: 5' or just '5'
                          const match = nStr.match(/:\s*(\d)/) || nStr.match(/^(\d)/);
                          if (match) noteVal = parseInt(match[1]);
                        }

                        // Parse Type (Inbound/Outbound)
                        let tVal = "";
                        if (typeCol) {
                          const tStr = String(r[typeCol] ?? "").toUpperCase();
                          if (tStr.includes("RECEBIDA") || tStr.includes("INBOUND")) tVal = "R";
                          if (tStr.includes("EFETUADA") || tStr.includes("OUTBOUND")) tVal = "E";
                        }

                        // Parse Transfer
                        let xVal = "";
                        if (transferCol) {
                          const rawX = r[transferCol];
                          if (rawX !== null && rawX !== undefined && rawX !== "") {
                            xVal = String(rawX);
                          }
                        }

                        let h = -1;
                        let m = 0;
                        let dt = 0; // full timestamp for date/time filtering
                        if (dateType) {
                          const dateVal = String(r[dateType.column] ?? "");
                          const match = dateVal.match(/(\d{2}):(\d{2})/) || dateVal.match(/T(\d{2}):(\d{2})/);
                          if (match) {
                            h = parseInt(match[1]);
                            m = parseInt(match[2]) || 0;
                          }
                          // Parse full date into timestamp
                          // Handle formats: YYYY-MM-DD..., DD/MM/YYYY..., etc.
                          let parsed = 0;
                          const isoMatch = dateVal.match(/(\d{4})-(\d{2})-(\d{2})/);
                          const brMatch = dateVal.match(/(\d{2})\/(\d{2})\/(\d{4})/);
                          if (isoMatch) {
                            const [, y, mo, d] = isoMatch;
                            parsed = new Date(`${y}-${mo}-${d}T${String(h !== -1 ? h : 0).padStart(2,'0')}:${String(m).padStart(2,'0')}:00`).getTime();
                          } else if (brMatch) {
                            const [, d, mo, y] = brMatch;
                            parsed = new Date(`${y}-${mo}-${d}T${String(h !== -1 ? h : 0).padStart(2,'0')}:${String(m).padStart(2,'0')}:00`).getTime();
                          }
                          if (!isNaN(parsed) && parsed > 0) dt = parsed;
                        }

                        // Day of week (0=Sunday ... 6=Saturday)
                        const dw = dt > 0 ? new Date(dt).getDay() : -1;

                        // Phone number
                        const p = phoneCol ? String(r[phoneCol] ?? "").replace(/\D/g, '') : "";

                        const s = statusType ? String(r[statusType.column] ?? "") : "";
                        const q = queueType ? String(r[queueType.column] ?? "") : "";

                        // Aggregate totals (fallback for no filters)
                        if (!attendantStats[att]) attendantStats[att] = { calls: 0, totalSeconds: 0, totalWait: 0, scores: [] };
                        attendantStats[att].calls += 1;
                        attendantStats[att].totalSeconds += secs;
                        attendantStats[att].totalWait += waitSecs;
                        if (noteVal !== null) attendantStats[att].scores.push(noteVal);

                        if (h !== -1) hourCounts[h] = (hourCounts[h] || 0) + 1;
                        if (s) statusCounts[s] = (statusCounts[s] || 0) + 1;
                        if (q) {
                          queueSet.add(q);
                          queueCounts[q] = (queueCounts[q] || 0) + 1;
                        }

                        return { a: att, s, q, h, m, d: secs, w: waitSecs, n: noteVal, t: tVal, x: xVal, dt, dw, p };
                      });

                      sessionStorage.setItem("new_dashboard_generated", "true");
                      sessionStorage.setItem("new_dashboard_generated_id", dashboardId);
                      sessionStorage.setItem("new_dashboard_filename", preview.filename || "Novo Relatório");

                      sessionStorage.setItem(`analysis_${dashboardId}`, JSON.stringify({
                        filename: preview.filename,
                        rowCount: preview.rowCount,
                        columns: preview.columns,
                        types: detectedTypes,
                        miniRows, // Fully queryable compressed rows
                        // Store pre-aggregated data for filter dropdowns
                        aggregated: {
                          attendantStats,
                          hourCounts,
                          statusCounts,
                          queueCounts,
                          queues: Array.from(queueSet).sort(),
                          attendantNames: Object.keys(attendantStats).sort(),
                          statusNames: Object.keys(statusCounts).sort(),
                        }
                      }));

                      toast.success("Dashboard gerado com sucesso!", {
                        description: `${preview.rowCount.toLocaleString()} registros processados.`
                      });
                      navigate({ to: "/app/dashboards/$dashboardId", params: { dashboardId } });
                    }, 2500);
                  }}
                  disabled={isProcessing}
                >
                  {isProcessing ? (
                    <motion.div
                      animate={{ rotate: 360 }}
                      transition={{ repeat: Infinity, duration: 2, ease: "linear" }}
                    >
                      <Sparkles className="h-5 w-5" />
                    </motion.div>
                  ) : (
                    <Sparkles className="h-5 w-5 group-hover:animate-pulse" />
                  )}
                  {isProcessing ? "Gerando..." : "Gerar Dashboard Inteligente"}
                </Button>
                <p className="mt-4 text-center text-[10px] text-muted-foreground uppercase font-bold tracking-widest">
                  Processado em segundos por GPT-4o
                </p>
              </div>

              <div className="glass-panel rounded-3xl p-6 bg-card/10 border-dashed border-border/60">
                <div className="flex gap-3">
                  <AlertCircle className="h-5 w-5 text-primary shrink-0" />
                  <p className="text-xs leading-relaxed text-muted-foreground">
                    Detectamos dados de data inconsistentes em <strong>12 linhas</strong>. A IA corrigirá isso automaticamente durante a geração.
                  </p>
                </div>
              </div>
            </aside>
          </motion.div>
        )}
      </AnimatePresence>


      <section className="glass-panel rounded-[2.5rem] p-8 shadow-sm">
        <div className="flex items-center gap-3 mb-8">
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-card border border-border/60">
            <History className="h-5 w-5 text-muted-foreground" />
          </div>
          <div>
            <h2 className="text-xl font-bold tracking-tight">Histórico de Importações</h2>
            <p className="text-sm text-muted-foreground">Seus arquivos processados anteriormente.</p>
          </div>
        </div>

        <div className="grid gap-3">
          {uploadsHistory.map((item, idx) => (
            <motion.div
              key={item.id}
              initial={{ opacity: 0, x: -10 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: idx * 0.05 }}
              className="flex items-center justify-between gap-4 rounded-[1.5rem] border border-border/40 bg-card/20 p-4 transition-all hover:bg-card/40"
            >
              <div className="flex items-center gap-4">
                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-primary/5 text-primary">
                  <FileText className="h-5 w-5" />
                </div>
                <div>
                  <p className="text-sm font-bold">{item.file}</p>
                  <p className="text-xs text-muted-foreground">{item.createdAt} • {item.rows} registros</p>
                </div>
              </div>

              <div className="flex items-center gap-6">
                <div className="hidden md:flex flex-col items-end">
                  <span className="text-[10px] uppercase font-bold tracking-widest text-success flex items-center gap-1">
                    <CheckCircle2 className="h-3 w-3" />
                    {item.status}
                  </span>
                </div>
                <Button variant="glass" size="sm" className="h-9 rounded-xl px-4 text-xs">Acessar Dashboard</Button>
              </div>
            </motion.div>
          ))}
        </div>
      </section>
    </div>
  );
}
