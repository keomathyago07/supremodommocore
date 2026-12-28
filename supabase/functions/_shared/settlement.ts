import {matchesDraw,normalizeDate,prizeNumber} from './daily-rules.ts';
type Json=Record<string,any>;
const fold=(s:unknown)=>String(s??'').normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase();
const nums=(v:unknown):number[]=>Array.isArray(v)?v.map(Number):[];
const count=(b:number[],d:number[])=>b.filter(n=>new Set(d).has(n)).length;
export function settleOfficial(b:Json,raw:Json){
  const draw={concurso:Number(raw.numero??raw.concurso??raw.numero_concurso),data:normalizeDate(raw.dataApuracao??raw.data??raw.data_concurso)};
  if(!matchesDraw(b,draw))throw new Error('Concurso ou data incompatível com a aposta');
  const d=nums(raw.listaDezenas??raw.dezenas);if(!d.length)throw new Error('Resultado oficial incompleto');
  const b1=nums(b.numeros);const lottery=b.loteria;let a1=count(b1,d),a2=0;
  const d2=nums(raw.listaDezenasSegundoSorteio??raw.dezenasSegundoSorteio??raw.dezenas_2??raw.dezenas2);
  const inverse=nums(b.numeros_invertido);
  if(lottery==='supersete'){if(d.length!==7||b1.length!==7)throw new Error('Colunas incompletas');a1=b1.filter((n,i)=>n===d[i]).length;}
  if(lottery==='duplasena'){if(!d2.length)throw new Error('Segundo sorteio oficial ausente');a2=count(b1,d2);}
  if(lottery==='lotomania'&&inverse.length)a2=count(inverse,d);
  const month=fold(raw.nomeMesSorte??raw.mesSorte??raw.mes_da_sorte);const team=fold(raw.nomeTimeCoracaoMesSorte??raw.timeCoracao??raw.time_coracao);
  const trevos=nums(raw.listaTrevos??raw.trevos);
  if(lottery==='diadesorte'&&!month)throw new Error('Mês oficial ausente');
  if(lottery==='timemania'&&!team)throw new Error('Time oficial ausente');
  if(lottery==='maismilionaria'&&trevos.length!==2)throw new Error('Trevos oficiais ausentes');
  const monthHit=lottery==='diadesorte'&&!!b.mes_da_sorte&&fold(b.mes_da_sorte)===month;
  const teamHit=lottery==='timemania'&&!!b.time_timemania&&fold(b.time_timemania)===team;
  const clovers=count(nums(b.trevos_maismilionaria),trevos);
  const tiers:Json[]=raw.listaRateioPremio??raw.premiacoes??raw.premiacao??[];
  if(!Array.isArray(tiers)||!tiers.length)throw new Error('Rateio oficial ainda não publicado');
  const matched:Json[]=[];
  const select=(hits:number,second=false)=>{
    for(const p of tiers){const desc=fold(p.descricaoFaixa??p.descricao??p.acertos??p.nome);const f=Number(p.faixa);
      if(lottery==='duplasena'){
        if(Number.isFinite(f)&&f>0&&((second&&f<=4)||(!second&&f>4)))continue;
        if(!f && (second ? !/2|segundo/.test(desc) : /2[ºo]|segundo/.test(desc)))continue;
      }
      if(/mes da sorte/.test(desc)){if(monthHit)matched.push(p);continue;}
      if(/time do coracao/.test(desc)){if(teamHit)matched.push(p);continue;}
      const n=desc.match(/(\d+)\s*(?:acerto|ponto|numero|coluna)/);if(!n||Number(n[1])!==hits)continue;
      if(lottery==='maismilionaria') {const t=desc.match(/(?:\+|e|com)\s*(\d+)(?:\s*ou\s*(?:nenhum|0))?\s*trevo/);if(!t)continue;if(clovers!==Number(t[1])&&!(clovers===0&&/ou\s*(nenhum|0)/.test(desc)))continue;}
      matched.push(p);
    }
  };
  select(a1);
  if(lottery==='duplasena')select(a2,true);
  if(lottery==='lotomania'&&inverse.length)select(a2);
  let amount=0;for(const p of matched){const value=prizeNumber(p.valorPremio??p.valor_premio??p.valor);if(value===null)throw new Error('Valor individual da faixa ainda não publicado');amount+=value;}
  const description=matched.map(p=>String(p.descricaoFaixa??p.descricao??p.acertos??p.nome)).join(' · ')||null;
  return {...draw,numbers:d,numbers2:d2,hits1:a1,hits2:a2,hits:Math.max(a1,a2),amount:Number(amount.toFixed(2)),description,monthHit,teamHit,clovers,trevos,premiada:matched.length>0&&amount>0};
}
