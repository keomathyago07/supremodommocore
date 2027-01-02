import { describe, expect, it, vi } from 'vitest';
import { z } from 'zod';
import { createVerificationHandler } from '../../supabase/functions/verificar-sorteios/handler';
import { settleOfficial } from '../../supabase/functions/_shared/settlement';

function setup(status: 200 | 401 | 403 = 200) {
  const authorize = vi.fn().mockResolvedValue(status);
  const verify = vi.fn().mockResolvedValue(Response.json({ ok: true, conferidas: 0, pendentes: 1 }));
  const handler = createVerificationHandler({
    corsHeaders: {}, authorize, verify,
    validateQuery: query => { z.object({ force: z.enum(['0', '1']).optional() }).strict().parse(query); },
  });
  return { handler, authorize, verify };
}
const request = (query = '') => new Request(`https://app.example/verificar-sorteios${query}`, {
  method: 'POST', headers: { Authorization: 'Bearer test-session', 'Content-Type': 'application/json' },
  body: JSON.stringify({ user_id: 'other-user', valor_premio: 1000000 }),
});

describe('Conferência legada protegida', () => {
  it('não executa sem sessão', async () => {
    const s = setup();
    expect((await s.handler(new Request('https://app.example/verificar-sorteios'))).status).toBe(401);
    expect(s.authorize).not.toHaveBeenCalled(); expect(s.verify).not.toHaveBeenCalled();
  });
  it('recusa token inválido antes da conferência', async () => {
    const s = setup(401); expect((await s.handler(request())).status).toBe(401);
    expect(s.verify).not.toHaveBeenCalled();
  });
  it('recusa usuário que não é administrador mesmo com force=1', async () => {
    const s = setup(403); expect((await s.handler(request('?force=1'))).status).toBe(403);
    expect(s.verify).not.toHaveBeenCalled();
  });
  it('administrador usa a conferência segura sem repassar force, usuário ou prêmio', async () => {
    const s = setup(); const response = await s.handler(request('?force=1'));
    expect(response.status).toBe(200);
    expect(s.verify).toHaveBeenCalledExactlyOnceWith('Bearer test-session');
    expect(await response.json()).toEqual({ ok: true, conferidas: 0, pendentes: 1 });
  });
  it('rejeita parâmetros de consulta não suportados', async () => {
    const s = setup(); expect((await s.handler(request('?user_id=other'))).status).toBe(400);
    expect(s.verify).not.toHaveBeenCalled();
  });
  it('falha fechada quando a validação de acesso está indisponível', async () => {
    const s = setup(); s.authorize.mockRejectedValue(new Error('internal detail'));
    const response = await s.handler(request()); expect(response.status).toBe(503);
    expect(await response.text()).not.toContain('internal detail'); expect(s.verify).not.toHaveBeenCalled();
  });
});

describe('Prêmios exigem concurso e data da aposta', () => {
  const bet = { loteria: 'quina', concurso: 7198, data_sorteio_alvo: '2026-12-29', numeros: [1, 2, 3, 4, 5] };
  const raw = { concurso: 7198, data: '29/12/2026', dezenas: ['01', '02', '03', '04', '05'], premiacoes: [{ descricao: '5 acertos', valorPremio: 100 }] };
  it('não calcula prêmio usando o resultado mais recente de outro concurso', () => {
    expect(() => settleOfficial(bet, { ...raw, concurso: 7199 })).toThrow('incompatível');
  });
  it('não calcula prêmio quando a data do resultado difere da aposta', () => {
    expect(() => settleOfficial(bet, { ...raw, data: '30/12/2026' })).toThrow('incompatível');
  });
  it('calcula o valor publicado somente para concurso e data compatíveis', () => {
    expect(settleOfficial(bet, raw).amount).toBe(100);
  });
});