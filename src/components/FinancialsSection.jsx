import React, { useEffect, useState } from 'react';
import { TrendingUp, TrendingDown, DollarSign, PieChart as PieChartIcon, BarChart3, AlertTriangle } from 'lucide-react';
import { 
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend,
  PieChart, Pie, Cell, LineChart, Line
} from 'recharts';
import { apiService } from '../services/api';

export default function FinancialsSection() {
  const [financials, setFinancials] = useState(null);
  const [activeChartTab, setActiveChartTab] = useState('assets');

  useEffect(() => {
    apiService.getFinancialsData().then(data => setFinancials(data));
  }, []);

  if (!financials) return null;

  return (
    <section id="financials" className="py-24 bg-[#0B0C10] relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="mb-16">
          <span className="text-[#E61C24] font-extrabold text-sm tracking-widest uppercase mb-2 block">
            — {financials.headerTag}
          </span>
          <h2 className="text-3xl sm:text-5xl font-black text-white tracking-tight mb-4">
            {financials.title}
          </h2>
          <p className="text-gray-300 text-base sm:text-lg max-w-3xl">
            {financials.subtitle}
          </p>
        </div>

        {/* 4 Financial Metric Highlights */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
          {financials.metrics.map((metric, idx) => (
            <div
              key={idx}
              className="glass-panel p-6 rounded-2xl border border-gray-800 hover:border-[#D11919]/50 transition-all duration-300"
            >
              <span className="text-xs font-bold text-gray-400 uppercase tracking-wider block mb-2">
                {metric.label}
              </span>
              <div className="text-3xl sm:text-4xl font-black text-white tracking-tight mb-2">
                {metric.value}
              </div>
              <div className="flex items-center gap-1.5 text-xs font-semibold">
                {metric.isPositive ? (
                  <span className="inline-flex items-center gap-1 text-[#10B981] bg-[#10B981]/10 px-2 py-0.5 rounded-full border border-[#10B981]/20">
                    <TrendingUp className="w-3.5 h-3.5" />
                    {metric.change}
                  </span>
                ) : (
                  <span className="inline-flex items-center gap-1 text-red-400 bg-red-500/10 px-2 py-0.5 rounded-full border border-red-500/20">
                    <TrendingDown className="w-3.5 h-3.5" />
                    {metric.change}
                  </span>
                )}
              </div>
            </div>
          ))}
        </div>

        {/* Interactive Dynamic Charts Dashboard Card */}
        <div className="glass-panel p-6 sm:p-8 rounded-3xl border border-gray-800 bg-gradient-to-b from-[#111827] to-[#0B0C10] mb-8 overflow-auto">
          
          {/* Chart Controls Tab */}
          <div className="flex flex-wrap items-center justify-between gap-4 mb-8 pb-6 border-b border-gray-800">
            <div className="flex items-center gap-2">
              <BarChart3 className="w-5 h-5 text-[#E61C24]" />
              <h3 className="text-xl font-black text-white">Financial Dashboard</h3>
            </div>

            <div className="flex items-center gap-2 bg-gray-900/80 p-1 rounded-xl border border-gray-800">
              <button
                onClick={() => setActiveChartTab('assets')}
                className={`px-4 py-2 rounded-lg text-xs sm:text-sm font-bold transition-all ${
                  activeChartTab === 'assets'
                    ? 'bg-[#D11919] text-white shadow-md'
                    : 'text-gray-400 hover:text-white'
                }`}
              >
                Assets vs Deposits
              </button>
              <button
                onClick={() => setActiveChartTab('composition')}
                className={`px-4 py-2 rounded-lg text-xs sm:text-sm font-bold transition-all ${
                  activeChartTab === 'composition'
                    ? 'bg-[#D11919] text-white shadow-md'
                    : 'text-gray-400 hover:text-white'
                }`}
              >
                Asset Breakdown
              </button>
              <button
                onClick={() => setActiveChartTab('income')}
                className={`px-4 py-2 rounded-lg text-xs sm:text-sm font-bold transition-all ${
                  activeChartTab === 'income'
                    ? 'bg-[#D11919] text-white shadow-md'
                    : 'text-gray-400 hover:text-white'
                }`}
              >
                Income Trend
              </button>
            </div>
          </div>

          {/* Render Active Chart */}
          <div className="h-[360px] w-full">
            {activeChartTab === 'assets' && (
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={financials.charts.assetsHistory} margin={{ top: 20, right: 30, left: 0, bottom: 5 }}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#1F2937" />
                  <XAxis dataKey="year" stroke="#9CA3AF" />
                  <YAxis stroke="#9CA3AF" unit="B" />
                  <Tooltip 
                    contentStyle={{ backgroundColor: '#111827', borderColor: '#374151', borderRadius: '12px', color: '#fff' }} 
                    formatter={(val) => [`PKR ${val} Billion`]}
                  />
                  <Legend wrapperStyle={{ color: '#9CA3AF' }} />
                  <Bar dataKey="assets" name="Total Assets (PKR B)" fill="#D11919" radius={[6, 6, 0, 0]} />
                  <Bar dataKey="deposits" name="Customer Deposits (PKR B)" fill="#E61C24" radius={[6, 6, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            )}

            {activeChartTab === 'composition' && (
              <div className="grid grid-cols-1 md:grid-cols-12 items-center h-full gap-6">
                <div className="md:col-span-7 h-[300px]">
                  <ResponsiveContainer width="100%" height="100%">
                    <PieChart>
                      <Pie
                        data={financials.charts.assetComposition}
                        cx="50%"
                        cy="50%"
                        innerRadius={60}
                        outerRadius={105}
                        paddingAngle={4}
                        dataKey="value"
                      >
                        {financials.charts.assetComposition.map((entry, index) => (
                          <Cell key={`cell-${index}`} fill={entry.color} />
                        ))}
                      </Pie>
                      <Tooltip 
                        contentStyle={{ backgroundColor: '#111827', borderColor: '#374151', borderRadius: '12px', color: '#fff' }} 
                        formatter={(val) => [`${val}%`]}
                      />
                    </PieChart>
                  </ResponsiveContainer>
                </div>
                
                <div className="md:col-span-5 flex flex-col gap-2.5">
                  {financials.charts.assetComposition.map((item, idx) => (
                    <div key={idx} className="flex items-center justify-between p-2.5 rounded-xl bg-gray-900/60 border border-gray-800">
                      <div className="flex items-center gap-2.5">
                        <div className="w-3 h-3 rounded-full" style={{ backgroundColor: item.color }} />
                        <span className="text-xs font-semibold text-gray-200">{item.name}</span>
                      </div>
                      <span className="text-xs font-bold text-white">{item.value}%</span>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {activeChartTab === 'income' && (
              <ResponsiveContainer width="100%" height="100%">
                <LineChart data={financials.charts.incomeVsExpense} margin={{ top: 20, right: 30, left: 0, bottom: 5 }}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#1F2937" />
                  <XAxis dataKey="year" stroke="#9CA3AF" />
                  <YAxis stroke="#9CA3AF" unit="B" />
                  <Tooltip 
                    contentStyle={{ backgroundColor: '#111827', borderColor: '#374151', borderRadius: '12px', color: '#fff' }} 
                    formatter={(val) => [`PKR ${val} Billion`]}
                  />
                  <Legend wrapperStyle={{ color: '#9CA3AF' }} />
                  <Line type="monotone" dataKey="totalIncome" name="Total Income (PKR B)" stroke="#10B981" strokeWidth={3} dot={{ r: 5 }} />
                  <Line type="monotone" dataKey="markUpIncome" name="Mark-up Income (PKR B)" stroke="#D11919" strokeWidth={3} dot={{ r: 5 }} />
                  <Line type="monotone" dataKey="operatingExp" name="Operating Expenses (PKR B)" stroke="#F59E0B" strokeWidth={2} strokeDasharray="5 5" />
                </LineChart>
              </ResponsiveContainer>
            )}
          </div>

        </div>

        {/* Yellow Financial Disclosure Card */}
        <div className="p-5 rounded-2xl bg-amber-500/10 border border-amber-500/30 text-amber-200 flex items-start gap-3 text-xs sm:text-sm font-medium">
          <AlertTriangle className="w-5 h-5 text-amber-400 shrink-0 mt-0.5" />
          <p className="leading-relaxed">{financials.disclosureNotice}</p>
        </div>

      </div>
    </section>
  );
}
