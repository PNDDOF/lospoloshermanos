/* ---------- DATA ---------- */
const MENU=[
 {id:'c1',cat:'Chicken',name:'Classic Fried Chicken (3 pcs)',price:120,spice:0,e:'🍗',desc:'Golden, crispy, juicy. The original recipe with 11 herbs and spices.',tags:['crispy','classic'],cal:620},
 {id:'c2',cat:'Chicken',name:'Spicy Hermano Wings (8 pcs)',price:110,spice:3,e:'🔥',desc:'Wings tossed in fiery red pepper glaze. Not for the weak.',tags:['spicy','crispy'],cal:540},
 {id:'c3',cat:'Chicken',name:'Crispy Tenders (5 pcs)',price:105,spice:1,e:'🐓',desc:'Boneless strips with a thick crunchy coating.',tags:['crispy','boneless'],cal:480},
 {id:'c4',cat:'Chicken',name:'Family Bucket (12 pcs)',price:340,spice:1,e:'🪣',desc:'Twelve pieces of mixed chicken for the whole family.',tags:['sharing','classic'],cal:2400},
 {id:'c5',cat:'Chicken',name:'Honey Glazed Chicken (3 pcs)',price:130,spice:0,e:'🍯',desc:'Fried chicken glazed with sweet honey and sesame.',tags:['sweet','crispy'],cal:650},
 {id:'b1',cat:'Burgers',name:'Pollo Burger',price:95,spice:1,e:'🍔',desc:'Crispy chicken fillet, lettuce, pickles and house mayo.',tags:['crispy','classic'],cal:610},
 {id:'b2',cat:'Burgers',name:'Inferno Burger',price:115,spice:3,e:'🌶️',desc:'Double fillet, jalapenos, pepper jack and hot sauce.',tags:['spicy','cheesy'],cal:780},
 {id:'b3',cat:'Burgers',name:'Cheesy Crunch Wrap',price:85,spice:0,e:'🌯',desc:'Chicken, melted cheddar and crunchy lettuce in a warm wrap.',tags:['cheesy','boneless'],cal:520},
 {id:'s1',cat:'Sides',name:'Seasoned Fries',price:35,spice:0,e:'🍟',desc:'Thick-cut fries with our secret seasoning.',tags:['crispy','classic'],cal:380},
 {id:'s2',cat:'Sides',name:'Cheesy Fries',price:50,spice:0,e:'🧀',desc:'Fries smothered in warm cheese sauce.',tags:['cheesy'],cal:520},
 {id:'s3',cat:'Sides',name:'Coleslaw',price:25,spice:0,e:'🥗',desc:'Fresh, creamy and cool. The perfect balance.',tags:['fresh','sweet'],cal:150},
 {id:'s4',cat:'Sides',name:'Onion Rings',price:40,spice:0,e:'🧅',desc:'Beer-battered, extra crunchy.',tags:['crispy'],cal:340},
 {id:'d1',cat:'Drinks',name:'Cola',price:20,spice:0,e:'🥤',desc:'Ice-cold cola.',tags:['fresh'],cal:140},
 {id:'d2',cat:'Drinks',name:'Fresh Lemonade',price:30,spice:0,e:'🍋',desc:'Squeezed lemons with mint.',tags:['fresh','sweet'],cal:110},
 {id:'d3',cat:'Drinks',name:'Mango Shake',price:45,spice:0,e:'🥭',desc:'Thick and creamy mango milkshake.',tags:['sweet'],cal:320},
 {id:'x1',cat:'Sauces',name:'Hermano Hot Sauce',price:8,spice:3,e:'🔴',desc:'Our signature red hot sauce.',tags:['spicy'],cal:20},
 {id:'x2',cat:'Sauces',name:'Garlic Mayo',price:8,spice:0,e:'🧄',desc:'Creamy garlic dip.',tags:['classic'],cal:90},
 {id:'x3',cat:'Sauces',name:'Honey Mustard',price:8,spice:0,e:'🟡',desc:'Sweet and tangy.',tags:['sweet'],cal:70},
 {id:'x4',cat:'Sauces',name:'BBQ Smoke',price:8,spice:1,e:'🟤',desc:'Smoky barbecue sauce.',tags:['classic'],cal:60},
];
const CATS=['All','Chicken','Burgers','Sides','Drinks','Sauces'];
const byId=id=>MENU.find(m=>m.id===id);
const SPICE=['Mild','Medium','Hot','Extra hot'];
const $=s=>document.querySelector(s);
const store={get:(k,d)=>{try{return JSON.parse(localStorage.getItem(k))??d}catch(e){return d}},set:(k,v)=>{try{localStorage.setItem(k,JSON.stringify(v))}catch(e){}}};

