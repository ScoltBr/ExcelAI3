const kpis = [
  { label: "Receita Total", value: "R$ 1,42M", delta: "+18,4%" },
  { label: "Ticket Médio", value: "R$ 428", delta: "+6,2%" },
  { label: "Produtos Ativos", value: "184", delta: "+12" },
  { label: "Anomalias Detectadas", value: "7", delta: "-31%" }
];
const revenueData = [
  { month: "Jan", revenue: 82e3, orders: 340 },
  { month: "Fev", revenue: 91e3, orders: 378 },
  { month: "Mar", revenue: 104e3, orders: 421 },
  { month: "Abr", revenue: 99e3, orders: 397 },
  { month: "Mai", revenue: 121e3, orders: 450 },
  { month: "Jun", revenue: 134e3, orders: 489 }
];
const categoryData = [
  { name: "Eletrônicos", value: 36 },
  { name: "Moda", value: 24 },
  { name: "Casa", value: 20 },
  { name: "Beleza", value: 12 },
  { name: "Outros", value: 8 }
];
const uploadsHistory = [
  {
    id: "UPL-901",
    file: "sales_q2_2026.xlsx",
    status: "Concluído",
    createdAt: "Hoje, 09:34",
    rows: "48.210"
  },
  {
    id: "UPL-877",
    file: "faturamento_maio.csv",
    status: "Concluído",
    createdAt: "Ontem, 16:17",
    rows: "12.948"
  },
  {
    id: "UPL-860",
    file: "canais_revenda.xls",
    status: "Processando",
    createdAt: "Ontem, 10:02",
    rows: "9.102"
  }
];
const generatedDashboards = [
  {
    id: "DASH-55",
    title: "Visão Executiva de Vendas",
    updatedAt: "2 min atrás",
    widgets: 12,
    owner: "Equipe Growth"
  },
  {
    id: "DASH-48",
    title: "Performance por Região",
    updatedAt: "Hoje, 08:14",
    widgets: 8,
    owner: "Comercial"
  },
  {
    id: "DASH-42",
    title: "Retenção e Cohorts",
    updatedAt: "Ontem, 19:28",
    widgets: 10,
    owner: "CS"
  }
];
const aiInsights = [
  "Receita de Junho acelerou 10,7% versus maio com concentração em 3 SKUs premium.",
  "Queda de margem em Moda está ligada ao aumento de 19% no custo logístico na região Sul.",
  "Anomalia detectada no canal Marketplace entre 13h e 16h, potencial erro de integração de frete."
];
const faqItems = [
  {
    question: "Quais formatos posso enviar?",
    answer: "Você pode enviar arquivos .xlsx, .xls e .csv com múltiplas abas e diferentes estruturas."
  },
  {
    question: "Em quanto tempo o dashboard fica pronto?",
    answer: "Na maioria dos casos em menos de 30 segundos para arquivos médios."
  },
  {
    question: "Posso compartilhar dashboards com clientes?",
    answer: "Sim. Gere links seguros de compartilhamento e exporte em PDF ou imagem."
  },
  {
    question: "A plataforma funciona em equipes?",
    answer: "Sim, o InsightFlow AI é multi-tenant e permite colaboração por workspace e níveis de acesso."
  }
];
export {
  aiInsights as a,
  categoryData as c,
  faqItems as f,
  generatedDashboards as g,
  kpis as k,
  revenueData as r,
  uploadsHistory as u
};
