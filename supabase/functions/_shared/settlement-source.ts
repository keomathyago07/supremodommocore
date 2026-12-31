import {DAILY_CALENDAR,officialApi} from './daily-rules.ts';
import {settleOfficial} from './settlement.ts';

type Json=Record<string,any>;
export function validateSettlementSource(bet:Json,raw:Json){
  if(!['caixa','loteriascaixa-api'].includes(raw?._fonte))throw new Error('Fonte não autorizada para conferência');
  settleOfficial(bet,raw);
  return raw;
}
// Envia apenas modalidade e concurso. Nenhum dado de conta ou aposta sai do servidor.
export async function fetchSettlementSource(bet:Json,base:string,request:typeof fetch=fetch){
  if(!Object.hasOwn(DAILY_CALENDAR,bet.loteria)||!officialApi(base,bet.loteria)||!Number.isInteger(bet.concurso)||bet.concurso<=0)throw new Error('Consulta de resultado inválida');
  const sources=[{url:`${base}/${bet.concurso}`,name:'caixa'},{url:`https://loteriascaixa-api.herokuapp.com/api/${bet.loteria}/${bet.concurso}`,name:'loteriascaixa-api'}];
  const errors:string[]=[];
  for(const source of sources){
    try{
      const response=await request(source.url,{headers:{Accept:'application/json'},signal:AbortSignal.timeout(6000),redirect:'error'});
      if(!response.ok)throw new Error(`HTTP ${response.status}`);
      const raw={...await response.json(),_fonte:source.name,_coletado_em:new Date().toISOString()};
      return validateSettlementSource(bet,raw);
    }catch(e){errors.push(`${source.name}: ${(e as Error).message}`);}
  }
  throw new Error(`Resultado compatível e rateio publicado indisponíveis — ${errors.join(' · ')}`);
}