/* ---------- STATE ---------- */
let cart=store.get('lph_cart',[]);
let orders=store.get('lph_orders',[]);
let points=store.get('lph_points',0);
let credit=store.get('lph_credit',0);
let prefs=store.get('lph_prefs',{spice:1,likes:[],bud:150});
const save=()=>{store.set('lph_cart',cart);store.set('lph_orders',orders);store.set('lph_points',points);store.set('lph_credit',credit);store.set('lph_prefs',prefs)};
function toast(t){const e=$('#toast');e.textContent=t;e.classList.add('show');setTimeout(()=>e.classList.remove('show'),1800)}

/* ---------- HERO 3D RING ---------- */
(function(){const items=['c1','c2','b1','s1','d3','c5'].map(byId);const ring=$('#ring');
 items.forEach((m,i)=>{const f=document.createElement('div');f.className='face';f.style.transform=`rotateY(${i*60}deg) translateZ(260px)`;f.innerHTML=`<span class="e">${m.e}</span><b>${m.name}</b><span>${m.price} EGP</span>`;ring.appendChild(f)})})();

/* ---------- MENU ---------- */
let curCat='All';
function renderTabs(){$('#tabs').innerHTML=CATS.map(c=>`<button class="tab ${c===curCat?'on':''}" onclick="curCat='${c}';renderTabs();renderMenu()">${c}</button>`).join('')}
function card(m,i=0){return `<div class="card" data-tilt style="animation-delay:${i*60}ms"><div class="ico">${m.e}</div><h3>${m.name}</h3><p>${m.desc}</p>
 <div class="chips">${m.spice?`<span class="chip hot">${'🌶'.repeat(m.spice)} ${SPICE[m.spice]}</span>`:''}<span class="chip">${m.cal} kcal</span>${m.tags.map(t=>`<span class="chip">${t}</span>`).join('')}</div>
 <div class="meta"><span class="price">${m.price} EGP</span><button class="btn sm" onclick="addItem('${m.id}')">Add +</button></div></div>`}
function renderMenu(){const list=MENU.filter(m=>curCat==='All'||m.cat===curCat);$('#menuGrid').innerHTML=list.map((m,i)=>card(m,i)).join('');bindTilt()}
function bindTilt(){document.querySelectorAll('[data-tilt]').forEach(c=>{
 c.onmousemove=e=>{const r=c.getBoundingClientRect();const x=(e.clientX-r.left)/r.width-.5,y=(e.clientY-r.top)/r.height-.5;c.style.transform=`rotateY(${x*22}deg) rotateX(${-y*22}deg) scale(1.03)`};
 c.onmouseleave=()=>c.style.transform=''})}

