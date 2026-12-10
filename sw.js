// Service worker da Trilha v5.47.1: guarda o jogo e a arte para funcionar sem internet.
const CACHE='mdc-trilha-v5.47.1-c694eebf';
const SHELL=["./","index.html","manifest.webmanifest","arte/praca/praca-horizonte.webp","arte/praca/praca-chao.webp","arte/praca/praca-casa-do-club.webp","arte/praca/praca-casa-c2-quiosque.webp","arte/praca/praca-casa-neutra-c3.webp","arte/praca/praca-fonte-seca.webp","arte/praca/noite/praca-horizonte-noite.webp","arte/praca/noite/praca-chao-noite.webp","arte/praca/noite/praca-casa-c1-noite.webp","arte/praca/noite/praca-casa-c2-noite.webp","arte/praca/noite/praca-casa-c3-noite.webp","fontes/Inter-latin-variavel.woff2","fontes/Nunito-latin-variavel.woff2","arte/bia-aponta.webp","arte/bia-cheer.webp","arte/bia-fim.webp","arte/bia-idle.webp","arte/bia-obj.webp","arte/bia-oi.webp","arte/bia-ok.webp","arte/bia-pensa.webp","arte/bia-wow.webp","arte/caio-aponta.webp","arte/caio-cheer.webp","arte/caio-fim.webp","arte/caio-idle.webp","arte/caio-obj.webp","arte/caio-oi.webp","arte/caio-ok.webp","arte/caio-pensa.webp","arte/caio-think.webp","arte/leticia-aponta.webp","arte/leticia-cheer.webp","arte/leticia-fim.webp","arte/leticia-idle.webp","arte/leticia-obj.webp","arte/leticia-oi.webp","arte/leticia-ok.webp","arte/leticia-pensa.webp","arte/leticia-think.webp","arte/logo-main.webp","arte/mel-aponta.webp","arte/mel-cheer.webp","arte/mel-fim.webp","arte/mel-idle.webp","arte/mel-obj.webp","arte/mel-oi.webp","arte/mel-ok.webp","arte/mel-pensa.webp","arte/mel-think.webp","arte/natty-aponta.webp","arte/natty-cheer.webp","arte/natty-fim.webp","arte/natty-idle.webp","arte/natty-obj.webp","arte/natty-oi.webp","arte/natty-ok.webp","arte/natty-pensa.webp","arte/natty-think.webp","arte/tiko-aponta.webp","arte/tiko-cheer.webp","arte/tiko-fim.webp","arte/tiko-idle.webp","arte/tiko-lupa.webp","arte/tiko-obj.webp","arte/tiko-oi.webp","arte/tiko-ok.webp","arte/tiko-pensa.webp","arte/tiko-think.webp","arte/tiko-wow.webp","arte/icons/apple-touch-icon.png","arte/icons/favicon-32.png","arte/icons/icon-192.png","arte/icons/icon-512.png","arte/icons/icon-maskable-512.png"];
self.addEventListener('install',e=>{e.waitUntil(caches.open(CACHE).then(c=>c.addAll(SHELL)).then(()=>self.skipWaiting()))});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k!==CACHE).map(k=>caches.delete(k)))).then(()=>self.clients.claim()))});
self.addEventListener('fetch',e=>{
  const r=e.request;if(r.method!=='GET')return;
  const u=new URL(r.url);
  // Página: tenta a rede primeiro para pegar versões novas; sem internet, usa a guardada
  if(r.mode==='navigate'){e.respondWith(fetch(r).then(res=>{const c=res.clone();caches.open(CACHE).then(x=>x.put('index.html',c));return res}).catch(()=>caches.match('index.html')));return}
  // Arte, ícones e fontes (todas do próprio jogo desde a v4.8): usa a guardada; se não tiver, busca e guarda
  if(u.origin===location.origin){
    e.respondWith(caches.match(r).then(hit=>hit||fetch(r).then(res=>{if(res.ok||res.type==='opaque'){const c=res.clone();caches.open(CACHE).then(x=>x.put(r,c))}return res})));
  }
});
// v3.8 · Lembretes (push, item 29): mostra o aviso e, ao tocar, abre ou traz o jogo para a frente
self.addEventListener('push',e=>{let d={};try{d=e.data?e.data.json():{}}catch(x){d={texto:e.data&&e.data.text()}}
  e.waitUntil(self.registration.showNotification(d.titulo||'Missão Dinheiro Club',{body:d.texto||'A trilha está te esperando.',icon:'arte/icons/icon-192.png',badge:'arte/icons/favicon-32.png',tag:'mdc-lembrete',renotify:false,data:{url:d.url||'./'},actions:d.acao?[{action:'jogar',title:d.acao}]:[]}))});
// v3.9: o toque (ou o botão Jogar agora) abre o jogo direto na próxima lição; se o jogo já está aberto, avisa a página
self.addEventListener('notificationclick',e=>{e.notification.close();const alvo=new URL((e.notification.data&&e.notification.data.url)||'./',self.registration.scope).href;
  e.waitUntil(self.clients.matchAll({type:'window',includeUncontrolled:true}).then(cs=>{const c=cs.find(x=>x.url.startsWith(self.registration.scope));
    if(c){c.postMessage({tipo:'lembrete',url:alvo});return c.focus()}return self.clients.openWindow(alvo)}))});
