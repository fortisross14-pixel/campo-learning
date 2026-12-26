/* Only in the copy that you host yourself: registers the service worker (sw.js), and adds a button on the first page that stores everything on the device. */
if('serviceWorker'in navigator&&/^https?:$/.test(location.protocol)){
 addEventListener('load',()=>navigator.serviceWorker.register('sw.js').catch(()=>{}));
 let busy='';
 const missing=()=>new Promise(async(ok,no)=>{const r=await navigator.serviceWorker.ready,c=new MessageChannel;setTimeout(no,8000);c.port1.onmessage=e=>ok(e.data);r.active.postMessage('missing',[c.port2])});
 const set=(b,t)=>{busy=t;const x=document.getElementById('keep');if(x)x.textContent=t};
 const run=async()=>{if(busy)return;set(0,'Getting ready');try{if(navigator.storage?.persist)navigator.storage.persist();const L=await missing(),n=L.length;let i=0,bad=0;const one=async()=>{while(i<n&&!bad){const f=L[i++];try{const r=await fetch(f);if(!r.ok)throw 0;await r.arrayBuffer();set(0,`Storing ${Math.round(i/n*100)}%`)}catch{bad=1}}};if(n)await Promise.all([one(),one(),one()]);const left=bad?1:(await new Promise(r=>setTimeout(r,900)),(await missing()).length);busy='';set(0,left?'It stopped. Tap to go on':'Everything is on this device');if(left)busy=''}catch{busy='';const x=document.getElementById('keep');if(x)x.textContent='It stopped. Tap to go on'}if(busy[0]==='I')busy=''};
 const add=()=>{const c=document.getElementById('cr');if(!c||document.getElementById('keep'))return;const b=document.createElement('button');b.id='keep';b.className='ghost';b.style.justifySelf='start';b.textContent=busy||'Keep everything offline (170 MB)';b.onclick=run;c.before(b)};
 new MutationObserver(add).observe(document.documentElement,{childList:true,subtree:true});add();
}
