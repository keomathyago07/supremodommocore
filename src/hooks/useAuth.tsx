import { createContext, useContext, useEffect, useState, ReactNode } from 'react';
import { User, Session } from '@supabase/supabase-js';
import { supabase } from '@/integrations/supabase/client';

interface AuthContextType {
  user: User | null;
  session: Session | null;
  loading: boolean;
  signIn: (email: string, password: string) => Promise<void>;
  signUp: (email: string, password: string) => Promise<void>;
  signOut: () => Promise<void>;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [session, setSession] = useState<Session | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let alive=true, epoch=0;
    const apply=async (candidate:Session|null)=>{
      const current=++epoch;
      setLoading(true);
      let allowed=false;
      try {
        if(candidate){
          const {data,error}=await supabase.functions.invoke('private-session',{headers:{Authorization:`Bearer ${candidate.access_token}`}});
          allowed=!error&&data?.allowed===true;
        }
      } catch { /* Falha fechada: não expõe telas privadas. */ }
      if(!alive||current!==epoch)return;
      setSession(allowed?candidate:null);setUser(allowed?candidate?.user??null:null);setLoading(false);
    };
    const {data:{subscription}}=supabase.auth.onAuthStateChange((_event,candidate)=>{
      // Não aguarda chamadas de Auth dentro do callback, evitando deadlock.
      setTimeout(()=>void apply(candidate),0);
    });
    supabase.auth.getSession().then(({data})=>apply(data.session)).catch(()=>apply(null));
    return ()=>{alive=false;epoch++;subscription.unsubscribe();};
  }, []);

  const signIn = async (email: string, password: string) => {
    const { error } = await supabase.auth.signInWithPassword({ email, password });
    if (error) throw error;
    const {data:access,error:accessError}=await supabase.functions.invoke('private-session');
    if(accessError||access?.allowed!==true){await supabase.auth.signOut();throw new Error('Acesso exclusivo do administrador ou validação indisponível');}
  };

  const signUp = async (_email: string, _password: string) => {
    throw new Error('Cadastro público desativado. Acesso exclusivo do administrador.');
  };

  const signOut = async () => {
    const { error } = await supabase.auth.signOut();
    if (error) throw error;
  };

  return (
    <AuthContext.Provider value={{ user, session, loading, signIn, signUp, signOut }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (!context) throw new Error('useAuth must be used within AuthProvider');
  return context;
}
