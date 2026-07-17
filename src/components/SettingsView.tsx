import { useState } from 'react';
import { Settings, Save, Shield, User, Bell, Globe, Database, HelpCircle } from 'lucide-react';

interface SettingsViewProps {
  initialTab?: string;
  key?: string;
}

export function SettingsView({ initialTab = 'Geral' }: SettingsViewProps) {
  const [activeTab, setActiveTab] = useState(initialTab);

  const tabs = [
    { id: 'Geral', icon: Globe, label: 'Geral' },
    { id: 'Perfil Administrativo', icon: User, label: 'Perfil Administrativo' },
    { id: 'Segurança & Permissões', icon: Shield, label: 'Segurança & Permissões' },
    { id: 'Notificações', icon: Bell, label: 'Notificações' },
    { id: 'Integrações (Pixels)', icon: Database, label: 'Integrações (Pixels)' },
    { id: 'Suporte', icon: HelpCircle, label: 'Suporte' }
  ];

  const renderContent = () => {
    switch (activeTab) {
      case 'Integrações (Pixels)':
        return (
          <div className="space-y-6">
            <div className="bg-surface rounded-xl border border-surface-dim shadow-sm p-6">
              <h3 className="font-display text-lg font-semibold text-on-surface mb-4">Pixels de Rastreamento</h3>
              <p className="text-sm text-on-surface-variant mb-6">Configure os pixels de rastreamento para suas campanhas de marketing.</p>
              
              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-label text-on-surface-variant mb-1.5">Facebook Pixel ID</label>
                  <input type="text" placeholder="Ex: 123456789012345" className="w-full px-4 py-2 bg-parchment border border-surface-dim rounded-lg text-sm focus:outline-none focus:border-gold" />
                </div>
                <div>
                  <label className="block text-sm font-label text-on-surface-variant mb-1.5">Google Analytics (G-Tag)</label>
                  <input type="text" placeholder="Ex: G-XXXXXXXXXX" className="w-full px-4 py-2 bg-parchment border border-surface-dim rounded-lg text-sm focus:outline-none focus:border-gold" />
                </div>
                <div>
                  <label className="block text-sm font-label text-on-surface-variant mb-1.5">TikTok Pixel ID</label>
                  <input type="text" placeholder="Ex: CXXXXXXXXXXXXXX" className="w-full px-4 py-2 bg-parchment border border-surface-dim rounded-lg text-sm focus:outline-none focus:border-gold" />
                </div>
              </div>
            </div>
          </div>
        );
      case 'Geral':
      default:
        return (
          <div className="space-y-6">
            <div className="bg-surface rounded-xl border border-surface-dim shadow-sm p-6">
              <h3 className="font-display text-lg font-semibold text-on-surface mb-4">Informações da Loja</h3>
              
              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-label text-on-surface-variant mb-1.5">Nome da Loja</label>
                  <input type="text" defaultValue="Casa de São Bento" className="w-full px-4 py-2 bg-parchment border border-surface-dim rounded-lg text-sm focus:outline-none focus:border-gold" />
                </div>
                
                <div>
                  <label className="block text-sm font-label text-on-surface-variant mb-1.5">Email de Contato</label>
                  <input type="email" defaultValue="contato@casadesaobento.com.br" className="w-full px-4 py-2 bg-parchment border border-surface-dim rounded-lg text-sm focus:outline-none focus:border-gold" />
                </div>
                
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-label text-on-surface-variant mb-1.5">Telefone / WhatsApp</label>
                    <input type="text" defaultValue="(11) 98765-4321" className="w-full px-4 py-2 bg-parchment border border-surface-dim rounded-lg text-sm focus:outline-none focus:border-gold" />
                  </div>
                  <div>
                    <label className="block text-sm font-label text-on-surface-variant mb-1.5">CNPJ</label>
                    <input type="text" defaultValue="00.000.000/0001-00" className="w-full px-4 py-2 bg-parchment border border-surface-dim rounded-lg text-sm focus:outline-none focus:border-gold" />
                  </div>
                </div>
              </div>
            </div>

            <div className="bg-surface rounded-xl border border-surface-dim shadow-sm p-6">
              <h3 className="font-display text-lg font-semibold text-on-surface mb-4">Redes Sociais</h3>
              
              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-label text-on-surface-variant mb-1.5">Instagram URL</label>
                  <input type="text" defaultValue="https://instagram.com/casadesaobento" className="w-full px-4 py-2 bg-parchment border border-surface-dim rounded-lg text-sm focus:outline-none focus:border-gold" />
                </div>
                <div>
                  <label className="block text-sm font-label text-on-surface-variant mb-1.5">Facebook URL</label>
                  <input type="text" defaultValue="https://facebook.com/casadesaobento" className="w-full px-4 py-2 bg-parchment border border-surface-dim rounded-lg text-sm focus:outline-none focus:border-gold" />
                </div>
              </div>
            </div>
          </div>
        );
    }
  };

  return (
    <div className="flex-1 overflow-y-auto bg-parchment p-8 font-body">
      <div className="max-w-4xl mx-auto">
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-8">
          <div>
            <h2 className="text-2xl font-display font-semibold text-on-surface">Configurações {activeTab !== 'Geral' && `- ${activeTab}`}</h2>
            <p className="text-sm text-on-surface-variant">Gerencie as preferências da plataforma.</p>
          </div>
          <button
            type="button"
            onClick={() => alert('Configurações salvas com sucesso!')}
            className="cursor-pointer flex items-center justify-center gap-2 bg-earth text-white text-sm font-label py-2 px-6 rounded-lg shadow-md hover:bg-earth/90 transition-colors w-full sm:w-auto"
          >
            <Save className="w-4 h-4" />
            <span>Salvar Alterações</span>
          </button>
        </div>

        <div className="flex flex-col md:flex-row gap-8">
          {/* Settings Sidebar */}
          <div className="w-full md:w-64 shrink-0 space-y-1">
            {tabs.map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => setActiveTab(item.id)}
                className={`cursor-pointer w-full flex items-center gap-3 px-4 py-3 rounded-lg text-sm font-label transition-colors text-left ${
                  activeTab === item.id
                    ? 'bg-earth text-white shadow-sm' 
                    : 'text-on-surface-variant hover:bg-surface hover:text-earth'
                }`}
              >
                <item.icon className="w-4 h-4" />
                {item.label}
              </button>
            ))}
          </div>

          {/* Settings Content */}
          <div className="flex-1">
            {renderContent()}
          </div>
        </div>
      </div>
    </div>
  );
}
