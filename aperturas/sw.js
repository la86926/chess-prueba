/* Chess de L · funciona sin internet
   Guarda la web completa en el dispositivo (la lista está en sw-lista.js, que genera
   tools/lista-offline.py). La portada se pide siempre primero a internet; el resto,
   que lleva su versión en ?v=, sale de lo guardado. El avance no pasa por aquí:
   vive en el almacenamiento del navegador. En la app Android no se usa. */
importScripts('sw-lista.js');
const BASE=new URL('./',self.location).pathname,PREFIJO='chessdel:'+BASE+':',NOMBRE=PREFIJO+self.SW_VERSION;
const FIREBASE=['app','auth','firestore'].map(n=>'https://www.gstatic.com/firebasejs/12.18.0/firebase-'+n+'.js');
const abs=u=>new URL(u,self.location).href,LISTA=abs('sw-lista.json');

self.addEventListener('install',e=>e.waitUntil(guardarTodo().then(()=>self.skipWaiting())));
async function guardarTodo(){
  const nueva=await caches.open(NOMBRE);
  /* lo que no cambió se copia de la versión anterior en lugar de volver a descargarlo */
  const previas=[];
  for(const n of await caches.keys()){
    if(!n.startsWith(PREFIJO)||n===NOMBRE)continue;
    const c=await caches.open(n),r=await c.match(LISTA);
    if(r)previas.push({c,l:await r.json()});
  }
  const cola=Object.keys(self.SW_LISTA);
  async function uno(){
    while(cola.length){
      const u=cola.shift(),h=self.SW_LISTA[u];let r=null;
      for(const p of previas){
        const k=Object.keys(p.l).find(x=>p.l[x]===h&&x.split('?')[0]===u.split('?')[0]);
        if(k&&(r=await p.c.match(abs(k))))break;
      }
      if(!r){r=await fetch(abs(u),{cache:'no-cache'});if(!r.ok)throw new Error(u+' '+r.status);}
      await nueva.put(abs(u),r);
    }
  }
  await Promise.all([uno(),uno(),uno(),uno()]);
  await Promise.all(FIREBASE.map(async u=>{try{const r=await fetch(u,{mode:'cors'});if(r.ok)await nueva.put(u,r);}catch(e){}}));
  await nueva.put(LISTA,new Response(JSON.stringify(self.SW_LISTA)));
}
self.addEventListener('activate',e=>e.waitUntil((async()=>{
  for(const n of await caches.keys())if(n.startsWith(PREFIJO)&&n!==NOMBRE)await caches.delete(n);
  await self.clients.claim();
})()));

/* Safari pide el audio por trozos (Range) y exige una respuesta 206 */
async function trozo(req,r){
  const m=/bytes=(\d*)-(\d*)/.exec(req.headers.get('range')||'');if(!m||!r)return r;
  const b=await r.arrayBuffer(),n=b.byteLength,a=m[1]?+m[1]:n-(+m[2]),z=m[1]&&m[2]?Math.min(+m[2],n-1):n-1;
  return new Response(b.slice(a,z+1),{status:206,headers:{'Content-Type':r.headers.get('Content-Type')||'audio/mpeg','Content-Range':'bytes '+a+'-'+z+'/'+n,'Content-Length':String(z-a+1),'Accept-Ranges':'bytes'}});
}
async function portada(req,u){
  const c=await caches.open(NOMBRE),guardada=()=>c.match(abs('index.html'));
  const red=fetch(req);
  /* conexión muy lenta: a los 4 s se abre lo guardado (salvo que se esté actualizando a propósito) */
  if(!u.searchParams.has('v')){
    const g=await guardada();
    if(g)return Promise.race([red.catch(()=>g),new Promise(s=>setTimeout(()=>s(g),4000))]);
  }
  try{return await red;}catch(e){return (await guardada())||Response.error();}
}
self.addEventListener('fetch',e=>{
  const req=e.request;if(req.method!=='GET')return;
  const u=new URL(req.url);
  if(FIREBASE.includes(u.href)){e.respondWith((async()=>(await caches.match(u.href))||fetch(req))());return;}
  if(u.origin!==self.location.origin||!u.pathname.startsWith(BASE))return;
  const ruta=u.pathname.slice(BASE.length);
  if(ruta==='version.json'||ruta.startsWith('sw'))return; /* siempre de internet */
  if(req.mode==='navigate'&&(ruta===''||ruta==='index.html')){e.respondWith(portada(req,u));return;}
  e.respondWith((async()=>{
    const c=await caches.open(NOMBRE),igual=await c.match(u.origin+u.pathname+u.search);
    if(igual)return req.headers.has('range')?trozo(req,igual):igual;
    try{return await fetch(req);}
    catch(err){const r=await c.match(req.url,{ignoreSearch:true});if(!r)throw err;return req.headers.has('range')?trozo(req,r):r;}
  })());
});
