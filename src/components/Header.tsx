import { useState, useRef, useEffect } from 'react';
import { Search, HelpCircle, Bell, ChevronDown, Calendar, X, Menu, User, Settings, LogOut } from 'lucide-react';

interface HeaderProps {
  title: string;
  description: string;
  onMenuToggle?: () => void;
  onNavigate?: (view: string) => void;
  onLogout?: () => void;
}

export function Header({ title, description, onMenuToggle, onNavigate, onLogout }: HeaderProps) {
  const [showNotifications, setShowNotifications] = useState(false);
  const [showProfile, setShowProfile] = useState(false);
  const [showHelp, setShowHelp] = useState(false);
  const notifRef = useRef<HTMLDivElement>(null);
  const profileRef = useRef<HTMLDivElement>(null);
  const helpRef = useRef<HTMLDivElement>(null);

  const notifications = [
    { id: 1, text: 'Novo pedido #4025 recebido', time: 'Há 5 minutos', unread: true },
    { id: 2, text: 'Estoque baixo: Terço de São Bento', time: 'Há 30 minutos', unread: true },
    { id: 3, text: 'Novo testemunho aguardando aprovação', time: 'Há 1 hora', unread: true },
  ];

  const [readNotifs, setReadNotifs] = useState<number[]>([]);

  const unreadCount = notifications.filter(n => !readNotifs.includes(n.id)).length;

  const markAsRead = (id: number) => {
    setReadNotifs(prev => prev.includes(id) ? prev : [...prev, id]);
  };

  const markAllRead = () => {
    setReadNotifs(notifications.map(n => n.id));
  };

  // Close dropdowns on outside click
  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (notifRef.current && !notifRef.current.contains(e.target as Node)) setShowNotifications(false);
      if (profileRef.current && !profileRef.current.contains(e.target as Node)) setShowProfile(false);
      if (helpRef.current && !helpRef.current.contains(e.target as Node)) setShowHelp(false);
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  return (
    <header className="h-20 bg-parchment border-b border-surface-dim flex items-center justify-between px-4 sm:px-8 flex-shrink-0 sticky top-0 z-10">
      <div className="flex items-center gap-3">
        {/* Mobile hamburger */}
        <button
          type="button"
          onClick={onMenuToggle}
          className="cursor-pointer md:hidden text-on-surface-variant hover:text-earth transition-colors p-1"
        >
          <Menu className="w-6 h-6" />
        </button>
        <div>
          <h2 className="text-xl sm:text-3xl font-display font-semibold text-on-surface">{title}</h2>
          <p className="text-xs sm:text-sm text-on-surface-variant mt-1 font-body">
            {description}
          </p>
        </div>
      </div>

      <div className="flex items-center gap-4">
        {/* Date Filters */}
        <div className="hidden lg:flex items-center gap-2">
          <button className="cursor-pointer flex items-center gap-2 bg-surface border border-surface-dim text-on-surface text-sm font-label py-2 px-3 rounded-lg shadow-sm hover:bg-surface-variant/50 transition-colors">
            <Calendar className="w-4 h-4 text-on-surface-variant" />
            <div className="text-left leading-tight">
              <span className="block text-xs">20/04/2025</span>
              <span className="block text-xs">- 20/05/2025</span>
            </div>
            <ChevronDown className="w-4 h-4 text-on-surface-variant ml-2" />
          </button>
          <button className="cursor-pointer bg-surface border border-surface-dim text-on-surface text-sm font-label py-2 px-4 rounded-lg shadow-sm hover:bg-surface-variant/50 transition-colors h-[42px]">
            Comparar período
          </button>
        </div>

        {/* Utilities */}
        <div className="flex items-center gap-3 ml-2 pl-4 border-l border-surface-dim">
          {/* Help button */}
          <div ref={helpRef} className="relative">
            <button
              type="button"
              onClick={() => { setShowHelp(!showHelp); setShowNotifications(false); setShowProfile(false); }}
              className="cursor-pointer flex items-center gap-2 text-on-surface-variant hover:text-earth text-sm font-label transition-colors"
            >
              <HelpCircle className="w-5 h-5" />
              <span className="hidden sm:inline">Ajuda</span>
            </button>
            {showHelp && (
              <div className="absolute right-0 top-full mt-2 w-72 bg-surface rounded-xl border border-surface-dim shadow-lg z-50 overflow-hidden animate-in fade-in slide-in-from-top-2 duration-200">
                <div className="p-4 border-b border-surface-dim">
                  <h3 className="font-display font-semibold text-on-surface text-sm">Central de Ajuda</h3>
                </div>
                <div className="p-2">
                  <a href="#" onClick={(e) => { e.preventDefault(); alert('Documentação será aberta em breve!'); }} className="flex items-center gap-3 p-3 rounded-lg hover:bg-surface-variant/30 transition-colors">
                    <span className="text-sm text-on-surface font-label">📖 Documentação</span>
                  </a>
                  <a href="#" onClick={(e) => { e.preventDefault(); alert('Suporte via WhatsApp: (11) 98765-4321'); }} className="flex items-center gap-3 p-3 rounded-lg hover:bg-surface-variant/30 transition-colors">
                    <span className="text-sm text-on-surface font-label">💬 Falar com Suporte</span>
                  </a>
                  <a href="#" onClick={(e) => { e.preventDefault(); alert('FAQ será aberto em breve!'); }} className="flex items-center gap-3 p-3 rounded-lg hover:bg-surface-variant/30 transition-colors">
                    <span className="text-sm text-on-surface font-label">❓ Perguntas Frequentes</span>
                  </a>
                </div>
              </div>
            )}
          </div>
          
          {/* Notifications */}
          <div ref={notifRef} className="relative">
            <button
              type="button"
              onClick={() => { setShowNotifications(!showNotifications); setShowProfile(false); setShowHelp(false); }}
              className="cursor-pointer relative text-on-surface-variant hover:text-earth transition-colors w-10 h-10 flex items-center justify-center"
            >
              <Bell className="w-5 h-5" />
              {unreadCount > 0 && (
                <span className="absolute top-1.5 right-1.5 bg-terracotta text-white text-[10px] font-bold w-4 h-4 rounded-full flex items-center justify-center border-2 border-parchment">
                  {unreadCount}
                </span>
              )}
            </button>
            {showNotifications && (
              <div className="absolute right-0 top-full mt-2 w-80 bg-surface rounded-xl border border-surface-dim shadow-lg z-50 overflow-hidden">
                <div className="p-4 border-b border-surface-dim flex justify-between items-center">
                  <h3 className="font-display font-semibold text-on-surface text-sm">Notificações</h3>
                  <button
                    type="button"
                    onClick={markAllRead}
                    className="cursor-pointer text-xs text-earth hover:text-earth/80 font-label font-medium"
                  >
                    Marcar todas como lidas
                  </button>
                </div>
                <div className="max-h-64 overflow-y-auto">
                  {notifications.map(notif => (
                    <button
                      key={notif.id}
                      type="button"
                      onClick={() => markAsRead(notif.id)}
                      className={`cursor-pointer w-full text-left p-4 border-b border-surface-dim/50 last:border-0 hover:bg-surface-variant/20 transition-colors ${
                        !readNotifs.includes(notif.id) ? 'bg-gold/5' : ''
                      }`}
                    >
                      <div className="flex items-start gap-3">
                        {!readNotifs.includes(notif.id) && (
                          <span className="w-2 h-2 rounded-full bg-terracotta mt-1.5 shrink-0"></span>
                        )}
                        <div className={!readNotifs.includes(notif.id) ? '' : 'ml-5'}>
                          <p className="text-sm text-on-surface">{notif.text}</p>
                          <p className="text-xs text-on-surface-variant mt-1">{notif.time}</p>
                        </div>
                      </div>
                    </button>
                  ))}
                </div>
              </div>
            )}
          </div>
          
          {/* Profile dropdown */}
          <div ref={profileRef} className="relative">
            <button
              type="button"
              onClick={() => { setShowProfile(!showProfile); setShowNotifications(false); setShowHelp(false); }}
              className="cursor-pointer flex items-center gap-3 hover:bg-surface-dim/30 p-1.5 rounded-lg transition-colors ml-2"
            >
              <img 
                src="https://api.dicebear.com/7.x/notionists/svg?seed=Admin&backgroundColor=f8f9fa" 
                alt="Admin Profile" 
                className="w-8 h-8 rounded-full border border-surface-dim bg-white"
              />
              <div className="text-left hidden sm:block font-label">
                <p className="text-sm font-semibold text-on-surface leading-none">Admin</p>
                <p className="text-xs text-on-surface-variant mt-1 font-body">Casa de São Bento</p>
              </div>
              <ChevronDown className={`w-4 h-4 text-on-surface-variant hidden sm:block transition-transform ${showProfile ? 'rotate-180' : ''}`} />
            </button>
            {showProfile && (
              <div className="absolute right-0 top-full mt-2 w-56 bg-surface rounded-xl border border-surface-dim shadow-lg z-50 overflow-hidden">
                <div className="p-4 border-b border-surface-dim">
                  <p className="text-sm font-semibold text-on-surface font-label">Admin</p>
                  <p className="text-xs text-on-surface-variant font-body">admin@casadesaobento.com.br</p>
                </div>
                <div className="p-2">
                  <button 
                    onClick={() => { if (onNavigate) onNavigate('profile'); setShowProfile(false); }}
                    className="cursor-pointer w-full flex items-center gap-2 p-3 rounded-lg hover:bg-surface-variant/30 transition-colors text-sm text-on-surface font-label"
                  >
                    <User className="w-4 h-4" /> Meu Perfil
                  </button>
                  <button 
                    onClick={() => { if (onNavigate) onNavigate('settings'); setShowProfile(false); }}
                    className="cursor-pointer w-full flex items-center gap-2 p-3 rounded-lg hover:bg-surface-variant/30 transition-colors text-sm text-on-surface font-label"
                  >
                    <Settings className="w-4 h-4" /> Configurações
                  </button>
                  <button
                    onClick={() => { if (onLogout) onLogout(); setShowProfile(false); }}
                    className="cursor-pointer w-full flex items-center gap-2 p-3 rounded-lg hover:bg-error/10 transition-colors text-sm text-error font-label"
                  >
                    <LogOut className="w-4 h-4" /> Sair
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </header>
  );
}
