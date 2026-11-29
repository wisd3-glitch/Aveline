/* Aveline demo store: plain HTML/CSS/JS. Products live in data.js. */
const WA="15550100123"; // replace with your WhatsApp number
const DEPTS=["Women","Men","Easy wear","Young","Designer"];
const SLIDES=[
 {i:IMG.hero[0],k:"New season",t:"Young floor is open.",d:"Young"},
 {i:IMG.hero[1],k:"Easy wear",t:"Easy, still dressed.",d:"Easy wear"},
 {i:IMG.hero[2],k:"Just landed",t:"New in for women.",d:"Women"}];
const BAN=[["Women","Women"],["Men","Men"],["Young","Young"]];
const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)];
const money=n=>"$"+n,get=id=>P.find(p=>p.id==id);
const img=(id,w=600)=>`https://images.unsplash.com/photo-${id}?auto=format&fit=crop&w=${w}&q=75`;
const pic=(id,alt,w=600)=>`<img src="${img(id,w)}" alt="${alt}" loading="lazy" onerror="this.style.opacity=.15">`;
const load=(k,d)=>{try{return JSON.parse(localStorage.getItem(k))||d}catch(e){return d}};
let cart=load("av-cart",[]),wl=load("av-wish",[]);
function save(){try{localStorage.setItem("av-cart",JSON.stringify(cart));localStorage.setItem("av-wish",JSON.stringify(wl))}catch(e){}
 $("#cc").textContent=cart.reduce((a,c)=>a+c.q,0);$("#wc").textContent=wl.length}
const cats=d=>[...new Set(P.filter(p=>!d||p.dept==d).map(p=>p.cat))];
$("#mega").innerHTML=DEPTS.map(d=>`<div><b>${d}</b>${cats(d).map(c=>`<a href="#shop" onclick="go('${d}','${c}')">${c}</a>`).join("")}</div>`).join("");

/* shop state */
const S={dept:"",cat:"",size:"",max:800,sort:"new",page:1,per:12};
function go(d,c){Object.assign(S,{dept:d||"",cat:c||"",size:"",max:800,page:1});location.hash!="#shop"?location.hash="shop":route()}
function card(p){const on=wl.includes(p.id)?"on":"";
return `<article class="card"><a href="#p-${p.id}">${pic(p.img[0],p.name)}</a><button class="heart ${on}" onclick="wish('${p.id}')" aria-label="Save ${p.name} to wishlist">${on?"♥":"♡"}</button>${p.tag?`<span class="badge">${p.tag}</span>`:""}
<h3><a href="#p-${p.id}">${p.name}</a></h3><small>${p.dept} · ${p.cat}</small><div class="pr">${money(p.price)}${p.was?`<s>${money(p.was)}</s>`:""}</div><button class="atc" onclick="quick('${p.id}')">${p.sizes.length>1?"Choose size":"Add to cart"}</button></article>`}
function wish(id){wl=wl.includes(id)?wl.filter(x=>x!=id):[...wl,id];save();const h=location.hash.slice(1);if(h=="wishlist")route();else $$(".heart").forEach(b=>{if(b.getAttribute("onclick").includes("'"+id+"'")){const o=wl.includes(id);b.classList.toggle("on",o);b.textContent=o?"♥":"♡"}})}
function quick(id){const p=get(id);p.sizes.length>1?location.hash="p-"+id:add(id,p.sizes[0],1)}