/* ---------- CART ---------- */
function addItem(id,n=1){const m=byId(id);addLine({key:id,name:m.name,price:m.price,ids:[id]},n)}
function addLine(l,n=1){const x=cart.find(c=>c.key===l.key);if(x)x.qty+=n;else cart.push({...l,qty:n});save();renderCart();toast('Added: '+l.name)}
function chg(k,d){const x=cart.find(c=>c.key===k);x.qty+=d;if(x.qty<=0)cart=cart.filter(c=>c!==x);save();renderCart()}
function toggleCart(o){$('#drawer').classList.toggle('open',o)}
function totals(){const sub=cart.reduce((s,c)=>s+c.price*c.qty,0);const del=sub===0||sub>=300?0:25;const cr=Math.min(credit,sub+del);return{sub,del,cr,tot:sub+del-cr}}
function renderCart(){
 $('#cartCount').textContent=cart.reduce((s,c)=>s+c.qty,0);
 $('#cartBody').innerHTML=cart.length?cart.map(c=>`<div class="line"><div style="flex:1">${c.name}<br><small style="color:#caa">${c.price} EGP</small></div><div class="qty"><button onclick="chg('${c.key}',-1)">−</button> ${c.qty} <button onclick="chg('${c.key}',1)">+</button></div></div>`).join(''):'<p style="color:#caa">Your cart is empty.</p>';
 const t=totals();$('#sub').textContent=t.sub+' EGP';$('#del').textContent=t.del+' EGP';$('#cr').textContent='−'+t.cr+' EGP';$('#tot').textContent=t.tot+' EGP'}
function checkout(){
 if(!cart.length)return toast('Your cart is empty');
 const name=$('#cName').value.trim(),addr=$('#cAddr').value.trim();
 if(!name||!addr)return toast('Please enter name and address');
 const t=totals();
 const earned=Math.floor(t.sub/10);
 orders.unshift({id:'LPH-'+Math.floor(1000+Math.random()*9000),name,addr,items:cart.map(c=>({name:c.name,qty:c.qty,ids:c.ids})),total:t.tot,created:Date.now()});
 points+=earned;credit-=t.cr;cart=[];save();renderCart();renderOrders();renderLoyalty();renderRecs();toggleCart(false);
 toast(`Order placed! +${earned} points`);location.hash='#/tracking'}

/* ---------- AI RECOMMENDER ---------- */
function history(){const f={},c={};orders.forEach(o=>o.items.forEach(i=>i.ids.forEach(id=>{f[id]=(f[id]||0)+i.qty;const k=byId(id).cat;c[k]=(c[k]||0)+i.qty})));return{f,c}}
function recommend(n=4){
 const {f,c}=history();
 return MENU.filter(m=>['Chicken','Burgers','Sides'].includes(m.cat)).map(m=>{
  let s=0;const why=[];
  if(m.cat!=='Sides'){const d=Math.abs(m.spice-prefs.spice);s+=3-d;if(d===0)why.push('matches your spice level')}
  const ov=m.tags.filter(t=>prefs.likes.includes(t));s+=ov.length*2;if(ov.length)why.push('you like '+ov.join(', '));
  if(f[m.id]){s+=f[m.id]*1.5;why.push('you ordered it before')}
  if(c[m.cat]){s+=c[m.cat]*.4}
  if(m.price<=prefs.bud){s+=1.5;why.push('within your budget')}else s-=3;
  return{m,s,why}}).sort((a,b)=>b.s-a.s).slice(0,n)}
function renderRecs(){
 $('#recs').innerHTML=recommend().map(r=>`<div class="rec"><span class="e">${r.m.e}</span><div class="grow"><b>${r.m.name}</b><div class="why">${r.why.join(' · ')||'popular choice'}</div></div><div style="text-align:right"><div class="price">${r.m.price}</div><button class="btn sm" onclick="addItem('${r.m.id}')">Add</button></div></div>`).join('')}
(function(){
 const tags=['crispy','spicy','cheesy','sweet','classic','fresh','boneless','sharing'];
 $('#likes').innerHTML=tags.map(t=>`<button class="pill ${prefs.likes.includes(t)?'on':''}" data-t="${t}">${t}</button>`).join('');
 $('#likes').onclick=e=>{const t=e.target.dataset.t;if(!t)return;prefs.likes=prefs.likes.includes(t)?prefs.likes.filter(x=>x!==t):[...prefs.likes,t];e.target.classList.toggle('on');save();renderRecs()};
 $('#spice').value=prefs.spice;$('#spiceLbl').textContent=SPICE[prefs.spice];
 $('#spice').oninput=e=>{prefs.spice=+e.target.value;$('#spiceLbl').textContent=SPICE[prefs.spice];save();renderRecs()};
 $('#bud').value=prefs.bud;$('#budLbl').textContent=prefs.bud;
 $('#bud').oninput=e=>{prefs.bud=+e.target.value;$('#budLbl').textContent=prefs.bud;save();renderRecs()};
})();

