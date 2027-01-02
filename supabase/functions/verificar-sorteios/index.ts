import { createClient } from 'npm:@supabase/supabase-js@2';
import { corsHeaders } from 'npm:@supabase/supabase-js@2/cors';
import { z } from 'npm:zod@3';
import { isPrivateAccount } from '../_shared/private-access.ts';
import { createVerificationHandler } from './handler.ts';

const handler = createVerificationHandler({
  corsHeaders,
  authorize: async (token) => {
    const client = createClient(Deno.env.get('SUPABASE_URL')!, Deno.env.get('SUPABASE_ANON_KEY')!, {
      auth: { persistSession: false },
    });
    const { data, error } = await client.auth.getUser(token);
    if (error || !data.user) return 401;
    return isPrivateAccount(data.user.email, Deno.env.get('PRIVATE_EMAIL')) ? 200 : 403;
  },
  validateQuery: (query) => {
    z.object({ force: z.enum(['0', '1']).optional() }).strict().parse(query);
  },
  verify: async (authorization) => {
    // Reusa a conferência atômica por concurso/data exatos. Não encaminha
    // force, conteúdo do cliente, chaves de cron nem credenciais privilegiadas.
    return await fetch(`${Deno.env.get('SUPABASE_URL')}/functions/v1/conferidor-v23`, {
      method: 'POST',
      headers: { Authorization: authorization, apikey: Deno.env.get('SUPABASE_ANON_KEY')!, 'Content-Type': 'application/json' },
      body: '{}',
      signal: AbortSignal.timeout(120000),
      redirect: 'error',
    });
  },
});
Deno.serve(handler);
