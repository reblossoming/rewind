const $=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)];
const API='https://fortnite-api.com/v2/cosmetics/br';
const LS={get:(k,d)=>{try{return JSON.parse(localStorage.getItem(k))??d}catch{return d}},set:(k,v)=>{try{localStorage.setItem(k,JSON.stringify(v))}catch{}}};
const gbp=n=>'£'+n.toFixed(2);
const IC={download:'<path d="M12 3v12m0 0l-4-4m4 4l4-4M4 17v3h16v-3"/>',camera:'<path d="M4 8h3l2-3h6l2 3h3v11H4z"/><circle cx="12" cy="13" r="3.5"/>',droplet:'<path d="M12 3s6 6.5 6 11a6 6 0 0 1-12 0c0-4.5 6-11 6-11z"/>',hash:'<path d="M5 9h14M5 15h14M10 4L8 20M16 4l-2 16"/>',shield:'<path d="M12 3l8 3v6c0 5-3.5 8-8 9-4.5-1-8-4-8-9V6z"/><path d="M9 12l2 2 4-4"/>',check:'<path d="M5 12l5 5 9-10"/>',close:'<path d="M6 6l12 12M18 6L6 18"/>',arrowL:'<path d="M19 12H5m6-6l-6 6 6 6"/>',arrowR:'<path d="M5 12h14m-6-6l6 6-6 6"/>',info:'<circle cx="12" cy="12" r="9"/><path d="M12 11v5M12 8v.01"/>',star:'<path d="M12 3l2.8 5.7 6.2.9-4.5 4.4 1 6.2L12 17.2l-5.5 3 1-6.2L3 9.6l6.2-.9z"/>',dot:'<circle cx="12" cy="12" r="5" fill="currentColor"/>'};
const ic=n=>`<svg class="i-s" viewBox="0 0 24 24">${IC[n]}</svg>`;
let account=LS.get('rewind.account',null),order=0;

/* ---------- background particles ---------- */
for(let i=0;i<28;i++){const p=document.createElement('i');p.style.cssText=`left:${Math.random()*100}%;animation-duration:${8+Math.random()*10}s;animation-delay:${-Math.random()*14}s`;$('#bg').append(p)}

/* ---------- helpers ---------- */
function toast(t){const e=document.createElement('div');e.className='toast';e.textContent=t;$('#toasts').append(e);setTimeout(()=>e.remove(),3100)}
function confetti(x,y){for(let i=0;i<26;i++){const c=document.createElement('i');c.className='conf';c.style.cssText=`left:${x}px;top:${y}px;background:hsl(${Math.random()*360} 90% 60%);--x:${(Math.random()-.5)*300}px;--y:${(Math.random()-.8)*260}px`;document.body.append(c);setTimeout(()=>c.remove(),1300)}}
function tilt(el,m=10){el.addEventListener('pointermove',e=>{const r=el.getBoundingClientRect(),x=(e.clientX-r.left)/r.width-.5,y=(e.clientY-r.top)/r.height-.5;el.style.transform=`perspective(700px) rotateY(${x*m}deg) rotateX(${-y*m}deg) scale(1.03)`});el.addEventListener('pointerleave',()=>el.style.transform='')}
function countUp(el){const to=+el.dataset.to,t0=performance.now();(function f(t){const k=Math.min(1,(t-t0)/1100);el.textContent=Math.round(to*(1-Math.pow(1-k,3))).toLocaleString();if(k<1)requestAnimationFrame(f)})(t0)}
const heroCache={};
async function heroImg(cid){if(!cid)return'';if(heroCache[cid])return heroCache[cid];try{const j=await(await fetch(`${API}/${cid}`)).json();return heroCache[cid]=j.data.images.featured||j.data.images.icon}catch{return''}}
async function applyHero(root,p){
  const img=$(`img.hero[data-pack-id="${p.id}"]`,root);
  if(!img)return;
  const u=await heroImg(p.hero);
  if(u)img.src=u;
}