/* ---------- MEAL BUILDER ---------- */
const B={main:null,sauce:null,side:null,drink:null};
const BSTEPS=[['main','1. Choose your main',['Chicken','Burgers']],['sauce','2. Choose a sauce',['Sauces']],['side','3. Choose a side',['Sides']],['drink','4. Choose a drink',['Drinks']]];
function renderBuilder(){
 $('#bSteps').innerHTML=BSTEPS.map(([k,t,cats])=>`<div class="step"><label>${t}</label><div class="opts">${MENU.filter(m=>cats.includes(m.cat)).map(m=>`<button class="opt ${B[k]===m.id?'on':''}" onclick="B['${k}']='${m.id}';renderBuilder()"><span class="e">${m.e}</span>${m.name}<br><small>${m.price} EGP</small></button>`).join('')}</div></div>`).join('');
 const ids=['main','sauce','side','drink'].map(k=>B[k]).filter(Boolean);const raw=ids.reduce((s,i)=>s+byId(i).price,0);
 const disc=ids.length===4?Math.round(raw*.1):0;
 $('#bSummary').innerHTML=ids.length?ids.map(i=>`<div class="row"><span>${byId(i).e} ${byId(i).name}</span><span>${byId(i).price}</span></div>`).join('')+(disc?`<div class="row" style="color:var(--y)"><span>Combo discount (10%)</span><span>−${disc}</span></div>`:'<p style="font-size:12px;color:#caa;margin-top:8px">Complete all 4 steps for 10% off.</p>'):'<p style="color:#caa">Nothing selected yet.</p>';
 $('#bTotal').textContent=(raw-disc)+' EGP';B._total=raw-disc}
function addCombo(){const ids=['main','sauce','side','drink'].map(k=>B[k]).filter(Boolean);if(!B.main)return toast('Pick a main first');
 addLine({key:'combo-'+ids.join('-'),name:'Custom combo: '+ids.map(i=>byId(i).name).join(' + '),price:B._total,ids})}

/* ---------- ORDER ASSISTANT ---------- */
let appetite='normal';
$('#aApp').innerHTML=[['light','Light 🥗'],['normal','Normal 🍗'],['hungry','Very hungry 🔥']].map(([k,t])=>`<button class="pill ${k===appetite?'on':''}" data-k="${k}">${t}</button>`).join('');
$('#aApp').onclick=e=>{const k=e.target.dataset.k;if(!k)return;appetite=k;[...$('#aApp').children].forEach(b=>b.classList.toggle('on',b.dataset.k===k))};
function runAssistant(){
 const budget=+$('#aBudget').value,ppl=Math.max(1,+$('#aPeople').value);
 const slots={light:['Chicken','Drinks'],normal:['Chicken','Sides','Drinks'],hungry:['Chicken','Burgers','Sides','Drinks']}[appetite];
 const pool=c=>MENU.filter(m=>m.cat===c).sort((a,b)=>a.price-b.price);
 let rem=budget/ppl;const plan=[];
 slots.forEach((c,i)=>{
  const restMin=slots.slice(i+1).reduce((s,x)=>s+pool(x)[0].price,0);
  const ok=pool(c).filter(m=>m.price<=rem-restMin);
  let pick;
  if(ok.length){const pref=ok.filter(m=>m.spice<=prefs.spice||c!=='Chicken');pick=(pref.length?pref:ok).slice(-1)[0]}else pick=pool(c)[0];
  plan.push(pick);rem-=pick.price});
 const per=plan.reduce((s,m)=>s+m.price,0),total=per*ppl;
 const out=$('#aOut');
 if(total>budget){out.innerHTML=`<p>Your budget is a bit tight. The cheapest plan for ${ppl} costs <b>${total} EGP</b>. Try raising the budget or lowering appetite.</p>`}
 else out.innerHTML=`<p style="margin-bottom:10px">For <b>${ppl}</b> ${ppl>1?'people':'person'}, each gets:</p>`+plan.map(m=>`<div class="rec"><span class="e">${m.e}</span><div class="grow"><b>${m.name}</b></div><span class="price">${m.price}</span></div>`).join('')+`<div class="total"><span>Total ×${ppl}</span><span>${total} EGP</span></div><p style="font-size:12px;color:#caa">Saves ${budget-total} EGP from your budget.</p>`;
 out.innerHTML+=`<button class="btn" style="width:100%;margin-top:12px" onclick='addPlan(${JSON.stringify(plan.map(m=>m.id))},${ppl})'>Add everything to cart</button>`}
