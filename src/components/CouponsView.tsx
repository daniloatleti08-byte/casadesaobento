import { useState, useMemo } from 'react';
import { Search, Plus, Filter, MoreVertical, Copy, Ticket, Percent, DollarSign, Clock, X, Check, Trash2, Edit } from 'lucide-react';
import { cn } from '../lib/utils';

interface Coupon {
  id: string;
  code: string;
  type: string;
  value: number;
  usageLimit: number | null;
  used: number;
  status: string;
  expiresAt: string;
}

export function CouponsView() {
  const [coupons, setCoupons] = useState<Coupon[]>([
    { id: '1', code: 'BEMVINDO10', type: 'percentage', value: 10, usageLimit: null, used: 145, status: 'active', expiresAt: '-' },
    { id: '2', code: 'FRETEGRATIS', type: 'fixed', value: 0, usageLimit: 100, used: 89, status: 'active', expiresAt: '31/05/2025' },
    { id: '3', code: 'SAOBENTO20', type: 'percentage', value: 20, usageLimit: 50, used: 50, status: 'expired', expiresAt: '01/05/2025' },
    { id: '4', code: 'VIPMEMBER', type: 'percentage', value: 15, usageLimit: null, used: 432, status: 'active', expiresAt: '-' },
  ]);

  const [searchTerm, setSearchTerm] = useState('');
  const [activeTab, setActiveTab] = useState('Todos');
  const [showNewModal, setShowNewModal] = useState(false);
  const [deleteConfirm, setDeleteConfirm] = useState<string | null>(null);

  const filteredCoupons = useMemo(() => {
    return coupons.filter(c => {
      const matchesSearch = searchTerm === '' || c.code.toLowerCase().includes(searchTerm.toLowerCase());
      const matchesTab = activeTab === 'Todos' 
        || (activeTab === 'Ativos' && c.status === 'active')
        || (activeTab === 'Expirados/Esgotados' && c.status === 'expired');
      return matchesSearch && matchesTab;
    });
  }, [coupons, searchTerm, activeTab]);

  const handleDelete = (id: string) => {
    setCoupons(prev => prev.filter(c => c.id !== id));
    setDeleteConfirm(null);
  };

  const copyToClipboard = (code: string) => {
    navigator.clipboard.writeText(code);
    alert(`Código ${code} copiado!`);
  };

  return (
    <div className="flex-1 overflow-y-auto bg-parchment p-8 font-body">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-8">
        <div className="flex-1 w-full sm:w-auto flex flex-col sm:flex-row gap-3">
          <div className="relative w-full sm:w-80">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-on-surface-variant" />
            <input 
              type="text" 
              value={searchTerm}
              onChange={e => setSearchTerm(e.target.value)}
              placeholder="Buscar por código..." 
              className="w-full pl-9 pr-4 py-2 bg-surface border border-surface-dim rounded-lg text-sm focus:outline-none focus:border-gold focus:ring-1 transition-shadow" 
            />
            {searchTerm && (
              <button type="button" onClick={() => setSearchTerm('')} className="absolute right-3 top-1/2 -translate-y-1/2 text-on-surface-variant hover:text-on-surface">
                <X className="w-4 h-4" />
              </button>
            )}
          </div>
          <div className="flex items-center gap-1 bg-surface border border-surface-dim p-1 rounded-lg overflow-x-auto w-max">
            {['Todos', 'Ativos', 'Expirados/Esgotados'].map(tab => (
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
          onClick={() => setShowNewModal(true)}
          className="cursor-pointer flex items-center justify-center gap-2 bg-earth text-white text-sm font-label py-2 px-5 rounded-lg shadow-md hover:bg-earth/90 transition-colors w-full sm:w-auto"
        >
          <Plus className="w-4 h-4" />
          <span>Novo Cupom</span>
        </button>
      </div>

      <div className="bg-surface rounded-xl border border-surface-dim shadow-sm overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left font-body min-w-[900px]">
            <thead>
              <tr className="bg-surface-variant/30 border-b border-surface-dim text-sm text-on-surface-variant font-label">
                <th className="font-medium p-4 pl-6">Código do Cupom</th>
                <th className="font-medium p-4">Desconto</th>
                <th className="font-medium p-4">Uso</th>
                <th className="font-medium p-4">Status</th>
                <th className="font-medium p-4">Validade</th>
                <th className="font-medium p-4 pr-6 text-right">Ação</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-surface-dim text-sm">
              {filteredCoupons.length === 0 ? (
                <tr>
                  <td colSpan={6} className="p-8 text-center text-on-surface-variant">
                    <Ticket className="w-8 h-8 mx-auto mb-2 opacity-30" />
                    <p className="font-label">Nenhum cupom encontrado</p>
                  </td>
                </tr>
              ) : (
                filteredCoupons.map((coupon) => (
                  <tr key={coupon.id} className="hover:bg-surface-variant/10 transition-colors group">
                    <td className="p-4 pl-6">
                      <div className="flex items-center gap-3">
                        <div className="w-10 h-10 rounded-lg bg-surface-variant/50 flex items-center justify-center text-earth">
                          <Ticket className="w-5 h-5" />
                        </div>
                        <div>
                          <div className="font-display font-bold text-earth tracking-wide">{coupon.code}</div>
                          <button 
                            type="button"
                            onClick={() => copyToClipboard(coupon.code)}
                            className="cursor-pointer flex items-center gap-1 text-xs text-on-surface-variant hover:text-earth transition-colors mt-0.5 font-label"
                          >
                            <Copy className="w-3 h-3" /> Copiar código
                          </button>
                        </div>
                      </div>
                    </td>
                    <td className="p-4">
                      {coupon.type === 'percentage' ? (
                        <span className="flex items-center gap-1.5 font-bold text-on-surface"><Percent className="w-4 h-4 text-earth" /> {coupon.value}% off</span>
                      ) : (
                        <span className="flex items-center gap-1.5 font-bold text-on-surface"><DollarSign className="w-4 h-4 text-earth" /> {coupon.value === 0 ? 'Frete Grátis' : `R$ ${coupon.value}`}</span>
                      )}
                    </td>
                    <td className="p-4">
                      <div className="text-on-surface font-medium">{coupon.used} {coupon.usageLimit ? `/ ${coupon.usageLimit}` : 'usos'}</div>
                      {coupon.usageLimit && (
                        <div className="w-full bg-surface-variant/50 h-1.5 rounded-full mt-1.5 overflow-hidden">
                          <div 
                            className={`h-full rounded-full ${coupon.used >= coupon.usageLimit ? 'bg-red-500' : 'bg-earth'}`} 
                            style={{ width: `${Math.min((coupon.used / coupon.usageLimit) * 100, 100)}%` }}
                          ></div>
                        </div>
                      )}
                    </td>
                    <td className="p-4">
                      {coupon.status === 'active' 
                        ? <span className="inline-flex items-center gap-1 text-emerald-700 bg-emerald-100 px-2 py-0.5 rounded-full text-xs font-bold font-label">Ativo</span>
                        : <span className="inline-flex items-center gap-1 text-red-700 bg-red-100 px-2 py-0.5 rounded-full text-xs font-bold font-label">Expirado/Esgotado</span>
                      }
                    </td>
                    <td className="p-4 text-on-surface-variant font-medium flex items-center gap-1.5">
                      {coupon.expiresAt !== '-' && <Clock className="w-4 h-4" />}
                      {coupon.expiresAt}
                    </td>
                    <td className="p-4 pr-6 text-right">
                      <div className="flex items-center justify-end gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                        <button
                          type="button"
                          onClick={() => alert(`Editar cupom: ${coupon.code}`)}
                          className="cursor-pointer p-2 text-on-surface-variant hover:text-earth transition-colors rounded-lg hover:bg-surface-dim/30"
                          title="Editar"
                        >
                          <Edit className="w-4 h-4" />
                        </button>
                        {deleteConfirm === coupon.id ? (
                          <div className="flex items-center gap-1">
                            <button type="button" onClick={() => handleDelete(coupon.id)} className="cursor-pointer p-1.5 text-error hover:bg-error/10 rounded-md transition-colors" title="Confirmar">
                              <Check className="w-4 h-4" />
                            </button>
                            <button type="button" onClick={() => setDeleteConfirm(null)} className="cursor-pointer p-1.5 text-on-surface-variant hover:bg-surface-dim/30 rounded-md transition-colors" title="Cancelar">
                              <X className="w-4 h-4" />
                            </button>
                          </div>
                        ) : (
                          <button
                            type="button"
                            onClick={() => setDeleteConfirm(coupon.id)}
                            className="cursor-pointer p-2 text-on-surface-variant hover:text-error transition-colors rounded-lg hover:bg-error/10"
                            title="Excluir"
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>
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

      {/* New Coupon Modal */}
      {showNewModal && (
        <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4" onClick={() => setShowNewModal(false)}>
          <div className="bg-surface rounded-2xl shadow-xl max-w-md w-full p-6" onClick={(e) => e.stopPropagation()}>
            <div className="flex justify-between items-center mb-6">
              <h3 className="text-xl font-display font-semibold text-on-surface">Novo Cupom</h3>
              <button type="button" onClick={() => setShowNewModal(false)} className="cursor-pointer text-on-surface-variant hover:text-on-surface">
                <X className="w-5 h-5" />
              </button>
            </div>
            <form onSubmit={(e) => {
              e.preventDefault();
              const formData = new FormData(e.currentTarget);
              const newItem: Coupon = {
                id: Date.now().toString(),
                code: formData.get('code') as string,
                type: formData.get('type') as string,
                value: Number(formData.get('value')),
                usageLimit: formData.get('limit') ? Number(formData.get('limit')) : null,
                used: 0,
                status: 'active',
                expiresAt: (formData.get('validity') as string) || '-',
              };
              setCoupons(prev => [newItem, ...prev]);
              setShowNewModal(false);
            }}>
              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-label text-on-surface-variant mb-1.5">Código do Cupom *</label>
                  <input name="code" type="text" required className="w-full px-4 py-2 bg-parchment border border-surface-dim rounded-lg text-sm focus:outline-none focus:border-gold uppercase" placeholder="Ex: VERAO25" />
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-label text-on-surface-variant mb-1.5">Tipo *</label>
                    <select name="type" required className="w-full px-4 py-2 bg-parchment border border-surface-dim rounded-lg text-sm focus:outline-none focus:border-gold">
                      <option value="percentage">Porcentagem (%)</option>
                      <option value="fixed">Valor Fixo (R$)</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-sm font-label text-on-surface-variant mb-1.5">Valor *</label>
                    <input name="value" type="number" required min="0" className="w-full px-4 py-2 bg-parchment border border-surface-dim rounded-lg text-sm focus:outline-none focus:border-gold" placeholder="0" />
                  </div>
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-label text-on-surface-variant mb-1.5">Limite de Uso</label>
                    <input name="limit" type="number" min="1" className="w-full px-4 py-2 bg-parchment border border-surface-dim rounded-lg text-sm focus:outline-none focus:border-gold" placeholder="Ilimitado" />
                  </div>
                  <div>
                    <label className="block text-sm font-label text-on-surface-variant mb-1.5">Validade</label>
                    <input name="validity" type="date" className="w-full px-4 py-2 bg-parchment border border-surface-dim rounded-lg text-sm focus:outline-none focus:border-gold" />
                  </div>
                </div>
              </div>
              <div className="flex justify-end gap-3 mt-6">
                <button type="button" onClick={() => setShowNewModal(false)} className="cursor-pointer px-4 py-2 border border-surface-dim rounded-lg text-sm font-label hover:bg-surface-variant/30 transition-colors">
                  Cancelar
                </button>
                <button type="submit" className="cursor-pointer px-6 py-2 bg-earth text-white rounded-lg text-sm font-label hover:bg-earth/90 transition-colors shadow-md">
                  Criar Cupom
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