/* home */
let slide=0,timer;
function home(){const nw=P.filter(p=>p.tag=="new");
return `<div class="hero" aria-roledescription="carousel">${SLIDES.map((s,n)=>`<div class="slide ${n?"":"on"}">${pic(s.i,s.t,1600).replace('loading="lazy"','')}<div class="hc"><small>${s.k}</small><h1>${s.t}</h1><div><a class="btn" href="#shop" onclick="go('${s.d}')">Shop now</a></div></div></div>`).join("")}<div class="dots">${SLIDES.map((_,n)=>`<button class="${n?"":"on"}" onclick="show(${n})" aria-label="Slide ${n+1}"></button>`).join("")}</div></div>
<section><div class="wrap ban">${BAN.map(([l,d],n)=>`<a href="#shop" onclick="go('${d}')">${pic(IMG.banners[n],l,700)}<span>${l}</span></a>`).join("")}</div></section>
<section style="padding-top:0"><div class="wrap"><h2 class="ttl">New Arrivals</h2><div class="tabs" id="tabs">${["All",...DEPTS].map((d,n)=>`<button class="${n?"":"on"}" onclick="tab('${d}',this)">${d}</button>`).join("")}</div><div class="grid g4" id="na"></div></div></section>
<div class="wrap perks"><div><b>Free shipping</b><span>On orders over $50</span></div><div><b>Pay on delivery</b><span>Cash or card at the door</span></div><div><b>45 days return</b><span>Free and easy exchanges</span></div><div><b>Open all week</b><span>8am to 9pm, every day</span></div></div>
<section class="deal" style="margin-top:56px">${deal()}</section>
<section><div class="wrap"><h2 class="ttl">Best Sellers</h2><div class="grid g4">${[...P].sort((a,b)=>b.reviews-a.reviews).slice(0,4).map(card).join("")}</div></div></section>`}
const dealP=()=>get("scarlet-slip")||P[0];
function deal(){const p=dealP();return `${pic(p.img[p.img.length-1],p.name,1000)}<div><h2>Deal of the week</h2><p>${p.name}, now ${money(Math.round(p.price*.8))}</p><div class="cd" id="cd"></div><a class="btn dk" href="#p-${p.id}">Shop now</a></div>`}
function tick(){const e=$("#cd");if(!e)return;const n=new Date,end=new Date(n);end.setDate(n.getDate()+(7-n.getDay())%7+1);end.setHours(0,0,0,0);let s=Math.max(0,(end-n)/1e3|0);
const v=[["Days",s/86400|0],["Hours",s%86400/3600|0],["Mins",s%3600/60|0],["Secs",s%60]];e.innerHTML=v.map(([l,x])=>`<div><b>${String(x).padStart(2,"0")}</b>${l}</div>`).join("")}
setInterval(tick,1000);
function tab(d,b){$$("#tabs button").forEach(x=>x.classList.toggle("on",x==b));fill(d)}
function fill(d){const r=P.filter(p=>d=="All"||p.dept==d).slice(0,8);$("#na").innerHTML=r.map(card).join("")}
function show(n){slide=n;$$(".slide").forEach((s,i)=>s.classList.toggle("on",i==n));$$(".dots button").forEach((s,i)=>s.classList.toggle("on",i==n))}
function auto(){clearInterval(timer);timer=setInterval(()=>$(".hero")&&show((slide+1)%SLIDES.length),6000)}

/* shop */
function shop(){return `<div class="wrap"><div class="crumb"><a href="#home">Home</a> / Shop<span id="bc"></span></div><div class="shop"><aside class="side" id="side"></aside><div><div class="sh"><div><h2 style="text-align:left" id="st">Shop</h2><small id="sc" style="color:var(--mut)"></small></div><div><button class="btn ln fb" onclick="$('#side').classList.toggle('show')">Filters</button> <select id="so" aria-label="Sort" onchange="S.sort=this.value;S.page=1;list()"><option value="new">Newest</option><option value="lo">Price: low to high</option><option value="hi">Price: high to low</option><option value="pop">Most reviewed</option></select></div></div><div class="grid g3" id="ls"></div><div class="pg" id="pg"></div></div></div></div>`}
function side(){const sz=[...new Set(P.flatMap(p=>p.sizes))].sort((a,b)=>(isNaN(a)-isNaN(b))||(isNaN(a)?["XS","S","M","L","XL","One size"].indexOf(a)-["XS","S","M","L","XL","One size"].indexOf(b):a-b));
const b=(t,on,f)=>`<button class="l ${on?"on":""}" onclick="${f}">${on?"» ":""}${t}</button>`;
$("#side").innerHTML=`<h4>Department</h4>${b("All",!S.dept,"S.dept='';S.cat='';S.page=1;list()")}${DEPTS.map(d=>b(d,S.dept==d,`S.dept='${d}';S.cat='';S.page=1;list()`)).join("")}<hr><h4>Category</h4>${b("All",!S.cat,"S.cat='';S.page=1;list()")}${cats(S.dept).map(c=>b(c,S.cat==c,`S.cat='${c}';S.page=1;list()`)).join("")}<hr><h4>Size</h4><div class="chips">${sz.map(s=>`<button class="chip ${S.size==s?"on":""}" onclick="S.size=S.size=='${s}'?'':'${s}';S.page=1;list()">${s}</button>`).join("")}</div><hr><h4>Max price: ${money(S.max)}</h4><input type="range" min="40" max="800" step="10" value="${S.max}" style="width:100%;accent-color:var(--ac)" aria-label="Max price" onchange="S.max=+this.value;S.page=1;list()"><hr><button class="btn ln" onclick="go()">Clear filters</button>`}
function list(){side();$("#so").value=S.sort;
let r=P.filter(p=>(!S.dept||p.dept==S.dept)&&(!S.cat||p.cat==S.cat)&&(!S.size||p.sizes.includes(S.size))&&p.price<=S.max);
if(S.sort=="lo")r.sort((a,b)=>a.price-b.price);if(S.sort=="hi")r.sort((a,b)=>b.price-a.price);if(S.sort=="pop")r.sort((a,b)=>b.reviews-a.reviews);
const n=r.length,pages=Math.max(1,Math.ceil(n/S.per));S.page=Math.min(S.page,pages);
$("#st").textContent=S.cat||S.dept||"Shop";$("#bc").textContent=S.dept?" / "+S.dept+(S.cat?" / "+S.cat:""):"";
$("#sc").textContent=n?`Showing ${(S.page-1)*S.per+1}–${Math.min(n,S.page*S.per)} of ${n} in stock`:"";
$("#ls").innerHTML=n?r.slice((S.page-1)*S.per,S.page*S.per).map(card).join(""):`<p class="empty">Nothing matches these filters. <a href="#shop" onclick="go()" style="color:var(--ac)">Clear them</a>.</p>`;
$("#pg").innerHTML=pages>1?Array.from({length:pages},(_,i)=>`<button class="${i+1==S.page?"on":""}" onclick="S.page=${i+1};list();scrollTo(0,0)">${i+1}</button>`).join(""):""}

