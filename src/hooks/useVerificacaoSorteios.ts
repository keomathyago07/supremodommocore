import {useEffect,useCallback} from 'react';
import {useQueryClient} from '@tanstack/react-query';
import {supabase} from '@/integrations/supabase/client';
import {brtParts} from '../../supabase/functions/_shared/daily-rules';
import {toast} from 'sonner';
async function check(qc:ReturnType<typeof useQueryClient>){
  const {data:{session}}=await supabase.auth.getSession();if(!session)return;
  const {data,error}=await supabase.functions.invoke('conferidor-v23',{body:{}});
  if(error){toast.error('Conferência indisponível. Nenhum resultado foi estimado.');return;}
  toast.info(`${data?.conferidas??0} conferidas · ${data?.pendentes??0} aguardando resultado oficial compatível`);
  await qc.invalidateQueries({queryKey:['operations']});
  await qc.invalidateQueries({queryKey:['apostas-confirmadas']});
  await qc.invalidateQueries({queryKey:['financeiro-premiacoes']});
}
export function useVerificacaoSorteios(){
  const qc=useQueryClient();const run=useCallback(()=>{if(brtParts().time>='21:30')void check(qc);},[qc]);
  useEffect(()=>{run();const changed=()=>{void qc.invalidateQueries({queryKey:['apostas-confirmadas']});void qc.invalidateQueries({queryKey:['financeiro-premiacoes']});};window.addEventListener('operations-changed',changed);return()=>window.removeEventListener('operations-changed',changed);},[run,qc]);
}
export async function verificarAgoraManual(qc:ReturnType<typeof useQueryClient>):Promise<void>{await check(qc);}
