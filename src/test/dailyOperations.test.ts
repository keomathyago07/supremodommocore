import {describe,it,expect} from 'vitest';
import {DAILY_CALENDAR,brtParts,officialApi,matchesDraw,prizeNumber,nextDraw} from '../../supabase/functions/_shared/daily-rules';
import {settleOfficial} from '../../supabase/functions/_shared/settlement';
const bet=(loteria:string,numeros:number[],extra:Record<string,unknown>={})=>({loteria,numeros,concurso:100,data_sorteio_alvo:'2026-12-28',...extra});
const raw=(dezenas:number[],tiers:unknown[],extra:Record<string,unknown>={})=>({numero:100,dataApuracao:'28/12/2026',listaDezenas:dezenas,listaRateioPremio:tiers,...extra});
const tier=(descricaoFaixa:string,valorPremio=100,faixa=1)=>({descricaoFaixa,valorPremio,faixa});
describe('Entrega diária e segurança',()=>{
 it('Dia de Sorte somente de segunda a sábado',()=>expect(DAILY_CALENDAR.diadesorte).toEqual([1,2,3,4,5,6]));
 it('BRT mantém a data anterior antes de 03h UTC',()=>expect(brtParts(new Date('2026-12-29T02:59:00Z'))).toEqual({day:'2026-12-28',time:'23:59',weekday:1}));
 it('Todos os calendários excluem domingo',()=>expect(Object.values(DAILY_CALENDAR).every(d=>!d.includes(0))).toBe(true));
 it('Rejeita links externos, credenciais, query e outra modalidade',()=>{for(const u of ['https://evil.example/api/quina','https://servicebus2.caixa.gov.br.evil.example/portaldeloterias/api/quina','https://user@servicebus2.caixa.gov.br/portaldeloterias/api/quina','https://servicebus2.caixa.gov.br/portaldeloterias/api/quina?x=1','https://servicebus2.caixa.gov.br/portaldeloterias/api/megasena'])expect(officialApi(u,'quina')).toBe(false);expect(officialApi('https://servicebus2.caixa.gov.br/portaldeloterias/api/quina','quina')).toBe(true);});
 it('Não confere concurso ou data diferentes',()=>{expect(matchesDraw({concurso:100,data_sorteio_alvo:'2026-12-28'},{concurso:101,data:'2026-12-28'})).toBe(false);expect(()=>settleOfficial(bet('quina',[1,2,3,4,5]),{...raw([1,2,3,4,5],[tier('5 acertos')]),dataApuracao:'29/12/2026'})).toThrow('incompatível');});
 it('Não transforma ausência de valor em zero nem usa total do rateio',()=>{expect(prizeNumber(undefined)).toBeNull();expect(prizeNumber('R$ 1.234,56')).toBe(1234.56);expect(()=>settleOfficial(bet('quina',[1,2,3,4,5]),raw([1,2,3,4,5],[{descricaoFaixa:'5 acertos',valor_total:100000}]))).toThrow('individual');});
 it('Sem rateio oficial mantém conferência pendente',()=>expect(()=>settleOfficial(bet('quina',[1,2,3,4,5]),raw([1,2,3,4,5],[]))).toThrow('Rateio'));
});
describe('Premiação oficial nas nove modalidades',()=>{
 it('Mega-Sena: quadra',()=>expect(settleOfficial(bet('megasena',[1,2,3,4,50,60]),raw([1,2,3,4,5,6],[tier('4 acertos',20)])).amount).toBe(20));
 it('Quina: duque',()=>expect(settleOfficial(bet('quina',[1,2,20,30,40]),raw([1,2,3,4,5],[tier('2 acertos',10)])).amount).toBe(10));
 it('Lotofácil: onze pontos',()=>expect(settleOfficial(bet('lotofacil',[1,2,3,4,5,6,7,8,9,10,11,21,22,23,24]),raw(Array.from({length:15},(_,i)=>i+1),[tier('11 acertos',7)])).hits).toBe(11));
 it('Lotomania: principal e complementar têm prêmios independentes',()=>{const r=settleOfficial(bet('lotomania',Array.from({length:50},(_,i)=>i),{numeros_invertido:Array.from({length:50},(_,i)=>i+50)}),raw(Array.from({length:20},(_,i)=>i),[tier('20 acertos',500),tier('0 acertos',100)]));expect(r.amount).toBe(600);expect(r.hits2).toBe(0);});
 it('Super Sete compara por coluna, não por conjunto',()=>{const r=settleOfficial(bet('supersete',[1,2,3,4,5,6,7]),raw([7,6,5,4,3,2,1],[tier('3 acertos',20)]));expect(r.hits).toBe(1);expect(r.amount).toBe(0);});
 it('Dia de Sorte soma prêmio dos números e do mês',()=>expect(settleOfficial(bet('diadesorte',[1,2,3,4,5,6,7],{mes_da_sorte:'Janeiro'}),raw([1,2,3,4,5,6,7],[tier('7 acertos',200),tier('Mês da Sorte',5)],{nomeMesSorte:'JANEIRO'})).amount).toBe(205));
 it('Timemania soma o time independentemente dos números',()=>expect(settleOfficial(bet('timemania',[1,2,3,4,5,6,7,8,9,10],{time_timemania:'Flamengo/RJ'}),raw([1,2,3,4,5,6,7],[tier('7 acertos',500),tier('Time do Coração',8)],{nomeTimeCoracaoMesSorte:'FLAMENGO/RJ'})).amount).toBe(508));
 it('+Milionária não premia trevos incompatíveis',()=>{const r=settleOfficial(bet('maismilionaria',[1,2,3,4,5,6],{trevos_maismilionaria:[1,2]}),raw([1,2,3,4,5,6],[tier('6 acertos + 2 trevos',1000),tier('6 acertos + 1 ou nenhum trevo',50)],{listaTrevos:[3,4]}));expect(r.amount).toBe(50);expect(r.clovers).toBe(0);});
 it('Dupla Sena usa o rateio independente de cada sorteio',()=>{const r=settleOfficial(bet('duplasena',[1,2,3,4,5,6]),raw([1,2,3,4,5,6],[tier('6 acertos',100,1),tier('3 acertos',10,8)],{listaDezenasSegundoSorteio:[1,2,3,40,41,42]}));expect(r.hits1).toBe(6);expect(r.hits2).toBe(3);expect(r.amount).toBe(110);});
 it('Não chama um acerto sem faixa de prêmio',()=>expect(settleOfficial(bet('quina',[1,20,30,40,50]),raw([1,2,3,4,5],[tier('2 acertos',10)])).premiada).toBe(false));
});
describe('Próximo sorteio a partir do último resultado',()=>{
 it('Lê a data e o número do espelho',()=>expect(nextDraw({concurso:7197,dataProximoConcurso:'29/12/2026',proximoConcurso:7198})).toEqual({concurso:7198,data:'2026-12-29'}));
 it('Lê o formato da CAIXA',()=>expect(nextDraw({numero:3099,dataProximoConcurso:'01/01/2027',numeroConcursoProximo:3100})).toEqual({concurso:3100,data:'2027-01-01'}));
 it('Sem data do próximo sorteio não confirma concurso',()=>{expect(nextDraw({concurso:7197})).toBeNull();expect(nextDraw(null)).toBeNull();});
});
