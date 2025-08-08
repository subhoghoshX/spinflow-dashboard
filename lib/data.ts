export const generateRevenueData = () => {
  const months = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
  return months.map((month, index) => ({
    month,
    revenue: Math.floor(800000 + (index * 50000) + Math.random() * 100000),
    mrr: Math.floor(650000 + (index * 45000) + Math.random() * 80000),
    target: 900000 + (index * 40000),
  }));
};

export const generateCustomerData = () => {
  const months = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
  return months.map((month, index) => ({
    month,
    enterprise: Math.floor(120 + (index * 8) + Math.random() * 10),
    growth: Math.floor(450 + (index * 25) + Math.random() * 30),
    starter: Math.floor(1200 + (index * 80) + Math.random() * 100),
  }));
};

export const generateCashFlowData = () => {
  const months = ['Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
  return months.map((month, index) => ({
    month,
    inflow: Math.floor(1200000 + (index * 100000) + Math.random() * 200000),
    outflow: Math.floor(900000 + (index * 50000) + Math.random() * 100000),
    netCash: Math.floor(300000 + (index * 50000) + Math.random() * 100000),
  }));
};

export const generateProductMetrics = () => ({
  spinnerModels: [
    { name: 'Quantum Spinner Pro', usage: 45, revenue: 850000, growth: 12.5 },
    { name: 'Neural Twister', usage: 28, revenue: 520000, growth: 8.3 },
    { name: 'AI Vortex Lite', usage: 18, revenue: 280000, growth: 15.7 },
    { name: 'Matrix Spinner', usage: 9, revenue: 120000, growth: -2.1 },
  ],
  apiCalls: {
    total: 125000000,
    growth: 23.5,
    avgLatency: 42,
  },
  activeAgents: {
    total: 8750,
    growth: 18.2,
    avgSessionTime: 185,
  },
});

export const generateKPIData = () => ({
  revenue: {
    current: 1425000,
    previous: 1180000,
    growth: 20.8,
    target: 1500000,
  },
  mrr: {
    current: 1180000,
    previous: 950000,
    growth: 24.2,
    arpu: 135,
  },
  burnRate: {
    current: 580000,
    previous: 650000,
    change: -10.8,
    runway: 18.5,
  },
  customers: {
    total: 8750,
    new: 450,
    churn: 2.1,
    nps: 72,
  },
  cash: {
    total: 10750000,
    runway: 18.5,
    lastFunding: 35000000,
    fundingDate: 'March 2024',
  },
});

export const generateRecentActivity = () => [
  { type: 'deal', title: 'TechCorp Enterprise', amount: 250000, time: '2 hours ago', status: 'closed' },
  { type: 'customer', title: 'InnovateLabs upgraded to Pro', amount: 15000, time: '4 hours ago', status: 'upgrade' },
  { type: 'alert', title: 'API usage spike detected', amount: null, time: '6 hours ago', status: 'warning' },
  { type: 'deal', title: 'DataFlow Inc', amount: 180000, time: '8 hours ago', status: 'pending' },
  { type: 'milestone', title: '10M API calls milestone', amount: null, time: '12 hours ago', status: 'success' },
];