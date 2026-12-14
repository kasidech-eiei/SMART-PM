/* CPMS service worker: only makes the app installable. It never caches data or the app itself,
   so every open loads the newest index.html and live data from Supabase. */
self.addEventListener('install',()=>self.skipWaiting());
self.addEventListener('activate',e=>e.waitUntil(self.clients.claim()));
self.addEventListener('fetch',e=>{
  if(e.request.mode==='navigate'){
    e.respondWith(fetch(e.request).catch(()=>new Response('<!doctype html><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><body style="font-family:sans-serif;background:#050d1f;color:#e8f0ff;padding:24px"><h3>ไม่มีสัญญาณอินเทอร์เน็ต</h3><p>CPMS ต้องออนไลน์จึงจะบันทึกข้อมูลได้ ลองใหม่เมื่อมีสัญญาณ</p><button onclick="location.reload()" style="padding:10px 16px;font-size:16px">ลองใหม่</button>',{headers:{'Content-Type':'text/html; charset=utf-8'}})));
  }
});