/* product */
let sel={s:null,q:1,i:0};
function pdp(id){const p=get(id);if(!p)return shop();sel={s:p.sizes.length==1?p.sizes[0]:null,q:1,i:0};
const rel=P.filter(x=>x.cat==p.cat&&x.id!=id).concat(P.filter(x=>x.dept==p.dept&&x.cat!=p.cat)).slice(0,4);
return `<div class="wrap"><div class="crumb"><a href="#home">Home</a> / <a href="#shop" onclick="go('${p.dept}')">${p.dept}</a> / ${p.cat}</div><div class="pdp"><div class="th" id="th"></div><div class="mn" id="mn"></div>
<div><h1>${p.name}</h1><p style="color:var(--mut)">${p.copy}</p><div class="dl">Free delivery on orders over $50</div><div class="pr">${money(p.price)}${p.was?`<s>${money(p.was)}</s>`:""} <span class="st">${"★".repeat(Math.round(p.rating))}</span> <small style="color:var(--mut);font-size:.8rem">(${p.reviews})</small></div>
<div class="row"><b>Colour</b><span class="chip" style="display:inline-flex;gap:8px;align-items:center"><i style="width:14px;height:14px;border-radius:50%;background:${p.hex};border:1px solid var(--line)"></i>${p.color}</span></div>
<div class="row"><b>Size</b><div class="chips" id="sz">${p.sizes.map(s=>`<button class="chip ${sel.s==s?"on":""}" onclick="sel.s='${s}';$$('#sz .chip').forEach(c=>c.classList.toggle('on',c.textContent=='${s}'));$('#msg').textContent=''">${s}</button>`).join("")}</div></div>
<div class="row"><b>Quantity</b><div class="q"><button onclick="qn(-1)" aria-label="Less">−</button><span id="qv">1</span><button onclick="qn(1)" aria-label="More">+</button></div><button class="btn" onclick="addSel('${id}')">Add to cart</button><button class="btn ln" onclick="wish('${id}');this.textContent=wl.includes('${id}')?'♥ Saved':'♡ Save'">${wl.includes(id)?"♥ Saved":"♡ Save"}</button></div>
<p id="msg" style="color:var(--ac);min-height:1.5em" role="status">${p.stock<20?`Only ${p.stock} left in stock.`:""}</p>
<div class="acc"><details open><summary>Details</summary><p>${p.fabric}. Colour: ${p.color}.</p></details><details><summary>Delivery</summary><p>Ships in 1 to 3 working days. Free over $50.</p></details><details><summary>Returns</summary><p>Return or exchange within 45 days, free of charge.</p></details></div></div></div>
<section><h2 class="ttl">You may also like</h2><div class="grid g4">${rel.map(card).join("")}</div></section></div>`}
function pdpUI(){const p=get(location.hash.slice(3));if(!p)return;const m=$("#mn");if(!m)return;m.innerHTML=pic(p.img[sel.i],p.name,1000).replace('loading="lazy"','');
$("#th").innerHTML=p.img.length>1?p.img.map((x,i)=>`<button class="${i==sel.i?"on":""}" onclick="sel.i=${i};pdpUI()" aria-label="Photo ${i+1}">${pic(x,p.name,200)}</button>`).join(""):""}
function qn(d){sel.q=Math.max(1,sel.q+d);$("#qv").textContent=sel.q}
function addSel(id){if(!sel.s){$("#msg").textContent="Choose a size first.";return}add(id,sel.s,sel.q)}
function add(id,s,q){const k=id+"|"+s,e=cart.find(c=>c.k==k);e?e.q+=q:cart.push({k,id,s,q});save();openCart()}

