import { useState } from 'react';
import { Plus, Image as ImageIcon, MoreVertical, Layout, ToggleLeft, ToggleRight, Trash2, Edit, X, Check } from 'lucide-react';

interface Banner {
  id: number;
  title: string;
  location: string;
  status: string;
  img: string;
}

export function BannersView() {
  const [banners, setBanners] = useState<Banner[]>([
    { id: 1, title: 'Promoção Mês Mariano', location: 'Home Principal', status: 'active', img: 'https://images.unsplash.com/photo-1542281286-9e0a16bb7366?auto=format&fit=crop&w=300&q=80' },
    { id: 2, title: 'Lançamento Bíblia de Estudos', location: 'Home Secundário', status: 'active', img: 'https://images.unsplash.com/photo-1589829085413-56de8ae18c73?auto=format&fit=crop&w=300&q=80' },
    { id: 3, title: 'Nova Novena São Bento', location: 'Aba Devocionais', status: 'inactive', img: 'https://images.unsplash.com/photo-1608405085023-1498b355fa3e?auto=format&fit=crop&w=300&q=80' },
  ]);

  const [showNewModal, setShowNewModal] = useState(false);
  const [deleteConfirm, setDeleteConfirm] = useState<number | null>(null);

  const toggleStatus = (id: number) => {
    setBanners(prev => prev.map(b => b.id === id ? { ...b, status: b.status === 'active' ? 'inactive' : 'active' } : b));
  };

  const handleDelete = (id: number) => {
    setBanners(prev => prev.filter(b => b.id !== id));
    setDeleteConfirm(null);
  };

  return (
    <div className="flex-1 overflow-y-auto bg-parchment p-8 font-body">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-8">
        <div>
          <h2 className="text-2xl font-display font-semibold text-on-surface">Gerenciar Banners</h2>
          <p className="text-sm text-on-surface-variant">Configure os destaques visuais do aplicativo.</p>
        </div>
        <button
          type="button"
          onClick={() => setShowNewModal(true)}
          className="cursor-pointer flex items-center justify-center gap-2 bg-earth text-white text-sm font-label py-2 px-5 rounded-lg shadow-md hover:bg-earth/90 transition-colors w-full sm:w-auto"
        >
          <Plus className="w-4 h-4" />
          <span>Novo Banner</span>
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-6">
        {banners.length === 0 ? (
          <div className="col-span-full text-center p-8 bg-surface rounded-xl border border-surface-dim">
            <ImageIcon className="w-8 h-8 text-on-surface-variant/50 mx-auto mb-2" />
            <p className="font-label text-on-surface-variant">Nenhum banner cadastrado</p>
          </div>
        ) : (
          banners.map(banner => (
            <div key={banner.id} className="bg-surface rounded-xl border border-surface-dim shadow-sm overflow-hidden flex flex-col group">
              <div className="h-40 w-full relative">
                <img src={banner.img} alt={banner.title} className="w-full h-full object-cover" />
                <div className="absolute top-2 right-2 bg-surface/90 backdrop-blur-sm px-2 py-1 rounded-md text-xs font-bold font-label flex items-center gap-1 shadow-sm">
                  {banner.status === 'active' ? (
                    <><span className="w-2 h-2 rounded-full bg-emerald-500"></span> Ativo</>
                  ) : (
                    <><span className="w-2 h-2 rounded-full bg-surface-dim"></span> Inativo</>
                  )}
                </div>
              </div>
              <div className="p-5 flex-1 flex flex-col">
                <h3 className="font-semibold text-on-surface text-lg mb-1">{banner.title}</h3>
                <p className="text-sm text-on-surface-variant flex items-center gap-1.5 mb-4 font-label">
                  <Layout className="w-4 h-4" /> {banner.location}
                </p>
                
                <div className="mt-auto pt-4 border-t border-surface-dim flex items-center justify-between">
                  <button
                    type="button"
                    onClick={() => toggleStatus(banner.id)}
                    className="cursor-pointer flex items-center gap-2 text-sm text-on-surface-variant font-label font-medium hover:text-earth transition-colors"
                  >
                    {banner.status === 'active' ? <ToggleRight className="w-5 h-5 text-emerald-600" /> : <ToggleLeft className="w-5 h-5" />}
                    Status
                  </button>
                  <div className="flex gap-2">
                    <button
                      type="button"
                      onClick={() => alert(`Editar banner: ${banner.title}`)}
                      className="cursor-pointer px-4 py-1.5 bg-surface-dim/50 hover:bg-surface-dim rounded-md text-xs font-label font-medium transition-colors"
                    >
                      Editar
                    </button>
                    {deleteConfirm === banner.id ? (
                      <div className="flex items-center gap-1">
                        <button type="button" onClick={() => handleDelete(banner.id)} className="cursor-pointer p-1.5 text-error hover:bg-error/10 rounded-md transition-colors" title="Confirmar">
                          <Check className="w-4 h-4" />
                        </button>
                        <button type="button" onClick={() => setDeleteConfirm(null)} className="cursor-pointer p-1.5 text-on-surface-variant hover:bg-surface-dim/30 rounded-md transition-colors" title="Cancelar">
                          <X className="w-4 h-4" />
                        </button>
                      </div>
                    ) : (
                      <button
                        type="button"
                        onClick={() => setDeleteConfirm(banner.id)}
                        className="cursor-pointer p-1.5 hover:bg-error/10 hover:text-error rounded-md text-on-surface-variant transition-colors"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    )}
                  </div>
                </div>
              </div>
            </div>
          ))
        )}
      </div>

      {/* New Banner Modal */}
      {showNewModal && (
        <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4" onClick={() => setShowNewModal(false)}>
          <div className="bg-surface rounded-2xl shadow-xl max-w-md w-full p-6" onClick={(e) => e.stopPropagation()}>
            <div className="flex justify-between items-center mb-6">
              <h3 className="text-xl font-display font-semibold text-on-surface">Novo Banner</h3>
              <button type="button" onClick={() => setShowNewModal(false)} className="cursor-pointer text-on-surface-variant hover:text-on-surface">
                <X className="w-5 h-5" />
              </button>
            </div>
            <form onSubmit={(e) => {
              e.preventDefault();
              const formData = new FormData(e.currentTarget);
              const newItem: Banner = {
                id: Date.now(),
                title: formData.get('title') as string,
                location: formData.get('location') as string,
                status: 'active',
                img: 'https://images.unsplash.com/photo-1542281286-9e0a16bb7366?auto=format&fit=crop&w=300&q=80',
              };
              setBanners(prev => [newItem, ...prev]);
              setShowNewModal(false);
            }}>
              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-label text-on-surface-variant mb-1.5">Título *</label>
                  <input name="title" type="text" required className="w-full px-4 py-2 bg-parchment border border-surface-dim rounded-lg text-sm focus:outline-none focus:border-gold" placeholder="Ex: Promoção de Natal" />
                </div>
                <div>
                  <label className="block text-sm font-label text-on-surface-variant mb-1.5">Localização *</label>
                  <select name="location" required className="w-full px-4 py-2 bg-parchment border border-surface-dim rounded-lg text-sm focus:outline-none focus:border-gold">
                    <option value="">Selecione</option>
                    <option value="Home Principal">Home Principal</option>
                    <option value="Home Secundário">Home Secundário</option>
                    <option value="Aba Devocionais">Aba Devocionais</option>
                    <option value="Aba Produtos">Aba Produtos</option>
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-label text-on-surface-variant mb-1.5">Imagem (URL) *</label>
                  <input name="img" type="url" defaultValue="https://images.unsplash.com/photo-1542281286-9e0a16bb7366?auto=format&fit=crop&w=300&q=80" required className="w-full px-4 py-2 bg-parchment border border-surface-dim rounded-lg text-sm focus:outline-none focus:border-gold" />
                </div>
              </div>
              <div className="flex justify-end gap-3 mt-6">
                <button type="button" onClick={() => setShowNewModal(false)} className="cursor-pointer px-4 py-2 border border-surface-dim rounded-lg text-sm font-label hover:bg-surface-variant/30 transition-colors">
                  Cancelar
                </button>
                <button type="submit" className="cursor-pointer px-6 py-2 bg-earth text-white rounded-lg text-sm font-label hover:bg-earth/90 transition-colors shadow-md">
                  Criar Banner
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
