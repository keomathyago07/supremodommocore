import { supabase } from '@/integrations/supabase/client';
import { DAILY_CALENDAR,brtParts } from '../../supabase/functions/_shared/daily-rules';
import { CONFIG_LOTERIAS } from '@/hooks/useGerarJogo';
export type LoteriaNome=keyof typeof CONFIG_LOTERIAS;
export function loteriasDeHoje():LoteriaNome[] {const d=brtParts();return (Object.keys(DAILY_CALENDAR) as LoteriaNome[]).filter(l=>DAILY_CALENDAR[l].includes(d.weekday));}
export async function executarEnvioProgramado() {
  const {data,error}=await supabase.functions.invoke('envio-previsoes',{body:{manual:true}});
  if(error)throw new Error(await error.context?.text?.()||error.message);
  if(data.error)throw new Error(data.error);
  return {...data,resumo:`${data.enviadas?.length??0} enviada(s) · ${data.ignoradas?.length??0} já salva(s) · ${Object.keys(data.semSorteio??{}).length} sem sorteio hoje · ${data.falhas?.length??0} sem concurso confirmado.`};
}
