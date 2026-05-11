import { useMemo, useState, useCallback } from "react";
import { createFileRoute, Link } from "@tanstack/react-router";
import {
  ArrowLeft,
  Download,
  Share2,
  Filter,
  Calendar,
  MoreHorizontal,
  TrendingUp,
  TrendingDown,
  Activity,
  Zap,
  BarChart3,
  Clock,
  User,
  PhoneCall,
  Search,
  ChevronDown,
  Star,
  CalendarDays,
  Timer,
  Phone,
  Repeat,
  RotateCcw,
  Grid3X3
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { motion, AnimatePresence } from "framer-motion";
import {
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
  BarChart,
  Bar
} from "recharts";
import { categoryData, revenueData } from "@/lib/mock-data";
import { durationToSeconds } from "@/lib/file-parser";
import * as htmlToImage from "html-to-image";
import jsPDF from "jspdf";
import { toast } from "sonner";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

export const Route = createFileRoute("/app/dashboards/$dashboardId")({
  component: DashboardDetail,
});

function DashboardDetail() {
  const { dashboardId } = Route.useParams();

  // Filter States
  const [selectedAttendant, setSelectedAttendant] = useState<string>("all");
  const [selectedStatus, setSelectedStatus] = useState<string>("all");
  const [selectedQueue, setSelectedQueue] = useState<string>("all");
  const [attendantSort, setAttendantSort] = useState<"tma" | "calls" | "csat">("tma");

  // Date/Time Filter States
  const [dateFrom, setDateFrom] = useState<string>("");
  const [dateTo, setDateTo] = useState<string>("");
  const [timeFrom, setTimeFrom] = useState<string>("");
  const [timeTo, setTimeTo] = useState<string>("");

  const analysis = useMemo(() => {
    if (typeof window === "undefined") return null;
    const stored = sessionStorage.getItem(`analysis_${dashboardId}`);
    try {
      return stored ? JSON.parse(stored) : null;
    } catch (e) {
      console.error("Failed to parse analysis data", e);
      return null;
    }
  }, [dashboardId]);

  // Derived Filter Options — reads from pre-aggregated data (no raw rows stored)
  const filterOptions = useMemo(() => {
    const empty = { attendants: [], statuses: [], queues: [] };
    if (!analysis?.aggregated) return empty;

    const { attendantNames, statusNames, queues } = analysis.aggregated;
    return {
      attendants: (attendantNames as string[]) || [],
      statuses: (statusNames as string[]) || [],
      queues: (queues as string[]) || [],
    };
  }, [analysis]);

  // Compute date boundaries from data
  const dateBounds = useMemo(() => {
    if (!analysis?.miniRows || !Array.isArray(analysis.miniRows)) return null;
    let minDt = Infinity, maxDt = 0;
    let hasAnyDate = false;
    for (const r of analysis.miniRows) {
      if (r.dt && r.dt > 0) {
        hasAnyDate = true;
        if (r.dt < minDt) minDt = r.dt;
        if (r.dt > maxDt) maxDt = r.dt;
      }
    }
    if (!hasAnyDate) return null;
    const minDate = new Date(minDt);
    const maxDate = new Date(maxDt);
    return {
      minDate: minDate.toISOString().split('T')[0],
      maxDate: maxDate.toISOString().split('T')[0],
      minDateDisplay: minDate.toLocaleDateString('pt-BR'),
      maxDateDisplay: maxDate.toLocaleDateString('pt-BR'),
    };
  }, [analysis]);

  const dashboardMetrics = useMemo(() => {
    const emptyState = { categories: categoryData, peakHours: [], attendants: [], topQueues: [], transfers: [], successRate: 0, abandonRate: 0, tma: 0, totalCalls: 0, totalAttendants: 0, csat: 0, tme: 0, mixInbound: 0, mixOutbound: 0, fcrRate: 0, shortCallRate: 0 };
    if (!analysis) return emptyState;

    // Use dynamic filtering if miniRows are present (new fast engine)
    if (analysis.miniRows && Array.isArray(analysis.miniRows)) {
      const filtered = analysis.miniRows.filter((r: any) => {
        if (selectedAttendant !== "all" && r.a !== selectedAttendant) return false;
        if (selectedStatus !== "all" && r.s !== selectedStatus) return false;
        if (selectedQueue !== "all" && r.q !== selectedQueue) return false;

        // Date range filter
        if (dateFrom || dateTo) {
          if (!r.dt || r.dt === 0) return false;
          if (dateFrom) {
            const fromTs = new Date(dateFrom + "T00:00:00").getTime();
            if (r.dt < fromTs) return false;
          }
          if (dateTo) {
            const toTs = new Date(dateTo + "T23:59:59").getTime();
            if (r.dt > toTs) return false;
          }
        }

        // Time range filter (works with or without date filter)
        if (timeFrom || timeTo) {
          if (r.h === -1) return false;
          const rowMinutes = r.h * 60 + (r.m || 0);
          if (timeFrom) {
            const [fh, fm] = timeFrom.split(":").map(Number);
            if (rowMinutes < fh * 60 + fm) return false;
          }
          if (timeTo) {
            const [th, tm] = timeTo.split(":").map(Number);
            if (rowMinutes > th * 60 + tm) return false;
          }
        }

        return true;
      });

      const attStats: Record<string, { c: number, t: number, w: number, notes: number[] }> = {};
      const statusCounts: Record<string, number> = {};
      const hourCounts: Record<number, number> = {};
      const queueCounts: Record<string, number> = {};
      const transferCounts: Record<string, number> = {};
      let totalSuccess = 0;
      let totalFail = 0;
      let totalSecs = 0;
      let totalWait = 0;
      let totalNotes = 0;
      let sumNotes = 0;
      let totalInbound = 0;
      let totalOutbound = 0;
      let shortCalls = 0;

      filtered.forEach((r: any) => {
        if (!attStats[r.a]) attStats[r.a] = { c: 0, t: 0, w: 0, notes: [] };
        attStats[r.a].c++;
        attStats[r.a].t += r.d;

        totalSecs += r.d;
        if (r.d < 10) shortCalls++;

        if (r.w !== undefined) {
          totalWait += r.w;
          attStats[r.a].w += r.w;
        }

        if (r.n !== null && r.n !== undefined) {
          sumNotes += r.n;
          totalNotes++;
          attStats[r.a].notes.push(r.n);
        }

        if (r.t === "R") totalInbound++;
        if (r.t === "E") totalOutbound++;

        if (r.h !== -1) hourCounts[r.h] = (hourCounts[r.h] || 0) + 1;
        if (r.s) {
          statusCounts[r.s] = (statusCounts[r.s] || 0) + 1;
          const sl = r.s.toLowerCase();
          if (sl.includes("abandon") || sl.includes("falha") || sl.includes("não") || sl.includes("cancel") || sl.includes("perdida")) totalFail++;
          else totalSuccess++;
        }
        if (r.q) queueCounts[r.q] = (queueCounts[r.q] || 0) + 1;
        if (r.x) transferCounts[r.x] = (transferCounts[r.x] || 0) + 1;
      });

      const totalCalls = filtered.length;
      const peakHours = Object.entries(hourCounts).map(([h, c]) => ({ hour: `${h}h`, calls: c })).sort((a, b) => parseInt(a.hour) - parseInt(b.hour));

      const allAtt = Object.entries(attStats)
        .filter(([name]) => {
          const lower = name.toLowerCase().trim();
          return lower !== "" && lower !== "-" && lower !== "não atribuído" && lower !== "sistema" && lower !== "n/a" && lower !== "null" && lower !== "undefined";
        })
        .map(([name, stats]) => {
          const attCsat = stats.notes.length > 0 ? (stats.notes.reduce((a, b) => a + b, 0) / stats.notes.length) : 0;
          return {
            name,
            calls: stats.c,
            tma: stats.c > 0 ? Math.round(stats.t / stats.c) : 0,
            tme: stats.c > 0 ? Math.round(stats.w / stats.c) : 0,
            csat: attCsat
          };
        });

      const statusTotal = Object.values(statusCounts).reduce((a, b) => a + b, 0);
      const categories = Object.entries(statusCounts).sort((a, b) => b[1] - a[1]).slice(0, 6).map(([name, count]) => ({
        name, value: statusTotal > 0 ? Math.round((count / statusTotal) * 100) : 0
      }));

      const mixTotal = totalInbound + totalOutbound;

      return {
        peakHours,
        attendants: allAtt,
        categories: categories.length > 0 ? categories : categoryData,
        topQueues: Object.entries(queueCounts).sort((a, b) => b[1] - a[1]).slice(0, 5).map(([name, value]) => ({ name, value })),
        transfers: Object.entries(transferCounts).sort((a, b) => b[1] - a[1]).slice(0, 8).map(([name, value]) => ({ name, value })),
        successRate: totalCalls > 0 ? Math.round((totalSuccess / totalCalls) * 100) : 0,
        abandonRate: totalCalls > 0 ? Math.round((totalFail / totalCalls) * 100) : 0,
        tma: totalCalls > 0 ? Math.round(totalSecs / totalCalls) : 0,
        tme: totalCalls > 0 ? Math.round(totalWait / totalCalls) : 0,
        csat: totalNotes > 0 ? Number((sumNotes / totalNotes).toFixed(1)) : 0,
        mixInbound: mixTotal > 0 ? Math.round((totalInbound / mixTotal) * 100) : 0,
        mixOutbound: mixTotal > 0 ? Math.round((totalOutbound / mixTotal) * 100) : 0,
        fcrRate: totalCalls > 0 ? Math.round(((totalCalls - Object.values(transferCounts).reduce((a, b) => a + b, 0)) / totalCalls) * 100) : 0,
        shortCallRate: totalCalls > 0 ? Math.round((shortCalls / totalCalls) * 100) : 0,
        totalCalls,
        totalAttendants: allAtt.length
      };
    }


    // Static fallback for older cached dashboards without miniRows
    const agg = analysis.aggregated;
    if (!agg) return emptyState;

    const attendantStats = agg.attendantStats || {};
    const hourCounts = agg.hourCounts || {};
    const statusCounts = agg.statusCounts || {};
    const queueCounts = agg.queueCounts || {};

    const allAttendants = Object.entries(attendantStats as Record<string, { calls: number; totalSeconds: number }>)
      .filter(([name]) => {
        const lower = name.toLowerCase().trim();
        return lower !== "" && lower !== "-" && lower !== "não atribuído" && lower !== "sistema" && lower !== "n/a" && lower !== "null" && lower !== "undefined";
      })
      .map(([name, stats]) => ({
        name,
        calls: stats.calls,
        tma: stats.calls > 0 ? Math.round(stats.totalSeconds / stats.calls) : 0,
        tme: 0,
        csat: 0
      }));

    const filteredAttendants = selectedAttendant === "all" ? allAttendants : allAttendants.filter(a => a.name === selectedAttendant);
    const totalCalls = filteredAttendants.reduce((sum, a) => sum + a.calls, 0);
    const totalSecs = filteredAttendants.reduce((sum, a) => sum + a.tma * a.calls, 0);
    const globalTma = totalCalls > 0 ? Math.round(totalSecs / totalCalls) : 0;

    const allStatuses = Object.entries(statusCounts as Record<string, number>);
    const statusTotal = allStatuses.reduce((sum, [, v]) => sum + v, 0);
    const categories = allStatuses.sort((a, b) => b[1] - a[1]).slice(0, 6).map(([name, count]) => ({
      name, value: statusTotal > 0 ? Math.round((count / statusTotal) * 100) : 0
    }));

    let totalSuccess = 0;
    let totalFail = 0;
    allStatuses.forEach(([status, count]) => {
      const s = status.toLowerCase();
      if (s.includes("abandon") || s.includes("falha") || s.includes("não") || s.includes("cancel") || s.includes("perdida")) totalFail += count;
      else totalSuccess += count;
    });

    return {
      peakHours: Object.entries(hourCounts as Record<string, number>).map(([h, count]) => ({ hour: `${h}h`, calls: count })).sort((a, b) => parseInt(a.hour) - parseInt(b.hour)),
      attendants: filteredAttendants,
      categories: categories.length > 0 ? categories : categoryData,

      topQueues: Object.entries(queueCounts as Record<string, number>).sort((a, b) => b[1] - a[1]).slice(0, 5).map(([name, value]) => ({ name, value })),
      transfers: [],
      successRate: totalCalls > 0 ? Math.round((totalSuccess / totalCalls) * 100) : 0,
      abandonRate: totalCalls > 0 ? Math.round((totalFail / totalCalls) * 100) : 0,
      tma: globalTma,
      tme: 0,
      csat: 0,
      mixInbound: 0,
      mixOutbound: 0,
      fcrRate: 0,
      shortCallRate: 0,
      totalCalls,
      totalAttendants: allAttendants.length
    };
  }, [analysis, selectedAttendant, selectedStatus, selectedQueue, dateFrom, dateTo, timeFrom, timeTo]);

  // Phone search state for repeat caller analysis
  const [phoneSearch, setPhoneSearch] = useState<string>("");

  // Heatmap data: Day of Week × Hour grid
  const heatmapData = useMemo(() => {
    if (!analysis?.miniRows || !Array.isArray(analysis.miniRows)) return null;
    // 7 days × 24 hours grid
    const grid: number[][] = Array.from({ length: 7 }, () => Array(24).fill(0));
    let hasData = false;
    for (const r of analysis.miniRows) {
      if (r.dw !== undefined && r.dw >= 0 && r.dw <= 6 && r.h >= 0 && r.h <= 23) {
        grid[r.dw][r.h]++;
        hasData = true;
      }
    }
    if (!hasData) return null;
    // Find max for color scaling
    let max = 0;
    for (const row of grid) for (const v of row) if (v > max) max = v;
    return { grid, max };
  }, [analysis]);

  // Repeat Caller analysis
  const repeatCallerData = useMemo(() => {
    if (!analysis?.miniRows || !Array.isArray(analysis.miniRows)) return null;
    const phoneCounts: Record<string, { count: number; statuses: string[]; dates: number[]; attendants: string[]; queues: string[]; atendida: number; abandono: number; falha: number }> = {};
    let hasPhone = false;
    for (const r of analysis.miniRows) {
      if (!r.p || r.p === "") continue;
      hasPhone = true;
      if (!phoneCounts[r.p]) phoneCounts[r.p] = { count: 0, statuses: [], dates: [], attendants: [], queues: [], atendida: 0, abandono: 0, falha: 0 };
      phoneCounts[r.p].count++;
      if (r.s) {
        phoneCounts[r.p].statuses.push(r.s);
        const sl = r.s.toLowerCase();
        if (sl.includes('atend')) phoneCounts[r.p].atendida++;
        else if (sl.includes('abandon') || sl.includes('perdida')) phoneCounts[r.p].abandono++;
        else if (sl.includes('falha') || sl.includes('cancel')) phoneCounts[r.p].falha++;
      }
      if (r.dt) phoneCounts[r.p].dates.push(r.dt);
      if (r.a) phoneCounts[r.p].attendants.push(r.a);
      if (r.q) phoneCounts[r.p].queues.push(r.q);
    }
    if (!hasPhone) return null;

    const totalPhones = Object.keys(phoneCounts).length;
    const repeaters = Object.entries(phoneCounts).filter(([, v]) => v.count > 1);
    const repeatRate = totalPhones > 0 ? Math.round((repeaters.length / totalPhones) * 100) : 0;

    // Top repeat callers sorted by count
    const topRepeaters = repeaters
      .sort((a, b) => b[1].count - a[1].count)
      .slice(0, 50)
      .map(([phone, data]) => ({
        phone,
        count: data.count,
        atendida: data.atendida,
        abandono: data.abandono,
        falha: data.falha,
        uniqueStatuses: [...new Set(data.statuses)],
        uniqueAttendants: [...new Set(data.attendants)],
        uniqueQueues: [...new Set(data.queues)],
        firstCall: data.dates.length > 0 ? new Date(Math.min(...data.dates)).toLocaleDateString('pt-BR') : 'N/D',
        lastCall: data.dates.length > 0 ? new Date(Math.max(...data.dates)).toLocaleDateString('pt-BR') : 'N/D',
      }));

    return { totalPhones, repeatRate, repeatCount: repeaters.length, topRepeaters, phoneCounts };
  }, [analysis]);

  // Filtered results for phone search
  const phoneSearchResults = useMemo(() => {
    if (!repeatCallerData?.phoneCounts || !phoneSearch || phoneSearch.length < 3) return null;
    const query = phoneSearch.replace(/\D/g, '');
    if (query.length < 3) return null;
    const results = Object.entries(repeatCallerData.phoneCounts)
      .filter(([phone]) => phone.includes(query))
      .sort((a, b) => b[1].count - a[1].count)
      .slice(0, 20)
      .map(([phone, data]) => ({
        phone,
        count: data.count,
        atendida: data.atendida,
        abandono: data.abandono,
        falha: data.falha,
        uniqueStatuses: [...new Set(data.statuses)],
        uniqueAttendants: [...new Set(data.attendants)],
        uniqueQueues: [...new Set(data.queues)],
        firstCall: data.dates.length > 0 ? new Date(Math.min(...data.dates)).toLocaleDateString('pt-BR') : 'N/D',
        lastCall: data.dates.length > 0 ? new Date(Math.max(...data.dates)).toLocaleDateString('pt-BR') : 'N/D',
      }));
    return results;
  }, [repeatCallerData, phoneSearch]);

  const formatSeconds = (s: number) => {
    if (!s || isNaN(s)) return "00:00 min";
    const mins = Math.floor(s / 60);
    const secs = Math.floor(s % 60);
    return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')} min`;
  };

  const handleExportPDF = async () => {
    const dashboardElement = document.getElementById("dashboard-export-area");
    if (!dashboardElement) {
      toast.error("Área do dashboard não encontrada.");
      return;
    }

    const toastId = toast.loading("Preparando relatório de alta fidelidade...");

    try {
      // Use html-to-image which handles modern CSS (oklch, oklab) better
      const dataUrl = await htmlToImage.toPng(dashboardElement, {
        quality: 0.95,
        backgroundColor: "#110202",
        pixelRatio: 2
      });
      
      const pdf = new jsPDF({
        orientation: "landscape",
        unit: "mm",
        format: "a4"
      });
      
      const imgProps = pdf.getImageProperties(dataUrl);
      const pdfWidth = pdf.internal.pageSize.getWidth();
      const pdfHeight = (imgProps.height * pdfWidth) / imgProps.width;
      
      pdf.addImage(dataUrl, "PNG", 0, 0, pdfWidth, pdfHeight);
      pdf.save(`Relatorio_Operacional_${dashboardId}.pdf`);
      
      toast.success("PDF gerado com sucesso!", { id: toastId });
    } catch (error: any) {
      console.error("Error generating PDF", error);
      toast.error(`Falha ao gerar PDF: ${error.message || "Erro de renderização"}`, { id: toastId });
    }
  };

  return (
    <div id="dashboard-export-area" className="space-y-8 pb-10 bg-background/50 p-6 rounded-3xl">
      <header className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
        <div className="flex items-center gap-4">
          <Button variant="glass" size="icon" className="rounded-xl" asChild>
            <Link to="/app/dashboards">
              <ArrowLeft className="h-5 w-5" />
            </Link>
          </Button>
          <div>
            <div className="flex items-center gap-2 mb-1">
              <span className="text-[10px] font-bold uppercase tracking-widest text-primary bg-primary/10 px-2 py-0.5 rounded">ID: {dashboardId}</span>
              <h1 className="text-2xl font-bold tracking-tight">
                {analysis?.filename ? `Dashboard: ${analysis.filename}` : "Análise Operacional"}
              </h1>
            </div>
            <p className="text-sm text-muted-foreground flex items-center gap-2">
              <Calendar className="h-3.5 w-3.5" />
              {dateBounds 
                ? `Período: ${dateBounds.minDateDisplay} — ${dateBounds.maxDateDisplay}`
                : "Período Detectado"
              } • {(analysis?.rowCount || 0).toLocaleString()} registros totais
            </p>
          </div>
        </div>
        <div className="flex items-center gap-2">
          <Button onClick={handleExportPDF} variant="hero" className="rounded-xl gap-2 shadow-lg shadow-primary/20">
            <Download className="h-4 w-4" />
            Exportar Relatório
          </Button>
        </div>
      </header>

      {/* Control Bar with Interactive Filters */}
      <section className="glass-panel p-6 rounded-[2.5rem] border-border/40 space-y-6">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="h-10 w-10 rounded-2xl bg-primary/10 flex items-center justify-center text-primary">
              <Filter className="h-5 w-5" />
            </div>
            <div>
              <h2 className="text-lg font-bold">Filtros Avançados</h2>
              <p className="text-xs text-muted-foreground">Refine sua análise de 18.000+ registros</p>
            </div>
          </div>
          {(selectedAttendant !== "all" || selectedStatus !== "all" || selectedQueue !== "all" || dateFrom || dateTo || timeFrom || timeTo) && (
            <Button
              variant="ghost"
              size="sm"
              onClick={() => {
                setSelectedAttendant("all");
                setSelectedStatus("all");
                setSelectedQueue("all");
                setDateFrom("");
                setDateTo("");
                setTimeFrom("");
                setTimeTo("");
              }}
              className="text-xs text-primary hover:text-primary/80"
            >
              Limpar Todos
            </Button>
          )}
        </div>

        <div className="grid gap-4 md:grid-cols-3">
          {/* Attendant Filter */}
          <div className="space-y-2">
            <label className="text-[10px] font-bold uppercase tracking-widest text-muted-foreground ml-1">Atendente</label>
            <Select value={selectedAttendant} onValueChange={setSelectedAttendant}>
              <SelectTrigger className="rounded-2xl bg-card/40 border-border/40 h-12">
                <SelectValue placeholder="Todos os Atendentes" />
              </SelectTrigger>
              <SelectContent className="rounded-2xl border-border/40 bg-background/95 backdrop-blur-xl max-h-[300px]">
                <SelectItem value="all">Todos os Atendentes</SelectItem>
                {filterOptions.attendants.filter(Boolean).map(name => (
                  <SelectItem key={name} value={name}>{name}</SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          {/* Status Filter */}
          <div className="space-y-2">
            <label className="text-[10px] font-bold uppercase tracking-widest text-muted-foreground ml-1">Status da Chamada</label>
            <Select value={selectedStatus} onValueChange={setSelectedStatus}>
              <SelectTrigger className="rounded-2xl bg-card/40 border-border/40 h-12">
                <SelectValue placeholder="Todos os Status" />
              </SelectTrigger>
              <SelectContent className="rounded-2xl border-border/40 bg-background/95 backdrop-blur-xl">
                <SelectItem value="all">Todos os Status</SelectItem>
                {filterOptions.statuses.filter(Boolean).map(status => (
                  <SelectItem key={status} value={status}>{status}</SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          {/* Queue Filter */}
          <div className="space-y-2">
            <label className="text-[10px] font-bold uppercase tracking-widest text-muted-foreground ml-1">Fila / Setor</label>
            <Select value={selectedQueue} onValueChange={setSelectedQueue}>
              <SelectTrigger className="rounded-2xl bg-card/40 border-border/40 h-12">
                <SelectValue placeholder="Todas as Filas" />
              </SelectTrigger>
              <SelectContent className="rounded-2xl border-border/40 bg-background/95 backdrop-blur-xl">
                <SelectItem value="all">Todas as Filas</SelectItem>
                {filterOptions.queues.filter(Boolean).map(queue => (
                  <SelectItem key={queue} value={queue}>{queue}</SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
        </div>

          {/* Date/Time Filter Row */}
          {dateBounds && (
            <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
              {/* Date From */}
              <div className="space-y-2">
                <label className="text-[10px] font-bold uppercase tracking-widest text-muted-foreground ml-1 flex items-center gap-1.5">
                  <CalendarDays className="h-3 w-3" />
                  Data Início
                </label>
                <input
                  type="date"
                  value={dateFrom}
                  min={dateBounds.minDate}
                  max={dateTo || dateBounds.maxDate}
                  onChange={(e) => setDateFrom(e.target.value)}
                  className="w-full rounded-2xl bg-card/40 border border-border/40 h-12 px-4 text-sm text-foreground focus:outline-none focus:ring-2 focus:ring-primary/40 transition-all [color-scheme:dark]"
                />
              </div>

              {/* Date To */}
              <div className="space-y-2">
                <label className="text-[10px] font-bold uppercase tracking-widest text-muted-foreground ml-1 flex items-center gap-1.5">
                  <CalendarDays className="h-3 w-3" />
                  Data Fim
                </label>
                <input
                  type="date"
                  value={dateTo}
                  min={dateFrom || dateBounds.minDate}
                  max={dateBounds.maxDate}
                  onChange={(e) => setDateTo(e.target.value)}
                  className="w-full rounded-2xl bg-card/40 border border-border/40 h-12 px-4 text-sm text-foreground focus:outline-none focus:ring-2 focus:ring-primary/40 transition-all [color-scheme:dark]"
                />
              </div>

              {/* Time From */}
              <div className="space-y-2">
                <label className="text-[10px] font-bold uppercase tracking-widest text-muted-foreground ml-1 flex items-center gap-1.5">
                  <Timer className="h-3 w-3" />
                  Hora Início
                </label>
                <input
                  type="time"
                  value={timeFrom}
                  onChange={(e) => setTimeFrom(e.target.value)}
                  className="w-full rounded-2xl bg-card/40 border border-border/40 h-12 px-4 text-sm text-foreground focus:outline-none focus:ring-2 focus:ring-primary/40 transition-all [color-scheme:dark]"
                />
              </div>

              {/* Time To */}
              <div className="space-y-2">
                <label className="text-[10px] font-bold uppercase tracking-widest text-muted-foreground ml-1 flex items-center gap-1.5">
                  <Timer className="h-3 w-3" />
                  Hora Fim
                </label>
                <input
                  type="time"
                  value={timeTo}
                  onChange={(e) => setTimeTo(e.target.value)}
                  className="w-full rounded-2xl bg-card/40 border border-border/40 h-12 px-4 text-sm text-foreground focus:outline-none focus:ring-2 focus:ring-primary/40 transition-all [color-scheme:dark]"
                />
              </div>
            </div>
          )}

          {/* Active Date/Time Filter Badges */}
          {(dateFrom || dateTo || timeFrom || timeTo) && (
            <div className="flex flex-wrap items-center gap-2 pt-2">
              <span className="text-[10px] font-bold uppercase tracking-widest text-muted-foreground">Período Ativo:</span>
              {dateFrom && (
                <span className="inline-flex items-center gap-1.5 text-xs font-medium bg-primary/10 text-primary border border-primary/20 px-3 py-1.5 rounded-xl">
                  <CalendarDays className="h-3 w-3" />
                  De {new Date(dateFrom + 'T00:00:00').toLocaleDateString('pt-BR')}
                  <button onClick={() => setDateFrom("")} className="ml-1 hover:text-primary/60 transition-colors">×</button>
                </span>
              )}
              {dateTo && (
                <span className="inline-flex items-center gap-1.5 text-xs font-medium bg-primary/10 text-primary border border-primary/20 px-3 py-1.5 rounded-xl">
                  <CalendarDays className="h-3 w-3" />
                  Até {new Date(dateTo + 'T00:00:00').toLocaleDateString('pt-BR')}
                  <button onClick={() => setDateTo("")} className="ml-1 hover:text-primary/60 transition-colors">×</button>
                </span>
              )}
              {timeFrom && (
                <span className="inline-flex items-center gap-1.5 text-xs font-medium bg-blue-500/10 text-blue-400 border border-blue-500/20 px-3 py-1.5 rounded-xl">
                  <Timer className="h-3 w-3" />
                  Das {timeFrom}
                  <button onClick={() => setTimeFrom("")} className="ml-1 hover:text-blue-300 transition-colors">×</button>
                </span>
              )}
              {timeTo && (
                <span className="inline-flex items-center gap-1.5 text-xs font-medium bg-blue-500/10 text-blue-400 border border-blue-500/20 px-3 py-1.5 rounded-xl">
                  <Timer className="h-3 w-3" />
                  Até {timeTo}
                  <button onClick={() => setTimeTo("")} className="ml-1 hover:text-blue-300 transition-colors">×</button>
                </span>
              )}
            </div>
          )}
      </section>

      {/* Primary KPI Grid */}
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        {[
          { label: "Atendidas", value: dashboardMetrics.totalCalls.toLocaleString(), delta: selectedAttendant !== "all" ? "Filtro Ativo" : "Volume", trend: "up", icon: PhoneCall },
          { label: "TMA Global", value: formatSeconds(dashboardMetrics.tma), delta: "Média (Atend.)", trend: "up", icon: Clock },
          { label: "TME (Espera)", value: formatSeconds(dashboardMetrics.tme), delta: "Média (Fila)", trend: dashboardMetrics.tme > 60 ? "down" : "up", icon: Clock },
          { label: "Taxa Sucesso", value: `${dashboardMetrics.successRate}%`, delta: "Concluídas", trend: "up", icon: Activity },
          { label: "FCR (S/ Transf.)", value: `${dashboardMetrics.fcrRate}%`, delta: "Resolvidas Direto", trend: dashboardMetrics.fcrRate > 80 ? "up" : "down", icon: Zap },
          { label: "Drop Rápido", value: `${dashboardMetrics.shortCallRate}%`, delta: "Desconexões <10s", trend: dashboardMetrics.shortCallRate < 5 ? "up" : "down", icon: TrendingDown },
          { label: "Abandono", value: `${dashboardMetrics.abandonRate}%`, delta: "Perdidas", trend: "down", icon: TrendingDown },
          { label: "CSAT (Nota)", value: dashboardMetrics.csat > 0 ? `${dashboardMetrics.csat}/5` : "N/D", delta: "Satisfação", trend: dashboardMetrics.csat >= 4 ? "up" : "down", icon: Activity },
        ].map((stat, i) => (
          <motion.div
            key={stat.label}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.1 }}
            className="glass-panel p-5 rounded-3xl border-border/40 relative overflow-hidden group"
          >
            <div className="absolute top-0 right-0 p-4 opacity-10 transition-opacity group-hover:opacity-20 text-primary">
              <stat.icon className="h-8 w-8" />
            </div>
            <p className="text-[10px] font-bold text-muted-foreground uppercase tracking-widest mb-1">{stat.label}</p>
            <h3 className="text-xl font-bold mb-2 truncate" title={stat.value}>{stat.value}</h3>
            <div className={`flex items-center gap-1.5 text-[10px] font-bold ${stat.trend === "up" ? "text-emerald-500" : "text-red-500"}`}>
              {stat.trend === "up" ? <TrendingUp className="h-3 w-3" /> : <TrendingDown className="h-3 w-3" />}
              {stat.delta}
            </div>
          </motion.div>
        ))}
      </div>

      <div className="grid gap-6 lg:grid-cols-3">
        {/* Peak Hours Chart */}
        <div className="lg:col-span-2 glass-panel p-6 rounded-3xl border-border/40">
          <div className="flex items-center justify-between mb-8">
            <div>
              <h3 className="text-lg font-bold">Horários de Pico</h3>
              <p className="text-xs text-muted-foreground">Distribuição de volume por hora do dia</p>
            </div>
          </div>
          <div className="h-[300px] w-full">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={dashboardMetrics.peakHours}>
                <defs>
                  <linearGradient id="colorCalls" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#DC2626" stopOpacity={0.3} />
                    <stop offset="95%" stopColor="#DC2626" stopOpacity={0} />
                  </linearGradient>
                </defs>
                <XAxis
                  dataKey="hour"
                  axisLine={false}
                  tickLine={false}
                  tick={{ fontSize: 10, fill: "rgba(255,255,255,0.5)" }}
                />
                <YAxis axisLine={false} tickLine={false} tick={{ fontSize: 10, fill: "rgba(255,255,255,0.5)" }} />
                <Tooltip
                  contentStyle={{ backgroundColor: "#111827", borderRadius: "1rem", border: "1px solid rgba(255,255,255,0.1)" }}
                />
                <Area type="monotone" dataKey="calls" name="Atendidas" stroke="#DC2626" strokeWidth={3} fill="url(#colorCalls)" />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Status Mix */}
        <div className="glass-panel p-6 rounded-3xl border-border/40">
          <h3 className="text-lg font-bold mb-6">Status das Chamadas</h3>
          <div className="h-[200px] w-full">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={dashboardMetrics.categories}
                  cx="50%"
                  cy="50%"
                  innerRadius={60}
                  outerRadius={80}
                  paddingAngle={5}
                  dataKey="value"
                >
                  {dashboardMetrics.categories.map((_, index) => (
                    <Cell key={`cell-${index}`} fill={["#EF4444", "#DC2626", "#B91C1C", "#991B1B", "#7F1D1D"][index % 5]} />
                  ))}
                </Pie>
                <Tooltip contentStyle={{ backgroundColor: "#111827", borderRadius: "0.75rem", border: "1px solid rgba(255,255,255,0.1)" }} />
              </PieChart>
            </ResponsiveContainer>
          </div>
          <div className="mt-4 space-y-2">
            {dashboardMetrics.categories.map((cat, i) => (
              <div key={cat.name} className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <div className="h-2 w-2 rounded-full" style={{ backgroundColor: ["#EF4444", "#DC2626", "#B91C1C", "#991B1B", "#7F1D1D"][i % 5] }} />
                  <span className="text-xs text-muted-foreground">{cat.name}</span>
                </div>
                <span className="text-xs font-bold">{cat.value}%</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Attendant Ranking & TMA */}
      <div className="grid gap-6 lg:grid-cols-2">
        <div className="glass-panel p-6 rounded-3xl border-border/40 flex flex-col max-h-[500px]">
          <div className="flex items-center justify-between mb-6">
            <h3 className="text-lg font-bold">Performance por Atendente</h3>
            <div className="flex bg-card/50 p-1 rounded-xl">
              <button
                onClick={() => setAttendantSort("tma")}
                className={`text-xs px-3 py-1.5 rounded-lg transition-all font-medium ${attendantSort === "tma" ? "bg-primary text-primary-foreground shadow-sm" : "text-muted-foreground hover:text-foreground"}`}
              >
                TMA
              </button>
              <button
                onClick={() => setAttendantSort("calls")}
                className={`text-xs px-3 py-1.5 rounded-lg transition-all font-medium ${attendantSort === "calls" ? "bg-primary text-primary-foreground shadow-sm" : "text-muted-foreground hover:text-foreground"}`}
              >
                Volume
              </button>
              <button
                onClick={() => setAttendantSort("csat")}
                className={`text-xs px-3 py-1.5 rounded-lg transition-all font-medium ${attendantSort === "csat" ? "bg-primary text-primary-foreground shadow-sm" : "text-muted-foreground hover:text-foreground"}`}
              >
                CSAT
              </button>
            </div>
          </div>

          <div className="space-y-4 overflow-y-auto pr-2 custom-scrollbar flex-1">
            {[...dashboardMetrics.attendants]
              .sort((a, b) => {
                if (attendantSort === "tma") return a.tma - b.tma;
                if (attendantSort === "csat") return (b.csat || 0) - (a.csat || 0);
                return b.calls - a.calls;
              })
              .map((att, i) => (
                <div key={att.name} className="flex items-center justify-between p-4 rounded-2xl bg-card/30 border border-border/20 transition-all hover:bg-card/50 hover:border-border/40">
                  <div className="flex items-center gap-3">
                    <div className={`h-10 w-10 rounded-xl flex items-center justify-center font-bold ${i === 0 && attendantSort === "tma" ? "bg-amber-500/10 text-amber-500 border border-amber-500/20" :
                        i === 0 && attendantSort === "calls" ? "bg-emerald-500/10 text-emerald-500 border border-emerald-500/20" :
                          i === 0 && attendantSort === "csat" ? "bg-blue-500/10 text-blue-500 border border-blue-500/20" :
                            "bg-primary/10 text-primary"
                      }`}>
                      {i + 1}
                    </div>
                    <div>
                      <p className="text-sm font-bold truncate max-w-[150px] sm:max-w-[200px]" title={att.name}>{att.name}</p>
                      <p className="text-xs text-muted-foreground flex items-center gap-1">
                        Atendidas: {att.calls}
                        {att.csat > 0 && <span className="text-amber-400 flex items-center ml-1">• ★ {att.csat}</span>}
                      </p>
                    </div>
                  </div>
                  <div className="text-right">
                    <p className="text-[10px] font-bold uppercase tracking-widest text-muted-foreground">TMA</p>
                    <p className={`text-sm font-bold ${attendantSort === "tma" && i === 0 ? "text-amber-500" : "text-primary"
                      }`}>{formatSeconds(att.tma)}</p>
                  </div>
                </div>
              ))}
            {dashboardMetrics.attendants.length === 0 && (
              <div className="text-center py-8 text-muted-foreground">
                Nenhum atendente encontrado para os filtros selecionados.
              </div>
            )}
          </div>
        </div>

        <div className="flex flex-col gap-6">
          <div className="glass-panel p-6 rounded-3xl border-border/40 flex-1 flex flex-col">
            <div className="flex items-center justify-between mb-6">
              <h3 className="text-lg font-bold">Top Filas</h3>
              <span className="text-[10px] font-bold uppercase tracking-widest text-muted-foreground bg-card px-2 py-1 rounded">Volume</span>
            </div>
            <div className="space-y-3 overflow-y-auto custom-scrollbar flex-1 pr-2">
              {dashboardMetrics.topQueues.length > 0 ? (
                dashboardMetrics.topQueues.map((queue, i) => (
                  <div key={queue.name} className="flex items-center justify-between p-3 rounded-2xl bg-card/30 border border-border/20">
                    <div className="flex items-center gap-3">
                      <div className="h-8 w-8 rounded-lg bg-secondary/10 flex items-center justify-center text-secondary font-bold text-xs">
                        {i + 1}
                      </div>
                      <div>
                        <p className="text-sm font-bold truncate max-w-[120px]">{queue.name}</p>
                      </div>
                    </div>
                    <div className="text-right">
                      <p className="text-sm font-bold text-secondary">{queue.value.toLocaleString()}</p>
                    </div>
                  </div>
                ))
              ) : (
                <div className="flex h-[100px] items-center justify-center text-xs text-muted-foreground">
                  Nenhuma fila detectada.
                </div>
              )}
            </div>
          </div>

          <div className="glass-panel p-6 rounded-3xl border-border/40 flex-1 flex flex-col">
            <div className="flex items-center justify-between mb-6">
              <h3 className="text-lg font-bold">Transferências</h3>
              <span className="text-[10px] font-bold uppercase tracking-widest text-muted-foreground bg-card px-2 py-1 rounded">Destino</span>
            </div>
            <div className="space-y-3 overflow-y-auto custom-scrollbar flex-1 pr-2">
              {dashboardMetrics.transfers && dashboardMetrics.transfers.length > 0 ? (
                dashboardMetrics.transfers.map((trans, i) => (
                  <div key={trans.name} className="flex items-center justify-between p-3 rounded-2xl bg-card/30 border border-border/20">
                    <div className="flex items-center gap-3">
                      <div className="h-8 w-8 rounded-lg bg-blue-500/10 flex items-center justify-center text-blue-500 font-bold text-xs">
                        {i + 1}
                      </div>
                      <div>
                        <p className="text-sm font-bold truncate max-w-[120px]">Ramal {trans.name}</p>
                      </div>
                    </div>
                    <div className="text-right">
                      <p className="text-sm font-bold text-blue-500">{trans.value.toLocaleString()}</p>
                    </div>
                  </div>
                ))
              ) : (
                <div className="flex h-[100px] items-center justify-center text-xs text-muted-foreground">
                  Nenhuma transferência detectada.
                </div>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Heatmap: Dia × Hora */}
      {heatmapData && (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="glass-panel p-6 rounded-3xl border-border/40"
        >
          <div className="flex items-center justify-between mb-6">
            <div className="flex items-center gap-3">
              <div className="h-10 w-10 rounded-2xl bg-orange-500/10 flex items-center justify-center text-orange-500">
                <Grid3X3 className="h-5 w-5" />
              </div>
              <div>
                <h3 className="text-lg font-bold">Heatmap — Dia × Hora</h3>
                <p className="text-xs text-muted-foreground">Intensidade de chamadas por dia da semana e hora do dia</p>
              </div>
            </div>
            <div className="flex items-center gap-2 text-[10px] text-muted-foreground">
              <span>Baixo</span>
              <div className="flex gap-0.5">
                {[0.05, 0.2, 0.4, 0.6, 0.8, 1].map((v, i) => (
                  <div
                    key={i}
                    className="w-4 h-3 rounded-sm"
                    style={{ backgroundColor: `rgba(239, 68, 68, ${v})` }}
                  />
                ))}
              </div>
              <span>Alto</span>
            </div>
          </div>

          <div className="overflow-x-auto">
            <div className="min-w-[700px]">
              {/* Hour labels */}
              <div className="flex ml-[72px] mb-1">
                {Array.from({ length: 24 }, (_, i) => (
                  <div key={i} className="flex-1 text-center text-[9px] text-muted-foreground font-medium">
                    {i}h
                  </div>
                ))}
              </div>

              {/* Grid rows */}
              {['Dom', 'Seg', 'Ter', 'Qua', 'Qui', 'Sex', 'Sáb'].map((day, dayIdx) => (
                <div key={day} className="flex items-center gap-1 mb-1">
                  <span className="text-xs font-bold text-muted-foreground w-[68px] text-right pr-2">{day}</span>
                  <div className="flex flex-1 gap-[2px]">
                    {heatmapData.grid[dayIdx].map((value, hourIdx) => {
                      const intensity = heatmapData.max > 0 ? value / heatmapData.max : 0;
                      return (
                        <div
                          key={hourIdx}
                          className="flex-1 rounded-[3px] transition-all hover:scale-110 hover:z-10 relative group cursor-default"
                          style={{
                            height: '28px',
                            backgroundColor: value === 0
                              ? 'rgba(100, 80, 80, 0.15)'
                              : `rgba(239, 68, 68, ${Math.max(0.08, intensity)})`,
                            border: value === 0 ? '1px solid rgba(100,80,80,0.1)' : 'none',
                          }}
                        >
                          {/* Tooltip */}
                          <div className="absolute bottom-full left-1/2 -translate-x-1/2 mb-2 opacity-0 group-hover:opacity-100 pointer-events-none transition-opacity z-50">
                            <div className="bg-card/95 backdrop-blur-sm border border-border/60 rounded-xl px-3 py-2 text-xs whitespace-nowrap shadow-xl">
                              <p className="font-bold">{day}, {hourIdx}h</p>
                              <p className="text-muted-foreground">{value} chamada{value !== 1 ? 's' : ''}</p>
                            </div>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </motion.div>
      )}

      {/* Repeat Caller Analysis */}
      {repeatCallerData && (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="glass-panel p-6 rounded-3xl border-border/40"
        >
          <div className="flex items-center justify-between mb-6">
            <div className="flex items-center gap-3">
              <div className="h-10 w-10 rounded-2xl bg-amber-500/10 flex items-center justify-center text-amber-500">
                <RotateCcw className="h-5 w-5" />
              </div>
              <div>
                <h3 className="text-lg font-bold">Taxa de Recontato</h3>
                <p className="text-xs text-muted-foreground">Clientes que ligaram mais de uma vez no período</p>
              </div>
            </div>
          </div>

          {/* KPI Summary Row */}
          <div className="grid gap-4 md:grid-cols-3 mb-6">
            <div className="p-4 rounded-2xl bg-card/40 border border-border/20">
              <p className="text-[10px] font-bold uppercase tracking-widest text-muted-foreground mb-1">Telefones Únicos</p>
              <p className="text-2xl font-bold">{repeatCallerData.totalPhones.toLocaleString()}</p>
            </div>
            <div className="p-4 rounded-2xl bg-card/40 border border-border/20">
              <p className="text-[10px] font-bold uppercase tracking-widest text-muted-foreground mb-1">Recontatos</p>
              <p className="text-2xl font-bold text-amber-500">{repeatCallerData.repeatCount.toLocaleString()}</p>
              <p className="text-xs text-muted-foreground">ligaram +1 vez</p>
            </div>
            <div className="p-4 rounded-2xl bg-card/40 border border-border/20">
              <p className="text-[10px] font-bold uppercase tracking-widest text-muted-foreground mb-1">Taxa de Recontato</p>
              <p className={`text-2xl font-bold ${repeatCallerData.repeatRate > 30 ? 'text-red-500' : repeatCallerData.repeatRate > 15 ? 'text-amber-500' : 'text-emerald-500'}`}>
                {repeatCallerData.repeatRate}%
              </p>
              <p className="text-xs text-muted-foreground">
                {repeatCallerData.repeatRate > 30 ? '⚠️ Crítico (ref: <20%)' : repeatCallerData.repeatRate > 15 ? '⚡ Atenção' : '✅ Saudável'}
              </p>
            </div>
          </div>

          {/* Phone Search */}
          <div className="mb-6">
            <div className="relative">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
              <input
                type="text"
                value={phoneSearch}
                onChange={(e) => setPhoneSearch(e.target.value)}
                placeholder="Buscar número de telefone... (mín. 3 dígitos)"
                className="w-full rounded-2xl bg-card/40 border border-border/40 h-12 pl-11 pr-4 text-sm text-foreground placeholder:text-muted-foreground/60 focus:outline-none focus:ring-2 focus:ring-amber-500/40 transition-all"
              />
              {phoneSearch && (
                <button
                  onClick={() => setPhoneSearch("")}
                  className="absolute right-4 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground transition-colors"
                >
                  ×
                </button>
              )}
            </div>
          </div>

          {/* Search Results */}
          {phoneSearchResults && phoneSearchResults.length > 0 && (
            <div className="mb-6">
              <div className="flex items-center gap-2 mb-3">
                <Search className="h-4 w-4 text-amber-500" />
                <h4 className="text-sm font-bold">Resultados da Busca ({phoneSearchResults.length})</h4>
              </div>
              <div className="space-y-2 max-h-[400px] overflow-y-auto custom-scrollbar pr-2">
                {phoneSearchResults.map((result) => (
                  <div key={result.phone} className="p-4 rounded-2xl bg-card/30 border border-border/20 hover:bg-card/50 transition-all">
                    <div className="flex items-center justify-between mb-2">
                      <div className="flex items-center gap-3">
                        <div className="h-9 w-9 rounded-xl bg-amber-500/10 flex items-center justify-center">
                          <Phone className="h-4 w-4 text-amber-500" />
                        </div>
                        <div>
                          <p className="text-sm font-bold font-mono">{result.phone.replace(/(\d{2})(\d{2})(\d{4,5})(\d{4})/, '($1) $2 $3-$4')}</p>
                          <p className="text-[10px] text-muted-foreground">{result.firstCall} → {result.lastCall}</p>
                        </div>
                      </div>
                      <div className="text-right">
                        <p className={`text-lg font-bold ${result.count > 5 ? 'text-red-500' : result.count > 2 ? 'text-amber-500' : 'text-foreground'}`}>
                          {result.count}x
                        </p>
                        <p className="text-[10px] text-muted-foreground">chamadas</p>
                      </div>
                    </div>
                    {/* Atendida vs Abandono breakdown */}
                    <div className="mt-3 space-y-2">
                      <div className="flex items-center gap-3 text-xs">
                        <div className="flex items-center gap-1.5">
                          <div className="h-2.5 w-2.5 rounded-full bg-emerald-500" />
                          <span className="text-emerald-400 font-bold">{result.atendida}</span>
                          <span className="text-muted-foreground">atendida{result.atendida !== 1 ? 's' : ''}</span>
                        </div>
                        <div className="flex items-center gap-1.5">
                          <div className="h-2.5 w-2.5 rounded-full bg-red-500" />
                          <span className="text-red-400 font-bold">{result.abandono}</span>
                          <span className="text-muted-foreground">abandono{result.abandono !== 1 ? 's' : ''}</span>
                        </div>
                        {result.falha > 0 && (
                          <div className="flex items-center gap-1.5">
                            <div className="h-2.5 w-2.5 rounded-full bg-amber-500" />
                            <span className="text-amber-400 font-bold">{result.falha}</span>
                            <span className="text-muted-foreground">falha{result.falha !== 1 ? 's' : ''}</span>
                          </div>
                        )}
                      </div>
                      {/* Proportional bar */}
                      <div className="flex h-2 rounded-full overflow-hidden bg-card/30">
                        {result.atendida > 0 && (
                          <div className="bg-emerald-500 transition-all" style={{ width: `${(result.atendida / result.count) * 100}%` }} />
                        )}
                        {result.abandono > 0 && (
                          <div className="bg-red-500 transition-all" style={{ width: `${(result.abandono / result.count) * 100}%` }} />
                        )}
                        {result.falha > 0 && (
                          <div className="bg-amber-500 transition-all" style={{ width: `${(result.falha / result.count) * 100}%` }} />
                        )}
                      </div>
                    </div>
                    <div className="flex flex-wrap gap-1.5 mt-2">
                      {result.uniqueAttendants.filter(a => a && a !== 'Não Atribuído' && a !== 'Sistema').slice(0, 3).map(a => (
                        <span key={a} className="text-[10px] font-medium px-2 py-0.5 rounded-lg bg-blue-500/10 text-blue-400">{a}</span>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {phoneSearchResults && phoneSearchResults.length === 0 && phoneSearch.length >= 3 && (
            <div className="text-center py-6 mb-6 text-muted-foreground text-sm">
              Nenhum número encontrado para "{phoneSearch}"
            </div>
          )}

          {/* Top Repeat Callers (default view when not searching) */}
          {!phoneSearch && (
            <>
              <div className="flex items-center gap-2 mb-3">
                <Repeat className="h-4 w-4 text-amber-500" />
                <h4 className="text-sm font-bold">Top Recontatos</h4>
                <span className="text-[10px] font-bold uppercase tracking-widest text-muted-foreground bg-card px-2 py-0.5 rounded ml-auto">
                  Frequência
                </span>
              </div>
              <div className="space-y-2 max-h-[400px] overflow-y-auto custom-scrollbar pr-2">
                {repeatCallerData.topRepeaters.slice(0, 15).map((caller, i) => (
                  <div key={caller.phone} className="flex items-center justify-between p-3 rounded-2xl bg-card/30 border border-border/20 hover:bg-card/50 transition-all group">
                    <div className="flex items-center gap-3">
                      <div className={`h-8 w-8 rounded-xl flex items-center justify-center font-bold text-xs ${
                        i === 0 ? 'bg-red-500/10 text-red-500 border border-red-500/20' :
                        i === 1 ? 'bg-amber-500/10 text-amber-500 border border-amber-500/20' :
                        i === 2 ? 'bg-orange-500/10 text-orange-500 border border-orange-500/20' :
                        'bg-primary/10 text-primary'
                      }`}>
                        {i + 1}
                      </div>
                      <div>
                        <p className="text-sm font-bold font-mono">{caller.phone.replace(/(\d{2})(\d{2})(\d{4,5})(\d{4})/, '($1) $2 $3-$4')}</p>
                        <p className="text-[10px] text-muted-foreground">{caller.firstCall} → {caller.lastCall}</p>
                      </div>
                    </div>
                    <div className="flex items-center gap-3">
                      {/* Atendida vs Abandono mini counters */}
                      <div className="hidden sm:flex items-center gap-2">
                        <div className="flex items-center gap-1 text-[10px]">
                          <div className="h-2 w-2 rounded-full bg-emerald-500" />
                          <span className="text-emerald-400 font-bold">{caller.atendida}</span>
                        </div>
                        <div className="flex items-center gap-1 text-[10px]">
                          <div className="h-2 w-2 rounded-full bg-red-500" />
                          <span className="text-red-400 font-bold">{caller.abandono}</span>
                        </div>
                        {caller.falha > 0 && (
                          <div className="flex items-center gap-1 text-[10px]">
                            <div className="h-2 w-2 rounded-full bg-amber-500" />
                            <span className="text-amber-400 font-bold">{caller.falha}</span>
                          </div>
                        )}
                        {/* Mini proportional bar */}
                        <div className="flex h-1.5 w-16 rounded-full overflow-hidden bg-card/30">
                          {caller.atendida > 0 && (
                            <div className="bg-emerald-500" style={{ width: `${(caller.atendida / caller.count) * 100}%` }} />
                          )}
                          {caller.abandono > 0 && (
                            <div className="bg-red-500" style={{ width: `${(caller.abandono / caller.count) * 100}%` }} />
                          )}
                          {caller.falha > 0 && (
                            <div className="bg-amber-500" style={{ width: `${(caller.falha / caller.count) * 100}%` }} />
                          )}
                        </div>
                      </div>
                      <div className="text-right min-w-[48px]">
                        <p className={`text-sm font-bold ${caller.count > 10 ? 'text-red-500' : caller.count > 5 ? 'text-amber-500' : 'text-foreground'}`}>
                          {caller.count}x
                        </p>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </>
          )}
        </motion.div>
      )}
    </div>
  );
}
