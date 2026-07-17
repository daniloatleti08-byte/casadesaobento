import { useState } from 'react';
import { 
  TrendingUp, 
  TrendingDown, 
  DollarSign, 
  ShoppingCart, 
  Users,
  Download,
  Calendar as CalendarIcon,
  ChevronDown,
  Filter
} from 'lucide-react';
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, BarChart, Bar, Legend } from 'recharts';

export function ReportsDashboard() {
  const [activeTab, setActiveTab] = useState('Geral');
  const [timeRange, setTimeRange] = useState('Últimos 30 dias');
  const [showTimeDropdown, setShowTimeDropdown] = useState(false);

  const revenueData = [
    { name: '01 Mai', total: 1200 },
    { name: '05 Mai', total: 2100 },
    { name: '10 Mai', total: 1800 },
    { name: '15 Mai', total: 3200 },
    { name: '20 Mai', total: 2800 },
    { name: '25 Mai', total: 4100 },
    { name: '30 Mai', total: 3800 },
  ];

  const salesByCategory = [
    { name: 'Livros', vendas: 400 },
    { name: 'Devocionais', vendas: 300 },
    { name: 'Casa & Dec.', vendas: 200 },
    { name: 'Vestuário', vendas: 150 },
    { name: 'Acessórios', vendas: 100 },
  ];

  return (
    <div className="flex-1 overflow-y-auto bg-parchment p-8 font-body">
      
      {/* Header & Controls */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-8">
        <div>
          <h2 className="text-2xl font-display font-semibold text-on-surface">Relatórios</h2>
          <p className="text-sm text-on-surface-variant">Acompanhe o desempenho da sua loja e comunidade.</p>
        </div>
        
        <div className="flex items-center gap-3 w-full sm:w-auto">
          <div className="relative">
            <button 
              type="button"
              onClick={() => setShowTimeDropdown(!showTimeDropdown)}
              className="cursor-pointer flex items-center gap-2 bg-surface border border-surface-dim text-on-surface text-sm font-label py-2 px-4 rounded-lg shadow-sm hover:bg-surface-variant/50 transition-colors"
            >
              <CalendarIcon className="w-4 h-4 text-on-surface-variant" />
              <span>{timeRange}</span>
              <ChevronDown className="w-4 h-4 text-on-surface-variant ml-1" />
            </button>
            {showTimeDropdown && (
              <div className="absolute right-0 top-full mt-1 bg-surface border border-surface-dim rounded-lg shadow-lg z-50 w-48 overflow-hidden">
                {['Hoje', 'Últimos 7 dias', 'Últimos 30 dias', 'Este Ano', 'Todo o Período'].map(range => (
                  <button
                    key={range}
                    type="button"
                    onClick={() => { setTimeRange(range); setShowTimeDropdown(false); }}
                    className={`cursor-pointer w-full text-left px-4 py-2 text-sm font-label hover:bg-surface-variant/30 transition-colors ${timeRange === range ? 'font-bold text-earth' : 'text-on-surface'}`}
                  >
                    {range}
                  </button>
                ))}
              </div>
            )}
          </div>
          <button 
            type="button"
            onClick={() => alert('Exportando relatório PDF...')}
            className="cursor-pointer flex items-center justify-center gap-2 bg-earth text-white text-sm font-label py-2 px-4 rounded-lg shadow-md hover:bg-earth/90 transition-colors"
          >
            <Download className="w-4 h-4" />
            <span className="hidden sm:inline">Relatório Completo</span>
          </button>
        </div>
      </div>

      {/* Main Stats */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
        <div className="bg-surface rounded-xl p-6 border border-surface-dim shadow-sm">
          <div className="flex justify-between items-start mb-4">
            <div>
              <p className="text-on-surface-variant text-sm font-label mb-1">Receita Total</p>
              <h3 className="text-3xl font-display font-semibold text-on-surface">R$ 45.890,50</h3>
            </div>
            <div className="w-12 h-12 rounded-xl bg-earth/10 flex items-center justify-center text-earth">
              <DollarSign className="w-6 h-6" />
            </div>
          </div>
          <div className="flex items-center gap-2">
            <span className="flex items-center gap-1 text-sm font-bold text-emerald-700 bg-emerald-100 px-2 py-1 rounded-md font-label">
              <TrendingUp className="w-4 h-4" />
              +12.5%
            </span>
            <span className="text-sm text-on-surface-variant">vs período anterior</span>
          </div>
        </div>

        <div className="bg-surface rounded-xl p-6 border border-surface-dim shadow-sm">
          <div className="flex justify-between items-start mb-4">
            <div>
              <p className="text-on-surface-variant text-sm font-label mb-1">Total de Pedidos</p>
              <h3 className="text-3xl font-display font-semibold text-on-surface">432</h3>
            </div>
            <div className="w-12 h-12 rounded-xl bg-gold/10 flex items-center justify-center text-gold">
              <ShoppingCart className="w-6 h-6" />
            </div>
          </div>
          <div className="flex items-center gap-2">
            <span className="flex items-center gap-1 text-sm font-bold text-emerald-700 bg-emerald-100 px-2 py-1 rounded-md font-label">
              <TrendingUp className="w-4 h-4" />
              +8.2%
            </span>
            <span className="text-sm text-on-surface-variant">vs período anterior</span>
          </div>
        </div>

        <div className="bg-surface rounded-xl p-6 border border-surface-dim shadow-sm">
          <div className="flex justify-between items-start mb-4">
            <div>
              <p className="text-on-surface-variant text-sm font-label mb-1">Ticket Médio</p>
              <h3 className="text-3xl font-display font-semibold text-on-surface">R$ 106,20</h3>
            </div>
            <div className="w-12 h-12 rounded-xl bg-terracotta/10 flex items-center justify-center text-terracotta">
              <TrendingUp className="w-6 h-6" />
            </div>
          </div>
          <div className="flex items-center gap-2">
            <span className="flex items-center gap-1 text-sm font-bold text-red-700 bg-red-100 px-2 py-1 rounded-md font-label">
              <TrendingDown className="w-4 h-4" />
              -2.4%
            </span>
            <span className="text-sm text-on-surface-variant">vs período anterior</span>
          </div>
        </div>
      </div>

      {/* Tabs */}
      <div className="flex border-b border-surface-dim mb-6 overflow-x-auto">
        {['Geral', 'Vendas', 'Produtos', 'Assinaturas VIP', 'Comunidade'].map((tab) => (
          <button
            key={tab}
            type="button"
            onClick={() => setActiveTab(tab)}
            className={`cursor-pointer px-6 py-3 text-sm font-label font-medium whitespace-nowrap transition-colors border-b-2 ${
              activeTab === tab 
                ? 'border-earth text-earth' 
                : 'border-transparent text-on-surface-variant hover:text-on-surface hover:border-surface-variant'
            }`}
          >
            {tab}
          </button>
        ))}
      </div>

      <div className="grid grid-cols-1 xl:grid-cols-3 gap-8">
        
        {/* Main Chart */}
        <div className="xl:col-span-2 bg-surface rounded-xl border border-surface-dim shadow-sm p-6">
          <div className="flex justify-between items-center mb-6">
            <div>
              <h3 className="text-lg font-display font-semibold text-on-surface">Evolução de Receita</h3>
              <p className="text-sm text-on-surface-variant font-body">Comparativo de vendas no período</p>
            </div>
            <button className="cursor-pointer p-2 hover:bg-surface-variant/30 rounded-lg text-on-surface-variant transition-colors">
              <Filter className="w-5 h-5" />
            </button>
          </div>
          <div className="h-[300px] w-full">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={revenueData} margin={{ top: 10, right: 10, left: 0, bottom: 0 }}>
                <defs>
                  <linearGradient id="colorTotal" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#4A3B32" stopOpacity={0.3}/>
                    <stop offset="95%" stopColor="#4A3B32" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#E5E0D8" />
                <XAxis 
                  dataKey="name" 
                  axisLine={false}
                  tickLine={false}
                  tick={{ fontSize: 12, fill: '#736B63' }}
                  dy={10}
                />
                <YAxis 
                  axisLine={false}
                  tickLine={false}
                  tick={{ fontSize: 12, fill: '#736B63' }}
                  tickFormatter={(value) => `R$ ${value}`}
                />
                <Tooltip 
                  contentStyle={{ backgroundColor: '#FDFBF7', borderRadius: '8px', border: '1px solid #E5E0D8', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)' }}
                  itemStyle={{ color: '#4A3B32', fontWeight: 600 }}
                  formatter={(value: number) => [`R$ ${value}`, 'Receita']}
                />
                <Area type="monotone" dataKey="total" stroke="#4A3B32" strokeWidth={3} fillOpacity={1} fill="url(#colorTotal)" />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Secondary Chart */}
        <div className="bg-surface rounded-xl border border-surface-dim shadow-sm p-6">
          <div className="mb-6">
            <h3 className="text-lg font-display font-semibold text-on-surface">Vendas por Categoria</h3>
            <p className="text-sm text-on-surface-variant font-body">Volume de pedidos</p>
          </div>
          <div className="h-[300px] w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={salesByCategory} layout="vertical" margin={{ top: 0, right: 0, left: 20, bottom: 0 }}>
                <CartesianGrid strokeDasharray="3 3" horizontal={true} vertical={false} stroke="#E5E0D8" />
                <XAxis type="number" hide />
                <YAxis 
                  dataKey="name" 
                  type="category" 
                  axisLine={false}
                  tickLine={false}
                  tick={{ fontSize: 12, fill: '#4A3B32', fontWeight: 500 }}
                />
                <Tooltip 
                  cursor={{fill: '#F4F1EA'}}
                  contentStyle={{ backgroundColor: '#FDFBF7', borderRadius: '8px', border: '1px solid #E5E0D8' }}
                  formatter={(value: number) => [`${value} pedidos`, 'Volume']}
                />
                <Bar dataKey="vendas" fill="#C5A880" radius={[0, 4, 4, 0]} barSize={24} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>
    </div>
  );
}
