// src/pages/MinhasApostasPage.tsx
// Visualização das apostas confirmadas e status da conferência
import { Link, useSearchParams } from 'react-router-dom';
import { useQuery } from '@tanstack/react-query';
import { useAuth } from '@/hooks/useAuth';
import { useOperationsSync } from '@/hooks/useOperationsSync';
import { useLotteryPerformance } from '@/components/OperationsPanels';
import AgendaPrevisaoCard from '@/components/AgendaPrevisaoCard';
import { supabase } from '@/integrations/supabase/client';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Loader2, RefreshCw, Trophy, Clock, CheckCircle2, XCircle, Ticket, Wifi, WifiOff, Activity } from 'lucide-react';
import { toast } from 'sonner';

interface ApostaConfirmada {
  id: string;
  loteria: string;
  numeros: number[];
  numeros_sorteados?: number[] | null;
  concurso?: number | null;
  concurso_verificado?: number | null;
  data_sorteio?: string | null;
  horario_confirmacao: string;
  status_verificacao: string;
  pontos_acertados?: number | null;
  valor_premio?: number | null;
  descricao_faixa?: string | null;
  mes_da_sorte?: string | null;
  time_timemania?: string | null;
  trevos_maismilionaria?: number[] | null;
}

const statusBadge = (s: string) => {
  if (s === 'verificada') return <Badge className="bg-green-500/20 text-green-400 border-green-500/30"><CheckCircle2 className="w-3 h-3 mr-1" />Verificada</Badge>;
  if (s === 'erro_verificacao') return <Badge variant="destructive"><XCircle className="w-3 h-3 mr-1" />Erro</Badge>;
  return <Badge className="bg-yellow-500/20 text-yellow-400 border-yellow-500/30"><Clock className="w-3 h-3 mr-1" />Aguardando sorteio</Badge>;
};

