import { createContext, useContext, useEffect, useState, type ReactNode } from 'react';
import { useQueryClient } from '@tanstack/react-query';
import { useAuth } from '@/hooks/useAuth';
import { supabase } from '@/integrations/supabase/client';
const SyncContext=createContext('Conectando');
export const useOperationsSync=()=>useContext(SyncContext);
export function OperationsSyncProvider({children}:{children:ReactNode}) {
  const {user}=useAuth(); const qc=useQueryClient(); const [status,setStatus]=useState('Conectando');
  useEffect(()=>{
    if(!user)return; let stopped=false; let retries=0; let subscribed=false; let epoch=0;
    let ch:ReturnType<typeof supabase.channel>; let timer:ReturnType<typeof setTimeout>; let debounce:ReturnType<typeof setTimeout>;
    const refresh=()=>{clearTimeout(debounce);setStatus('Processando');debounce=setTimeout(()=>{void qc.invalidateQueries({queryKey:['operations']});void qc.invalidateQueries({queryKey:['agenda']});window.dispatchEvent(new Event('operations-changed'));if(!stopped)setStatus('Conectado');},250);};
    const connect=async()=>{
      if(stopped)return;const current=++epoch;if(ch)await supabase.removeChannel(ch);if(stopped||current!==epoch)return;setStatus('Conectando');
      ch=supabase.channel(`operacoes:${user.id}`,{config:{private:true}}).on('broadcast',{event:'changed'},refresh).subscribe(s=>{
        if(stopped||current!==epoch)return;
        if(s==='SUBSCRIBED') { retries=0; if(subscribed)refresh();else {const q=qc.getQueryState(['operations','performance']);if(q&&Date.now()-q.dataUpdatedAt>10000)refresh();else setStatus('Conectado');}subscribed=true; }
        else if(s==='CHANNEL_ERROR'||s==='TIMED_OUT'||s==='CLOSED') {setStatus('Falhou — reconectando');clearTimeout(timer);timer=setTimeout(()=>{void connect();},Math.min(30000,1000*2**retries++));}
      });
    };
    const resume=()=>{if(!navigator.onLine)return;if(!subscribed)void connect();else refresh();}; const offline=()=>{subscribed=false;setStatus('Sem conexão');};
    connect();window.addEventListener('online',resume);window.addEventListener('offline',offline);window.addEventListener('focus',resume);
    return()=>{stopped=true;clearTimeout(timer);clearTimeout(debounce);void supabase.removeChannel(ch);window.removeEventListener('online',resume);window.removeEventListener('offline',offline);window.removeEventListener('focus',resume);};
  },[user?.id,qc]);
  return <SyncContext.Provider value={status}>{children}</SyncContext.Provider>;
}
