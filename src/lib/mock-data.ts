export const kpis = [
  { label: "Total de Chamadas", value: "12.450", delta: "+5,4%" },
  { label: "Tempo Médio (TMA)", value: "04:12", delta: "-2,1%" },
  { label: "Taxa de Abandono", value: "4,2%", delta: "-1,5%" },
  { label: "Nível de Serviço", value: "92%", delta: "+3,2%" },
];

export const callVolumeData = [
  { time: "08:00", calls: 120 },
  { time: "10:00", calls: 450 },
  { time: "12:00", calls: 380 },
  { time: "14:00", calls: 520 },
  { time: "16:00", calls: 490 },
  { time: "18:00", calls: 210 },
];

export const categoryData = [
  { name: "Suporte Técnico", value: 45 },
  { name: "Vendas", value: 25 },
  { name: "Financeiro", value: 15 },
  { name: "Cancelamento", value: 10 },
  { name: "Outros", value: 5 },
];

export const uploadsHistory = [
  {
    id: "UPL-901",
    file: "relatorio_ligacoes_q2.xlsx",
    status: "Concluído",
    createdAt: "Hoje, 09:34",
    rows: "48.210",
  },
  {
    id: "UPL-877",
    file: "abandono_maio.csv",
    status: "Concluído",
    createdAt: "Ontem, 16:17",
    rows: "12.948",
  },
  {
    id: "UPL-860",
    file: "operadores_performance.xls",
    status: "Processando",
    createdAt: "Ontem, 10:02",
    rows: "9.102",
  },
];

export const generatedDashboards = [
  {
    id: "DASH-55",
    title: "Visão Geral de Atendimento",
    updatedAt: "2 min atrás",
    widgets: 12,
    owner: "Equipe Suporte",
  },
  {
    id: "DASH-48",
    title: "Performance de Operadores",
    updatedAt: "Hoje, 08:14",
    widgets: 8,
    owner: "Qualidade",
  },
  {
    id: "DASH-42",
    title: "Análise de Abandono",
    updatedAt: "Ontem, 19:28",
    widgets: 10,
    owner: "Gerência",
  },
];

export const aiInsights = [
  "Pico de abandono detectado entre 14h e 15h. Considere alocar mais 2 operadores.",
  "O TMA aumentou 15% na fila de Suporte Técnico nas últimas 2 horas.",
  "Anomalia na fila Financeiro: taxa de resolução no primeiro contato (FCR) caiu 8%.",
];

export const faqItems = [
  {
    question: "Quais formatos posso enviar?",
    answer:
      "Você pode enviar arquivos .xlsx, .xls e .csv com múltiplas abas e diferentes estruturas.",
  },
  {
    question: "Em quanto tempo o dashboard fica pronto?",
    answer: "Na maioria dos casos em menos de 30 segundos para arquivos médios.",
  },
  {
    question: "Posso compartilhar dashboards com clientes?",
    answer: "Sim. Gere links seguros de compartilhamento e exporte em PDF ou imagem.",
  },
  {
    question: "A plataforma funciona em equipes?",
    answer:
      "Sim, o InsightFlow AI é multi-tenant e permite colaboração por workspace e níveis de acesso.",
  },
];
