type Dependencies = {
  corsHeaders: Record<string, string>;
  authorize: (token: string) => Promise<200 | 401 | 403>;
  validateQuery: (query: Record<string, string>) => void;
  verify: (authorization: string) => Promise<Response>;
};

// O endpoint legado nunca calcula prêmios nem escreve resultados por conta própria.
export function createVerificationHandler(deps: Dependencies) {
  return async (req: Request): Promise<Response> => {
    const json = (body: unknown, status = 200) => new Response(JSON.stringify(body), {
      status, headers: { ...deps.corsHeaders, 'Content-Type': 'application/json' },
    });
    if (req.method === 'OPTIONS') return new Response('ok', { headers: deps.corsHeaders });
    if (!['POST', 'GET'].includes(req.method)) return json({ error: 'Método não permitido' }, 405);
    const authorization = req.headers.get('Authorization');
    if (!authorization?.startsWith('Bearer ') || !authorization.slice(7).trim()) {
      return json({ error: 'Não autorizado' }, 401);
    }
    try {
      const status = await deps.authorize(authorization.slice(7));
      if (status !== 200) return json({ error: 'Acesso exclusivo do administrador' }, status);
      try {
        deps.validateQuery(Object.fromEntries(new URL(req.url).searchParams));
      } catch {
        return json({ error: 'Pedido inválido' }, 400);
      }
      const response = await deps.verify(authorization);
      if (!response.ok) return json({ error: 'Não foi possível concluir a conferência' }, response.status);
      return json(await response.json());
    } catch {
      return json({ error: 'Conferência indisponível. Tente novamente mais tarde.' }, 503);
    }
  };
}