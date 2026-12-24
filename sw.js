// ロック画面のお知らせ用。ページの中身は貯めない（いつも新しい版を開くため）
self.addEventListener('install',()=>self.skipWaiting());
self.addEventListener('activate',e=>e.waitUntil(self.clients.claim()));
self.addEventListener('notificationclick',e=>{e.waitUntil((async()=>{
  const L=await self.clients.matchAll({type:'window',includeUncontrolled:true});
  if(L[0])return L[0].focus();
  return self.clients.openWindow('./')})())});
