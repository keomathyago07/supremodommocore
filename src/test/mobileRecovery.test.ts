import {it,expect,vi} from 'vitest';
import {readFileSync} from 'node:fs';
import {runInNewContext} from 'node:vm';
function recovery(fail=false){
 const handlers:Record<string,(e:any)=>void>={};
 const remove=vi.fn().mockResolvedValue(true),unregister=vi.fn().mockResolvedValue(true);
 const caches={keys:fail?vi.fn().mockRejectedValue(new Error('Storage bloqueado')):vi.fn().mockResolvedValue(['dommo-v3-static','dommo-v3-dynamic','workbox-precache-v2-http://localhost:8080/','firebase-messaging-cache','outro-app']),delete:remove};
 const self={registration:{scope:'http://localhost:8080/',unregister},skipWaiting:vi.fn(),addEventListener:(name:string,fn:(e:any)=>void)=>{handlers[name]=fn;},clients:{claim:vi.fn().mockResolvedValue(undefined),matchAll:vi.fn().mockResolvedValue([])}};
 runInNewContext(readFileSync('public/sw.js','utf8'),{self,caches,Promise});
 let work:Promise<unknown>=Promise.resolve();handlers.activate({waitUntil:(p:Promise<unknown>)=>{work=p;}});
 return {work,remove,unregister};
}
it('Recuperação móvel remove só os caches do app e desregistra o worker antigo',async()=>{
 const r=recovery();await r.work;
 expect(r.remove.mock.calls.map(c=>c[0])).toEqual(['dommo-v3-static','dommo-v3-dynamic','workbox-precache-v2-http://localhost:8080/']);
 expect(r.unregister).toHaveBeenCalledOnce();
});
it('Mesmo com armazenamento bloqueado o worker antigo é desregistrado',async()=>{
 const r=recovery(true);await expect(r.work).rejects.toThrow('Storage bloqueado');expect(r.unregister).toHaveBeenCalledOnce();
});