function addPlan(ids,n){ids.forEach(i=>addItem(i,n));toggleCart(true)}

/* ---------- ORDER TRACKING ---------- */
const STAGES=[['📩','Received'],['👨‍🍳','Preparing'],['🍳','Frying'],['🛵','On the way'],['✅','Delivered']];
const STEP_MS=9000; // demo speed: each stage = 9 seconds
function renderOrders(){
 const el=$('#orders');
 if(!orders.length){el.innerHTML='<div class="panel" style="color:#caa">No orders yet. Place an order and it will appear here.</div>';return}
 el.innerHTML=orders.slice(0,3).map(o=>{
  const st=Math.min(4,Math.floor((Date.now()-o.created)/STEP_MS));
  const pct=Math.min(100,((Date.now()-o.created)/(STEP_MS*4))*100);
  const left=Math.max(0,Math.ceil((STEP_MS*4-(Date.now()-o.created))/1000));
  return `<div class="ord"><div style="display:flex;justify-content:space-between;flex-wrap:wrap;gap:6px"><b class="slab" style="color:var(--y)">${o.id}</b><span>${o.total} EGP</span></div>
  <small style="color:#caa">${o.items.map(i=>i.qty+'× '+i.name).join(', ')}</small>
  <div class="bar"><i style="width:${pct}%"></i></div>
  <div class="stages">${STAGES.map((s,i)=>`<div class="${i<=st?'done':''}"><span class="e">${s[0]}</span>${s[1]}</div>`).join('')}</div>
  <p style="margin-top:10px;font-size:13px">${st===4?'Delivered. Enjoy your meal! 🍗':'Estimated time (demo): '+left+' sec · Delivering to '+o.addr}</p></div>`}).join('')}
setInterval(()=>{if(orders.length&&Date.now()-orders[0].created<STEP_MS*5)renderOrders()},1000);

