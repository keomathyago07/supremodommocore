import {useEffect,useState} from 'react';
import {useQuery,useMutation,useQueryClient} from '@tanstack/react-query';
import {supabase} from '@/integrations/supabase/client';
import {useAuth} from '@/hooks/useAuth';
import {Button} from '@/components/ui/button';
import {Input} from '@/components/ui/input';
import {Switch} from '@/components/ui/switch';
import {Badge} from '@/components/ui/badge';
import {Clock,Send} from 'lucide-react';
import {toast} from 'sonner';
import {executarEnvioProgramado,loteriasDeHoje} from '@/lib/previsaoAgendada';
import {CONFIG_LOTERIAS} from '@/hooks/useGerarJogo';
export default function AgendaPrevisaoCard(){
  const {user}=useAuth();const qc=useQueryClient();const [hora,setHora]=useState('');
  const agenda=useQuery({queryKey:['agenda',user?.id],enabled:!!user,queryFn:async()=>{const {data,error}=await supabase.from('agenda_previsoes').select('*').eq('user_id',user!.id).maybeSingle();if(error)throw error;return data;}});
  const logs=useQuery({queryKey:['operations','delivery',user?.id],enabled:!!user,queryFn:async()=>{const {data,error}=await supabase.from('envio_previsoes_log').select('id,data_envio,loteria,status,created_at').eq('user_id',user!.id).order('created_at',{ascending:false}).order('id').limit(12);if(error)throw error;return data;}});
  useEffect(()=>{setHora(agenda.data?.horario??'19:30');},[agenda.data?.horario]);
  const save=useMutation({mutationFn:async(p:{horario?:string;ativo?:boolean})=>{if(!user)throw new Error('Entre na conta para salvar');if(agenda.data){const {error}=await supabase.from('agenda_previsoes').update(p).eq('user_id',user.id);if(error)throw error;}else{const {error}=await supabase.from('agenda_previsoes').insert({user_id:user.id,ativo:false,horario:hora,...p});if(error?.code==='23505'){const {error:retry}=await supabase.from('agenda_previsoes').update(p).eq('user_id',user.id);if(retry)throw retry;}else if(error)throw error;}},onSuccess:()=>{void qc.invalidateQueries({queryKey:['agenda']});toast.success('Horário confirmado no servidor');},onError:e=>toast.error(`Horário não salvo: ${e.message}`)});
  const send=useMutation({mutationFn:executarEnvioProgramado,onSuccess:r=>{toast.success(r.resumo);void qc.invalidateQueries({queryKey:['operations']});window.dispatchEvent(new Event('operations-changed'));},onError:e=>toast.error(`Envio falhou: ${e.message}`)});
  return <section aria-label="Agenda de previsões" className="bg-card border border-border rounded-xl p-4 space-y-3">
    <div className="flex justify-between gap-2 items-center"><h2 className="font-bold text-sm flex gap-2"><Clock className="w-4 h-4"/>Envio programado para Minhas Apostas</h2><Switch aria-label="Ativar envio automático" checked={agenda.data?.ativo??false} disabled={save.isPending||agenda.isLoading||agenda.isError} onCheckedChange={ativo=>save.mutate({ativo})}/></div>
    {agenda.isError?<p className="text-destructive text-sm">Não foi possível ler o horário salvo. Tente atualizar.</p>:<>
    <div className="flex flex-wrap items-end gap-2"><div><label htmlFor="horario-previsoes" className="text-xs text-muted-foreground">Horário (BRT)</label><Input id="horario-previsoes" type="time" value={hora} onChange={e=>setHora(e.target.value)} className="w-32"/></div><Button disabled={!hora||save.isPending||agenda.isLoading} onClick={()=>save.mutate({horario:hora})}>Salvar horário</Button><Button variant="outline" disabled={send.isPending} onClick={()=>send.mutate()}><Send className="mr-2 w-4 h-4"/>{send.isPending?'Enviando…':'Enviar agora'}</Button></div>
    <div className="flex flex-wrap gap-1">{loteriasDeHoje().map(l=><Badge key={l} variant="outline">{CONFIG_LOTERIAS[l].nome}</Badge>)}</div>
    <p className="text-xs text-muted-foreground">{agenda.data?.ativo?`Servidor ativo às ${agenda.data.horario} BRT · até 15 minutos depois · funciona com o app fechado.`:'Envio automático desativado.'} Um jogo fixo por loteria do dia; confirmar aqui não compra o bilhete na CAIXA.</p>
    {agenda.data?.ultimo_resumo&&<p className="text-xs">Último ciclo: {agenda.data.ultimo_resumo}</p>}
    </>}
    <div className="space-y-1"><h3 className="text-xs font-bold">Envios confirmados</h3>{logs.isError?<p className="text-destructive text-xs">Falha ao carregar envios.</p>:logs.data?.length?logs.data.map(e=><p key={e.id} className="text-xs border-b border-border py-1">{e.data_envio} · {CONFIG_LOTERIAS[e.loteria as keyof typeof CONFIG_LOTERIAS]?.nome??e.loteria} · {e.status==='enviado'?'✓ salvo em Minhas Apostas':'falha'}</p>):<p className="text-xs text-muted-foreground">Nenhum envio registrado.</p>}</div>
  </section>;
}
