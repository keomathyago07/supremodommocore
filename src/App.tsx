import React from "react";
import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import { AuthProvider, useAuth } from "@/hooks/useAuth";
import { ThemeProvider } from "@/components/ThemeSystem";
import LoginPage from "./pages/LoginPage";
const DashboardPage = React.lazy(() => import("./pages/DashboardPage"));
const DashboardHome = React.lazy(() => import("./pages/DashboardHome"));
const NeuralEvolutionPage = React.lazy(() => import("./pages/NeuralEvolutionPage"));
const AILiveDashboardPage = React.lazy(() => import("./pages/AILiveDashboardPage"));
const AnalysisPage = React.lazy(() => import("./pages/AnalysisPage"));
const BetsPage = React.lazy(() => import("./pages/BetsPage"));
const GateHistoryPage = React.lazy(() => import("./pages/GateHistoryPage"));
const ResultsPage = React.lazy(() => import("./pages/ResultsPage"));
const AISpecialistsPage = React.lazy(() => import("./pages/AISpecialistsPage"));
const AIAdvancedConfigPage = React.lazy(() => import("./pages/AIAdvancedConfigPage"));
const GateConfigPage = React.lazy(() => import("./pages/GateConfigPage"));
const ApiConfigPage = React.lazy(() => import("./pages/ApiConfigPage"));
const SettingsPage = React.lazy(() => import("./pages/SettingsPage"));
const AIChatPage = React.lazy(() => import("./pages/AIChatPage"));
const FinancialPage = React.lazy(() => import("./pages/FinancialPage"));
const AnalyticalEnginePage = React.lazy(() => import("./pages/AnalyticalEnginePage"));
const MotorAnaliticoPage = React.lazy(() => import("./pages/MotorAnaliticoPage"));
const InstallPage = React.lazy(() => import("./pages/InstallPage"));
const PredictionsPage = React.lazy(() => import("./pages/PredictionsPage"));
const EstrategiasPage = React.lazy(() => import("./pages/EstrategiasPage"));
const AssistenteApostasPage = React.lazy(() => import("@/pages/AssistenteApostasPage"));
const NucleoPage = React.lazy(() => import("@/pages/NucleoPage"));
const NotFound = React.lazy(() => import("./pages/NotFound"));
// New v10 pages
const MinhaApostaPage = React.lazy(() => import("./pages/MinhaApostaPage"));
const HistoricoGatesPage = React.lazy(() => import("./pages/HistoricoGatesPage"));
const FinanceiroPage = React.lazy(() => import("./pages/FinanceiroPage"));
const DashboardIAPage = React.lazy(() => import("./pages/DashboardIAPage"));
const ConfiguracaoIAPage = React.lazy(() => import("./pages/ConfiguracaoIAPage"));
const ScoreUltraPage = React.lazy(() => import("./pages/ScoreUltraPage"));
const AlertasAtrasoPage = React.lazy(() => import("./pages/AlertasAtrasoPage"));
const ConferidorV23Page = React.lazy(() => import("./pages/ConferidorV23Page"));
const GodEyePage = React.lazy(() => import("./pages/GodEyePage"));
const GodEyePainel = React.lazy(() => import("./components/GodEyePainel"));
const QuantCorePage = React.lazy(() => import("./pages/QuantCorePage"));
const MinhasApostasPage = React.lazy(() => import("./pages/MinhasApostasPage"));
const IASControlPage = React.lazy(() => import("./pages/IASControlPage"));
const NotificacoesPage = React.lazy(() => import("./pages/NotificacoesPage"));
const ConfigPage = React.lazy(() => import("./pages/ConfigPage"));
const GodCoreLogsPage = React.lazy(() => import("./pages/GodCoreLogsPage"));
const GodCoreNotificationBell = React.lazy(() => import("./components/GodCoreNotificationBell").then(m => ({default: m.GodCoreNotificationBell})));

const OrchestratorPage = React.lazy(() => import("./orchestrator/OrchestratorPage"));
const OrchestratorBridge = React.lazy(() => import("./orchestrator/OrchestratorBridge").then(m => ({default: m.OrchestratorBridge})));
const OrchestratorAdapterPage = React.lazy(() => import("./adapter/OrchestratorAdapterPage"));
const NucleusBridge = React.lazy(() => import("./adapter/NucleusBridge").then(m => ({default: m.NucleusBridge})));
const TitanPage = React.lazy(() => import("./titan/TitanPage"));
const TitanBridge = React.lazy(() => import("./titan/TitanBridge").then(m => ({default: m.TitanBridge})));




const queryClient = new QueryClient();
function LoadingScreen(){return <div className="min-h-screen bg-background flex items-center justify-center" role="status"><p className="text-primary">Abrindo sistema privado…</p></div>;}

