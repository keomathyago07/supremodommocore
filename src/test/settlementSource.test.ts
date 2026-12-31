import {describe,it,expect,vi,beforeAll,afterAll} from 'vitest';
beforeAll(()=>vi.stubGlobal('AbortSignal',{timeout:()=>new AbortController().signal}));
afterAll(()=>vi.unstubAllGlobals());
import {fetchSettlementSource,validateSettlementSource} from '../../supabase/functions/_shared/settlement-source';
import {settleOfficial} from '../../supabase/functions/_shared/settlement';
import {isPrivateAccount} from '../../supabase/functions/_shared/private-access';
const bet={loteria:'quina',concurso:7198,data_sorteio_alvo:'2026-12-29',numeros:[1,2,20,30,40]};
const draw={concurso:7198,data:'29/12/2026',dezenas:['01','02','03','04','05'],premiacoes:[{descricao:'2 acertos',faixa:4,valorPremio:7.5}]};
const base='https://servicebus2.caixa.gov.br/portaldeloterias/api/quina';
describe('Espelho autorizado',()=>{
 it('CAIXA 403 recorre ao concurso exato no espelho, sem transmitir aposta',async()=>{
  const request=vi.fn().mockResolvedValueOnce(new Response('',{status:403})).mockResolvedValueOnce(Response.json(draw));
  const raw=await fetchSettlementSource(bet,base,request);
  expect(raw._fonte).toBe('loteriascaixa-api');expect(settleOfficial(bet,raw).amount).toBe(7.5);
  expect(request.mock.calls[1][0]).toBe('https://loteriascaixa-api.herokuapp.com/api/quina/7198');
  expect(request.mock.calls[1][1].body).toBeUndefined();
 });
 it('Rejeita data diferente no espelho',async()=>{
  const request=vi.fn().mockResolvedValueOnce(new Response('',{status:403})).mockResolvedValueOnce(Response.json({...draw,data:'30/12/2026'}));
  await expect(fetchSettlementSource(bet,base,request)).rejects.toThrow('incompatível');
 });
 it('Sem valor individual não grava prêmio zero',async()=>{
  const request=vi.fn().mockResolvedValueOnce(new Response('',{status:403})).mockResolvedValueOnce(Response.json({...draw,premiacoes:[{descricao:'2 acertos'}]}));
  await expect(fetchSettlementSource(bet,base,request)).rejects.toThrow('individual');
 });
 it('Recusa fonte persistida não autorizada',()=>expect(()=>validateSettlementSource(bet,{...draw,_fonte:'desconhecida'})).toThrow('não autorizada'));
 it('Recusa modalidade que injeta caminho',async()=>{const request=vi.fn();await expect(fetchSettlementSource({...bet,loteria:'../quina'},base,request)).rejects.toThrow('inválida');expect(request).not.toHaveBeenCalled();});
});
describe('Acesso privado verificado no servidor',()=>{
 it('Só aceita o administrador configurado',()=>{expect(isPrivateAccount('Admin@example.com',' admin@example.com ')).toBe(true);expect(isPrivateAccount('outro@example.com','admin@example.com')).toBe(false);});
 it('Configuração ausente nunca libera acesso',()=>{expect(isPrivateAccount('admin@example.com','')).toBe(false);expect(isPrivateAccount(null,'admin@example.com')).toBe(false);});
});
