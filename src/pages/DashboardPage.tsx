import { useEffect } from 'react';
import { Outlet, useNavigate } from 'react-router-dom';
import DashboardSidebar from '@/components/DashboardSidebar';
import { AutoAnalysisProvider, useAutoAnalysis } from '@/hooks/useAutoAnalysis';
import { OperationsSyncProvider } from '@/hooks/useOperationsSync';
import { usePollingResultados } from '@/hooks/usePollingResultados';
import { useAutoConferenciaV23 } from '@/pages/ConferidorV23Page';
import { useGodCore } from '@/hooks/useGodCore';
import { startIASListener } from '@/lib/iasSync';

const DashboardLayout = () => {
  const auto = useAutoAnalysis();
  const navigate = useNavigate();
  usePollingResultados();
  // 👁️ IASV60+ GOD CORE — Olho de Deus ativo 24/7 (anti-trava real)
  useGodCore(true, 5000);
  // 🔗 IAS SYNC — aplica nível IAS (Máxima/Infinita) nas engines + gate_config em tempo real
  useEffect(() => { startIASListener(); }, []);

  useEffect(() => {
    auto.onGateFound.current = () => {
      navigate('/dashboard/history');
    };

    return () => {
      auto.onGateFound.current = null;
    };
  }, [auto.onGateFound, navigate]);

  return (
    <div className="flex min-h-screen bg-background">
      <DashboardSidebar />
      <main className="flex-1 min-w-0 overflow-y-auto pt-14 md:pt-0">
        <Outlet />
      </main>
    </div>
  );
};

const DashboardPage = () => {
  return (
    <AutoAnalysisProvider><OperationsSyncProvider>
      <DashboardLayout />
    </OperationsSyncProvider></AutoAnalysisProvider>
  );
};

export default DashboardPage;