/* ---------- LOYALTY ---------- */
function renderLoyalty(){
 const tiers=[['Bronze',0],['Silver',200],['Gold',500]];
 let ti=0;tiers.forEach((t,i)=>{if(points>=t[1])ti=i});
 $('#tier').textContent=tiers[ti][0];$('#pts').textContent=points;$('#credit').textContent=credit;
 const next=tiers[ti+1];
 $('#tierBar').style.width=(next?Math.min(100,(points-tiers[ti][1])/(next[1]-tiers[ti][1])*100):100)+'%';
 $('#tierNote').textContent=next?`${next[1]-points} points to ${next[0]}`:'You reached the top tier. Thank you!';
 const {c}=history();const top=Object.entries(c).sort((a,b)=>b[1]-a[1])[0];
 const fav=top?top[0]:null;
 $('#dealNote').textContent=fav?`Because you love ${fav.toLowerCase()}, here are your personal deals.`:'Order something and we will personalize these for you.';
 const deals=[];
 if(fav==='Burgers')deals.push(['Burger Duo','2 Pollo Burgers + 2 Cola',['b1','b1','d1','d1'],0.15]);
 else if(fav==='Sides')deals.push(['Side Lover','Cheesy Fries + Onion Rings + Lemonade',['s2','s4','d2'],0.15]);
 else deals.push(['Wing Night','Spicy Wings + Seasoned Fries + Cola',['c2','s1','d1'],0.15]);
 deals.push(['Family Feast','Family Bucket + 2 Fries + 2 Lemonade',['c4','s1','s1','d2','d2'],0.1]);
 if(ti>=1)deals.push(['Silver Member Treat','Honey Chicken + Mango Shake',['c5','d3'],0.2]);
 if(ti>=2)deals.push(['Gold Member Treat','Tenders + Cheesy Fries + Mango Shake',['c3','s2','d3'],0.25]);
 $('#deals').innerHTML=deals.map((d,i)=>{const raw=d[2].reduce((s,x)=>s+byId(x).price,0),p=Math.round(raw*(1-d[3]));return `<div class="deal"><div><b>${d[0]}</b> · ${Math.round(d[3]*100)}% off<br><small>${d[1]}</small><br><small>${raw} → <b>${p} EGP</b></small></div><button class="btn sm" onclick='addDeal(${JSON.stringify(d[0])},${JSON.stringify(d[2])},${p})'>Add</button></div>`}).join('')}
function addDeal(n,ids,p){addLine({key:'deal-'+n,name:'Deal: '+n,price:p,ids})}
function redeem(){if(points<100)return toast('You need at least 100 points');points-=100;credit+=20;save();renderLoyalty();renderCart();toast('+20 EGP credit added')}

/* ---------- CHATBOT ---------- */
function toggleChat(){const c=$('#chat');c.classList.toggle('open');if(c.classList.contains('open')&&!$('#msgs').children.length){say('bot',"Hi! I'm Pollo 🍗 Ask me about the menu, prices, ingredients, delivery or rewards.")}}
function say(who,t){const d=document.createElement('div');d.className='m '+who;d.textContent=t;$('#msgs').appendChild(d);$('#msgs').scrollTop=1e9}
$('#quick').innerHTML=['Menu','Delivery','Recommend something','Spicy options','Loyalty'].map(q=>`<button onclick="ask('${q}')">${q}</button>`).join('');
function ask(q){say('me',q);setTimeout(()=>say('bot',reply(q)),350)}
$('#chatForm').onsubmit=e=>{e.preventDefault();const v=$('#chatIn').value.trim();if(!v)return;$('#chatIn').value='';ask(v)};
function findItem(q){q=q.toLowerCase();const words=q.split(/\W+/).filter(w=>w.length>2);
 return MENU.map(m=>({m,s:words.filter(w=>(m.name+' '+m.tags.join(' ')).toLowerCase().includes(w)).length})).filter(x=>x.s>0).sort((a,b)=>b.s-a.s)[0]?.m}