/* other pages */
const lookbook=()=>`<div class="wrap"><div class="crumb"><a href="#home">Home</a> / Lookbook</div><h2 class="ttl">The Lookbook</h2><div class="look">${P.map(p=>`<a href="#p-${p.id}">${pic(p.img[0],p.name,700)}<span>${p.name}</span></a>`).join("")}</div></div>`;
const about=()=>`<div class="wrap"><div class="crumb"><a href="#home">Home</a> / About</div><div class="two"><div><h2 style="text-align:left">Clothes for the whole week.</h2><p style="margin-top:16px">Aveline began with a simple idea: one wardrobe that handles Monday’s meeting, Saturday’s coffee and the dinner after. We edit five departments, from tailoring and easy wear to young street and designer pieces, and keep every size in stock.</p><div class="stats"><div><b>5</b>departments</div><div><b>45</b>day returns</div><div><b>${P.length}</b>pieces in stock</div></div></div><div>${pic(IMG.banners[0],"Aveline women’s tailoring",900)}</div></div></div>`;
const faq=[["How long does delivery take?","Orders ship in 1 to 3 working days and arrive in 3 to 6."],["Can I return something?","Yes. Returns and exchanges are free within 45 days."],["How do I pay?","Send your order on WhatsApp and we confirm payment there, or pay on delivery."]];
const contact=()=>`<div class="wrap"><div class="crumb"><a href="#home">Home</a> / Contact</div><div class="two"><div><h2 style="text-align:left">Get in touch</h2><p style="margin:14px 0">Questions about sizing, orders or styling? We reply within a day.</p><p>hello@aveline.example<br>Open every day, 8am to 9pm</p><a class="btn" href="https://wa.me/${WA}?text=Hi%20Aveline" target="_blank" rel="noopener">Chat on WhatsApp</a><div class="acc" style="margin-top:30px"><h3 style="margin-bottom:6px">FAQs</h3>${faq.map(f=>`<details><summary>${f[0]}</summary><p>${f[1]}</p></details>`).join("")}</div></div>
<form class="f" onsubmit="event.preventDefault();this.innerHTML='<p>Thanks. We’ll reply within a day.</p>'"><input required placeholder="Your name" aria-label="Name"><input type="email" required placeholder="Email" aria-label="Email"><textarea required placeholder="How can we help?" aria-label="Message"></textarea><button class="btn dk">Send message</button></form></div></div>`;
const wishlist=()=>`<div class="wrap"><div class="crumb"><a href="#home">Home</a> / Wishlist</div><h2 class="ttl">Your wishlist</h2><div class="grid g4">${wl.length?wl.map(i=>card(get(i))).join(""):`<p class="empty">Nothing saved yet. Tap the heart on any piece. <a href="#shop" style="color:var(--ac)">Browse the shop</a>.</p>`}</div></div>`;
const photos=()=>`<div class="wrap"><h2 class="ttl">Photo check</h2><p style="text-align:center;color:var(--mut)">Every product photo with its id, so mismatches are easy to spot. Fix them in data.js.</p><div class="grid g4">${P.flatMap(p=>p.img.map((x,i)=>`<div class="card">${pic(x,p.name,500)}<h3>${p.name}${i?" (2)":""}</h3><small>${x}</small></div>`)).join("")}</div></div>`;

