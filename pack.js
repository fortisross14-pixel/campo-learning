/* Pictures and terrain travel in packs, one file per battle, map, war or age. SRC(path) gives an address for a picture, opening its pack if it has one.
   PKS (pk.js) lists the packs and what each holds; a path in no pack is loaded as a plain file. */
const SRC=(()=>{const at={},open=new Map,urls={},big=[];for(const p in PKS)for(const f of PKS[p])at[f]=p;
 const pack=p=>{if(!open.has(p)){const j=fetch(`pk/${p}.json`).then(r=>{if(!r.ok)throw Error('missing '+p);return r.json()});open.set(p,j);if(p[0]==='q'){const L=[...open.keys()].filter(k=>k[0]==='q');if(L.length>6)open.delete(L[0])}j.catch(()=>open.delete(p));if(p[1]==='_'&&p[0]!=='f'&&p[0]!=='h'&&p[0]!=='q')setTimeout(()=>open.delete(p),15e3)}return open.get(p)};
 const S=async f=>{const p=at[f];if(!p)return f;if(urls[f])return urls[f];const d=(await pack(p))[f],b=atob(d),a=new Uint8Array(b.length);for(let i=0;i<b.length;i++)a[i]=b.charCodeAt(i);const u=URL.createObjectURL(new Blob([a],{type:d.startsWith('UklGR')?'image/webp':d[0]==='i'?'image/png':'image/jpeg'}));if(p[0]==='f'||p[0]==='h'||p[0]==='q')urls[f]=u;if(p[0]==='q'){big.push(f);if(big.length>48){const o=big.shift();if(o!==f){URL.revokeObjectURL(urls[o]);delete urls[o]}}}return u};
 S.done=u=>{if(u.startsWith('blob:'))URL.revokeObjectURL(u)};
 const set=i=>{const f=i.dataset.s;delete i.dataset.s;S(f).then(u=>i.src=u).catch(()=>{})};

 const bg=i=>{const f=i.dataset.b;delete i.dataset.b;S(f).then(u=>i.style.backgroundImage=`url(${u})`).catch(()=>{})};
 const see=n=>{if(n.nodeType!==1)return;if(n.dataset.s)set(n);if(n.dataset.b)bg(n);n.querySelectorAll('img[data-s]').forEach(set);n.querySelectorAll('[data-b]').forEach(bg)};
 new MutationObserver(L=>{for(const m of L)m.addedNodes.forEach(see)}).observe(document.documentElement,{childList:true,subtree:true});return S})();