function ProtectedRoute({ children }: { children: React.ReactNode }) {
  const { user, loading } = useAuth();
  // Inicia sync cloud das IAs assim que houver usuário
  React.useEffect(() => {
    if (user) {
      import("./store/godEyeStore").then(m => m.godActivate(10)).catch(() => {});
      import("@/lib/iaConfigCloud").then((m) => m.startIAConfigSync()).catch(() => {});
    }
  }, [user]);
  if (loading) return (
    <div className="min-h-screen bg-background flex items-center justify-center">
      <div className="w-10 h-10 border-2 border-primary border-t-transparent rounded-full animate-spin" />
    </div>
  );
  if (!user) return <Navigate to="/" replace />;
  return <React.Suspense fallback={<LoadingScreen />}>
    <OrchestratorBridge /><NucleusBridge /><TitanBridge />
    <div style={{position:"fixed",top:12,right:12,zIndex:9999}}><GodCoreNotificationBell /></div>
    {children}
  </React.Suspense>;
}

function PublicRoute({ children }: { children: React.ReactNode }) {
  const { user, loading } = useAuth();
  if (loading) return <LoadingScreen />;
  if (user) return <Navigate to="/dashboard" replace />;
  return <>{children}</>;
}

const App = () => (
  <QueryClientProvider client={queryClient}>
    <AuthProvider>
      <ThemeProvider>
        <TooltipProvider>
          <Toaster />
          <Sonner />
          <BrowserRouter>
            <React.Suspense fallback={<LoadingScreen />}><Routes>
              <Route path="/" element={<PublicRoute><LoginPage /></PublicRoute>} />
              <Route path="/dashboard" element={<ProtectedRoute><DashboardPage /></ProtectedRoute>}>
                <Route index element={<DashboardHome />} />
                <Route path="evolution" element={<NeuralEvolutionPage />} />
                <Route path="livepanel" element={<AILiveDashboardPage />} />
                <Route path="analysis" element={<AnalysisPage />} />
                <Route path="bets" element={<BetsPage />} />
                <Route path="minha-aposta" element={<MinhaApostaPage />} />
                <Route path="history" element={<GateHistoryPage />} />
                <Route path="historico-gates" element={<HistoricoGatesPage />} />
                <Route path="results" element={<ResultsPage />} />
                <Route path="financial" element={<FinancialPage />} />
                <Route path="financeiro" element={<FinanceiroPage />} />
                <Route path="dashboard-ia" element={<DashboardIAPage />} />
                <Route path="config-ia" element={<ConfiguracaoIAPage />} />
                <Route path="score-ultra" element={<ScoreUltraPage />} />
                <Route path="alertas" element={<AlertasAtrasoPage />} />
                <Route path="previsoes" element={<PredictionsPage />} />
                <Route path="estrategias" element={<EstrategiasPage />} />
                <Route path="assistente" element={<AssistenteApostasPage />} />
                <Route path="nucleo" element={<NucleoPage />} />
                <Route path="conferidor-v23" element={<ConferidorV23Page />} />
                <Route path="god-eye" element={<GodEyePage />} />
                <Route path="god-eye-v6" element={<GodEyePainel />} />
                <Route path="quant-core" element={<QuantCorePage />} />
                <Route path="minhas-apostas" element={<MinhasApostasPage />} />
                <Route path="ias-control" element={<IASControlPage />} />
                <Route path="notificacoes" element={<NotificacoesPage />} />
                <Route path="configuracoes" element={<ConfigPage />} />
                <Route path="godcore-logs" element={<GodCoreLogsPage />} />

                
                <Route path="orquestrador" element={<OrchestratorPage />} />
                <Route path="adapter" element={<OrchestratorAdapterPage />} />
                <Route path="titan" element={<TitanPage />} />
                <Route path="engine" element={<AnalyticalEnginePage />} />
                <Route path="motor" element={<MotorAnaliticoPage />} />
                <Route path="ai" element={<AISpecialistsPage />} />
                <Route path="aiconfig" element={<AIAdvancedConfigPage />} />
                <Route path="chat" element={<AIChatPage />} />
                <Route path="gates" element={<GateConfigPage />} />
                <Route path="api" element={<ApiConfigPage />} />
                <Route path="install" element={<InstallPage />} />
                <Route path="settings" element={<SettingsPage />} />
              </Route>
              <Route path="*" element={<NotFound />} />
            </Routes></React.Suspense>
          </BrowserRouter>
        </TooltipProvider>
      </ThemeProvider>
    </AuthProvider>
  </QueryClientProvider>
);

export default App;