/* ---------- account ---------- */
function accountModal(){
  const m=$('#modal');m.hidden=false;
  m.innerHTML=`<div class="box small"><h3>Create account</h3><p>Pick a username to get started. It's saved in this browser only.</p>
  <input id="u" maxlength="16" placeholder="Username" autofocus><input id="d" placeholder="Discord username (optional)">
  <button class="buy shine" id="go" style="width:100%">CREATE ACCOUNT</button></div>`;
  const go=()=>{const n=$('#u').value.trim();if(n.length<3)return toast('Username needs at least 3 characters');
    account={name:n,discord:$('#d').value.trim(),created:Date.now()};LS.set('rewind.account',account);m.hidden=true;m.innerHTML='';toast('Welcome, '+n+'!');confetti(innerWidth/2,innerHeight/2);route(true)};
  $('#go').onclick=go;m.onkeydown=e=>{e.stopPropagation();if(e.key==='Enter')go()};setTimeout(()=>$('#u').focus(),80);
}

/* ---------- store ---------- */
function store(){
  return `<h1 class="rv">Store</h1><p class="sub rv" style="--i:1">Grab packs, bundles and lockers. Your support keeps Rewind running for everyone.</p>
  <h2 class="rv" style="--i:2">Lockers</h2><div class="row">${PACKS.map((p,i)=>packCard(p,i)).join('')}</div>`}
function packCard(p,i,big){return `<a class="pack tilt rv" style="--i:${i+3};--c1:${p.colors[0]};--c2:${p.colors[1]}" href="#/pack/${p.id}">
  ${p.badge?`<span class="badge">${p.badge}</span>`:''}<img class="hero" data-pack-id="${p.id}" alt="">
  <div class="cap"><h3>${p.name}</h3><small>${p.tagline}</small><div class="price">${gbp(p.price)}${p.was?` <s>${gbp(p.was)}</s> <span>bought apart</span>`:''}</div></div></a>`}

/* ---------- product page ---------- */
function product(p){
  const sv=p.was?gbp(p.was-p.price):0;
  return `<a class="back" href="#/">${ic('arrowL')} All Packs</a><div class="prod" style="--c1:${p.colors[0]};--c2:${p.colors[1]}">
  <div><div class="pack rv" style="--c1:${p.colors[0]};--c2:${p.colors[1]}">${p.isNew?'<span class="badge new">NEW</span>':''}<img class="hero" data-pack-id="${p.id}" alt="">
   <div class="cap"><h3>${p.name}</h3><small>${p.tagline}</small><div class="price">${gbp(p.price)}${p.was?` <s>${gbp(p.was)}</s> <span>bought apart</span>`:''}</div></div></div>
   <button class="seeall shine rv" style="--i:2" id="see">SEE EVERYTHING IN THIS PACK</button></div>
  <div><div class="title rv">${p.name}</div>
   <div class="big rv" style="--i:1">${gbp(p.price)} ${p.was?`<s>${gbp(p.was)}</s> <span>bought apart</span>`:''}</div>
   ${p.was?`<div class="save rv" style="--i:2">YOU SAVE ${sv} ${ic('info')}</div>`:''}
   <p class="desc rv" style="--i:3">${p.description}</p><h4 class="rv" style="--i:3">What's Included</h4>
   <ul class="inc">${p.includes.map((t,i)=>`<li style="--i:${i}">${ic('check')}${t}</li>`).join('')}</ul>
   <div class="who rv" style="--i:6"><h4>Who Is It For?</h4><div class="seg"><i></i><button class="on" data-t="me">FOR ME</button><button data-t="gift">GIFT TO A PLAYER</button></div>
    <div id="whoBody"></div></div>
   <div class="acts rv" style="--i:7"><button class="buy shine" id="buy" aria-label="Donations release in 3 hours" title="Donations release in 3 hours"><span id="timer">--:--:--</span></button><button class="cart" id="cart">ADD TO CART</button></div>
   <p class="pay">Ways to pay: Card or Apple Pay, crypto, a Rewarble gift card or your Rewind balance.</p></div></div>`}
