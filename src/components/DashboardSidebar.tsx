import { useState } from 'react';
import { Menu, X } from 'lucide-react';
import { useIsMobile } from '@/hooks/use-mobile';
import { useAuth } from '@/hooks/useAuth';
import { useNavigate, useLocation } from 'react-router-dom';
import {
  Brain, LayoutDashboard, Settings, History, Trophy,
  Ticket, Bot, LogOut, ChevronLeft, ChevronRight,
  Zap, Database, Target, Activity, Cpu, MessageSquare, Download, Eye, DollarSign, Cog, BarChart3,
  Sparkles, FileCheck, Wallet, Sliders, Atom, AlertTriangle, Bell
} from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { InstallButton } from '@/components/InstallButton';

const menuItems = [
  { id: 'dashboard', label: 'Painel Principal', icon: LayoutDashboard, path: '/dashboard' },
  { id: 'god-eye', label: '👁️ Olho de Deus IASV60+', icon: Eye, path: '/dashboard/god-eye' },
  { id: 'god-eye-v6', label: '👁️ God Eye v6.0 Triple', icon: Eye, path: '/dashboard/god-eye-v6' },
  { id: 'godcore-logs', label: '📜 God Core · Logs', icon: Activity, path: '/dashboard/godcore-logs' },
  { id: 'quant-core', label: '🏦 Quant Core v17', icon: Atom, path: '/dashboard/quant-core' },
  { id: 'previsoes', label: '🔮 Previsões Inteligentes', icon: BarChart3, path: '/dashboard/previsoes' },
  { id: 'estrategias', label: '⚖️ Estratégias de Jogo', icon: BarChart3, path: '/dashboard/estrategias' },
  { id: 'assistente', label: '💬 Assistente de Conferência', icon: Bot, path: '/dashboard/assistente' },
  { id: 'nucleo', label: '🧭 Núcleo (Sincronia)', icon: Sparkles, path: '/dashboard/nucleo' },
  { id: 'dashboard-ia', label: 'Dashboard IA', icon: Sparkles, path: '/dashboard/dashboard-ia' },
  { id: 'score-ultra', label: 'Score Ultra v17', icon: Atom, path: '/dashboard/score-ultra' },
  { id: 'alertas', label: 'Alertas Críticos v18', icon: AlertTriangle, path: '/dashboard/alertas' },
  { id: 'conferidor-v23', label: 'Conferidor v23 ⚡', icon: Trophy, path: '/dashboard/conferidor-v23' },
  { id: 'evolution', label: 'Neural Evolution', icon: Activity, path: '/dashboard/evolution' },
  { id: 'livepanel', label: 'Painel Neural Live', icon: Eye, path: '/dashboard/livepanel' },
  { id: 'analysis', label: 'Análise de Loterias', icon: Brain, path: '/dashboard/analysis' },
  { id: 'minha-aposta', label: 'Minha Aposta', icon: Ticket, path: '/dashboard/minha-aposta' },
  { id: 'minhas-apostas', label: '🎟️ Minhas Apostas', icon: Ticket, path: '/dashboard/minhas-apostas' },
  { id: 'notificacoes', label: '🔔 Notificações', icon: Bell, path: '/dashboard/notificacoes' },
  { id: 'ias-control', label: '🧠 Controle de IAS', icon: Brain, path: '/dashboard/ias-control' },
  { id: 'configuracoes', label: '⚙️ Config Ultra Avançadas', icon: Sliders, path: '/dashboard/configuracoes' },
  { id: 'orquestrador', label: '🤖 Orquestrador Master', icon: Cpu, path: '/dashboard/orquestrador' },
  
  { id: 'bets', label: 'Apostas (Legacy)', icon: Ticket, path: '/dashboard/bets' },
  { id: 'historico-gates', label: 'Histórico Gates IA', icon: FileCheck, path: '/dashboard/historico-gates' },
  { id: 'history', label: 'Histórico Gates', icon: History, path: '/dashboard/history' },
  { id: 'results', label: 'Resultados', icon: Trophy, path: '/dashboard/results' },
  { id: 'financeiro', label: 'Financeiro IA', icon: Wallet, path: '/dashboard/financeiro' },
  { id: 'financial', label: 'Financeiro', icon: DollarSign, path: '/dashboard/financial' },
  { id: 'engine', label: 'Motor Analítico v9', icon: Cog, path: '/dashboard/engine' },
  { id: 'motor', label: 'Motor Analítico IA', icon: BarChart3, path: '/dashboard/motor' },
  { id: 'config-ia', label: 'Config. IA Loterias', icon: Sliders, path: '/dashboard/config-ia' },
  { id: 'ai', label: 'IAs Especialistas', icon: Bot, path: '/dashboard/ai' },
  { id: 'aiconfig', label: 'Config. Avançada IA', icon: Cpu, path: '/dashboard/aiconfig' },
  { id: 'chat', label: 'Chat Assistente', icon: MessageSquare, path: '/dashboard/chat' },
  { id: 'gates', label: 'Config. Gates', icon: Target, path: '/dashboard/gates' },
  { id: 'api', label: 'API & Sincronização', icon: Database, path: '/dashboard/api' },
  { id: 'install', label: 'Instalar App', icon: Download, path: '/dashboard/install' },
  { id: 'settings', label: 'Configurações', icon: Settings, path: '/dashboard/settings' },
];

