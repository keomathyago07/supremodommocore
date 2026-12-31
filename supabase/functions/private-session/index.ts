import {createClient} from 'npm:@supabase/supabase-js@2';
import {corsHeaders} from 'npm:@supabase/supabase-js@2/cors';
import {isPrivateAccount} from '../_shared/private-access.ts';
Deno.serve(async req=>{
 const json=(body:unknown,status=200)=>new Response(JSON.stringify(body),{status,headers:{...corsHeaders,'Content-Type':'application/json'}});
 if(req.method==='OPTIONS')return new Response('ok',{headers:corsHeaders});
 const token=req.headers.get('Authorization')?.replace(/^Bearer /,'');
 if(!token)return json({error:'Unauthorized'},401);
 const db=createClient(Deno.env.get('SUPABASE_URL')!,Deno.env.get('SUPABASE_ANON_KEY')!,{auth:{persistSession:false}});
 const {data,error}=await db.auth.getUser(token);
 if(error||!data.user)return json({error:'Unauthorized'},401);
 if(!isPrivateAccount(data.user.email,Deno.env.get('PRIVATE_EMAIL')))return json({error:'Acesso exclusivo do administrador'},403);
 return json({allowed:true});
});
