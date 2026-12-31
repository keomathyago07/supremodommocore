import {isPrivateAccount} from '../_shared/private-access.ts';
import {createClient} from 'npm:@supabase/supabase-js@2';
import {corsHeaders} from 'npm:@supabase/supabase-js@2/cors';
import {z} from 'npm:zod@3';
import {authenticateCronRequest} from '../_shared/cron-auth.ts';
import {brtParts,matchesDraw,normalizeDate,officialApi} from '../_shared/daily-rules.ts';
import {settleOfficial} from '../_shared/settlement.ts';
import {fetchSettlementSource,validateSettlementSource} from '../_shared/settlement-source.ts';
Deno.serve(async req=>{
  const json=(body:unknown,status=200)=>new Response(JSON.stringify(body),{status,headers:{...corsHeaders,'Content-Type':'application/json'}});
  if(req.method==='OPTIONS')return new Response('ok',{headers:corsHeaders});
  const db=createClient(Deno.env.get('SUPABASE_URL')!,Deno.env.get('SUPABASE_SERVICE_ROLE_KEY')!,{auth:{persistSession:false}});
  let input:{loteria?:string;concurso?:number};try{input=z.object({loteria:z.string().regex(/^[a-z]+$/).max(30).optional(),concurso:z.number().int().positive().optional()}).strict().parse(await req.json().catch(()=>({})));}catch{return json({error:'Pedido inválido'},400);}
  let userId:string|undefined;let scheduled=authenticateCronRequest(req)===null;
  // Compatibilidade com o agendamento anterior: chave privada nunca retornada.
  if(!scheduled&&req.headers.has('x-cron-key')){const {data}=await db.from('cron_keys').select('chave').eq('nome','conferencia').maybeSingle();scheduled=!!data&&data.chave===req.headers.get('x-cron-key');if(!scheduled)return json({error:'Unauthorized'},401);}
  if(!scheduled){const token=req.headers.get('Authorization')?.replace(/^Bearer /,'');if(!token)return json({error:'Unauthorized'},401);const {data,error}=await db.auth.getUser(token);if(error||!data.user)return json({error:'Unauthorized'},401);if(!isPrivateAccount(data.user.email,Deno.env.get('PRIVATE_EMAIL')))return json({error:'Acesso exclusivo do administrador'},403);userId=data.user.id;}
  const started=Date.now();const now=brtParts();
  // Apostas de dias anteriores podem ser retomadas; o bloqueio das 21:30 permanece por aposta.
  try{
    const bets:any[]=[];
    while(bets.length<500){let q=db.from('apostas_confirmadas').select('*').neq('status_verificacao','verificada').eq('concurso_invalido',false).order('horario_confirmacao',{ascending:false}).order('id').range(bets.length,bets.length+99);if(userId)q=q.eq('user_id',userId);if(input.loteria)q=q.eq('loteria',input.loteria);if(input.concurso)q=q.eq('concurso',input.concurso);const {data,error}=await q;if(error)throw error;if(!data?.length)break;bets.push(...data);}
    const users=new Set<string>(userId?[userId]:bets.map(b=>b.user_id));const counts=new Map<string,{conferidas:number;pendentes:number;motivos:Set<string>;fontes:Set<string>}>();for(const u of users)counts.set(u,{conferidas:0,pendentes:0,motivos:new Set(),fontes:new Set()});
    const cache=new Map<string,any>();let fetched=0;
    for(const bet of bets){const c=counts.get(bet.user_id)!;
      try{
        if(!bet.data_sorteio_alvo||bet.data_sorteio_alvo>now.day||(bet.data_sorteio_alvo===now.day&&now.time<'21:30'))throw new Error('Aguardando a data e o horário do sorteio');
        if(!Number.isInteger(bet.concurso)||bet.concurso<=0)throw new Error('Aposta sem número de concurso');
        const key=`${bet.user_id}:${bet.loteria}:${bet.concurso}`;
        if(!cache.has(key)){
          const {data:stored,error}=await db.from('resultados_sorteios').select('concurso,data_apuracao,raw_response').eq('loteria',bet.loteria).eq('concurso',bet.concurso).maybeSingle();if(error)throw error;
          if(stored&&!matchesDraw(bet,{concurso:stored.concurso,data:normalizeDate(stored.data_apuracao)})){cache.set(key,{error:'Data da aposta incompatível com o concurso registrado'});}
          else if(stored?.raw_response&&(()=>{try{validateSettlementSource(bet,stored.raw_response);return true;}catch{return false;}})()){cache.set(key,stored.raw_response);}
          else if(fetched>=12){throw new Error('Concurso aguardando próxima execução (limite por ciclo)');}
          else{
            fetched++;const {data:source}=await db.from('fontes_loterias').select('api_url').eq('user_id',bet.user_id).eq('loteria',bet.loteria).maybeSingle();
            const base=source?.api_url??`https://servicebus2.caixa.gov.br/portaldeloterias/api/${bet.loteria}`;if(!officialApi(base,bet.loteria))throw new Error('Link oficial inválido');
            try{cache.set(key,await fetchSettlementSource(bet,base));}catch(e){cache.set(key,{error:(e as Error).message});}
          }
        }
        const raw=cache.get(key);if(raw.error)throw new Error(raw.error);
        const r=settleOfficial(bet,raw);c.fontes.add(raw._fonte);
        const {data:changed,error}=await db.rpc('registrar_conferencia_oficial',{p_aposta_id:bet.id,p_resultado:{concurso:r.concurso,data:r.data,numeros:r.numbers,numeros2:r.numbers2,acertos1:r.hits1,acertos2:r.hits2,acertos:r.hits,valor:r.amount,faixa:r.description,premiada:r.premiada,mes_acertou:r.monthHit,time_acertou:r.teamHit,trevos_acertados:r.clovers,trevos:r.trevos,raw}});
        if(error)throw error;if(changed)c.conferidas++;
      }catch(e){c.pendentes++;c.motivos.add((e as Error).message);}
    }
    for(const [u,c]of counts){const {error}=await db.from('execucoes_operacionais').insert({user_id:u,modulo:'conferencia',origem:scheduled?'servidor':'manual',status:c.pendentes?'aguardando':'ok',conferidas:c.conferidas,pendentes:c.pendentes,duracao_ms:Date.now()-started,detalhe:[c.fontes.size?`Fontes: ${[...c.fontes].join(', ')}`:'',...c.motivos].filter(Boolean).join(' · ').slice(0,2000)||'Conferência concluída'});if(error)console.error('Falha ao registrar execução',error.message);}
    const total=[...counts.values()].reduce((a,c)=>({conferidas:a.conferidas+c.conferidas,pendentes:a.pendentes+c.pendentes}),{conferidas:0,pendentes:0});
    return json({ok:true,...total,disponivel_em:'21:30 BRT',mensagem:total.pendentes?'Há apostas aguardando resultado compatível; nenhum prêmio foi estimado.':'Conferência concluída.'});
  }catch(e){console.error('Conferência falhou',(e as Error).message);if(userId)await db.from('execucoes_operacionais').insert({user_id:userId,modulo:'conferencia',origem:'manual',status:'erro',duracao_ms:Date.now()-started,detalhe:(e as Error).message});return json({error:(e as Error).message},500);}
});
