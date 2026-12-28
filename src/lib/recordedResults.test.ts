import {describe,it,expect,vi,beforeEach} from 'vitest';
const mocks=vi.hoisted(()=>({row:null as any,error:null as any}));
vi.mock('@/integrations/supabase/client',()=>({supabase:{from:()=>{const q:any={select:()=>q,eq:()=>q,order:()=>q,limit:()=>q,maybeSingle:async()=>({data:mocks.row,error:mocks.error})};return q;}}}));
import {getRecordedResult} from './recordedResults';
import {fetchAPIMultiFonte} from '@/engine/godCore';
beforeEach(()=>{mocks.row=null;mocks.error=null;});
describe('Histórico real sem resultados sintéticos',()=>{
 it('Sem sorteio registrado não inventa concurso ou números',async()=>{await expect(getRecordedResult('quina')).resolves.toBeNull();await expect(fetchAPIMultiFonte('quina')).rejects.toThrow('Nenhum resultado persistido');});
 it('Mantém concurso, data e campos especiais do registro',async()=>{mocks.row={concurso:1329,dezenas:[1,2,3,4,5,6,7],data_apuracao:'28/12/2026',acumulado:false,valor_proximo:1,raw_response:{nomeMesSorte:'Julho'}};const r=await fetchAPIMultiFonte('diadesorte');expect(r.concurso).toBe(1329);expect(r.data).toBe('28/12/2026');expect(r.mesSorte).toBe('Julho');expect(r.fonte).toBe('banco');});
});
