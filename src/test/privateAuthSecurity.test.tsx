import { beforeEach, describe, expect, it, vi } from 'vitest';
import { render, screen, waitFor } from '@testing-library/react';
import { AuthProvider, useAuth } from '../hooks/useAuth';

const mocks = vi.hoisted(() => ({
  invoke: vi.fn(), getSession: vi.fn(), unsubscribe: vi.fn(),
  signInWithPassword: vi.fn(), signOut: vi.fn(), signUp: vi.fn(),
}));
vi.mock('@/integrations/supabase/client', () => ({ supabase: {
  functions: { invoke: mocks.invoke }, auth: {
    getSession: mocks.getSession,
    onAuthStateChange: () => ({ data: { subscription: { unsubscribe: mocks.unsubscribe } } }),
    signInWithPassword: mocks.signInWithPassword, signOut: mocks.signOut, signUp: mocks.signUp,
  },
} }));
let access: ReturnType<typeof useAuth>;
function Probe() {
  access = useAuth();
  return <div>{access.loading ? 'validando' : access.user ? 'privado' : 'bloqueado'}</div>;
}
beforeEach(() => {
  vi.clearAllMocks();
  mocks.getSession.mockResolvedValue({ data: { session: { access_token: 'test-session', user: { id: 'non-admin' } } } });
  mocks.invoke.mockResolvedValue({ data: { allowed: false }, error: null });
});
describe('Entrada administrativa exige validação do servidor', () => {
  it('uma sessão comum não libera conteúdo privado', async () => {
    render(<AuthProvider><Probe /></AuthProvider>);
    await screen.findByText('bloqueado');
    expect(access.user).toBeNull(); expect(access.session).toBeNull();
    expect(mocks.invoke).toHaveBeenCalledWith('private-session', { headers: { Authorization: 'Bearer test-session' } });
  });
  it('erro na validação mantém a entrada bloqueada', async () => {
    mocks.invoke.mockRejectedValue(new Error('unavailable'));
    render(<AuthProvider><Probe /></AuthProvider>);
    await screen.findByText('bloqueado'); expect(access.user).toBeNull();
  });
  it('somente a autorização explícita do servidor libera a sessão', async () => {
    mocks.invoke.mockResolvedValue({ data: { allowed: true }, error: null });
    render(<AuthProvider><Probe /></AuthProvider>);
    await screen.findByText('privado'); expect(access.user?.id).toBe('non-admin');
  });
  it('cadastro público não chama o serviço de criação de contas', async () => {
    render(<AuthProvider><Probe /></AuthProvider>);
    await waitFor(() => expect(access.loading).toBe(false));
    await expect(access.signUp('visitor@example.com', 'test-password')).rejects.toThrow('Cadastro público desativado');
    expect(mocks.signUp).not.toHaveBeenCalled();
  });
});