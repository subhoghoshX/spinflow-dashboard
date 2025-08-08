'use client';

import { useState } from 'react';
import { 
  TrendingUp, TrendingDown, DollarSign, Users, Activity, 
  Calendar, Bell, Download, Filter, ChevronRight, Zap,
  Target, Clock, AlertCircle, CheckCircle
} from 'lucide-react';
import {
  LineChart, Line, AreaChart, Area, BarChart, Bar,
  XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer,
  PieChart, Pie, Cell, RadialBarChart, RadialBar
} from 'recharts';
import { format } from 'date-fns';
import {
  generateRevenueData,
  generateCustomerData,
  generateCashFlowData,
  generateProductMetrics,
  generateKPIData,
  generateRecentActivity
} from '@/lib/data';

const COLORS = ['#8b5cf6', '#ec4899', '#06b6d4', '#10b981', '#f59e0b', '#ef4444'];

export default function Dashboard() {
  const [dateRange, setDateRange] = useState('Last 30 days');
  const [selectedMetric, setSelectedMetric] = useState('revenue');
  
  const revenueData = generateRevenueData();
  const customerData = generateCustomerData();
  const cashFlowData = generateCashFlowData();
  const productMetrics = generateProductMetrics();
  const kpiData = generateKPIData();
  const recentActivity = generateRecentActivity();

  const KPICard = ({ title, value, change, icon: Icon, color, subtext }: any) => (
    <div className={`bg-white rounded-2xl p-6 shadow-lg border border-gray-100 hover:shadow-xl transition-all duration-300 hover:scale-[1.02] relative overflow-hidden`}>
      <div className={`absolute top-0 right-0 w-32 h-32 bg-gradient-to-br ${color} opacity-10 rounded-full -mr-16 -mt-16`}></div>
      <div className="flex items-start justify-between">
        <div className="flex-1">
          <p className="text-sm font-medium text-gray-600 mb-1">{title}</p>
          <p className="text-3xl font-bold text-gray-900 mb-2">{value}</p>
          <div className="flex items-center gap-2">
            {change !== undefined && (
              <span className={`flex items-center text-sm font-medium ${change >= 0 ? 'text-green-600' : 'text-red-600'}`}>
                {change >= 0 ? <TrendingUp className="w-4 h-4 mr-1" /> : <TrendingDown className="w-4 h-4 mr-1" />}
                {Math.abs(change)}%
              </span>
            )}
            {subtext && <span className="text-xs text-gray-500">{subtext}</span>}
          </div>
        </div>
        <div className={`p-3 rounded-xl bg-gradient-to-br ${color}`}>
          <Icon className="w-6 h-6 text-white" />
        </div>
      </div>
    </div>
  );

  const CustomTooltip = ({ active, payload, label }: any) => {
    if (active && payload && payload.length) {
      return (
        <div className="bg-white p-4 rounded-lg shadow-lg border border-gray-200">
          <p className="font-semibold text-gray-900 mb-2">{label}</p>
          {payload.map((entry: any, index: number) => (
            <p key={index} className="text-sm" style={{ color: entry.color }}>
              {entry.name}: ${entry.value.toLocaleString()}
            </p>
          ))}
        </div>
      );
    }
    return null;
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-50 via-pink-50 to-cyan-50">
      <div className="p-8">
        {/* Header */}
        <div className="mb-8">
          <div className="flex items-center justify-between mb-4">
            <div>
              <h1 className="text-4xl font-bold text-gray-900 mb-2 bg-gradient-to-r from-purple-600 to-pink-600 bg-clip-text text-transparent">
                SpinFlow AI Dashboard
              </h1>
              <p className="text-gray-600">Series D • Digital Fidget Spinners for AI Agents</p>
            </div>
            <div className="flex items-center gap-4">
              <button className="flex items-center gap-2 px-4 py-2 bg-white rounded-lg shadow-md hover:shadow-lg transition-shadow">
                <Calendar className="w-4 h-4 text-gray-600" />
                <span className="text-sm font-medium">{dateRange}</span>
              </button>
              <button className="flex items-center gap-2 px-4 py-2 bg-gradient-to-r from-purple-600 to-pink-600 text-white rounded-lg hover:shadow-lg transition-shadow">
                <Download className="w-4 h-4" />
                <span className="text-sm font-medium">Export</span>
              </button>
              <div className="relative">
                <Bell className="w-6 h-6 text-gray-600 cursor-pointer hover:text-gray-900" />
                <span className="absolute -top-1 -right-1 w-2 h-2 bg-red-500 rounded-full"></span>
              </div>
            </div>
          </div>
        </div>

        {/* KPI Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-6 mb-8">
          <KPICard 
            title="Monthly Revenue" 
            value={`$${(kpiData.revenue.current / 1000000).toFixed(2)}M`}
            change={kpiData.revenue.growth}
            icon={DollarSign}
            color="from-purple-500 to-purple-600"
            subtext="vs last month"
          />
          <KPICard 
            title="MRR" 
            value={`$${(kpiData.mrr.current / 1000000).toFixed(2)}M`}
            change={kpiData.mrr.growth}
            icon={Activity}
            color="from-pink-500 to-pink-600"
            subtext={`ARPU: $${kpiData.mrr.arpu}`}
          />
          <KPICard 
            title="Total Customers" 
            value={kpiData.customers.total.toLocaleString()}
            change={5.2}
            icon={Users}
            color="from-cyan-500 to-cyan-600"
            subtext={`Churn: ${kpiData.customers.churn}%`}
          />
          <KPICard 
            title="Burn Rate" 
            value={`$${(kpiData.burnRate.current / 1000).toFixed(0)}K`}
            change={kpiData.burnRate.change}
            icon={Zap}
            color="from-amber-500 to-amber-600"
            subtext="monthly"
          />
          <KPICard 
            title="Runway" 
            value={`${kpiData.cash.runway} mo`}
            icon={Clock}
            color="from-green-500 to-green-600"
            subtext={`Cash: $${(kpiData.cash.total / 1000000).toFixed(1)}M`}
          />
        </div>

        {/* Main Charts Row */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-8">
          {/* Revenue Chart */}
          <div className="lg:col-span-2 bg-white rounded-2xl p-6 shadow-lg">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-xl font-bold text-gray-900">Revenue & MRR Trends</h2>
              <div className="flex gap-2">
                {['revenue', 'mrr', 'both'].map((metric) => (
                  <button
                    key={metric}
                    onClick={() => setSelectedMetric(metric)}
                    className={`px-3 py-1 rounded-lg text-sm font-medium transition-colors ${
                      selectedMetric === metric 
                        ? 'bg-gradient-to-r from-purple-600 to-pink-600 text-white' 
                        : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                    }`}
                  >
                    {metric.toUpperCase()}
                  </button>
                ))}
              </div>
            </div>
            <ResponsiveContainer width="100%" height={300}>
              <AreaChart data={revenueData}>
                <defs>
                  <linearGradient id="colorRevenue" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#8b5cf6" stopOpacity={0.3}/>
                    <stop offset="95%" stopColor="#8b5cf6" stopOpacity={0}/>
                  </linearGradient>
                  <linearGradient id="colorMRR" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#ec4899" stopOpacity={0.3}/>
                    <stop offset="95%" stopColor="#ec4899" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
                <XAxis dataKey="month" stroke="#9ca3af" />
                <YAxis stroke="#9ca3af" tickFormatter={(value) => `$${value / 1000}K`} />
                <Tooltip content={<CustomTooltip />} />
                <Legend />
                {(selectedMetric === 'revenue' || selectedMetric === 'both') && (
                  <Area 
                    type="monotone" 
                    dataKey="revenue" 
                    stroke="#8b5cf6" 
                    strokeWidth={2}
                    fillOpacity={1} 
                    fill="url(#colorRevenue)" 
                  />
                )}
                {(selectedMetric === 'mrr' || selectedMetric === 'both') && (
                  <Area 
                    type="monotone" 
                    dataKey="mrr" 
                    stroke="#ec4899" 
                    strokeWidth={2}
                    fillOpacity={1} 
                    fill="url(#colorMRR)" 
                  />
                )}
                <Line 
                  type="monotone" 
                  dataKey="target" 
                  stroke="#94a3b8" 
                  strokeDasharray="5 5" 
                  strokeWidth={2}
                  dot={false}
                />
              </AreaChart>
            </ResponsiveContainer>
          </div>

          {/* Customer Segments */}
          <div className="bg-white rounded-2xl p-6 shadow-lg">
            <h2 className="text-xl font-bold text-gray-900 mb-6">Customer Segments</h2>
            <ResponsiveContainer width="100%" height={300}>
              <PieChart>
                <Pie
                  data={[
                    { name: 'Enterprise', value: 35, growth: '+12%' },
                    { name: 'Growth', value: 45, growth: '+18%' },
                    { name: 'Starter', value: 20, growth: '+5%' }
                  ]}
                  cx="50%"
                  cy="50%"
                  labelLine={false}
                  label={({ name, value, growth }) => `${name}: ${value}% ${growth}`}
                  outerRadius={80}
                  fill="#8884d8"
                  dataKey="value"
                >
                  {[0, 1, 2].map((index) => (
                    <Cell key={`cell-${index}`} fill={COLORS[index]} />
                  ))}
                </Pie>
                <Tooltip />
              </PieChart>
            </ResponsiveContainer>
            <div className="mt-4 space-y-2">
              <div className="flex items-center justify-between">
                <span className="text-sm text-gray-600">NPS Score</span>
                <span className="text-2xl font-bold text-green-600">{kpiData.customers.nps}</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-sm text-gray-600">New This Month</span>
                <span className="text-lg font-semibold text-purple-600">+{kpiData.customers.new}</span>
              </div>
            </div>
          </div>
        </div>

        {/* Product Metrics and Cash Flow */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
          {/* Product Performance */}
          <div className="bg-white rounded-2xl p-6 shadow-lg">
            <h2 className="text-xl font-bold text-gray-900 mb-6">Product Performance</h2>
            <div className="space-y-4">
              {productMetrics.spinnerModels.map((product, index) => (
                <div key={index} className="flex items-center justify-between p-3 rounded-lg hover:bg-gray-50 transition-colors">
                  <div className="flex-1">
                    <p className="font-medium text-gray-900">{product.name}</p>
                    <p className="text-sm text-gray-500">Usage: {product.usage}%</p>
                  </div>
                  <div className="text-right">
                    <p className="font-semibold text-gray-900">${(product.revenue / 1000).toFixed(0)}K</p>
                    <p className={`text-sm font-medium ${product.growth >= 0 ? 'text-green-600' : 'text-red-600'}`}>
                      {product.growth >= 0 ? '+' : ''}{product.growth}%
                    </p>
                  </div>
                  <div className="ml-4 w-24">
                    <div className="bg-gray-200 rounded-full h-2 overflow-hidden">
                      <div 
                        className="h-full bg-gradient-to-r from-purple-500 to-pink-500 rounded-full"
                        style={{ width: `${product.usage}%` }}
                      />
                    </div>
                  </div>
                </div>
              ))}
            </div>
            <div className="mt-6 pt-6 border-t border-gray-200 grid grid-cols-2 gap-4">
              <div className="text-center">
                <p className="text-sm text-gray-600 mb-1">API Calls</p>
                <p className="text-2xl font-bold text-purple-600">{(productMetrics.apiCalls.total / 1000000).toFixed(0)}M</p>
                <p className="text-sm text-green-600">+{productMetrics.apiCalls.growth}%</p>
              </div>
              <div className="text-center">
                <p className="text-sm text-gray-600 mb-1">Active Agents</p>
                <p className="text-2xl font-bold text-pink-600">{productMetrics.activeAgents.total.toLocaleString()}</p>
                <p className="text-sm text-green-600">+{productMetrics.activeAgents.growth}%</p>
              </div>
            </div>
          </div>

          {/* Cash Flow */}
          <div className="bg-white rounded-2xl p-6 shadow-lg">
            <h2 className="text-xl font-bold text-gray-900 mb-6">Cash Flow Analysis</h2>
            <ResponsiveContainer width="100%" height={250}>
              <BarChart data={cashFlowData}>
                <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
                <XAxis dataKey="month" stroke="#9ca3af" />
                <YAxis stroke="#9ca3af" tickFormatter={(value) => `$${value / 1000}K`} />
                <Tooltip content={<CustomTooltip />} />
                <Legend />
                <Bar dataKey="inflow" fill="#10b981" radius={[8, 8, 0, 0]} />
                <Bar dataKey="outflow" fill="#ef4444" radius={[8, 8, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
            <div className="mt-4 p-4 bg-gradient-to-r from-green-50 to-emerald-50 rounded-lg">
              <div className="flex items-center justify-between">
                <span className="text-sm font-medium text-gray-700">Net Cash Flow</span>
                <span className="text-xl font-bold text-green-600">+$425K</span>
              </div>
              <div className="mt-2 text-xs text-gray-600">
                Last funding: ${(kpiData.cash.lastFunding / 1000000).toFixed(0)}M • {kpiData.cash.fundingDate}
              </div>
            </div>
          </div>
        </div>

        {/* Recent Activity */}
        <div className="bg-white rounded-2xl p-6 shadow-lg">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-xl font-bold text-gray-900">Recent Activity</h2>
            <button className="text-purple-600 hover:text-purple-700 font-medium text-sm flex items-center gap-1">
              View All <ChevronRight className="w-4 h-4" />
            </button>
          </div>
          <div className="space-y-3">
            {recentActivity.map((activity, index) => (
              <div key={index} className="flex items-center justify-between p-4 rounded-lg hover:bg-gray-50 transition-colors">
                <div className="flex items-center gap-4">
                  <div className={`p-2 rounded-lg ${
                    activity.type === 'deal' ? 'bg-purple-100' :
                    activity.type === 'customer' ? 'bg-pink-100' :
                    activity.type === 'alert' ? 'bg-amber-100' :
                    'bg-green-100'
                  }`}>
                    {activity.type === 'deal' ? <DollarSign className="w-5 h-5 text-purple-600" /> :
                     activity.type === 'customer' ? <Users className="w-5 h-5 text-pink-600" /> :
                     activity.type === 'alert' ? <AlertCircle className="w-5 h-5 text-amber-600" /> :
                     <CheckCircle className="w-5 h-5 text-green-600" />}
                  </div>
                  <div>
                    <p className="font-medium text-gray-900">{activity.title}</p>
                    <p className="text-sm text-gray-500">{activity.time}</p>
                  </div>
                </div>
                {activity.amount && (
                  <span className="font-semibold text-gray-900">
                    ${(activity.amount / 1000).toFixed(0)}K
                  </span>
                )}
                <span className={`px-3 py-1 rounded-full text-xs font-medium ${
                  activity.status === 'closed' ? 'bg-green-100 text-green-700' :
                  activity.status === 'upgrade' ? 'bg-blue-100 text-blue-700' :
                  activity.status === 'warning' ? 'bg-amber-100 text-amber-700' :
                  activity.status === 'pending' ? 'bg-gray-100 text-gray-700' :
                  'bg-purple-100 text-purple-700'
                }`}>
                  {activity.status}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}