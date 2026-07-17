import { useState, useMemo } from 'react';
import { Search, Filter, Heart, MessageCircle, MoreVertical, Trash2, CheckCircle2, AlertCircle, Check, X, Clock } from 'lucide-react';
import { cn } from '../lib/utils';

interface Post {
  id: number;
  author: string;
  avatar: string;
  type: string;
  content: string;
  date: string;
  likes: number;
  comments: number;
  status: string;
}

export function CommunityView() {
  const [posts, setPosts] = useState<Post[]>([
    {
      id: 1,
      author: 'Maria Aparecida',
      avatar: 'https://api.dicebear.com/7.x/notionists/svg?seed=Maria&backgroundColor=f8f9fa',
      type: 'prayer',
      content: 'Peço orações pela saúde do meu marido que fará uma cirurgia amanhã. Que São Bento o proteja.',
      date: 'Hoje, 10:45',
      likes: 24,
      comments: 12,
      status: 'approved'
    },
    {
      id: 2,
      author: 'José da Silva',
      avatar: 'https://api.dicebear.com/7.x/notionists/svg?seed=Jose&backgroundColor=f8f9fa',
      type: 'testimony',
      content: 'Gostaria de agradecer pelas graças alcançadas após a novena. Minha família foi muito abençoada.',
      date: 'Hoje, 08:30',
      likes: 56,
      comments: 8,
      status: 'approved'
    },
    {
      id: 3,
      author: 'Ana Clara',
      avatar: 'https://api.dicebear.com/7.x/notionists/svg?seed=Ana&backgroundColor=f8f9fa',
      type: 'comment',
      content: 'Amém! Estarei rezando por vocês.',
      date: 'Ontem, 20:15',
      likes: 3,
      comments: 0,
      status: 'pending'
    }
  ]);

  const [searchTerm, setSearchTerm] = useState('');
  const [activeFilter, setActiveFilter] = useState('Todos');
  const [deleteConfirm, setDeleteConfirm] = useState<number | null>(null);

  const stats = useMemo(() => {
    return {
      prayers: posts.filter(p => p.type === 'prayer').length,
      testimonies: posts.filter(p => p.type === 'testimony').length,
      pending: posts.filter(p => p.status === 'pending').length,
    };
  }, [posts]);

  const filteredPosts = useMemo(() => {
    return posts.filter(p => {
      const matchesSearch = searchTerm === '' ||
        p.content.toLowerCase().includes(searchTerm.toLowerCase()) ||
        p.author.toLowerCase().includes(searchTerm.toLowerCase());
      
      let matchesFilter = true;
      if (activeFilter === 'Aprovados') matchesFilter = p.status === 'approved';
      if (activeFilter === 'Pendentes') matchesFilter = p.status === 'pending';
      
      return matchesSearch && matchesFilter;
    });
  }, [posts, searchTerm, activeFilter]);

  const handleApprove = (id: number) => {
    setPosts(prev => prev.map(p => p.id === id ? { ...p, status: 'approved' } : p));
  };

  const handleDelete = (id: number) => {
    setPosts(prev => prev.filter(p => p.id !== id));
    setDeleteConfirm(null);
  };

  const getTypeBadge = (type: string) => {
    switch (type) {
      case 'prayer':
        return <span className="bg-terracotta/10 text-terracotta text-xs font-bold px-2 py-1 rounded-full font-label">Pedido de Oração</span>;
      case 'testimony':
        return <span className="bg-gold/10 text-earth text-xs font-bold px-2 py-1 rounded-full font-label">Testemunho</span>;
      case 'comment':
        return <span className="bg-surface-dim/50 text-on-surface-variant text-xs font-bold px-2 py-1 rounded-full font-label">Comentário</span>;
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
              placeholder="Buscar nas postagens..." 
              className="w-full pl-9 pr-4 py-2 bg-surface border border-surface-dim rounded-lg text-sm focus:outline-none focus:border-gold focus:ring-1 focus:ring-gold transition-shadow"
            />
            {searchTerm && (
              <button type="button" onClick={() => setSearchTerm('')} className="absolute right-3 top-1/2 -translate-y-1/2 text-on-surface-variant hover:text-on-surface">
                <X className="w-4 h-4" />
              </button>
            )}
          </div>
          <div className="flex items-center gap-1 bg-surface border border-surface-dim p-1 rounded-lg overflow-x-auto">
            {['Todos', 'Pendentes', 'Aprovados'].map((tab) => (
              <button
                key={tab}
                type="button"
                onClick={() => setActiveFilter(tab)}
                className={cn(
                  "cursor-pointer px-4 py-1.5 text-sm font-label rounded-md whitespace-nowrap transition-colors",
                  activeFilter === tab 
                    ? "bg-earth text-white shadow-sm" 
                    : "text-on-surface-variant hover:text-earth hover:bg-surface-dim/30"
                )}
              >
                {tab}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-8">
        <div className="bg-surface rounded-xl p-5 border border-surface-dim shadow-sm flex items-center justify-between">
          <div>
            <p className="text-on-surface-variant text-sm font-label mb-1">Pedidos de Oração</p>
            <h3 className="text-2xl font-display font-semibold text-terracotta">{stats.prayers}</h3>
          </div>
          <div className="w-10 h-10 rounded-full bg-terracotta/10 flex items-center justify-center text-terracotta">
            <Heart className="w-5 h-5" />
          </div>
        </div>
        <div className="bg-surface rounded-xl p-5 border border-surface-dim shadow-sm flex items-center justify-between">
          <div>
            <p className="text-on-surface-variant text-sm font-label mb-1">Testemunhos</p>
            <h3 className="text-2xl font-display font-semibold text-gold">{stats.testimonies}</h3>
          </div>
          <div className="w-10 h-10 rounded-full bg-gold/10 flex items-center justify-center text-earth">
            <CheckCircle2 className="w-5 h-5" />
          </div>
        </div>
        <div className="bg-surface rounded-xl p-5 border border-surface-dim shadow-sm flex items-center justify-between">
          <div>
            <p className="text-on-surface-variant text-sm font-label mb-1">Moderação Pendente</p>
            <h3 className="text-2xl font-display font-semibold text-orange-500">{stats.pending}</h3>
          </div>
          <div className="w-10 h-10 rounded-full bg-orange-100 flex items-center justify-center text-orange-600">
            <AlertCircle className="w-5 h-5" />
          </div>
        </div>
      </div>

      {/* Posts List */}
      <div className="space-y-4">
        {filteredPosts.length === 0 ? (
          <div className="text-center p-8 bg-surface rounded-xl border border-surface-dim">
            <MessageCircle className="w-8 h-8 text-on-surface-variant/50 mx-auto mb-2" />
            <p className="text-on-surface-variant font-label">Nenhum post encontrado</p>
          </div>
        ) : (
          filteredPosts.map((post) => (
            <div key={post.id} className="bg-surface rounded-xl border border-surface-dim shadow-sm p-5 flex flex-col sm:flex-row gap-5">
              <div className="shrink-0">
                <img src={post.avatar} alt={post.author} className="w-12 h-12 rounded-full border border-surface-dim bg-surface-variant/30" />
              </div>
              <div className="flex-1">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-2">
                  <div className="flex items-center gap-2">
                    <h4 className="font-semibold text-on-surface">{post.author}</h4>
                    <span className="text-xs text-on-surface-variant">{post.date}</span>
                  </div>
                  <div className="flex gap-2 items-center">
                    {post.status === 'pending' && (
                      <span className="flex items-center gap-1 text-xs font-bold text-orange-600 bg-orange-100 px-2 py-0.5 rounded-full"><Clock className="w-3 h-3"/> Aguardando</span>
                    )}
                    {getTypeBadge(post.type)}
                  </div>
                </div>
                <p className="text-on-surface text-sm mb-4">{post.content}</p>
                
                <div className="flex items-center justify-between mt-auto pt-4 border-t border-surface-dim/50">
                  <div className="flex items-center gap-4 text-sm text-on-surface-variant font-label">
                    <span className="flex items-center gap-1.5"><Heart className="w-4 h-4" /> {post.likes}</span>
                    <span className="flex items-center gap-1.5"><MessageCircle className="w-4 h-4" /> {post.comments}</span>
                  </div>
                  
                  <div className="flex items-center gap-2">
                    {post.status === 'pending' && (
                      <button
                        type="button"
                        onClick={() => handleApprove(post.id)}
                        className="cursor-pointer px-3 py-1.5 bg-emerald-100 text-emerald-700 hover:bg-emerald-200 rounded-md text-xs font-label transition-colors font-medium"
                      >
                        Aprovar
                      </button>
                    )}
                    {deleteConfirm === post.id ? (
                      <div className="flex items-center gap-1">
                        <button type="button" onClick={() => handleDelete(post.id)} className="cursor-pointer p-1.5 text-error hover:bg-error/10 rounded-md transition-colors" title="Confirmar">
                          <Check className="w-4 h-4" />
                        </button>
                        <button type="button" onClick={() => setDeleteConfirm(null)} className="cursor-pointer p-1.5 text-on-surface-variant hover:bg-surface-dim/30 rounded-md transition-colors" title="Cancelar">
                          <X className="w-4 h-4" />
                        </button>
                      </div>
                    ) : (
                      <button
                        type="button"
                        onClick={() => setDeleteConfirm(post.id)}
                        className="cursor-pointer p-1.5 text-on-surface-variant hover:text-error transition-colors rounded-md hover:bg-error/10"
                        title="Excluir"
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
    </div>
  );
}