function bindProduct(p){
  const root=$('#view');applyHero(root,p);tilt($('.pack',root),8);
  const body=$('#whoBody'),seg=$('.seg',root),icon=$('.seg i');
  const who=t=>{$$('.seg button').forEach(b=>b.classList.toggle('on',b.dataset.t===t));icon.style.transform=t==='me'?'':'translateX(100%)';
    body.innerHTML=t==='me'?`<small>It goes to your account, <b style="color:#fff">${account.name}</b>. ${account.discord?'':'Your account needs a linked Discord.'}</small>`:`<input id="gt" placeholder="Player username"><small>They'll get it on their account right away.</small>`};
  $$('.seg button').forEach(b=>b.onclick=()=>who(b.dataset.t));who('me');
  $('#see').onclick=()=>packModal(p);
  $('#cart').onclick=e=>{const c=LS.get('rewind.cart',[]);c.push(p.id);LS.set('rewind.cart',c);toast(p.name+' added to cart');confetti(e.clientX,e.clientY)};
  $('#buy').onclick=e=>{toast('Donations release in 3 hours');confetti(e.clientX,e.clientY)};
  // 4 hour timer, remembered across visits
  const k='rewind.timer3.'+p.id;let end=LS.get(k,0);
  const tick=()=>{if(!$('#timer')){clearInterval(iv);return}let left=end-Date.now();if(left<=0){end=Date.now()+3*3600e3;LS.set(k,end);left=end-Date.now()}
    const s=Math.floor(left/1000),f=n=>String(n).padStart(2,'0');$('#timer').textContent=`${f(s/3600|0)}:${f(s%3600/60|0)}:${f(s%60)}`};
  if(end<=Date.now()){end=Date.now()+3*3600e3;LS.set(k,end)}tick();const iv=setInterval(tick,1000);
}

/* ---------- "see everything" modal (fortnite-api.com data, keyed by CID) ---------- */
const TABS=[['all','All'],['outfit','Outfits'],['emote','Emotes'],['emoji','Emoticons'],['spray','Sprays'],['toy','Toys'],['pickaxe','Pickaxes'],['backpack','Back Blings'],['glider','Gliders'],['wrap','Wraps'],['loadingscreen','Loading Screens'],['contrail','Contrails'],['music','Music']];
const RAR={common:'#8a8f98',uncommon:'#3f9a2c',rare:'#2b7fe0',epic:'#9a3fe0',legendary:'#e07a1f',mythic:'#d6a31f'};
const SER={marvel:'#c02030',dc:'#2a50c0',gaminglegends:'#6a35c9',creatorcollab:'#23c1cf',platform:'#5a5ad0',lava:'#e0541f',frozen:'#7fd0f5',shadow:'#444',slurp:'#1fc7d6',columbus:'#d4a017',starwars:'#2a2a3a'};
const col=i=>{const s=(i.series?.value||'').toLowerCase().replace(/[^a-z]/g,'');for(const k in SER)if(s.includes(k))return SER[k];return RAR[i.rarity?.value]||RAR.common};
async function loadPack(p){
  if(p._items)return p._items;let items=[];
  if(p.all&&!(p.cids&&p.cids.length)){const j=await(await fetch(API)).json();items=j.data}
  const ids=p.cids||[];for(let i=0;i<ids.length;i+=40){const q=ids.slice(i,i+40).map(c=>'id='+encodeURIComponent(c)).join('&');const j=await(await fetch(`${API}/search/ids?${q}`)).json();items=items.concat(j.data||[])}
  const seen=new Set();return p._items=items.filter(i=>i.images?.icon&&!seen.has(i.id)&&seen.add(i.id))}
async function packModal(p){
  const m=$('#modal');m.hidden=false;let type='all',q='',sort='default',list=[],shown=0;
  m.innerHTML=`<div class="box"><button class="x" id="cl">${ic('close')}</button><h3>Everything in ${p.name}</h3><div class="cnt" id="cnt">Loading…</div><div class="tabs" id="tabs"></div>
  <div class="tools"><input id="q" placeholder="SEARCH"><select id="so"><option value="default">SORT BY</option><option value="name">Name</option><option value="rarity">Rarity</option><option value="new">Newest</option></select></div><div class="grid" id="gr"><div class="msg"><div class="spin"></div>Loading cosmetics…</div></div></div>`;
  const close=()=>{m.hidden=true;m.innerHTML=''};$('#cl').onclick=close;m.onclick=e=>e.target===m&&close();
  let items;try{items=await loadPack(p)}catch{ $('#gr').innerHTML='<div class="msg">Couldn\'t load cosmetics. Check your connection and reopen.</div>';$('#cnt').textContent='';return}
  const gr=$('#gr'),ro=['common','uncommon','rare','epic','legendary','mythic'];
  const count=t=>t==='all'?items.length:items.filter(i=>i.type?.value===t).length;
  $('#tabs').innerHTML=TABS.map(([k,n])=>`<button data-k="${k}" class="${k==='all'?'on':''}">${n}<small>${count(k).toLocaleString()}</small></button>`).join('');
  const batch=()=>{const frag=list.slice(shown,shown+105);frag.forEach((i,n)=>{const d=document.createElement('div');d.className='it';d.style.setProperty('--i',n%21);d.innerHTML=`<div style="--c:${col(i)}"><img loading="lazy" src="${i.images.smallIcon||i.images.icon}" alt=""></div><span>${i.name}</span>`;gr.append(d)});shown+=frag.length};
  const redraw=()=>{list=items.filter(i=>(type==='all'||i.type?.value===type)&&i.name.toLowerCase().includes(q));
    if(sort==='name')list.sort((a,b)=>a.name.localeCompare(b.name));if(sort==='rarity')list.sort((a,b)=>ro.indexOf(b.rarity?.value)-ro.indexOf(a.rarity?.value));if(sort==='new')list.sort((a,b)=>(b.added||'').localeCompare(a.added||''));
    $('#cnt').textContent=`Showing ${list.length.toLocaleString()} cosmetics`;gr.innerHTML='';gr.scrollTop=0;shown=0;batch();if(!list.length)gr.innerHTML='<div class="msg">Nothing matches that search.</div>'};
  gr.onscroll=()=>{if(gr.scrollTop+gr.clientHeight>gr.scrollHeight-200&&shown<list.length)batch()};
  $('#tabs').onclick=e=>{const b=e.target.closest('button');if(!b)return;type=b.dataset.k;$$('#tabs button').forEach(x=>x.classList.toggle('on',x===b));redraw()};
  $('#q').oninput=e=>{q=e.target.value.toLowerCase();redraw()};$('#so').onchange=e=>{sort=e.target.value;redraw()};redraw();
}

