import { useState } from 'react';
import { 
  TrendingUp, 
  DollarSign, 
  ShoppingCart, 
  Users, 
  Award,
  Package,
  BookOpen,
  Image as ImageIcon,
  MessageCircle,
  Heart,
  ChevronRight,
  MoreVertical,
  Plus
} from 'lucide-react';

interface DashboardViewProps {
  onNavigate: (view: string) => void;
}

export function DashboardView({ onNavigate }: DashboardViewProps) {
  const [orders, setOrders] = useState([
    { id: '#4021', name: 'Maria Silva', date: 'Hoje, 09:30', value: 'R$ 145,90', status: 'pendente' },
    { id: '#4020', name: 'João Santos', date: 'Hoje, 08:15', value: 'R$ 210,00', status: 'pendente' },
    { id: '#4019', name: 'Ana Souza', date: 'Ontem, 22:40', value: 'R$ 89,90', status: 'pendente' },
    { id: '#4018', name: 'Pedro Alves', date: 'Ontem, 19:20', value: 'R$ 350,50', status: 'pendente' },
  ]);

  const [updatingOrder, setUpdatingOrder] = useState<string | null>(null);

  const handleUpdateOrder = (orderId: string) => {
    setUpdatingOrder(orderId);
    // Simulate status update
    setTimeout(() => {
      setOrders(prev =>
        prev.map(o => o.id === orderId ? { ...o, status: 'enviado' } : o)
      );
      setUpdatingOrder(null);
    }, 600);
  };

  return (
    <div className="flex-1 overflow-y-auto bg-parchment p-8 font-body">
      
      {/* Top Stats */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        <button
          type="button"
          onClick={() => onNavigate('reports')}
          className="cursor-pointer bg-surface rounded-xl p-5 border border-surface-dim shadow-sm flex flex-col justify-between text-left hover:border-gold/50 hover:shadow-md transition-all"
        >
          <div className="flex justify-between items-start mb-4">
            <div>
              <p className="text-on-surface-variant text-sm font-label mb-1">Vendas hoje</p>
              <h3 className="text-2xl font-display font-semibold text-on-surface">R$ 2.890,50</h3>
            </div>
            <div className="w-10 h-10 rounded-lg bg-surface-variant/30 flex items-center justify-center text-earth">
              <DollarSign className="w-5 h-5" />
            </div>
          </div>
          <div className="flex items-center gap-2 mt-2 pt-4 border-t border-surface-dim">
            <div className="flex items-center gap-1 text-xs font-bold px-2 py-1 rounded-md font-label bg-emerald-100 text-emerald-800">
              <TrendingUp className="w-3 h-3" />
              +18.4%
            </div>
            <p className="text-xs text-on-surface-variant font-body">vs ontem</p>
          </div>
        </button>

        <button
          type="button"
          onClick={() => onNavigate('orders')}
          className="cursor-pointer bg-surface rounded-xl p-5 border border-surface-dim shadow-sm flex flex-col justify-between text-left hover:border-gold/50 hover:shadow-md transition-all"
        >
          <div className="flex justify-between items-start mb-4">
            <div>
              <p className="text-on-surface-variant text-sm font-label mb-1">Pedidos hoje</p>
              <h3 className="text-2xl font-display font-semibold text-on-surface">24</h3>
            </div>
            <div className="w-10 h-10 rounded-lg bg-surface-variant/30 flex items-center justify-center text-earth">
              <ShoppingCart className="w-5 h-5" />
            </div>
          </div>
          <div className="flex items-center gap-2 mt-2 pt-4 border-t border-surface-dim">
            <div className="flex items-center gap-1 text-xs font-bold px-2 py-1 rounded-md font-label bg-orange-100 text-orange-800">
              12 pendentes
            </div>
          </div>
        </button>

        <button
          type="button"
          onClick={() => onNavigate('users')}
          className="cursor-pointer bg-surface rounded-xl p-5 border border-surface-dim shadow-sm flex flex-col justify-between text-left hover:border-gold/50 hover:shadow-md transition-all"
        >
          <div className="flex justify-between items-start mb-4">
            <div>
              <p className="text-on-surface-variant text-sm font-label mb-1">Novos usuários</p>
              <h3 className="text-2xl font-display font-semibold text-on-surface">56</h3>
            </div>
            <div className="w-10 h-10 rounded-lg bg-surface-variant/30 flex items-center justify-center text-earth">
              <Users className="w-5 h-5" />
            </div>
          </div>
          <div className="flex items-center gap-2 mt-2 pt-4 border-t border-surface-dim">
            <div className="flex items-center gap-1 text-xs font-bold px-2 py-1 rounded-md font-label bg-emerald-100 text-emerald-800">
              <TrendingUp className="w-3 h-3" />
              +22.1%
            </div>
            <p className="text-xs text-on-surface-variant font-body">vs ontem</p>
          </div>
        </button>

        <button
          type="button"
          onClick={() => onNavigate('vip')}
          className="cursor-pointer bg-surface rounded-xl p-5 border border-surface-dim shadow-sm flex flex-col justify-between text-left hover:border-gold/50 hover:shadow-md transition-all"
        >
          <div className="flex justify-between items-start mb-4">
            <div>
              <p className="text-on-surface-variant text-sm font-label mb-1">Assinantes VIP</p>
              <h3 className="text-2xl font-display font-semibold text-on-surface">1.432</h3>
            </div>
            <div className="w-10 h-10 rounded-lg bg-surface-variant/30 flex items-center justify-center text-earth">
              <Award className="w-5 h-5" />
            </div>
          </div>
          <div className="flex items-center gap-2 mt-2 pt-4 border-t border-surface-dim">
            <div className="flex items-center gap-1 text-xs font-bold px-2 py-1 rounded-md font-label bg-emerald-100 text-emerald-800">
              Ativos
            </div>
            <p className="text-xs text-on-surface-variant font-body">R$ 42.960/mês</p>
          </div>
        </button>
      </div>

      <div className="grid grid-cols-1 xl:grid-cols-3 gap-8 mb-8">
        
        {/* Main Left Column */}
        <div className="xl:col-span-2 space-y-8">
          
          {/* Pending Orders */}
          <div className="bg-surface rounded-xl border border-surface-dim shadow-sm overflow-hidden">
            <div className="p-6 border-b border-surface-dim flex justify-between items-center">
              <div>
                <h3 className="text-lg font-display font-semibold text-on-surface">Pedidos pendentes</h3>
                <p className="text-sm text-on-surface-variant font-body">Últimos pedidos aguardando envio</p>
              </div>
              <button
                type="button"
                onClick={() => onNavigate('orders')}
                className="cursor-pointer text-earth hover:text-earth/80 text-sm font-label font-medium transition-colors flex items-center gap-1"
              >
                Ver todos
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full text-left font-body">
                <thead>
                  <tr className="bg-surface-variant/30 border-b border-surface-dim text-sm text-on-surface-variant font-label">
                    <th className="font-medium p-4 pl-6">Pedido</th>
                    <th className="font-medium p-4">Cliente</th>
                    <th className="font-medium p-4">Data</th>
                    <th className="font-medium p-4">Valor</th>
                    <th className="font-medium p-4">Status</th>
                    <th className="font-medium p-4 pr-6 text-right">Ação</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-surface-dim text-sm">
                  {orders.map((order) => (
                    <tr key={order.id} className="hover:bg-surface-variant/10 transition-colors">
                      <td className="p-4 pl-6 font-medium text-on-surface">{order.id}</td>
                      <td className="p-4 text-on-surface-variant">{order.name}</td>
                      <td className="p-4 text-on-surface-variant">{order.date}</td>
                      <td className="p-4 font-medium text-on-surface">{order.value}</td>
                      <td className="p-4">
                        <span className={`inline-flex items-center gap-1.5 text-xs font-bold px-2.5 py-1 rounded-full font-label ${
                          order.status === 'enviado'
                            ? 'bg-emerald-100 text-emerald-800'
                            : 'bg-orange-100 text-orange-800'
                        }`}>
                          {order.status === 'enviado' ? '✓ Enviado' : '⏳ Pendente'}
                        </span>
                      </td>
                      <td className="p-4 pr-6 text-right">
                        <button
                          type="button"
                          onClick={() => handleUpdateOrder(order.id)}
                          disabled={order.status === 'enviado' || updatingOrder === order.id}
                          className="cursor-pointer px-3 py-1 bg-surface-dim/50 hover:bg-surface-dim rounded-md text-xs font-label transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                        >
                          {updatingOrder === order.id ? 'Atualizando...' : order.status === 'enviado' ? 'Atualizado ✓' : 'Atualizar'}
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          {/* Top Products */}
          <div className="bg-surface rounded-xl border border-surface-dim shadow-sm overflow-hidden">
            <div className="p-6 border-b border-surface-dim flex justify-between items-center">
              <div>
                <h3 className="text-lg font-display font-semibold text-on-surface">Produtos mais vendidos</h3>
                <p className="text-sm text-on-surface-variant font-body">Desempenho este mês</p>
              </div>
              <button
                type="button"
                onClick={() => onNavigate('products')}
                className="cursor-pointer text-earth hover:text-earth/80 text-sm font-label font-medium transition-colors flex items-center gap-1"
              >
                Ver todos
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>
            <div className="p-2">
              {[
                { name: 'Bíblia Sagrada Edição Especial', category: 'Livros', sales: 124, price: 'R$ 189,90', img: 'https://images.unsplash.com/photo-1542281286-9e0a16bb7366?auto=format&fit=crop&w=100&q=80' },
                { name: 'Terço de São Bento em Madeira', category: 'Devocionais', sales: 98, price: 'R$ 45,00', img: 'https://images.unsplash.com/photo-1608405085023-1498b355fa3e?auto=format&fit=crop&w=100&q=80' },
                { name: 'Vela Aromática de Nardo', category: 'Casa & Decoração', sales: 74, price: 'R$ 35,00', img: 'https://images.unsplash.com/photo-1603006905003-be475563bc59?auto=format&fit=crop&w=100&q=80' },
              ].map((product, idx) => (
                <button
                  key={idx}
                  type="button"
                  onClick={() => onNavigate('products')}
                  className="cursor-pointer w-full flex items-center justify-between p-4 hover:bg-surface-variant/10 rounded-lg transition-colors border-b border-surface-dim/50 last:border-0 text-left"
                >
                  <div className="flex items-center gap-4">
                    <img src={product.img} alt={product.name} className="w-12 h-12 rounded-lg object-cover border border-surface-dim" />
                    <div>
                      <h4 className="font-semibold text-on-surface text-sm">{product.name}</h4>
                      <p className="text-xs text-on-surface-variant font-label">{product.category}</p>
                    </div>
                  </div>
                  <div className="text-right">
                    <p className="font-medium text-on-surface text-sm">{product.price}</p>
                    <p className="text-xs text-on-surface-variant font-label">{product.sales} vendas</p>
                  </div>
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Right Column */}
        <div className="space-y-8">
          
          {/* Quick Actions */}
          <div className="bg-surface rounded-xl border border-surface-dim shadow-sm p-6">
            <h3 className="text-lg font-display font-semibold text-on-surface mb-4">Ações Rápidas</h3>
            <div className="space-y-3">
              <button
                type="button"
                onClick={() => onNavigate('products')}
                className="cursor-pointer w-full flex items-center justify-between p-3 rounded-lg border border-surface-dim hover:border-gold hover:bg-gold/5 transition-colors group"
              >
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 rounded-full bg-surface-variant/30 flex items-center justify-center text-earth group-hover:text-gold transition-colors">
                    <Package className="w-4 h-4" />
                  </div>
                  <span className="font-label text-sm font-medium text-on-surface">Adicionar Produto</span>
                </div>
                <Plus className="w-4 h-4 text-on-surface-variant group-hover:text-gold transition-colors" />
              </button>
              
              <button
                type="button"
                onClick={() => onNavigate('devotionals')}
                className="cursor-pointer w-full flex items-center justify-between p-3 rounded-lg border border-surface-dim hover:border-gold hover:bg-gold/5 transition-colors group"
              >
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 rounded-full bg-surface-variant/30 flex items-center justify-center text-earth group-hover:text-gold transition-colors">
                    <BookOpen className="w-4 h-4" />
                  </div>
                  <span className="font-label text-sm font-medium text-on-surface">Novo Devocional</span>
                </div>
                <Plus className="w-4 h-4 text-on-surface-variant group-hover:text-gold transition-colors" />
              </button>
              
              <button
                type="button"
                onClick={() => onNavigate('banners')}
                className="cursor-pointer w-full flex items-center justify-between p-3 rounded-lg border border-surface-dim hover:border-gold hover:bg-gold/5 transition-colors group"
              >
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 rounded-full bg-surface-variant/30 flex items-center justify-center text-earth group-hover:text-gold transition-colors">
                    <ImageIcon className="w-4 h-4" />
                  </div>
                  <span className="font-label text-sm font-medium text-on-surface">Novo Banner</span>
                </div>
                <Plus className="w-4 h-4 text-on-surface-variant group-hover:text-gold transition-colors" />
              </button>
            </div>
          </div>

          {/* Community Stats */}
          <div className="bg-surface rounded-xl border border-surface-dim shadow-sm p-6">
            <div className="flex justify-between items-center mb-6">
              <h3 className="text-lg font-display font-semibold text-on-surface">Comunidade</h3>
              <button
                type="button"
                onClick={() => onNavigate('community')}
                className="cursor-pointer text-earth hover:text-earth/80 text-sm font-label font-medium transition-colors flex items-center gap-1"
              >
                Ver tudo
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>
            
            <div className="space-y-4">
              <button
                type="button"
                onClick={() => onNavigate('community')}
                className="cursor-pointer w-full flex items-center justify-between hover:bg-surface-variant/10 p-2 -mx-2 rounded-lg transition-colors"
              >
                <div className="flex items-center gap-3">
                  <Heart className="w-5 h-5 text-terracotta" />
                  <span className="text-sm font-label text-on-surface">Pedidos de oração</span>
                </div>
                <span className="bg-terracotta/10 text-terracotta text-xs font-bold px-2 py-1 rounded-full">18 novos</span>
              </button>
              
              <button
                type="button"
                onClick={() => onNavigate('community')}
                className="cursor-pointer w-full flex items-center justify-between hover:bg-surface-variant/10 p-2 -mx-2 rounded-lg transition-colors"
              >
                <div className="flex items-center gap-3">
                  <Award className="w-5 h-5 text-gold" />
                  <span className="text-sm font-label text-on-surface">Testemunhos</span>
                </div>
                <span className="bg-gold/10 text-gold text-xs font-bold px-2 py-1 rounded-full">7 novos</span>
              </button>
              
              <button
                type="button"
                onClick={() => onNavigate('community')}
                className="cursor-pointer w-full flex items-center justify-between hover:bg-surface-variant/10 p-2 -mx-2 rounded-lg transition-colors"
              >
                <div className="flex items-center gap-3">
                  <MessageCircle className="w-5 h-5 text-earth" />
                  <span className="text-sm font-label text-on-surface">Mensagens</span>
                </div>
                <span className="bg-earth/10 text-earth text-xs font-bold px-2 py-1 rounded-full">3 não lidas</span>
              </button>
            </div>
          </div>

          {/* VIP Banner */}
          <div className="bg-earth text-parchment rounded-xl p-6 relative overflow-hidden">
            <div className="absolute top-0 right-0 w-32 h-32 bg-gold/10 rounded-full -mr-10 -mt-10 blur-xl"></div>
            <div className="absolute bottom-0 left-0 w-24 h-24 bg-terracotta/10 rounded-full -ml-10 -mb-10 blur-xl"></div>
            
            <div className="relative z-10">
              <Award className="w-8 h-8 text-gold mb-4" />
              <h3 className="text-xl font-display font-semibold mb-2">Casa de São Bento VIP</h3>
              <p className="text-sm text-white/70 font-body mb-6">
                1.432 assinantes ativos. A retenção este mês está em 94%.
              </p>
              <button
                type="button"
                onClick={() => onNavigate('vip')}
                className="cursor-pointer bg-gold text-earth font-label font-semibold px-4 py-2 rounded-lg text-sm hover:bg-gold/90 transition-colors w-full"
              >
                Gerenciar Assinaturas
              </button>
            </div>
          </div>

        </div>
      </div>
    </div>
  );
}
