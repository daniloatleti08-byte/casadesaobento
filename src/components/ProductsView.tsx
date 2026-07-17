import React, { useState, useMemo, useEffect } from 'react';
import { supabase } from '../lib/supabase';
import { 
  Search, 
  Filter, 
  Plus, 
  Edit, 
  Trash2,
  Package,
  Eye,
  Download,
  X,
  Check,
  Loader2
} from 'lucide-react';
import { cn } from '../lib/utils';

interface Product {
  id: string;
  name: string;
  category: string;
  stock: number;
  price: number;
  status: string;
  sales: number;
  image: string;
  type: string;
}

export function ProductsView() {
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null);
  const [showCategoryFilter, setShowCategoryFilter] = useState(false);
  const [selectedProducts, setSelectedProducts] = useState<string[]>([]);
  const [showNewProductModal, setShowNewProductModal] = useState(false);
  const [deleteConfirm, setDeleteConfirm] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);

  useEffect(() => {
    fetchProducts();
  }, []);

  const fetchProducts = async () => {
    setLoading(true);
    const { data, error } = await supabase
      .from('produtos')
      .select('*')
      .neq('status', 'inativo') // Esconde os deletados/arquivados
      .order('nome');

    if (error) {
      console.error('Erro ao buscar produtos:', error);
    } else if (data) {
      const mapped = data.map((p: any) => ({
        id: p.id,
        name: p.nome,
        category: p.categoria || 'Outros',
        stock: p.estoque || 0,
        price: Number(p.preco),
        status: p.estoque > 15 ? 'active' : p.estoque > 0 ? 'low_stock' : 'out_of_stock',
        sales: 0, // TODO: Puxar total de vendas de pedido_itens no futuro
        image: p.arquivo_url || 'https://images.unsplash.com/photo-1542281286-9e0a16bb7366?auto=format&fit=crop&w=100&q=80',
        type: p.tipo
      }));
      setProducts(mapped);
    }
    setLoading(false);
  };

  const categories = useMemo(() => 
    [...new Set(products.map(p => p.category))], [products]
  );

  const filteredProducts = useMemo(() => {
    return products.filter(p => {
      const matchesSearch = searchTerm === '' || 
        p.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        p.id.toLowerCase().includes(searchTerm.toLowerCase());
      const matchesCategory = !selectedCategory || p.category === selectedCategory;
      return matchesSearch && matchesCategory;
    });
  }, [products, searchTerm, selectedCategory]);

  const toggleSelectAll = () => {
    if (selectedProducts.length === filteredProducts.length) {
      setSelectedProducts([]);
    } else {
      setSelectedProducts(filteredProducts.map(p => p.id));
    }
  };

  const toggleSelect = (id: string) => {
    setSelectedProducts(prev =>
      prev.includes(id) ? prev.filter(x => x !== id) : [...prev, id]
    );
  };

  const handleDelete = async (id: string) => {
    // Soft delete: muda status para inativo para não quebrar relatórios
    const { error } = await supabase
      .from('produtos')
      .update({ status: 'inativo' })
      .eq('id', id);

    if (error) {
      alert('Erro ao excluir produto.');
      console.error(error);
      return;
    }

    setProducts(prev => prev.filter(p => p.id !== id));
    setDeleteConfirm(null);
    setSelectedProducts(prev => prev.filter(x => x !== id));
  };

  const handleExport = () => {
    const csv = [
      'ID,Nome,Categoria,Estoque,Preço,Vendas',
      ...products.map(p => `${p.id},"${p.name}",${p.category},${p.stock},${p.price},${p.sales}`)
    ].join('\n');
    const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'produtos.csv';
    a.click();
    URL.revokeObjectURL(url);
  };

  const handleCreateProduct = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setIsSubmitting(true);
    
    const formData = new FormData(e.currentTarget);
    const tipo = formData.get('type') as string;
    const nome = formData.get('name') as string;
    const categoria = formData.get('category') as string;
    const estoque = Number(formData.get('stock'));
    const preco = Number(formData.get('price'));

    const { error } = await supabase.from('produtos').insert([{
      nome,
      tipo,
      categoria,
      estoque,
      preco,
      status: 'ativo'
    }]);

    setIsSubmitting(false);

    if (error) {
      alert('Erro ao criar produto: ' + error.message);
    } else {
      setShowNewProductModal(false);
      fetchProducts(); // Recarrega a lista real do banco
    }
  };

  const getStockBadge = (status: string, stock: number) => {
    switch (status) {
      case 'active':
        return (
          <span className="flex items-center gap-1.5 text-emerald-600 text-sm font-medium">
            <span className="w-2 h-2 rounded-full bg-emerald-500"></span>
            Em estoque ({stock})
          </span>
        );
      case 'low_stock':
        return (
          <span className="flex items-center gap-1.5 text-orange-600 text-sm font-medium">
            <span className="w-2 h-2 rounded-full bg-orange-500"></span>
            Baixo estoque ({stock})
          </span>
        );
      case 'out_of_stock':
        return (
          <span className="flex items-center gap-1.5 text-red-600 text-sm font-medium">
            <span className="w-2 h-2 rounded-full bg-red-500"></span>
            Sem estoque
          </span>
        );
      default:
        return null;
    }
  };

  const totalProducts = products.length;
  const lowStock = products.filter(p => p.status === 'low_stock').length;
  const outOfStock = products.filter(p => p.status === 'out_of_stock').length;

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
              placeholder="Buscar produto, ID..." 
              className="w-full pl-9 pr-4 py-2 bg-surface border border-surface-dim rounded-lg text-sm focus:outline-none focus:border-gold focus:ring-1 focus:ring-gold transition-shadow placeholder:text-on-surface-variant/70"
            />
            {searchTerm && (
              <button
                type="button"
                onClick={() => setSearchTerm('')}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-on-surface-variant hover:text-on-surface"
              >
                <X className="w-4 h-4" />
              </button>
            )}
          </div>
          
          <div className="relative">
            <button
              type="button"
              onClick={() => setShowCategoryFilter(!showCategoryFilter)}
              className={cn(
                "cursor-pointer flex items-center justify-center gap-2 bg-surface border text-on-surface text-sm font-label py-2 px-4 rounded-lg shadow-sm hover:bg-surface-variant/50 transition-colors shrink-0",
                selectedCategory ? "border-gold text-earth" : "border-surface-dim"
              )}
            >
              <Filter className="w-4 h-4" />
              <span>{selectedCategory || 'Categorias'}</span>
              {selectedCategory && (
                <button
                  type="button"
                  onClick={(e) => { e.stopPropagation(); setSelectedCategory(null); }}
                  className="ml-1 text-on-surface-variant hover:text-error"
                >
                  <X className="w-3 h-3" />
                </button>
              )}
            </button>
            {showCategoryFilter && (
              <div className="absolute top-full mt-2 left-0 bg-surface border border-surface-dim rounded-lg shadow-lg z-50 min-w-[180px] overflow-hidden">
                <button
                  type="button"
                  onClick={() => { setSelectedCategory(null); setShowCategoryFilter(false); }}
                  className={cn(
                    "cursor-pointer w-full text-left px-4 py-2.5 text-sm font-label hover:bg-surface-variant/30 transition-colors",
                    !selectedCategory && "text-earth font-bold"
                  )}
                >
                  Todas
                </button>
                {categories.map(cat => (
                  <button
                    key={cat}
                    type="button"
                    onClick={() => { setSelectedCategory(cat); setShowCategoryFilter(false); }}
                    className={cn(
                      "cursor-pointer w-full text-left px-4 py-2.5 text-sm font-label hover:bg-surface-variant/30 transition-colors",
                      selectedCategory === cat && "text-earth font-bold"
                    )}
                  >
                    {cat}
                  </button>
                ))}
              </div>
            )}
          </div>
        </div>
        
        <div className="flex items-center gap-3 w-full sm:w-auto">
          <button
            type="button"
            onClick={handleExport}
            className="cursor-pointer flex items-center justify-center gap-2 bg-surface border border-surface-dim text-on-surface text-sm font-label py-2 px-4 rounded-lg shadow-sm hover:bg-surface-variant/50 transition-colors w-full sm:w-auto shrink-0"
          >
            <Download className="w-4 h-4" />
            <span className="hidden sm:inline">Exportar</span>
          </button>
          <button
            type="button"
            onClick={() => setShowNewProductModal(true)}
            className="cursor-pointer flex items-center justify-center gap-2 bg-earth text-white text-sm font-label py-2 px-5 rounded-lg shadow-md hover:bg-earth/90 transition-colors w-full sm:w-auto shrink-0"
          >
            <Plus className="w-4 h-4" />
            <span>Novo Produto</span>
          </button>
        </div>
      </div>

      {/* Metrics Row */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-8">
        <div className="bg-surface rounded-xl p-5 border border-surface-dim shadow-sm">
          <p className="text-on-surface-variant text-sm font-label mb-1">Total de Produtos</p>
          <h3 className="text-2xl font-display font-semibold text-on-surface">{totalProducts}</h3>
        </div>
        <div className="bg-surface rounded-xl p-5 border border-surface-dim shadow-sm">
          <p className="text-on-surface-variant text-sm font-label mb-1">Categorias</p>
          <h3 className="text-2xl font-display font-semibold text-on-surface">{categories.length}</h3>
        </div>
        <div className="bg-surface rounded-xl p-5 border border-surface-dim shadow-sm">
          <p className="text-on-surface-variant text-sm font-label mb-1">Baixo Estoque</p>
          <h3 className="text-2xl font-display font-semibold text-orange-600">{lowStock}</h3>
        </div>
        <div className="bg-surface rounded-xl p-5 border border-surface-dim shadow-sm">
          <p className="text-on-surface-variant text-sm font-label mb-1">Sem Estoque</p>
          <h3 className="text-2xl font-display font-semibold text-red-600">{outOfStock}</h3>
        </div>
      </div>

      {/* Products List */}
      <div className="bg-surface rounded-xl border border-surface-dim shadow-sm overflow-hidden">
        <div className="overflow-x-auto">
          {loading ? (
             <div className="flex flex-col items-center justify-center p-12 text-on-surface-variant">
               <Loader2 className="w-8 h-8 animate-spin mb-4 text-earth" />
               <p>Carregando produtos...</p>
             </div>
          ) : (
          <table className="w-full text-left font-body min-w-[900px]">
            <thead>
              <tr className="bg-surface-variant/30 border-b border-surface-dim text-sm text-on-surface-variant font-label">
                <th className="w-10 p-4 pl-6">
                  <input
                    type="checkbox"
                    checked={selectedProducts.length === filteredProducts.length && filteredProducts.length > 0}
                    onChange={toggleSelectAll}
                    className="rounded border-surface-dim text-earth focus:ring-gold cursor-pointer"
                  />
                </th>
                <th className="font-medium p-4">Produto</th>
                <th className="font-medium p-4">Status / Estoque</th>
                <th className="font-medium p-4 text-right">Preço</th>
                <th className="font-medium p-4 text-right">Vendas</th>
                <th className="font-medium p-4 pr-6 text-right">Ação</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-surface-dim text-sm">
              {filteredProducts.length === 0 ? (
                <tr>
                  <td colSpan={6} className="p-8 text-center text-on-surface-variant">
                    <Package className="w-8 h-8 mx-auto mb-2 opacity-30" />
                    <p className="font-label">Nenhum produto encontrado</p>
                    <p className="text-xs mt-1">Tente ajustar os filtros ou criar um novo.</p>
                  </td>
                </tr>
              ) : (
                filteredProducts.map((item) => (
                  <tr key={item.id} className="hover:bg-surface-variant/10 transition-colors group">
                    <td className="p-4 pl-6">
                      <input
                        type="checkbox"
                        checked={selectedProducts.includes(item.id)}
                        onChange={() => toggleSelect(item.id)}
                        className="rounded border-surface-dim text-earth focus:ring-gold cursor-pointer"
                      />
                    </td>
                    <td className="p-4">
                      <div className="flex items-center gap-4">
                        <img 
                          src={item.image} 
                          alt={item.name} 
                          className="w-12 h-12 rounded-lg object-cover border border-surface-dim bg-surface-variant/20"
                        />
                        <div>
                          <h4 className="font-semibold text-on-surface">{item.name}</h4>
                          <div className="flex items-center gap-2 mt-1">
                            <span className="text-xs text-on-surface-variant font-mono" title={item.id}>{item.id.substring(0, 8)}...</span>
                            <span className="text-xs text-on-surface-variant">•</span>
                            <span className="text-xs bg-surface-dim px-2 py-0.5 rounded-md text-on-surface-variant font-label">{item.category}</span>
                            <span className="text-xs bg-surface-dim px-2 py-0.5 rounded-md text-on-surface-variant font-label">{item.type}</span>
                          </div>
                        </div>
                      </div>
                    </td>
                    <td className="p-4">
                      {getStockBadge(item.status, item.stock)}
                    </td>
                    <td className="p-4 text-right">
                      <span className="font-medium text-on-surface">
                        R$ {item.price.toLocaleString('pt-BR', { minimumFractionDigits: 2 })}
                      </span>
                    </td>
                    <td className="p-4 text-right text-on-surface-variant">
                      {item.sales.toLocaleString('pt-BR')} un.
                    </td>
                    <td className="p-4 pr-6 text-right">
                      <div className="flex items-center justify-end gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                        <button
                          type="button"
                          onClick={() => alert(`Visualizar produto: ${item.name}`)}
                          className="cursor-pointer p-2 text-on-surface-variant hover:text-earth transition-colors rounded-lg hover:bg-surface-dim/30"
                          title="Ver na loja"
                        >
                          <Eye className="w-4 h-4" />
                        </button>
                        <button
                          type="button"
                          onClick={() => alert(`Editar produto (Futuro): ${item.name}`)}
                          className="cursor-pointer p-2 text-on-surface-variant hover:text-earth transition-colors rounded-lg hover:bg-surface-dim/30"
                          title="Editar"
                        >
                          <Edit className="w-4 h-4" />
                        </button>
                        <button
                          type="button"
                          onClick={() => setDeleteConfirm(item.id)}
                          className="cursor-pointer p-2 text-on-surface-variant hover:text-error transition-colors rounded-lg hover:bg-error/10"
                          title="Excluir"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                      {/* Delete confirmation */}
                      {deleteConfirm === item.id && (
                        <div className="flex items-center justify-end gap-2 mt-2">
                          <span className="text-xs text-error font-label">Inativar?</span>
                          <button
                            type="button"
                            onClick={() => handleDelete(item.id)}
                            className="cursor-pointer p-1.5 text-error hover:bg-error/10 rounded-md transition-colors"
                          >
                            <Check className="w-4 h-4" />
                          </button>
                          <button
                            type="button"
                            onClick={() => setDeleteConfirm(null)}
                            className="cursor-pointer p-1.5 text-on-surface-variant hover:bg-surface-dim/30 rounded-md transition-colors"
                          >
                            <X className="w-4 h-4" />
                          </button>
                        </div>
                      )}
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
          )}
        </div>
        <div className="p-4 border-t border-surface-dim flex items-center justify-between text-sm text-on-surface-variant font-label">
          <span>
            {selectedProducts.length > 0 
              ? `${selectedProducts.length} selecionado(s) de ${filteredProducts.length}`
              : `Mostrando ${filteredProducts.length} de ${totalProducts} produtos`
            }
          </span>
          <div className="flex items-center gap-2">
            {selectedProducts.length > 0 && (
              <button
                type="button"
                onClick={async () => {
                  if (window.confirm(`Excluir (inativar) ${selectedProducts.length} produto(s)?`)) {
                    for (const id of selectedProducts) {
                       await supabase.from('produtos').update({ status: 'inativo' }).eq('id', id);
                    }
                    fetchProducts();
                    setSelectedProducts([]);
                  }
                }}
                className="cursor-pointer px-3 py-1.5 border border-error/30 text-error rounded-md hover:bg-error/10 transition-colors mr-2"
              >
                Excluir selecionados
              </button>
            )}
          </div>
        </div>
      </div>

      {/* New Product Modal */}
      {showNewProductModal && (
        <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4" onClick={() => setShowNewProductModal(false)}>
          <div className="bg-surface rounded-2xl shadow-xl max-w-lg w-full p-6" onClick={(e) => e.stopPropagation()}>
            <div className="flex justify-between items-center mb-6">
              <h3 className="text-xl font-display font-semibold text-on-surface">Novo Produto</h3>
              <button type="button" onClick={() => setShowNewProductModal(false)} className="cursor-pointer text-on-surface-variant hover:text-on-surface">
                <X className="w-5 h-5" />
              </button>
            </div>
            <form onSubmit={handleCreateProduct}>
              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-label text-on-surface-variant mb-1.5">Nome do Produto *</label>
                  <input name="name" type="text" required className="w-full px-4 py-2 bg-parchment border border-surface-dim rounded-lg text-sm focus:outline-none focus:border-gold" placeholder="Ex: Bíblia Sagrada Luxo" />
                </div>
                
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-label text-on-surface-variant mb-1.5">Tipo *</label>
                    <select name="type" required className="w-full px-4 py-2 bg-parchment border border-surface-dim rounded-lg text-sm focus:outline-none focus:border-gold">
                      <option value="digital">Digital</option>
                      <option value="fisico">Físico</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-sm font-label text-on-surface-variant mb-1.5">Categoria *</label>
                    <input name="category" type="text" required className="w-full px-4 py-2 bg-parchment border border-surface-dim rounded-lg text-sm focus:outline-none focus:border-gold" placeholder="Ex: Livros" />
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-label text-on-surface-variant mb-1.5">Estoque * (0 se Digital)</label>
                    <input name="stock" type="number" min="0" required defaultValue="0" className="w-full px-4 py-2 bg-parchment border border-surface-dim rounded-lg text-sm focus:outline-none focus:border-gold" />
                  </div>
                  <div>
                    <label className="block text-sm font-label text-on-surface-variant mb-1.5">Preço (R$) *</label>
                    <input name="price" type="number" min="0" step="0.01" required className="w-full px-4 py-2 bg-parchment border border-surface-dim rounded-lg text-sm focus:outline-none focus:border-gold" placeholder="0.00" />
                  </div>
                </div>
              </div>
              <div className="flex justify-end gap-3 mt-6">
                <button type="button" onClick={() => setShowNewProductModal(false)} className="cursor-pointer px-4 py-2 border border-surface-dim rounded-lg text-sm font-label hover:bg-surface-variant/30 transition-colors">
                  Cancelar
                </button>
                <button disabled={isSubmitting} type="submit" className="flex items-center gap-2 cursor-pointer px-6 py-2 bg-earth text-white rounded-lg text-sm font-label hover:bg-earth/90 transition-colors shadow-md disabled:opacity-70">
                  {isSubmitting ? <Loader2 className="w-4 h-4 animate-spin" /> : null}
                  Criar Produto
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