/* ---------- creator program ---------- */
const ROLES={videos:[[25000,'Supporter Role','#2de07b'],[50000,'Sweat Bundle Role','#19e3b5'],[75000,'OG Bundle Role','#f07a2a'],[100000,'FNCS Bundle Role','#f5c518'],[150000,'Exclusive Bundle Role','#f0509a'],[250000,'Gaming Bundle Role','#6a7cff'],[300000,'Platinum Locker Role','#e6e6f0'],[350000,'Diamond Locker Role','#4fd0ff'],[400000,'Backported Bundle Role','#3a7bff'],[500000,'Unreal Locker Role','#b44cff','unreal-locker']],
 streams:[[10,'Supporter Role','#2de07b'],[25,'Sweat Bundle Role','#19e3b5'],[50,'OG Bundle Role','#f07a2a'],[75,'FNCS Bundle Role','#f5c518'],[100,'Exclusive Bundle Role','#f0509a'],[150,'Gaming Bundle Role','#6a7cff'],[200,'Platinum Locker Role','#e6e6f0'],[250,'Diamond Locker Role','#4fd0ff'],[300,'Backported Bundle Role','#3a7bff'],[500,'Unreal Locker Role','#b44cff','unreal-locker']]}; // edit milestones here
const CREATOR_REWARD=[250000,'Content Creator Role','#ff2a3a'];
function roleCard([n,name,c,pack],i,unit){return `<div class="role tilt rv" style="--rc:${c};--i:${i}"><span class="n">${i+1}</span><div class="v"><span data-to="${n}">0</span> ${unit}</div><em>${ic('dot')} ${name}</em>${pack?'':''}<button data-pack="${pack||''}">See everything<br>in this pack ${ic('arrowR')}</button></div>`}
function creators(){
  const icons=['droplet','hash','shield'];
  return `<h1 class="rv" style="font-size:40px">Creator Program</h1><p class="sub rv" style="--i:1;max-width:420px">Make Rewind videos or streams, reach a milestone and unlock Discord roles and in-game rewards.</p>
  <h2 class="rv" style="--i:2"><span class="num">1</span>Requirements</h2><div class="cards">
   ${[['Watermark','Show the Rewind watermark on screen. <u>Download the watermark</u>'],['Hashtag','Add <code>#projectrewind</code> to your video.'],['Real content','Original and real. Bought views, bots or stolen content get you banned.']].map((c,i)=>`<div class="card tilt rv" style="--i:${i+3}"><div class="ic">${ic(icons[i])}</div><b>${c[0].toUpperCase()}</b><p>${c[1]}</p></div>`).join('')}</div>
  <h2 class="rv" style="--i:6"><span class="num">2</span>Rewards</h2><p class="rv" style="color:var(--mut);margin:-6px 0 4px;--i:6">You pick one reward each time you apply, and you can apply again for another.</p>
  <div class="seg2 rv" style="--i:7"><i></i><button class="on" data-m="videos">Videos</button><button data-m="streams">Live Streams</button></div>
  <div class="hd" style="font-size:16px;margin-bottom:10px">Store Roles</div><div class="roles" id="roles"></div>
  <div class="hd" style="font-size:16px;margin:22px 0 10px">Creator Rewards</div><div class="roles" id="cr" style="grid-template-columns:repeat(5,1fr)"></div>
  <div class="heads rv"><b>HEADS UP!</b><p>Only the views of one video count. Views from different videos don't add up.</p></div>
  <h2 class="rv"><span class="num">3</span>How to claim</h2><div class="cards">${[['01','Reach a milestone','Post your Rewind video or stream with the watermark and the hashtag, and reach one of the milestones above.'],['02','Record your screen','Record a short video of your TikTok or other channel, signed in, in a web browser. It shows the channel is yours.'],['03','Apply here','Pick one reward and send your links and the recording with the form. Once a staff member checks it, your reward is given right away. You can apply again for another.']].map((c,i)=>`<div class="card tilt rv" style="--i:${i}"><span style="font-size:9px;background:#ffffff14;padding:2px 8px;border-radius:5px">${c[0]}</span><b style="display:block;margin:12px 0 4px">${c[1].toUpperCase()}</b><p>${c[2]}</p></div>`).join('')}</div>
  <a class="yb" href="${LINKS.apply}">APPLY NOW</a>
  <div class="follow"><div><div class="hd" style="font-size:28px">Follow Rewind</div><p style="color:var(--mut)">Updates, clips and creator shout-outs.</p></div><div class="soc"><a href="${LINKS.tiktok}">TikTok</a><a href="${LINKS.youtube}">YouTube</a></div></div>`}
