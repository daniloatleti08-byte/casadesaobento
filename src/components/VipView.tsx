import { useState, useMemo } from 'react';
import { Search, Filter, Download, MoreVertical, Award, CreditCard, Clock, CheckCircle2, XCircle, Star, X, Check } from 'lucide-react';
import { cn } from '../lib/utils';

export function VipView() {
  const [subscribers, setSubscribers] = useState([
    { id: 'VIP-001', name: 'Maria Silva', email: 'maria.silva@email.com', plan: 'Anual', status: 'active', since: '15 Jan 2024', nextBilling: '15 Jan 2026', value: 349.90 },
    { id: 'VIP-002', name: 'João Santos', email: 'joao.santos@email.com', plan: 'Mensal', status: 'active', since: '10 Mai 2025', nextBilling: '10 Jun 2025', value: 39.90 },
    { id: 'VIP-003', name: 'Ana Beatriz', email: 'ana.beatriz@email.com', plan: 'Semestral', status: 'active', since: '01 Mar 2025', nextBilling: '01 Set 2025', value: 199.90 },
    { id: 'VIP-004', name: 'Carlos Eduardo', email: 'carlos.edu@email.com', plan: 'Mensal', status: 'cancelled', since: '15 Fev 2025', nextBilling: '-', value: 39.90 },
    { id: 'VIP-005', name: 'Lucia Alves', email: 'lucia.alves@email.com', plan: 'Anual', status: 'pending', since: '14 Mai 2025', nextBilling: 'Aguardando', value: 349.90 },
  ]);

  const [searchTerm, setSearchTerm] = useState('');
  const [activeTab, setActiveTab] = useState('Todos');
  const [cancelConfirm, setCancelConfirm] = useState<string | null>(null);

  const filteredSubscribers = useMemo(() => {
    return subscribers.filter(s => {
      const matchesSearch = searchTerm === '' || s.name.toLowerCase().includes(searchTerm.toLowerCase()) || s.email.toLowerCase().includes(searchTerm.toLowerCase());
      const matchesTab = activeTab === 'Todos'
        || (activeTab === 'Ativos' && s.status === 'active')
        || (activeTab === 'Inativos/Cancelados' && (s.status === 'cancelled' || s.status === 'pending'));
      return matchesSearch && matchesTab;
    });
  }, [subscribers, searchTerm, activeTab]);

  const handleCancel = (id: string) => {
    setSubscribers(prev => prev.map(s => s.id === id ? { ...s, status: 'cancelled', nextBilling: '-' } : s));
    setCancelConfirm(null);
  };

  const handleExport = () => {
    const csv = [
      'ID,Nome,Email,Plano,Status,Membro Desde,Próxima Cobrança,Valor',
      ...filteredSubscribers.map(s => `${s.id},"${s.name}",${s.email},${s.plan},${s.status},"${s.since}","${s.nextBilling}",${s.value}`)
    ].join('\n');
    const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'assinantes_vip.csv';
    a.click();
    URL.revokeObjectURL(url);
  };

  const getStatusBadge = (status: string) => {
    switch (status) {
      case 'active':
        return <span className="inline-flex items-center gap-1.5 bg-emerald-100 text-emerald-800 text-xs font-bold px-2.5 py-1 rounded-full font-label"><CheckCircle2 className="w-3.5 h-3.5" /> Ativo</span>;
      case 'cancelled':
        return <span className="inline-flex items-center gap-1.5 bg-red-100 text-red-800 text-xs font-bold px-2.5 py-1 rounded-full font-label"><XCircle className="w-3.5 h-3.5" /> Cancelado</span>;
      case 'pending':
        return <span className="inline-flex items-center gap-1.5 bg-orange-100 text-orange-800 text-xs font-bold px-2.5 py-1 rounded-full font-label"><Clock className="w-3.5 h-3.5" /> Pagamento Pendente</span>;
      default:
        return null;
    }
  };

  return (
    <div className="flex-1 overflow-y-auto bg-parchment p-8 font-body">
      
      {/* Header Info */}
      <div className="bg-earth text-parchment rounded-xl p-8 mb-8 relative overflow-hidden">
        <div className="absolute top-0 right-0 w-64 h-64 bg-gold/10 rounded-full -mr-20 -mt-20 blur-2xl pointer-events-none"></div>
        <div className="absolute bottom-0 left-0 w-40 h-40 bg-terracotta/10 rounded-full -ml-10 -mb-10 blur-xl pointer-events-none"></div>
        
        <div className="relative z-10 flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div>
            <div className="flex items-center gap-3 mb-2">
              <Award className="w-8 h-8 text-gold" />
              <h2 className="text-3xl font-display font-semibold">Assinaturas VIP</h2>
            </div>
            <p className="text-white/80 font-body">Gerencie os membros da comunidade premium Casa de São Bento.</p>
          </div>
          
          <div className="flex gap-6">
            <div className="bg-white/10 backdrop-blur-md rounded-lg p-4 border border-white/20">
              <p className="text-white/70 text-sm font-label mb-1">Membros Ativos</p>
              <p className="text-2xl font-display font-bold text-gold">{subscribers.filter(s => s.status === 'active').length}</p>
            </div>
            <div className="bg-white/10 backdrop-blur-md rounded-lg p-4 border border-white/20">
              <p className="text-white/70 text-sm font-label mb-1">MRR (Receita Mensal)</p>
              <p className="text-2xl font-display font-bold text-gold">R$ 42.960</p>
            </div>
          </div>
        </div>
      </div>

      {/* Filters and Actions */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-8">
        <div className="flex-1 w-full sm:w-auto flex flex-col sm:flex-row gap-3">
          <div className="relative w-full sm:w-80">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-on-surface-variant" />
            <input 
              type="text" 
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              placeholder="Buscar assinante..." 
              className="w-full pl-9 pr-4 py-2 bg-surface border border-surface-dim rounded-lg text-sm focus:outline-none focus:border-gold focus:ring-1 transition-shadow" 
            />
            {searchTerm && (
              <button type="button" onClick={() => setSearchTerm('')} className="absolute right-3 top-1/2 -translate-y-1/2 text-on-surface-variant hover:text-on-surface">
                <X className="w-4 h-4" />
              </button>
            )}
          </div>
          <div className="flex items-center gap-1 bg-surface border border-surface-dim p-1 rounded-lg overflow-x-auto w-max">
            {['Todos', 'Ativos', 'Inativos/Cancelados'].map(tab => (
              <button
                key={tab}
                type="button"
                onClick={() => setActiveTab(tab)}
                className={cn(
                  "cursor-pointer px-4 py-1.5 text-sm font-label rounded-md whitespace-nowrap transition-colors",
                  activeTab === tab ? "bg-earth text-white shadow-sm" : "text-on-surface-variant hover:text-earth hover:bg-surface-dim/30"
                )}
              >
                {tab}
              </button>
            ))}
          </div>
        </div>
        
        <button
          type="button"
          onClick={handleExport}
          className="cursor-pointer flex items-center justify-center gap-2 bg-surface border border-surface-dim text-on-surface text-sm font-label py-2 px-4 rounded-lg shadow-sm hover:bg-surface-variant/50 transition-colors w-full sm:w-auto shrink-0"
        >
          <Download className="w-4 h-4" />
          <span>Exportar Base</span>
        </button>
      </div>

      {/* Subscribers List */}
      <div className="bg-surface rounded-xl border border-surface-dim shadow-sm overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left font-body min-w-[1000px]">
            <thead>
              <tr className="bg-surface-variant/30 border-b border-surface-dim text-sm text-on-surface-variant font-label">
                <th className="font-medium p-4 pl-6">Assinante</th>
                <th className="font-medium p-4">Plano</th>
                <th className="font-medium p-4">Status</th>
                <th className="font-medium p-4">Membro Desde</th>
                <th className="font-medium p-4">Próxima Cobrança</th>
                <th className="font-medium p-4 pr-6 text-right">Ação</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-surface-dim text-sm">
              {filteredSubscribers.length === 0 ? (
                <tr>
                  <td colSpan={6} className="p-8 text-center text-on-surface-variant">
                    <Star className="w-8 h-8 mx-auto mb-2 opacity-30 text-gold" />
                    <p className="font-label">Nenhum assinante encontrado</p>
                  </td>
                </tr>
              ) : (
                filteredSubscribers.map((subscriber) => (
                  <tr key={subscriber.id} className="hover:bg-surface-variant/10 transition-colors group">
                    <td className="p-4 pl-6">
                      <div className="flex items-center gap-3">
                        <div className="w-10 h-10 rounded-full bg-gold/10 flex items-center justify-center text-gold border border-gold/20">
                          <Star className="w-5 h-5 fill-current" />
                        </div>
                        <div>
                          <div className="font-medium text-on-surface">{subscriber.name}</div>
                          <div className="text-xs text-on-surface-variant">{subscriber.email}</div>
                        </div>
                      </div>
                    </td>
                    <td className="p-4">
                      <div className="font-bold text-earth">{subscriber.plan}</div>
                      <div className="text-xs text-on-surface-variant">R$ {subscriber.value.toLocaleString('pt-BR', { minimumFractionDigits: 2 })}</div>
                    </td>
                    <td className="p-4">
                      {getStatusBadge(subscriber.status)}
                    </td>
                    <td className="p-4 text-on-surface-variant">
                      {subscriber.since}
                    </td>
                    <td className="p-4">
                      <div className="flex items-center gap-1.5 text-on-surface">
                        {subscriber.status === 'active' && <CreditCard className="w-4 h-4 text-on-surface-variant" />}
                        <span className={subscriber.status === 'cancelled' ? 'text-on-surface-variant' : 'font-medium'}>
                          {subscriber.nextBilling}
                        </span>
                      </div>
                    </td>
                    <td className="p-4 pr-6 text-right">
                      <div className="flex items-center justify-end gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                        <button
                          type="button"
                          onClick={() => alert(`Detalhes da assinatura de ${subscriber.name}`)}
                          className="cursor-pointer px-3 py-1.5 bg-earth text-white hover:bg-earth/90 rounded-md text-xs font-label transition-colors font-medium"
                        >
                          Ver Detalhes
                        </button>
                        {subscriber.status !== 'cancelled' && (
                          cancelConfirm === subscriber.id ? (
                            <div className="flex items-center gap-1 bg-surface-dim/30 p-1 rounded-md">
                              <span className="text-xs text-error font-label mr-1">Cancelar?</span>
                              <button type="button" onClick={() => handleCancel(subscriber.id)} className="cursor-pointer p-1 text-error hover:bg-error/10 rounded-md transition-colors" title="Confirmar">
                                <Check className="w-3.5 h-3.5" />
                              </button>
                              <button type="button" onClick={() => setCancelConfirm(null)} className="cursor-pointer p-1 text-on-surface-variant hover:bg-surface-dim/30 rounded-md transition-colors" title="Voltar">
                                <X className="w-3.5 h-3.5" />
                              </button>
                            </div>
                          ) : (
                            <button
                              type="button"
                              onClick={() => setCancelConfirm(subscriber.id)}
                              className="cursor-pointer p-1.5 text-on-surface-variant hover:text-error transition-colors rounded-md hover:bg-error/10"
                              title="Cancelar Assinatura"
                            >
                              <XCircle className="w-4 h-4" />
                            </button>
                          )
                        )}
                      </div>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