function reply(q){
 const l=q.toLowerCase();
 if(/^(hi|hello|hey|salam|مرحبا|اهلا)/.test(l))return "Hello! What are you craving today?";
 if(/deliver|time|how long|fee|shipping|توصيل/.test(l))return "Delivery takes about 30–40 minutes. The fee is 25 EGP and it's free for orders of 300 EGP or more. You can follow your order live in the Tracking section.";
 if(/hour|open|close|when/.test(l))return "We're open every day from 12 PM to 2 AM.";
 if(/pay|cash|card/.test(l))return "You can pay by cash on delivery or by card.";
 if(/loyal|point|reward|discount|deal|offer/.test(l))return "You earn 1 point for every 10 EGP. 100 points = 20 EGP credit. Reach Silver at 200 points and Gold at 500 for bigger personal deals. Check the Rewards section!";
 if(/recommend|suggest|what should|hungry|best/.test(l)){const r=recommend(3);return "Based on your taste I suggest:\n"+r.map(x=>`• ${x.m.name} (${x.m.price} EGP)`).join('\n')}
 if(/spicy|hot|fire|حار/.test(l)){const s=MENU.filter(m=>m.spice>=2);return "Our hot picks:\n"+s.map(m=>`• ${m.name} (${m.price} EGP)`).join('\n')}
 if(/cheap|budget|affordable|under/.test(l)){const c=MENU.filter(m=>['Chicken','Burgers'].includes(m.cat)).sort((a,b)=>a.price-b.price).slice(0,3);return "Best value mains:\n"+c.map(m=>`• ${m.name} (${m.price} EGP)`).join('\n')+"\nTry the Order Assistant to build a full meal for your budget."}
 if(/menu|have|serve|food|eat/.test(l)&&!findItem(l))return "We serve:\n"+CATS.slice(1).map(c=>`• ${c}: `+MENU.filter(m=>m.cat===c).map(m=>m.name).join(', ')).join('\n');
 const it=findItem(l);
 if(it){if(/price|cost|how much|بكام/.test(l))return `${it.name} costs ${it.price} EGP.`;
  if(/ingredient|made|contain|inside|calor|kcal/.test(l))return `${it.name}: ${it.desc} About ${it.cal} kcal. Spice level: ${SPICE[it.spice]}.`;
  return `${it.e} ${it.name} — ${it.price} EGP.\n${it.desc}\nSpice level: ${SPICE[it.spice]}.`}
 if(/track|where.*order|status/.test(l))return orders.length?`Your latest order ${orders[0].id} is in the Tracking section.`:"You don't have any orders yet.";
 return "I'm not sure about that. You can ask about prices, ingredients, delivery, spicy food, or ask me to recommend something!"}

/* ---------- INIT ---------- */
renderTabs();renderMenu();renderRecs();renderBuilder();renderCart();renderOrders();renderLoyalty();

/* ---------- PAGE ROUTER (each feature = its own page) ---------- */
const ROUTES=['home','menu','foryou','builder','assistant','tracking','loyalty'];
const FEATS=[['menu','🧊','3D Menu','Tilt and explore every meal in 3D.'],['foryou','🤖','For You','AI picks based on your taste and history.'],['builder','🛠️','Meal Builder','Create your own combo and save 10%.'],['assistant','💡','Order Assistant','Meals that fit your budget and appetite.'],['tracking','🛵','Order Tracking','Follow your order live, step by step.'],['loyalty','🏆','Rewards','Points, tiers and deals made for you.']];
$('#feats').innerHTML=FEATS.map((f,i)=>`<a class="feat" href="#/${f[0]}" style="animation-delay:${i*70}ms"><span class="e">${f[1]}</span><h3>${f[2]}</h3><p>${f[3]}</p><span class="go">Open →</span></a>`).join('');
let routeTimer;
function routeFromHash(){const r=location.hash.replace(/^#\/?/,'');return ROUTES.includes(r)?r:'home'}
function onEnter(r){
 if(r==='menu')renderMenu();
 if(r==='foryou')renderRecs();
 if(r==='builder')renderBuilder();
 if(r==='tracking')renderOrders();
 if(r==='loyalty')renderLoyalty()}
function go(){
 const r=routeFromHash();clearTimeout(routeTimer);
 const next=$('#page-'+r);
 const cur=document.querySelector('.page.active, .page.leaving');
 document.querySelectorAll('.links a').forEach(a=>a.classList.toggle('active',a.getAttribute('href')==='#/'+r));
 const show=()=>{document.querySelectorAll('.page').forEach(p=>p.classList.remove('active','leaving'));onEnter(r);next.classList.add('active');window.scrollTo({top:0});document.title=(r==='home'?'':next.querySelector('.sec-title')?.textContent+' · ')+'Los Pollos Hermanos'};
 if(cur&&cur!==next){cur.classList.remove('active');cur.classList.add('leaving');routeTimer=setTimeout(show,280)}else show()}
window.addEventListener('hashchange',go);
go();