function bindCreators(){
  const draw=m=>{const u=m==='videos'?'VIEWS':'VIEWERS';$('#roles').innerHTML=ROLES[m].map((r,i)=>roleCard(r,i,u)).join('');$('#cr').innerHTML=roleCard([CREATOR_REWARD[0]*(m==='videos'?1:0)||250,...CREATOR_REWARD.slice(1)].length?CREATOR_REWARD:CREATOR_REWARD,0,u).replace('<span class="n">1</span>',`<span class="n">${ic('star')}</span>`);$$('.tilt',$('#view')).forEach(e=>tilt(e,8));$$('[data-to]').forEach(countUp)};
  $$('.seg2 button').forEach((b,i)=>b.onclick=()=>{$$('.seg2 button').forEach(x=>x.classList.toggle('on',x===b));$('.seg2 i').style.transform=`translateX(${i?b.offsetLeft-3:0}px)`;$('.seg2 i').style.width=b.offsetWidth+'px';draw(b.dataset.m)});
  $('.seg2 i').style.width=$('.seg2 button').offsetWidth+'px';draw('videos');
  $('#view').onclick=e=>{const b=e.target.closest('.role button');if(!b)return;const p=PACKS.find(x=>x.id===b.dataset.pack);p?packModal(p):toast('Coming soon')};
}

/* ---------- router with slide transitions ---------- */
async function route(first){
  const v=$('#view'),h=location.hash||'#/',rank=h.startsWith('#/creators')?1:h.startsWith('#/pack')?2:0;
  const dir=rank>=order;order=rank;
  if(!first&&v.innerHTML){v.className=dir?'out':'outR';await new Promise(r=>setTimeout(r,280))}
  $$('nav a').forEach(a=>a.classList.toggle('on',h.startsWith('#/'+a.dataset.link)));
  if(h.startsWith('#/creators')){v.innerHTML=creators();bindCreators()}
  else if(h.startsWith('#/pack/')){const p=PACKS.find(x=>x.id===h.split('/')[2]);if(!p){location.hash='#/';return}v.innerHTML=product(p);bindProduct(p)}
  else{v.innerHTML=store();PACKS.forEach(p=>applyHero(v,p))}
  $$('.tilt',v).forEach(e=>tilt(e));v.className=dir?'in':'inL';scrollTo(0,0)}
addEventListener('hashchange',()=>route());
$('[data-donate]').onclick=e=>{if(LINKS.donate==='#')e.preventDefault(),toast('Add your donate link in products.js')};
$('[data-get]').onclick=e=>{if(LINKS.get==='#')e.preventDefault(),toast('Add your download link in products.js')};
$$('[data-donate]')[0].href=LINKS.donate;$$('[data-get]')[0].href=LINKS.get;
route(true);if(!account)setTimeout(accountModal,2200);
