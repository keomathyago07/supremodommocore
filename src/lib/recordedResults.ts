import {supabase} from '@/integrations/supabase/client';
/** Browser modules read persisted results; external collection stays on the server. */
export async function getRecordedResult(lottery:string,concurso?:number){
  const key=lottery==='milionaria'||lottery==='+milionaria'?'maismilionaria':lottery;
  let q=supabase.from('resultados_sorteios').select('concurso,dezenas,data_apuracao,acumulado,valor_proximo,raw_response').eq('loteria',key).order('concurso',{ascending:false}).limit(1);
  if(concurso)q=q.eq('concurso',concurso);
  const {data,error}=await q.maybeSingle();if(error)throw error;if(!data)return null;
  const raw=(data.raw_response??{}) as Record<string,any>;
  return {...raw,nomeMesSorte:raw.nomeMesSorte??raw.mesSorte,mesSorte:raw.mesSorte??raw.nomeMesSorte,numero:data.concurso,concurso:data.concurso,listaDezenas:data.dezenas,dezenas:data.dezenas.map(String),dataApuracao:data.data_apuracao,acumulado:data.acumulado,valorEstimadoProximoConcurso:data.valor_proximo};
}
