import { useState, useMemo } from 'react';
import { 
  Search, 
  Filter, 
  Plus, 
  MoreVertical, 
  Edit, 
  Trash2,
  BookOpen,
  Calendar,
  Eye,
  CheckCircle2,
  Clock,
  X,
  Check
} from 'lucide-react';
import { cn } from '../lib/utils';

interface Devotional {
  id: number;
  title: string;
  type: string;
  status: string;
  publishedDate: string;
  views: number;
  image: string;
}

export function DevotionalsView() {
  const [devotionals, setDevotionals] = useState<Devotional[]>([
    {
      id: 1,
      title: 'Novena a São Bento',
      type: 'Novena',
      status: 'published',
      publishedDate: '15/04/2025',
      views: 12450,
      image: 'https://images.unsplash.com/photo-1608405085023-1498b355fa3e?auto=format&fit=crop&w=100&q=80',
    },
    {
      id: 2,
      title: 'Jornada de 40 Dias no Deserto',
      type: 'Jornada',
      status: 'published',
      publishedDate: '10/03/2025',
      views: 8900,
      image: 'https://images.unsplash.com/photo-1542281286-9e0a16bb7366?auto=format&fit=crop&w=100&q=80',
    },
    {
      id: 3,
      title: 'Liturgia das Horas - Laudes',
      type: 'Oração',
      status: 'published',
      publishedDate: 'Sempre',
      views: 24500,
      image: 'https://images.unsplash.com/photo-1507692049790-de58290a4334?auto=format&fit=crop&w=100&q=80',
    },
    {
      id: 4,
      title: 'Rosário Meditado',
      type: 'Devoção',
      status: 'draft',
      publishedDate: '-',
      views: 0,
      image: 'https://images.unsplash.com/photo-1563212030-843dae37a3c3?auto=format&fit=crop&w=100&q=80',
    },
    {
      id: 5,
      title: 'Meditação: O Silêncio Interior',
      type: 'Meditação',
      status: 'scheduled',
      publishedDate: '25/05/2025',
      views: 0,
      image: 'https://images.unsplash.com/photo-1603006905003-be475563bc59?auto=format&fit=crop&w=100&q=80',
    }
  ]);

  const [searchTerm, setSearchTerm] = useState('');
  const [activeCategory, setActiveCategory] = useState('Todos');
  const [deleteConfirm, setDeleteConfirm] = useState<number | null>(null);
  const [showNewModal, setShowNewModal] = useState(false);

  const categoryCounts = useMemo(() => ({
    'Todos': devotionals.length,
    'Novenas': devotionals.filter(d => d.type === 'Novena').length,
    'Jornadas': devotionals.filter(d => d.type === 'Jornada').length,
    'Orações Diárias': devotionals.filter(d => d.type === 'Oração' || d.type === 'Devoção' || d.type === 'Meditação').length,
  }), [devotionals]);

  const filteredDevotionals = useMemo(() => {
    return devotionals.filter(d => {
      const matchesSearch = searchTerm === '' ||
        d.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
        d.type.toLowerCase().includes(searchTerm.toLowerCase());
      
      let matchesCategory = true;
      if (activeCategory === 'Novenas') matchesCategory = d.type === 'Novena';
      else if (activeCategory === 'Jornadas') matchesCategory = d.type === 'Jornada';
      else if (activeCategory === 'Orações Diárias') matchesCategory = ['Oração', 'Devoção', 'Meditação'].includes(d.type);
      
      return matchesSearch && matchesCategory;
    });
  }, [devotionals, searchTerm, activeCategory]);

  const handleDelete = (id: number) => {
    setDevotionals(prev => prev.filter(d => d.id !== id));
    setDeleteConfirm(null);
  };

  const handlePublish = (id: number) => {
    setDevotionals(prev => prev.map(d => d.id === id ? { ...d, status: 'published', publishedDate: new Date().toLocaleDateString('pt-BR') } : d));
  };

  const getStatusBadge = (status: string) => {
    switch (status) {
      case 'published':
        return (
          <span className="flex items-center gap-1.5 bg-emerald-100 text-emerald-800 text-xs font-bold px-2.5 py-1 rounded-full font-label">
            <CheckCircle2 className="w-3.5 h-3.5" />
            Publicado
          </span>
        );
      case 'draft':
        return (
          <span className="flex items-center gap-1.5 bg-surface-variant text-on-surface-variant text-xs font-bold px-2.5 py-1 rounded-full font-label">
            <Edit className="w-3.5 h-3.5" />
            Rascunho
          </span>
        );
      case 'scheduled':
        return (
          <span className="flex items-center gap-1.5 bg-blue-100 text-blue-800 text-xs font-bold px-2.5 py-1 rounded-full font-label">
            <Clock className="w-3.5 h-3.5" />
            Agendado
          </span>
        );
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
              placeholder="Buscar devocional, novena..." 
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
          onClick={() => setShowNewModal(true)}
          className="cursor-pointer flex items-center justify-center gap-2 bg-earth text-white text-sm font-label py-2 px-5 rounded-lg shadow-md hover:bg-earth/90 transition-colors w-full sm:w-auto shrink-0"
        >
          <Plus className="w-4 h-4" />
          <span>Novo Devocional</span>
        </button>
      </div>

      {/* Categories / Types Summary */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mb-8">
        {Object.entries(categoryCounts).map(([label, count]) => (
          <button 
            key={label}
            type="button"
            onClick={() => setActiveCategory(label)}
            className={cn(
              "cursor-pointer flex flex-col items-center justify-center p-4 rounded-xl border transition-colors",
              activeCategory === label 
                ? "bg-earth text-white border-earth shadow-sm" 
                : "bg-surface border-surface-dim text-on-surface hover:border-gold hover:bg-gold/5"
            )}
          >
            <span className="text-2xl font-display font-semibold mb-1">{count}</span>
            <span className={cn("text-xs font-label", activeCategory === label ? "text-white/80" : "text-on-surface-variant")}>
              {label}
            </span>
          </button>
        ))}
      </div>

      {/* Devotionals List */}
      <div className="bg-surface rounded-xl border border-surface-dim shadow-sm overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left font-body min-w-[800px]">
            <thead>
              <tr className="bg-surface-variant/30 border-b border-surface-dim text-sm text-on-surface-variant font-label">
                <th className="font-medium p-4 pl-6">Devocional</th>
                <th className="font-medium p-4">Tipo</th>
                <th className="font-medium p-4">Status</th>
                <th className="font-medium p-4">Data Publicação</th>
                <th className="font-medium p-4 text-right">Visualizações</th>
                <th className="font-medium p-4 pr-6 text-right">Ação</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-surface-dim text-sm">
              {filteredDevotionals.length === 0 ? (
                <tr>
                  <td colSpan={6} className="p-8 text-center text-on-surface-variant">
                    <BookOpen className="w-8 h-8 mx-auto mb-2 opacity-30" />
                    <p className="font-label">Nenhum devocional encontrado</p>
                  </td>
                </tr>
              ) : (
                filteredDevotionals.map((item) => (
                  <tr key={item.id} className="hover:bg-surface-variant/10 transition-colors group">
                    <td className="p-4 pl-6">
                      <div className="flex items-center gap-4">
                        <img 
                          src={item.image} 
                          alt={item.title} 
                          className="w-12 h-12 rounded-lg object-cover border border-surface-dim bg-surface-variant/20"
                        />
                        <div>
                          <h4 className="font-semibold text-on-surface">{item.title}</h4>
                        </div>
                      </div>
                    </td>
                    <td className="p-4">
                      <span className="inline-flex items-center gap-1.5 text-on-surface-variant font-label text-sm">
                        <BookOpen className="w-3.5 h-3.5" />
                        {item.type}
                      </span>
                    </td>
                    <td className="p-4">
                      {getStatusBadge(item.status)}
                    </td>
                    <td className="p-4 text-on-surface-variant">
                      {item.publishedDate}
                    </td>
                    <td className="p-4 text-right">
                      <span className="inline-flex items-center gap-1.5 text-on-surface-variant font-medium">
                        <Eye className="w-3.5 h-3.5" />
                        {item.views.toLocaleString('pt-BR')}
                      </span>
                    </td>
                    <td className="p-4 pr-6 text-right">
                      <div className="flex items-center justify-end gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                        {item.status === 'draft' && (
                          <button
                            type="button"
                            onClick={() => handlePublish(item.id)}
                            className="cursor-pointer px-3 py-1.5 bg-emerald-100 text-emerald-700 hover:bg-emerald-200 rounded-md text-xs font-label transition-colors font-medium"
                          >
                            Publicar
                          </button>
                        )}
                        <button
                          type="button"
                          onClick={() => alert(`Editar: ${item.title}`)}
                          className="cursor-pointer p-2 text-on-surface-variant hover:text-earth transition-colors rounded-lg hover:bg-surface-dim/30"
                          title="Editar"
                        >
                          <Edit className="w-4 h-4" />
                        </button>
                        {deleteConfirm === item.id ? (
                          <div className="flex items-center gap-1">
                            <button type="button" onClick={() => handleDelete(item.id)} className="cursor-pointer p-2 text-error hover:bg-error/10 rounded-lg transition-colors" title="Confirmar">
                              <Check className="w-4 h-4" />
                            </button>
                            <button type="button" onClick={() => setDeleteConfirm(null)} className="cursor-pointer p-2 text-on-surface-variant hover:bg-surface-dim/30 rounded-lg transition-colors" title="Cancelar">
                              <X className="w-4 h-4" />
                            </button>
                          </div>
                        ) : (
                          <button
                            type="button"
                            onClick={() => setDeleteConfirm(item.id)}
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
        <div className="p-4 border-t border-surface-dim flex items-center justify-between text-sm text-on-surface-variant font-label">
          <span>Mostrando {filteredDevotionals.length} de {devotionals.length} devocionais</span>
        </div>
      </div>

      {/* New Devotional Modal */}
      {showNewModal && (
        <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4" onClick={() => setShowNewModal(false)}>
          <div className="bg-surface rounded-2xl shadow-xl max-w-lg w-full p-6" onClick={(e) => e.stopPropagation()}>
            <div className="flex justify-between items-center mb-6">
              <h3 className="text-xl font-display font-semibold text-on-surface">Novo Devocional</h3>
              <button type="button" onClick={() => setShowNewModal(false)} className="cursor-pointer text-on-surface-variant hover:text-on-surface">
                <X className="w-5 h-5" />
              </button>
            </div>
            <form onSubmit={(e) => {
              e.preventDefault();
              const formData = new FormData(e.currentTarget);
              const newItem: Devotional = {
                id: Date.now(),
                title: formData.get('title') as string,
                type: formData.get('type') as string,
                status: 'draft',
                publishedDate: '-',
                views: 0,
                image: 'https://images.unsplash.com/photo-1507692049790-de58290a4334?auto=format&fit=crop&w=100&q=80',
              };
              setDevotionals(prev => [newItem, ...prev]);
              setShowNewModal(false);
            }}>
              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-label text-on-surface-variant mb-1.5">Título *</label>
                  <input name="title" type="text" required className="w-full px-4 py-2 bg-parchment border border-surface-dim rounded-lg text-sm focus:outline-none focus:border-gold" placeholder="Ex: Novena de São Bento" />
                </div>
                <div>
                  <label className="block text-sm font-label text-on-surface-variant mb-1.5">Tipo *</label>
                  <select name="type" required className="w-full px-4 py-2 bg-parchment border border-surface-dim rounded-lg text-sm focus:outline-none focus:border-gold">
                    <option value="">Selecione</option>
                    <option value="Novena">Novena</option>
                    <option value="Jornada">Jornada</option>
                    <option value="Oração">Oração</option>
                    <option value="Devoção">Devoção</option>
                    <option value="Meditação">Meditação</option>
                  </select>
                </div>
              </div>
              <div className="flex justify-end gap-3 mt-6">
                <button type="button" onClick={() => setShowNewModal(false)} className="cursor-pointer px-4 py-2 border border-surface-dim rounded-lg text-sm font-label hover:bg-surface-variant/30 transition-colors">
                  Cancelar
                </button>
                <button type="submit" className="cursor-pointer px-6 py-2 bg-earth text-white rounded-lg text-sm font-label hover:bg-earth/90 transition-colors shadow-md">
                  Criar Devocional
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
