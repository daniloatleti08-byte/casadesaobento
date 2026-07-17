import { useState, useMemo } from 'react';
import { Search, Filter, Download, MoreVertical, Shield, UserX, UserCheck, Mail, X, Check } from 'lucide-react';
import { cn } from '../lib/utils';

export function UsersView() {
  const [users, setUsers] = useState([
    { id: 1, name: 'Lucas Gabriel', email: 'lucas.gabriel@email.com', role: 'user', status: 'active', joined: '12 Mai 2025' },
    { id: 2, name: 'Mariana Costa', email: 'mariana.costa@email.com', role: 'vip', status: 'active', joined: '10 Mai 2025' },
    { id: 3, name: 'Fernando Silva', email: 'fernando.s@email.com', role: 'admin', status: 'active', joined: '01 Jan 2024' },
    { id: 4, name: 'Camila Rodrigues', email: 'camila.r@email.com', role: 'user', status: 'inactive', joined: '05 Abr 2025' },
    { id: 5, name: 'Roberto Alves', email: 'roberto.alves@email.com', role: 'vip', status: 'active', joined: '15 Mar 2025' },
  ]);

  const [searchTerm, setSearchTerm] = useState('');
  const [selectedRole, setSelectedRole] = useState<string | null>(null);
  const [showRoleFilter, setShowRoleFilter] = useState(false);
  const [deleteConfirm, setDeleteConfirm] = useState<number | null>(null);

  const roles = [
    { value: 'admin', label: 'Admin' },
    { value: 'vip', label: 'VIP' },
    { value: 'user', label: 'Comum' }
  ];

  const filteredUsers = useMemo(() => {
    return users.filter(u => {
      const matchesSearch = searchTerm === '' || 
        u.name.toLowerCase().includes(searchTerm.toLowerCase()) || 
        u.email.toLowerCase().includes(searchTerm.toLowerCase());
      const matchesRole = !selectedRole || u.role === selectedRole;
      return matchesSearch && matchesRole;
    });
  }, [users, searchTerm, selectedRole]);

  const handleExport = () => {
    const csv = [
      'ID,Nome,Email,Role,Status,Data de Cadastro',
      ...filteredUsers.map(u => `${u.id},"${u.name}",${u.email},${u.role},${u.status},"${u.joined}"`)
    ].join('\n');
    const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'usuarios.csv';
    a.click();
    URL.revokeObjectURL(url);
  };

  const handleDelete = (id: number) => {
    setUsers(prev => prev.filter(u => u.id !== id));
    setDeleteConfirm(null);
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
              onChange={(e) => setSearchTerm(e.target.value)}
              placeholder="Buscar usuário por nome, email..." 
              className="w-full pl-9 pr-4 py-2 bg-surface border border-surface-dim rounded-lg text-sm focus:outline-none focus:border-gold focus:ring-1 transition-shadow" 
            />
            {searchTerm && (
              <button type="button" onClick={() => setSearchTerm('')} className="absolute right-3 top-1/2 -translate-y-1/2 text-on-surface-variant hover:text-on-surface">
                <X className="w-4 h-4" />
              </button>
            )}
          </div>
          <div className="relative">
            <button
              type="button"
              onClick={() => setShowRoleFilter(!showRoleFilter)}
              className={cn(
                "cursor-pointer flex items-center justify-center gap-2 bg-surface border text-on-surface text-sm font-label py-2 px-4 rounded-lg shadow-sm hover:bg-surface-variant/50 transition-colors shrink-0",
                selectedRole ? "border-gold text-earth" : "border-surface-dim"
              )}
            >
              <Filter className="w-4 h-4" />
              <span>{selectedRole ? roles.find(r => r.value === selectedRole)?.label : 'Filtros'}</span>
              {selectedRole && (
                <button
                  type="button"
                  onClick={(e) => { e.stopPropagation(); setSelectedRole(null); }}
                  className="ml-1 text-on-surface-variant hover:text-error"
                >
                  <X className="w-3 h-3" />
                </button>
              )}
            </button>
            {showRoleFilter && (
              <div className="absolute top-full mt-2 left-0 bg-surface border border-surface-dim rounded-lg shadow-lg z-50 min-w-[150px] overflow-hidden">
                <button
                  type="button"
                  onClick={() => { setSelectedRole(null); setShowRoleFilter(false); }}
                  className={cn("cursor-pointer w-full text-left px-4 py-2.5 text-sm font-label hover:bg-surface-variant/30", !selectedRole && "text-earth font-bold")}
                >
                  Todos
                </button>
                {roles.map(r => (
                  <button
                    key={r.value}
                    type="button"
                    onClick={() => { setSelectedRole(r.value); setShowRoleFilter(false); }}
                    className={cn("cursor-pointer w-full text-left px-4 py-2.5 text-sm font-label hover:bg-surface-variant/30", selectedRole === r.value && "text-earth font-bold")}
                  >
                    {r.label}
                  </button>
                ))}
              </div>
            )}
          </div>
        </div>
        <button
          type="button"
          onClick={handleExport}
          className="cursor-pointer flex items-center justify-center gap-2 bg-earth text-white text-sm font-label py-2 px-5 rounded-lg shadow-md hover:bg-earth/90 transition-colors w-full sm:w-auto shrink-0"
        >
          <Download className="w-4 h-4" />
          <span>Exportar</span>
        </button>
      </div>

      <div className="bg-surface rounded-xl border border-surface-dim shadow-sm overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left font-body min-w-[800px]">
            <thead>
              <tr className="bg-surface-variant/30 border-b border-surface-dim text-sm text-on-surface-variant font-label">
                <th className="font-medium p-4 pl-6">Usuário</th>
                <th className="font-medium p-4">Status</th>
                <th className="font-medium p-4">Tipo</th>
                <th className="font-medium p-4">Cadastro</th>
                <th className="font-medium p-4 pr-6 text-right">Ação</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-surface-dim text-sm">
              {filteredUsers.length === 0 ? (
                <tr>
                  <td colSpan={5} className="p-8 text-center text-on-surface-variant">
                    <UserX className="w-8 h-8 mx-auto mb-2 opacity-30" />
                    <p className="font-label">Nenhum usuário encontrado</p>
                  </td>
                </tr>
              ) : (
                filteredUsers.map((user) => (
                  <tr key={user.id} className="hover:bg-surface-variant/10 transition-colors group">
                    <td className="p-4 pl-6">
                      <div className="flex items-center gap-3">
                        <div className="w-10 h-10 rounded-full bg-surface-variant/50 flex items-center justify-center text-earth font-display font-bold">
                          {user.name.charAt(0)}
                        </div>
                        <div>
                          <div className="font-medium text-on-surface">{user.name}</div>
                          <div className="text-xs text-on-surface-variant">{user.email}</div>
                        </div>
                      </div>
                    </td>
                    <td className="p-4">
                      {user.status === 'active' 
                        ? <span className="inline-flex items-center gap-1 text-emerald-700 bg-emerald-100 px-2 py-0.5 rounded-full text-xs font-bold font-label"><UserCheck className="w-3 h-3" /> Ativo</span>
                        : <span className="inline-flex items-center gap-1 text-red-700 bg-red-100 px-2 py-0.5 rounded-full text-xs font-bold font-label"><UserX className="w-3 h-3" /> Inativo</span>
                      }
                    </td>
                    <td className="p-4">
                      {user.role === 'vip' && <span className="text-gold font-bold text-xs uppercase tracking-wider font-label bg-gold/10 px-2 py-1 rounded-md border border-gold/20">VIP</span>}
                      {user.role === 'admin' && <span className="text-earth font-bold text-xs uppercase tracking-wider font-label bg-earth/10 px-2 py-1 rounded-md border border-earth/20">Admin</span>}
                      {user.role === 'user' && <span className="text-on-surface-variant font-bold text-xs uppercase tracking-wider font-label bg-surface-dim px-2 py-1 rounded-md">Comum</span>}
                    </td>
                    <td className="p-4 text-on-surface-variant">{user.joined}</td>
                    <td className="p-4 pr-6 text-right">
                      <div className="flex items-center justify-end gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                        <button
                          type="button"
                          onClick={() => window.open(`mailto:${user.email}`)}
                          className="cursor-pointer p-2 text-on-surface-variant hover:text-earth transition-colors rounded-lg hover:bg-surface-dim/30"
                          title="Enviar Email"
                        >
                          <Mail className="w-4 h-4" />
                        </button>
                        {deleteConfirm === user.id ? (
                          <div className="flex items-center gap-1">
                            <button type="button" onClick={() => handleDelete(user.id)} className="cursor-pointer p-1.5 text-error hover:bg-error/10 rounded-md transition-colors" title="Confirmar">
                              <Check className="w-4 h-4" />
                            </button>
                            <button type="button" onClick={() => setDeleteConfirm(null)} className="cursor-pointer p-1.5 text-on-surface-variant hover:bg-surface-dim/30 rounded-md transition-colors" title="Cancelar">
                              <X className="w-4 h-4" />
                            </button>
                          </div>
                        ) : (
                          <button
                            type="button"
                            onClick={() => setDeleteConfirm(user.id)}
                            className="cursor-pointer p-2 text-on-surface-variant hover:text-error transition-colors rounded-lg hover:bg-error/10"
                            title="Desativar Usuário"
                          >
                            <UserX className="w-4 h-4" />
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
          <span>Mostrando {filteredUsers.length} de {users.length} usuários</span>
        </div>
      </div>
    </div>
  );
}
