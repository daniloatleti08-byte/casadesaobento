/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useEffect } from 'react';
import { supabase } from './lib/supabase';
import { Session } from '@supabase/supabase-js';
import { Sidebar } from './components/Sidebar';
import { Header } from './components/Header';
import { ReportsDashboard } from './components/ReportsDashboard';
import { DashboardView } from './components/DashboardView';
import { DevotionalsView } from './components/DevotionalsView';
import { ProductsView } from './components/ProductsView';
import { OrdersView } from './components/OrdersView';
import { CommunityView } from './components/CommunityView';
import { UsersView } from './components/UsersView';
import { VipView } from './components/VipView';
import { BannersView } from './components/BannersView';
import { CouponsView } from './components/CouponsView';
import { SettingsView } from './components/SettingsView';
import { LoginView } from './components/LoginView';

function PlaceholderView({ title }: { title: string }) {
  return (
    <div className="flex-1 overflow-y-auto bg-parchment p-8 font-body flex flex-col items-center justify-center">
      <div className="text-center max-w-md bg-surface p-8 rounded-xl border border-surface-dim shadow-sm">
        <div className="w-16 h-16 bg-surface-variant/30 rounded-full flex items-center justify-center mx-auto mb-4 text-earth">
          <svg className="w-8 h-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10" />
          </svg>
        </div>
        <h2 className="text-xl font-display font-semibold text-on-surface mb-2">{title}</h2>
        <p className="text-sm text-on-surface-variant">
          Esta tela está em desenvolvimento e será disponibilizada em breve.
        </p>
      </div>
    </div>
  );
}

export default function App() {
  const [session, setSession] = useState<Session | null>(null);
  const [activeView, setActiveView] = useState('dashboard');
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [isLoadingAuth, setIsLoadingAuth] = useState(true);

  useEffect(() => {
    supabase.auth.getSession().then(({ data: { session } }) => {
      setSession(session);
      setIsLoadingAuth(false);
    });

    const {
      data: { subscription },
    } = supabase.auth.onAuthStateChange((_event, session) => {
      setSession(session);
    });

    return () => subscription.unsubscribe();
  }, []);

  const handleLogout = async () => {
    if (window.confirm('Tem certeza que deseja sair?')) {
      await supabase.auth.signOut();
    }
  };

  const renderContent = () => {
    switch (activeView) {
      case 'dashboard':
        return <DashboardView onNavigate={setActiveView} />;
      case 'reports':
        return <ReportsDashboard />;
      case 'products':
        return <ProductsView />;
      case 'orders':
        return <OrdersView />;
      case 'devotionals':
        return <DevotionalsView />;
      case 'community':
        return <CommunityView />;
      case 'users':
        return <UsersView />;
      case 'vip':
        return <VipView />;
      case 'banners':
        return <BannersView />;
      case 'coupons':
        return <CouponsView />;
      case 'pixels':
        return <SettingsView key="pixels" initialTab="Integrações (Pixels)" />;
      case 'profile':
        return <SettingsView key="profile" initialTab="Perfil Administrativo" />;
      case 'settings':
        return <SettingsView key="settings" />;
      default:
        return <PlaceholderView title="Página não encontrada" />;
    }
  };

  const getHeaderInfo = () => {
    switch (activeView) {
      case 'reports':
        return { title: 'Relatórios', description: 'Acompanhe o desempenho das vendas, tráfego, conversões e comportamento dos usuários.' };
      case 'dashboard':
        return { title: 'Bom dia, Admin 👋', description: 'Aqui está o resumo da sua Casa de São Bento.' };
      case 'products':
        return { title: 'Produtos', description: 'Gerencie todos os produtos da sua loja.' };
      case 'orders':
        return { title: 'Pedidos', description: 'Acompanhe e gerencie todos os pedidos da sua loja.' };
      case 'devotionals':
        return { title: 'Devocionais', description: 'Gerencie os devocionais, jornadas, novenas e orações do aplicativo.' };
      case 'community':
        return { title: 'Comunidade', description: 'Gerencie posts, pedidos de oração, comentários e testemunhos.' };
      case 'users':
        return { title: 'Usuários', description: 'Gerencie os usuários cadastrados na plataforma.' };
      case 'vip':
        return { title: 'Assinaturas VIP', description: 'Gerencie planos, assinantes, benefícios e faturamento.' };
      case 'banners':
        return { title: 'Banners', description: 'Crie, edite e gerencie os banners exibidos no aplicativo.' };
      case 'coupons':
        return { title: 'Cupons', description: 'Crie e gerencie cupons de desconto para suas ofertas.' };
      case 'pixels':
        return { title: 'Pixel e Integrações', description: 'Gerencie pixels de rastreamento, integrações e ferramentas conectadas.' };
      case 'profile':
        return { title: 'Meu Perfil', description: 'Gerencie suas informações pessoais e credenciais.' };
      case 'settings':
        return { title: 'Configurações', description: 'Gerencie as preferências da plataforma, segurança e aparência.' };
      default:
        return { title: 'Dashboard', description: '' };
    }
  };

  const headerInfo = getHeaderInfo();

  if (isLoadingAuth) {
    return (
      <div className="flex h-screen w-full bg-parchment items-center justify-center">
        <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-earth"></div>
      </div>
    );
  }

  if (!session) {
    return <LoginView />;
  }

  return (
    <div className="flex h-screen w-full bg-parchment overflow-hidden">
      {/* Mobile overlay */}
      {sidebarOpen && (
        <div
          className="fixed inset-0 bg-black/50 z-30 md:hidden"
          onClick={() => setSidebarOpen(false)}
        />
      )}
      <Sidebar
        activeView={activeView}
        onViewChange={(view) => {
          setActiveView(view);
          setSidebarOpen(false);
        }}
        mobileOpen={sidebarOpen}
        onCloseMobile={() => setSidebarOpen(false)}
        onLogout={handleLogout}
      />
      <div className="flex-1 flex flex-col min-w-0 overflow-hidden">
        <Header
          title={headerInfo.title}
          description={headerInfo.description}
          onMenuToggle={() => setSidebarOpen(true)}
          onNavigate={setActiveView}
          onLogout={handleLogout}
        />
        {renderContent()}
      </div>
    </div>
  );
}
