// Only documents and worker entry points in the bench scope need these
// response headers. Never store or proxy outside requests, or cache meshes.
self.addEventListener('install',event=>event.waitUntil(self.skipWaiting()))
self.addEventListener('activate',event=>event.waitUntil(self.clients.claim()))
self.addEventListener('fetch',event=>{
 const req=event.request
 if(req.method!=='GET'||!req.url.startsWith(self.registration.scope))return
 if(req.mode!=='navigate'&&req.destination!=='worker'&&req.destination!=='sharedworker')return
 event.respondWith((async()=>{
  const response=await fetch(req)
  if(!response.ok||response.type!=='basic'||response.redirected)return response
  const headers=new Headers(response.headers)
  headers.set('Cross-Origin-Opener-Policy','same-origin')
  headers.set('Cross-Origin-Embedder-Policy','require-corp')
  return new Response(response.body,{status:response.status,statusText:response.statusText,headers})
 })())
})
