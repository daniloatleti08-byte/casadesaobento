import { 
  LayoutDashboard, 
  Package, 
  ShoppingCart, 
  BookOpen, 
  Users, 
  User, 
  Award, 
  Image as ImageIcon, 
  Tag, 
  BarChart2, 
  Code, 
  Settings,
  LogOut,
  X
} from 'lucide-react';
import { cn } from '../lib/utils';

interface SidebarProps {
  activeView: string;
  onViewChange: (view: string) => void;
  mobileOpen?: boolean;
  onCloseMobile?: () => void;
  onLogout?: () => void;
}

export function Sidebar({ activeView, onViewChange, mobileOpen, onCloseMobile, onLogout }: SidebarProps) {
  const navItems = [
    { id: 'dashboard', icon: LayoutDashboard, label: 'Dashboard' },
    { id: 'products', icon: Package, label: 'Produtos' },
    { id: 'orders', icon: ShoppingCart, label: 'Pedidos', badge: 24 },
    { id: 'devotionals', icon: BookOpen, label: 'Devocionais' },
    { id: 'community', icon: Users, label: 'Comunidade' },
    { id: 'users', icon: User, label: 'Usuários' },
    { id: 'vip', icon: Award, label: 'Assinaturas VIP' },
    { id: 'banners', icon: ImageIcon, label: 'Banners' },
    { id: 'coupons', icon: Tag, label: 'Cupons' },
    { id: 'reports', icon: BarChart2, label: 'Relatórios' },
    { id: 'pixels', icon: Code, label: 'Pixel e Integrações' },
    { id: 'settings', icon: Settings, label: 'Configurações' },
  ];

  const handleLogout = () => {
    if (window.confirm('Tem certeza que deseja sair do painel?')) {
      // In a real app, this would call an auth logout function
      window.location.reload();
    }
  };

  return (
    <aside className={cn(
      "w-[260px] bg-earth text-[#FDFBF7] flex flex-col flex-shrink-0 h-full relative z-40 shadow-xl overflow-y-auto transition-transform duration-300",
      // Desktop: always visible
      "hidden md:flex",
      // Mobile: show/hide via transform
      mobileOpen && "!flex fixed inset-y-0 left-0"
    )}>
      {/* Logo area */}
      <div className="flex items-center gap-3 p-6 pb-8 border-b border-white/10">
        <div className="w-12 h-12 bg-white/5 rounded-full flex items-center justify-center border border-gold/30">
          <BookOpen className="text-gold w-6 h-6" />
        </div>
        <div className="flex-1">
          <h1 className="font-display text-lg leading-tight text-white tracking-wide">
            CASA DE<br />SÃO BENTO
          </h1>
          <p className="text-[10px] text-gold tracking-[0.2em] mt-1 uppercase font-label">Admin</p>
        </div>
        {/* Mobile close button */}
        {mobileOpen && (
          <button
            onClick={onCloseMobile}
            className="md:hidden text-white/70 hover:text-white transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        )}
      </div>

      {/* Navigation */}
      <nav className="flex-1 px-4 py-6 space-y-1">
        {navItems.map((item) => (
          <button
            key={item.label}
            type="button"
            onClick={() => onViewChange(item.id)}
            className={cn(
              "cursor-pointer w-full flex items-center justify-between px-3 py-2.5 rounded-lg transition-colors group",
              activeView === item.id 
                ? "bg-gold/15 text-gold" 
                : "text-white/70 hover:bg-white/5 hover:text-white"
            )}
          >
            <div className="flex items-center gap-3 font-label">
              <item.icon className={cn("w-5 h-5", activeView === item.id ? "text-gold" : "text-white/50 group-hover:text-white/80")} />
              <span className="text-sm font-medium">{item.label}</span>
            </div>
            {item.badge && (
              <span className="bg-gold text-earth text-xs font-bold px-2 py-0.5 rounded-full">
                {item.badge}
              </span>
            )}
          </button>
        ))}
      </nav>

      {/* VIP & Logout */}
      <div className="p-4 mt-auto">
        <div className="bg-white/5 rounded-xl p-3 flex items-center gap-3 border border-white/5 mb-4 relative overflow-hidden">
          <div className="w-10 h-10 rounded-full border border-gold/50 relative z-10 overflow-hidden bg-white/10">
            {/* Using a placeholder for admin avatar */}
            <img 
              src="https://api.dicebear.com/7.x/notionists/svg?seed=Admin&backgroundColor=f8f9fa" 
              alt="Admin" 
              className="w-full h-full object-cover"
            />
          </div>
          <div className="relative z-10 font-label">
            <p className="text-xs font-semibold text-white">Plano VIP</p>
            <p className="text-xs text-emerald-400 flex items-center gap-1 mt-0.5">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 inline-block"></span> Ativo
            </p>
            <p className="text-[10px] text-white/50 mt-1 font-body">Renovação: 20/06/2025</p>
          </div>
        </div>
        
        <button
          type="button"
          onClick={() => {
            if (onLogout) onLogout();
          }}
          className="cursor-pointer w-full flex items-center gap-3 px-4 py-3 rounded-lg text-sm font-label transition-colors text-error hover:bg-error/10 hover:text-error"
        >
          <LogOut className="w-5 h-5 shrink-0" />
          <span className="font-semibold text-left">Sair do Painel</span>
        </button>
      </div>
    </aside>
  );
}