export default function MinhasApostasPage() {
  const {user}=useAuth(); const status=useOperationsSync(); const [params,setParams]=useSearchParams();
  const page=Math.max(0,Number(params.get('pagina'))||0); const performance=useLotteryPerformance();
  const query=useQuery({queryKey:['operations','bets',user?.id,page],enabled:!!user,queryFn:async()=>{
    const out:ApostaConfirmada[]=[];let count=0;
    while(out.length<40){const {data,error,count:total}=await supabase.from('apostas_confirmadas').select('*',{count:'exact'}).eq('user_id',user!.id).order('horario_confirmacao',{ascending:false}).order('id').range(page*40+out.length,page*40+39);
      if(error)throw error;count=total??count;if(!data?.length)break;out.push(...data as ApostaConfirmada[]);if(page*40+out.length>=count)break;
    }return {rows:out,count};
  }});
  const pending=useQuery({queryKey:['operations','pending',user?.id],enabled:!!user,queryFn:async()=>{const {data,error,count}=await supabase.from('apostas_pendentes').select('id,loteria,numeros,horario_envio',{count:'exact'}).eq('user_id',user!.id).eq('status','pendente').order('horario_envio',{ascending:false}).order('id').limit(12);if(error)throw error;return{rows:data,count};}});
  const apostas=query.data?.rows??[];const loading=query.isLoading;
  const carregar=()=>{void query.refetch();void pending.refetch();void performance.refetch();};
  const total=query.data?.count??0;
  const premiadas=(performance.data??[]).reduce((n,r)=>n+Number(r.premiadas),0);
  const totalPremios=(performance.data??[]).reduce((n,r)=>n+Number(r.premios),0);
  return (
    <div className="p-3 sm:p-6 space-y-6">
      <div className="flex items-center justify-between flex-wrap gap-3">
        <div>
          <h1 className="text-3xl font-display font-bold text-primary glow-text-primary flex items-center gap-2">
            <Ticket className="w-8 h-8" /> Minhas Apostas
          </h1>
          <p className="text-muted-foreground mt-1">Jogos salvos na conta, iguais no celular e desktop. Conferência após resultado oficial.</p>
        </div>
        <div className="flex items-center gap-2">
          <Badge variant={status.includes("Falhou")?"destructive":"outline"}>{status}</Badge>
          <Button onClick={carregar} variant="outline" disabled={loading}>
            <RefreshCw className={`w-4 h-4 mr-2 ${loading ? 'animate-spin' : ''}`} />Atualizar
          </Button>
        </div>
      </div>

      <div className="flex flex-wrap gap-2"><Button asChild><Link to="/dashboard/minha-aposta">Gerar manual / confirmar jogos</Link></Button><Button variant="outline" asChild><Link to="/dashboard/nucleo">Desempenho e custos</Link></Button></div>
      <AgendaPrevisaoCard />
      <Card><CardHeader><CardTitle>Jogos recebidos — aguardando confirmação ({pending.data?.count??0})</CardTitle></CardHeader><CardContent className="space-y-2">{pending.isError?<p role="alert">Falha ao carregar jogos recebidos.</p>:pending.data?.rows?.length?pending.data.rows.map(a=><div key={a.id} className="border-b border-border py-2 text-sm"><strong className="uppercase">{a.loteria}</strong><p className="break-words">{a.numeros.map(n=>String(n).padStart(2,'0')).join(' · ')}</p><p className="text-xs text-muted-foreground">Salvo em {new Date(a.horario_envio).toLocaleString('pt-BR',{timeZone:'America/Sao_Paulo'})}</p></div>):<p className="text-sm text-muted-foreground">Nenhum jogo pendente. Use Enviar agora ou ative o horário acima.</p>}<p className="text-xs text-muted-foreground">Mostrando os 12 mais recentes. Veja todos e confirme em Gerar manual / confirmar jogos. Isso não compra um bilhete.</p></CardContent></Card>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <Card><CardContent className="p-4"><div className="text-sm text-muted-foreground">Total de apostas</div><div className="text-3xl font-bold text-primary">{total}</div></CardContent></Card>
        <Card><CardContent className="p-4"><div className="text-sm text-muted-foreground">Premiadas</div><div className="text-3xl font-bold text-green-400">{premiadas}</div></CardContent></Card>
        <Card><CardContent className="p-4"><div className="text-sm text-muted-foreground">Total prêmios (bruto)</div><div className="text-3xl font-bold text-yellow-400">R$ {totalPremios.toFixed(2)}</div></CardContent></Card>
      </div>

      {query.isError ? <p role="alert" className="text-destructive">Não foi possível carregar as apostas. Use Atualizar.</p> : loading ? (
        <div className="flex justify-center p-12"><Loader2 className="w-8 h-8 animate-spin text-primary" /></div>
      ) : apostas.length === 0 ? (
        <Card><CardContent className="p-12 text-center text-muted-foreground">Nenhuma aposta confirmada ainda.</CardContent></Card>
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
          {apostas.map((a) => {
            const acertou = Number(a.valor_premio ?? 0) > 0;
            return (
              <Card key={a.id} className={acertou ? 'border-green-500/40' : ''}>
                <CardHeader className="pb-2">
                  <div className="flex items-center justify-between">
                    <CardTitle className="text-lg uppercase">{a.loteria}</CardTitle>
                    {statusBadge(a.status_verificacao)}
                  </div>
                  <div className="text-xs text-muted-foreground flex gap-3 flex-wrap">
                    {a.concurso && <span>Concurso #{a.concurso}</span>}
                    {a.data_sorteio && <span>{a.data_sorteio}</span>}
                    <span>Confirmada: {new Date(a.horario_confirmacao).toLocaleString('pt-BR',{timeZone:'America/Sao_Paulo'})}</span>
                  </div>
                </CardHeader>
                <CardContent className="space-y-3">
                  <div>
                    <div className="text-xs text-muted-foreground mb-1">Números apostados</div>
                    <div className="flex flex-wrap gap-1">
                      {a.numeros.map((n,i) => (
                        <span key={i} className="w-8 h-8 rounded-full bg-primary/20 border border-primary/40 text-primary flex items-center justify-center text-sm font-bold">
                          {String(n).padStart(2, '0')}
                        </span>
                      ))}
                    </div>
                  </div>

                  {a.trevos_maismilionaria?.length ? (
                    <div className="text-xs"><span className="text-muted-foreground">Trevos: </span><span className="text-primary font-bold">{a.trevos_maismilionaria.join(' • ')}</span></div>
                  ) : null}
                  {a.mes_da_sorte && <div className="text-xs"><span className="text-muted-foreground">Mês: </span><span className="text-primary font-bold">{a.mes_da_sorte}</span></div>}
                  {a.time_timemania && <div className="text-xs"><span className="text-muted-foreground">Time: </span><span className="text-primary font-bold">{a.time_timemania}</span></div>}

                  {a.numeros_sorteados?.length ? (
                    <div>
                      <div className="text-xs text-muted-foreground mb-1">Sorteados</div>
                      <div className="flex flex-wrap gap-1">
                        {a.numeros_sorteados.map((n,i) => (
                          <span key={i} className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-bold border ${a.numeros.includes(n) ? 'bg-green-500/30 border-green-500 text-green-300' : 'bg-muted border-border text-muted-foreground'}`}>
                            {String(n).padStart(2, '0')}
                          </span>
                        ))}
                      </div>
                    </div>
                  ) : null}

                  {a.status_verificacao === 'verificada' && (
                    <div className="border-t border-border pt-3 flex items-center justify-between">
                      <div className="flex items-center gap-2">
                        <Trophy className={`w-5 h-5 ${acertou ? 'text-yellow-400' : 'text-muted-foreground'}`} />
                        <div>
                          <div className="text-sm font-bold">{a.pontos_acertados ?? 0} acertos</div>
                          {a.descricao_faixa && <div className="text-xs text-muted-foreground">{a.descricao_faixa}</div>}
                        </div>
                      </div>
                      <div className="text-right">
                        <div className="text-xs text-muted-foreground">Prêmio</div>
                        <div className="text-lg font-bold text-yellow-400">{a.valor_premio==null?"Rateio oficial pendente":`R$ ${Number(a.valor_premio).toFixed(2)}`}</div>
                      </div>
                    </div>
                  )}
                </CardContent>
              </Card>
            );
          })}
        </div>
      )}
      <div className="flex flex-wrap justify-between gap-2 text-sm"><Button variant="outline" disabled={page===0} onClick={()=>setParams(p=>{p.set('pagina',String(page-1));return p;})}>Anterior</Button><span>Página {page+1} · {total} apostas confirmadas</span><Button variant="outline" disabled={(page+1)*40>=total} onClick={()=>setParams(p=>{p.set('pagina',String(page+1));return p;})}>Próxima</Button></div>
    </div>
  );
}