/* cart + search */
let step="cart";const total=()=>cart.reduce((a,c)=>a+get(c.id).price*c.q,0);
function openCart(){step="cart";drawer();$("#dr").classList.add("open");$("#ov").style.display="block"}
function closeAll(){$("#dr").classList.remove("open");$("#sr").classList.remove("open");$("#ov").style.display="none"}
function openSearch(){$("#sr").classList.add("open");$("#ov").style.display="block";$("#sq").value="";$("#sres").innerHTML="";$("#sq").focus()}
function srch(){const q=$("#sq").value.toLowerCase().trim();$("#sres").innerHTML=q?(P.filter(p=>(p.name+p.dept+p.cat+p.color).toLowerCase().includes(q)).slice(0,8).map(p=>card(p).replace('<a href="#p-','<a onclick="closeAll()" href="#p-')).join("")||`<p class="empty">No matches for “${q.replace(/</g,"")}”.</p>`):""}
function qty(k,d){const e=cart.find(c=>c.k==k);e.q+=d;if(e.q<1)cart=cart.filter(c=>c.k!=k);save();drawer()}
function drawer(){let h=`<div class="dt"><h3>${step=="co"?"Checkout":step=="done"?"Order ready":"Your bag"}</h3><button class="x" onclick="closeAll()" aria-label="Close">×</button></div><div class="db">`;
if(step=="done")h+=`<p>Your order opened in WhatsApp. Send it to confirm with us.</p><button class="btn dk" onclick="closeAll()">Keep browsing</button>`;
else if(!cart.length)h+=`<p class="empty">Your bag is empty. <a href="#shop" style="color:var(--ac)" onclick="closeAll()">Browse the shop</a>.</p>`;
else if(step=="co")h+=`<form class="f" onsubmit="order(event)"><input name="n" required placeholder="Full name" aria-label="Full name"><input name="t" type="tel" required placeholder="Phone number" aria-label="Phone"><textarea name="a" required placeholder="Delivery address" aria-label="Address"></textarea><p style="color:var(--mut);font-size:.85rem">Total ${money(total())}. We confirm payment and delivery on WhatsApp.</p><button class="btn">Send order on WhatsApp</button><button type="button" class="btn ln" onclick="step='cart';drawer()">Back to bag</button></form>`;
else h+=cart.map(c=>{const p=get(c.id);return `<div class="ci">${pic(p.img[0],p.name,150)}<div><b>${p.name}</b><br><small>${p.color}, ${c.s}</small><div class="q"><button onclick="qty('${c.k}',-1)" aria-label="Less">−</button><span>${c.q}</span><button onclick="qty('${c.k}',1)" aria-label="More">+</button></div></div><b>${money(p.price*c.q)}</b></div>`}).join("");
h+="</div>";if(step=="cart"&&cart.length)h+=`<div><div style="display:flex;justify-content:space-between;margin-bottom:12px"><b>Subtotal</b><b>${money(total())}</b></div><button class="btn" style="width:100%" onclick="step='co';drawer()">Checkout</button></div>`;$("#dr").innerHTML=h}
function order(e){e.preventDefault();const f=new FormData(e.target);
const t=`New order from Aveline\n`+cart.map(c=>{const p=get(c.id);return `${c.q} x ${p.name} (${p.color}, ${c.s}) - ${money(p.price*c.q)}`}).join("\n")+`\nTotal: ${money(total())}\nName: ${f.get("n")}\nPhone: ${f.get("t")}\nAddress: ${f.get("a")}`;
window.open("https://wa.me/"+WA+"?text="+encodeURIComponent(t),"_blank","noopener");cart=[];save();step="done";drawer()}

/* router */
function route(){const h=location.hash.slice(1)||"home",a=$("#app");closeAll();document.body.classList.remove("nav");
if(h=="shop"){a.innerHTML=shop();list()}
else if(h.startsWith("p-")){a.innerHTML=pdp(h.slice(2));pdpUI()}
else if(h=="lookbook")a.innerHTML=lookbook();
else if(h=="about")a.innerHTML=about();
else if(h=="contact")a.innerHTML=contact();
else if(h=="wishlist")a.innerHTML=wishlist();
else if(h=="photos")a.innerHTML=photos();
else{a.innerHTML=home();fill("All");tick();show(0);auto()}
scrollTo(0,0);$$("nav a[data-r]").forEach(x=>x.classList.toggle("on",x.dataset.r==(h.startsWith("p-")?"shop":h)))}
addEventListener("hashchange",route);addEventListener("keydown",e=>{if(e.key=="Escape")closeAll()});
save();route();