const DashboardSidebar = () => {
  const { signOut } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const [collapsed, setCollapsed] = useState(false);
  const mobile = useIsMobile();
  const [open,setOpen] = useState(false);

  return (
    <>
    <button aria-label={open ? "Fechar menu" : "Abrir menu"} onClick={()=>setOpen(!open)} className="md:hidden fixed top-3 left-3 z-50 bg-card border border-border rounded-lg p-2">{open ? <X /> : <Menu />}</button>
    {mobile && open && <button aria-label="Fechar navegação" className="fixed inset-0 bg-background/80 z-20" onClick={()=>setOpen(false)} />}
    <motion.aside
      animate={{ width: mobile ? 260 : collapsed ? 72 : 260, x: mobile && !open ? -260 : 0 }}
      transition={{ duration: 0.3 }}
      className={`h-screen bg-sidebar border-r border-sidebar-border flex flex-col fixed md:sticky top-0 left-0 z-30 shrink-0 ${mobile && !open ? 'invisible pointer-events-none' : ''}`}
    >
      <div className="p-4 flex items-center gap-3 border-b border-sidebar-border">
        <Zap className="w-7 h-7 text-primary shrink-0" />
        <AnimatePresence>
          {!collapsed && (
            <motion.span initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="font-display font-bold text-primary text-sm tracking-wider glow-text-primary whitespace-nowrap">
              DOMMO SUPREMO
            </motion.span>
          )}
        </AnimatePresence>
      </div>

      <nav className="flex-1 p-2 space-y-1 overflow-y-auto">
        {menuItems.map((item) => {
          const isActive = location.pathname === item.path;
          return (
            <button
              key={item.id}
              onClick={() => { navigate(item.path);setOpen(false); }}
              className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-lg transition-all text-sm font-medium
                ${isActive
                  ? 'bg-primary/10 text-primary glow-primary'
                  : 'text-sidebar-foreground hover:bg-sidebar-accent hover:text-sidebar-accent-foreground'
                }`}
              title={collapsed ? item.label : undefined}
            >
              <item.icon className="w-5 h-5 shrink-0" />
              <AnimatePresence>
                {!collapsed && (
                  <motion.span initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="whitespace-nowrap">
                    {item.label}
                  </motion.span>
                )}
              </AnimatePresence>
            </button>
          );
        })}

        {!collapsed && (
          <div className="mt-2">
            <InstallButton variant="minimal" />
          </div>
        )}
      </nav>

      <div className="p-2 border-t border-sidebar-border space-y-1">
        <button
          onClick={() => setCollapsed(!collapsed)}
          className="w-full flex items-center gap-3 px-3 py-2 rounded-lg text-sidebar-foreground hover:bg-sidebar-accent transition-all text-sm"
        >
          {collapsed ? <ChevronRight className="w-5 h-5" /> : <ChevronLeft className="w-5 h-5" />}
          {!collapsed && <span>Recolher</span>}
        </button>
        <button
          onClick={async () => { await signOut(); navigate('/'); }}
          className="w-full flex items-center gap-3 px-3 py-2 rounded-lg text-destructive hover:bg-destructive/10 transition-all text-sm"
        >
          <LogOut className="w-5 h-5 shrink-0" />
          {!collapsed && <span>Sair</span>}
        </button>
      </div>
    </motion.aside>
    </>
  );
};

export default DashboardSidebar;
