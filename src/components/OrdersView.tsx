import { useState, useMemo, useEffect } from 'react';
import { supabase } from '../lib/supabase';
import { 
  Search, 
  Download,
  MoreVertical,
  Calendar,
  CreditCard,
  Truck,
  CheckCircle2,
  Clock,
  XCircle,
  AlertCircle,
  X,
  Loader2
} from 'lucide-react';
import { cn } from '../lib/utils';

interface Order {
  id: string;
  date: string;
  customer: { name: string; email: string };
  status: string;
  payment: string;
  items: number;
  total: number;
  rawStatus: string;
}

export function OrdersView() {
  const [orders, setOrders] = useState<Order[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');
  const [activeTab, setActiveTab] = useState('Todos');
  const [selectedOrders, setSelectedOrders] = useState<string[]>([]);
  const [detailOrder, setDetailOrder] = useState<Order | null>(null);
  const [menuOrder, setMenuOrder] = useState<string | null>(null);

  const tabs = [
    { label: 'Todos', filter: null },
    { label: 'Pendentes', filter: 'pending' },
    { label: 'Em Separação', filter: 'processing' },
    { label: 'Enviados', filter: 'shipped' },
    { label: 'Entregues', filter: 'delivered' },
    { label: 'Cancelados', filter: 'cancelled' },
  ];

  useEffect(() => {
    fetchOrders();
  }, []);

  const fetchOrders = async () => {
    setLoading(true);
    // Realiza join com usuarios e conta os itens
    const { data, error } = await supabase
      .from('pedidos')
      .select(`
        id, 
        valor_total, 
        status, 
        criado_em,
        usuarios (nome, email),
        pedido_itens (id)
      `)
      .order('criado_em', { ascending: false });

    if (error) {
      console.error('Erro ao buscar pedidos:', error);
    } else if (data) {
      const mapped = data.map((o: any) => {
        // Mapeia ENUM do DB para o status visual
        let status = 'pending';
        let payment = 'pending';
        if (o.status === 'pendente') status = 'pending';
        else if (o.status === 'em_separacao') { status = 'processing'; payment = 'paid'; }
        else if (o.status === 'enviado') { status = 'shipped'; payment = 'paid'; }
        else if (o.status === 'entregue') { status = 'delivered'; payment = 'paid'; }
        else if (o.status === 'cancelado') { status = 'cancelled'; payment = 'refunded'; }

        // Se for via webhook da Cakto (unico), geralmente já tá pago ao cair pendente
        if (o.status === 'pendente') payment = 'paid';

        const dataFormatada = new Date(o.criado_em).toLocaleDateString('pt-BR', {
          day: '2-digit', month: 'short', year: 'numeric', hour: '2-digit', minute: '2-digit'
        });

        return {
          id: o.id,
          date: dataFormatada,
          customer: {
            name: o.usuarios?.nome || 'Cliente Desconhecido',
            email: o.usuarios?.email || 'N/A'
          },
          status,
          rawStatus: o.status,
          payment,
          items: o.pedido_itens?.length || 1, // Fallback para 1 item se for webhook direto
          total: Number(o.valor_total)
        };
      });
      setOrders(mapped);
    }
    setLoading(false);
  };

  const filteredOrders = useMemo(() => {
    const tab = tabs.find(t => t.label === activeTab);
    return orders.filter(o => {
      const matchesSearch = searchTerm === '' ||
        o.id.toLowerCase().includes(searchTerm.toLowerCase()) ||
        o.customer.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        o.customer.email.toLowerCase().includes(searchTerm.toLowerCase());
      const matchesTab = !tab?.filter || o.status === tab.filter;
      return matchesSearch && matchesTab;
    });
  }, [orders, searchTerm, activeTab]);

  const toggleSelectAll = () => {
    if (selectedOrders.length === filteredOrders.length) {
      setSelectedOrders([]);
    } else {
      setSelectedOrders(filteredOrders.map(o => o.id));
    }
  };

  const updateOrderStatus = async (orderId: string, newDbStatus: string) => {
    setMenuOrder(null);
    const { error } = await supabase
      .from('pedidos')
      .update({ status: newDbStatus })
      .eq('id', orderId);

    if (error) {
      alert('Erro ao atualizar status do pedido.');
      console.error(error);
    } else {
      // Refresh local state to reflect instantly
      fetchOrders();
    }
  };

  const handleExport = () => {
    const csv = [
      'ID,Data,Cliente,Email,Status,Pagamento,Itens,Total',
      ...orders.map(o => `${o.id},"${o.date}","${o.customer.name}",${o.customer.email},${o.rawStatus},${o.payment},${o.items},${o.total}`)
    ].join('\n');
    const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'pedidos.csv';
    a.click();
    URL.revokeObjectURL(url);
  };

  const getStatusBadge = (status: string) => {
    switch (status) {
      case 'pending':
        return <span className="inline-flex items-center gap-1.5 bg-orange-100 text-orange-800 text-xs font-bold px-2.5 py-1 rounded-full font-label"><Clock className="w-3.5 h-3.5" /> Pendente</span>;
      case 'processing':
        return <span className="inline-flex items-center gap-1.5 bg-blue-100 text-blue-800 text-xs font-bold px-2.5 py-1 rounded-full font-label"><Truck className="w-3.5 h-3.5" /> Em Separação</span>;
      case 'shipped':
        return <span className="inline-flex items-center gap-1.5 bg-indigo-100 text-indigo-800 text-xs font-bold px-2.5 py-1 rounded-full font-label"><Truck className="w-3.5 h-3.5" /> Enviado</span>;
      case 'delivered':
        return <span className="inline-flex items-center gap-1.5 bg-emerald-100 text-emerald-800 text-xs font-bold px-2.5 py-1 rounded-full font-label"><CheckCircle2 className="w-3.5 h-3.5" /> Entregue</span>;
      case 'cancelled':
        return <span className="inline-flex items-center gap-1.5 bg-red-100 text-red-800 text-xs font-bold px-2.5 py-1 rounded-full font-label"><XCircle className="w-3.5 h-3.5" /> Cancelado</span>;
      default:
        return null;
    }
  };

  const getPaymentBadge = (status: string) => {
    switch (status) {
      case 'paid':
        return <span className="flex items-center gap-1.5 text-emerald-600 text-sm font-medium"><CheckCircle2 className="w-4 h-4" /> Pago</span>;
      case 'refunded':
        return <span className="flex items-center gap-1.5 text-red-600 text-sm font-medium"><AlertCircle className="w-4 h-4" /> Reembolsado</span>;
      case 'pending':
        return <span className="flex items-center gap-1.5 text-orange-600 text-sm font-medium"><Clock className="w-4 h-4" /> Aguardando</span>;
      default:
        return null;
    }
  };

  return (
    <div className="flex-1 overflow-y-auto bg-parchment p-8 font-body">
      
      {/* Filters and Actions */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-8">
        <div className="flex-1 w-full sm:w-auto flex flex-col sm:flex-row gap-3">
          <div className="relative w-full sm:w-80">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-on-surface-variant" />
            <input 
              type="text"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              placeholder="Buscar por ID, nome, e-mail..." 
              className="w-full pl-9 pr-4 py-2 bg-surface border border-surface-dim rounded-lg text-sm focus:outline-none focus:border-gold focus:ring-1 focus:ring-gold transition-shadow placeholder:text-on-surface-variant/70"
            />
            {searchTerm && (
              <button type="button" onClick={() => setSearchTerm('')} className="absolute right-3 top-1/2 -translate-y-1/2 text-on-surface-variant hover:text-on-surface">
                <X className="w-4 h-4" />
              </button>
            )}
          </div>
        </div>
        
        <button
          type="button"
          onClick={handleExport}
          className="cursor-pointer flex items-center justify-center gap-2 bg-surface border border-surface-dim text-on-surface text-sm font-label py-2 px-4 rounded-lg shadow-sm hover:bg-surface-variant/50 transition-colors w-full sm:w-auto shrink-0"
        >
          <Download className="w-4 h-4" />
          <span>Exportar Pedidos</span>
        </button>
      </div>

      {/* Tabs */}
      <div className="flex items-center gap-1 bg-surface border border-surface-dim p-1 rounded-lg overflow-x-auto mb-6 w-max">
        {tabs.map((tab) => (
          <button
            key={tab.label}
            type="button"
            onClick={() => setActiveTab(tab.label)}
            className={cn(
              "cursor-pointer px-4 py-2 text-sm font-label rounded-md whitespace-nowrap transition-colors",
              activeTab === tab.label 
                ? "bg-earth text-white shadow-sm" 
                : "text-on-surface-variant hover:text-earth hover:bg-surface-dim/30"
            )}
          >
            {tab.label}
            {tab.filter && (
              <span className="ml-1.5 text-xs opacity-75">
                ({orders.filter(o => o.status === tab.filter).length})
              </span>
            )}
          </button>
        ))}
      </div>

      {/* Orders List */}
      <div className="bg-surface rounded-xl border border-surface-dim shadow-sm overflow-hidden">
        <div className="overflow-x-auto">
          {loading ? (
             <div className="flex flex-col items-center justify-center p-12 text-on-surface-variant">
               <Loader2 className="w-8 h-8 animate-spin mb-4 text-earth" />
               <p>Carregando pedidos...</p>
             </div>
          ) : (
          <table className="w-full text-left font-body min-w-[1000px]">
            <thead>
              <tr className="bg-surface-variant/30 border-b border-surface-dim text-sm text-on-surface-variant font-label">
                <th className="w-10 p-4 pl-6">
                  <input
                    type="checkbox"
                    checked={selectedOrders.length === filteredOrders.length && filteredOrders.length > 0}
                    onChange={toggleSelectAll}
                    className="rounded border-surface-dim text-earth focus:ring-gold cursor-pointer"
                  />
                </th>
                <th className="font-medium p-4">Pedido & Data</th>
                <th className="font-medium p-4">Cliente</th>
                <th className="font-medium p-4">Status</th>
                <th className="font-medium p-4">Pagamento</th>
                <th className="font-medium p-4 text-right">Total</th>
                <th className="font-medium p-4 pr-6 text-right">Ação</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-surface-dim text-sm">
              {filteredOrders.length === 0 ? (
                <tr>
                  <td colSpan={7} className="p-8 text-center text-on-surface-variant">
                    <p className="font-label">Nenhum pedido encontrado</p>
                    <p className="text-xs mt-1">Tente ajustar os filtros ou busca</p>
                  </td>
                </tr>
              ) : (
                filteredOrders.map((order) => (
                  <tr key={order.id} className="hover:bg-surface-variant/10 transition-colors group">
                    <td className="p-4 pl-6">
                      <input
                        type="checkbox"
                        checked={selectedOrders.includes(order.id)}
                        onChange={() => setSelectedOrders(prev => prev.includes(order.id) ? prev.filter(x => x !== order.id) : [...prev, order.id])}
                        className="rounded border-surface-dim text-earth focus:ring-gold cursor-pointer"
                      />
                    </td>
                    <td className="p-4">
                      <div className="font-bold text-earth mb-0.5" title={order.id}>
                        #{order.id.substring(0, 8)}...
                      </div>
                      <div className="text-xs text-on-surface-variant flex items-center gap-1">
                        <Calendar className="w-3 h-3" />
                        {order.date}
                      </div>
                    </td>
                    <td className="p-4">
                      <div className="font-medium text-on-surface mb-0.5">{order.customer.name}</div>
                      <div className="text-xs text-on-surface-variant">{order.customer.email}</div>
                    </td>
                    <td className="p-4">
                      {getStatusBadge(order.status)}
                    </td>
                    <td className="p-4">
                      {getPaymentBadge(order.payment)}
                    </td>
                    <td className="p-4 text-right">
                      <div className="font-medium text-on-surface">
                        R$ {order.total.toLocaleString('pt-BR', { minimumFractionDigits: 2 })}
                      </div>
                      <div className="text-xs text-on-surface-variant">
                        {order.items} {order.items === 1 ? 'item' : 'itens'}
                      </div>
                    </td>
                    <td className="p-4 pr-6 text-right">
                      <div className="flex items-center justify-end gap-2">
                        <button
                          type="button"
                          onClick={() => setDetailOrder(order)}
                          className="cursor-pointer px-3 py-1.5 bg-earth text-white rounded-md text-xs font-label hover:bg-earth/90 transition-colors"
                        >
                          Detalhes
                        </button>
                        <div className="relative">
                          <button
                            type="button"
                            onClick={() => setMenuOrder(menuOrder === order.id ? null : order.id)}
                            className="cursor-pointer p-1.5 text-on-surface-variant hover:text-earth transition-colors rounded-md hover:bg-surface-dim/30"
                          >
                            <MoreVertical className="w-4 h-4" />
                          </button>
                          {menuOrder === order.id && (
                            <div className="absolute right-0 top-full mt-1 bg-surface border border-surface-dim rounded-lg shadow-lg z-50 min-w-[200px] overflow-hidden">
                              {order.rawStatus === 'pendente' && (
                                <button
                                  type="button"
                                  onClick={() => updateOrderStatus(order.id, 'em_separacao')}
                                  className="cursor-pointer w-full text-left px-4 py-2.5 text-sm font-label hover:bg-surface-variant/30 transition-colors flex items-center gap-2"
                                >
                                  <Truck className="w-4 h-4" /> Iniciar Separação
                                </button>
                              )}
                              {order.rawStatus === 'em_separacao' && (
                                <button
                                  type="button"
                                  onClick={() => updateOrderStatus(order.id, 'enviado')}
                                  className="cursor-pointer w-full text-left px-4 py-2.5 text-sm font-label hover:bg-surface-variant/30 transition-colors flex items-center gap-2"
                                >
                                  <Truck className="w-4 h-4" /> Marcar como Enviado
                                </button>
                              )}
                              {order.rawStatus === 'enviado' && (
                                <button
                                  type="button"
                                  onClick={() => updateOrderStatus(order.id, 'entregue')}
                                  className="cursor-pointer w-full text-left px-4 py-2.5 text-sm font-label hover:bg-surface-variant/30 transition-colors flex items-center gap-2"
                                >
                                  <CheckCircle2 className="w-4 h-4" /> Marcar como Entregue
                                </button>
                              )}
                              {order.rawStatus !== 'cancelado' && order.rawStatus !== 'entregue' && (
                                <button
                                  type="button"
                                  onClick={() => {
                                    if (window.confirm('Cancelar este pedido? (Isso não afeta o pagamento na Cakto)')) {
                                      updateOrderStatus(order.id, 'cancelado');
                                    }
                                  }}
                                  className="cursor-pointer w-full text-left px-4 py-2.5 text-sm font-label hover:bg-error/10 text-error transition-colors flex items-center gap-2"
                                >
                                  <XCircle className="w-4 h-4" /> Cancelar Pedido
                                </button>
                              )}
                              <button
                                type="button"
                                onClick={() => setMenuOrder(null)}
                                className="cursor-pointer w-full text-left px-4 py-2.5 text-sm font-label hover:bg-surface-variant/30 transition-colors text-on-surface-variant"
                              >
                                Fechar
                              </button>
                            </div>
                          )}
                        </div>
                      </div>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
          )}
        </div>
        <div className="p-4 border-t border-surface-dim flex items-center justify-between text-sm text-on-surface-variant font-label">
          <span>Mostrando {filteredOrders.length} de {orders.length} pedidos</span>
        </div>
      </div>

      {/* Detail Modal */}
      {detailOrder && (
        <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4" onClick={() => setDetailOrder(null)}>
          <div className="bg-surface rounded-2xl shadow-xl max-w-lg w-full p-6" onClick={(e) => e.stopPropagation()}>
            <div className="flex justify-between items-center mb-6">
              <h3 className="text-xl font-display font-semibold text-on-surface" title={detailOrder.id}>
                Pedido #{detailOrder.id.substring(0, 8)}...
              </h3>
              <button type="button" onClick={() => setDetailOrder(null)} className="cursor-pointer text-on-surface-variant hover:text-on-surface">
                <X className="w-5 h-5" />
              </button>
            </div>
            <div className="space-y-4">
              <div className="flex justify-between items-center p-3 bg-parchment rounded-lg">
                <span className="text-sm font-label text-on-surface-variant">Status</span>
                {getStatusBadge(detailOrder.status)}
              </div>
              <div className="flex justify-between items-center p-3 bg-parchment rounded-lg">
                <span className="text-sm font-label text-on-surface-variant">Pagamento</span>
                {getPaymentBadge(detailOrder.payment)}
              </div>
              <div className="flex justify-between items-center p-3 bg-parchment rounded-lg">
                <span className="text-sm font-label text-on-surface-variant">Cliente</span>
                <div className="text-right">
                  <p className="text-sm font-medium text-on-surface">{detailOrder.customer.name}</p>
                  <p className="text-xs text-on-surface-variant">{detailOrder.customer.email}</p>
                </div>
              </div>
              <div className="flex justify-between items-center p-3 bg-parchment rounded-lg">
                <span className="text-sm font-label text-on-surface-variant">Data</span>
                <span className="text-sm text-on-surface">{detailOrder.date}</span>
              </div>
              <div className="flex justify-between items-center p-3 bg-parchment rounded-lg">
                <span className="text-sm font-label text-on-surface-variant">Itens</span>
                <span className="text-sm text-on-surface">{detailOrder.items} {detailOrder.items === 1 ? 'item' : 'itens'}</span>
              </div>
              <div className="flex justify-between items-center p-4 bg-earth/5 rounded-lg border border-earth/10">
                <span className="text-sm font-label font-semibold text-on-surface">Total</span>
                <span className="text-lg font-display font-bold text-earth">R$ {detailOrder.total.toLocaleString('pt-BR', { minimumFractionDigits: 2 })}</span>
              </div>
            </div>
            <div className="flex justify-end mt-6">
              <button type="button" onClick={() => setDetailOrder(null)} className="cursor-pointer px-4 py-2 bg-earth text-white rounded-lg text-sm font-label hover:bg-earth/90 transition-colors">
                Fechar
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
