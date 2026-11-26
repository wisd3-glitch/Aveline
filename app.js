const $=s=>document.querySelector(s);
const art=(p,_,cls="")=>`<img class="art ${cls}" src="${p[5]}" alt="${p[1]}, ${p[4].toLowerCase()}" loading="lazy" onerror="this.style.opacity=.2">`;
const pic=(u,alt)=>`<img class="art" src="${u}" alt="${alt}" loading="lazy" onerror="this.style.opacity=.2">`;
const money=n=>"$"+n;
const sizes=p=>["Headwraps"].includes(p[2])?["One size"]:["XS","S","M","L","XL"];
let cart=[];try{cart=JSON.parse(localStorage.getItem("av-cart")||"[]")}catch(e){}
function save(){try{localStorage.setItem("av-cart",JSON.stringify(cart))}catch(e){}$("#cc").textContent=cart.reduce((a,c)=>a+c.q,0)}
const get=id=>P.find(p=>p[0]==id);
function card(p){return `<a class="card" href="#p-${p[0]}">${art(p)}<h3>${p[1]}</h3><p>${p[4]}, ${money(p[3])}</p></a>`}

/* views */
function home(){
const nw=[1,4,6,10].map(i=>card(get(i))).join("");
const tiles=CATS.map(c=>{const p=P.find(x=>x[2]==c);return `<a class="tile" href="#shop" onclick="S.cat='${c}'">${art(p)}<span>${c}</span></a>`}).join("");
const strip=LOOK.map((u,i)=>pic(u,"Aveline lookbook "+(i+1))).join("");
return `<div class="wrap hero"><div><h1>Wear your story.</h1><p>Women’s wear cut in bold prints. Dresses, co-ords and tops made to take you from work to the weekend.</p><a class="btn tc" href="#shop">Shop the collection</a> <a class="btn line" href="#about">Our story</a></div>
<div class="heroart">${pic(IMG.hero,"Woman in a white floral dress and sunglasses")}</div></div><hr class="rule">
<section><div class="wrap"><h2>Shop by category</h2><div class="tiles">${tiles}</div></div></section>
<section style="padding-top:0"><div class="wrap"><div class="head"><h2>New arrivals</h2><a class="btn line" href="#shop">View all</a></div><div class="grid">${nw}</div></div></section>
<hr class="rule"><section><div class="wrap story"><div class="heroart" style="border-radius:16px">${pic(IMG.story,"Woman in a floral dress in a field")}</div><div><h2>Made for women who dress on purpose.</h2><p style="margin-top:16px">Every Aveline piece starts with a print. We pair it with a cut that flatters, a fabric that breathes and a finish that lasts past the first wash. Small runs, so you won’t see yourself coming the other way.</p><a class="btn" href="#about">Read more</a></div></div></section>
<section style="padding-top:0"><div class="wrap"><h2 style="margin-bottom:22px">In the prints</h2><div class="strip">${strip}</div></div></section>
<section class="news"><div class="wrap"><h2>Get first look at new prints.</h2><div id="nl"><form onsubmit="nl(event)"><input type="email" required placeholder="Your email" aria-label="Email"><button class="btn">Sign up</button></form></div></div></section>`}
function nl(e){e.preventDefault();$("#nl").innerHTML="<p style='margin-top:22px'>You’re on the list. Watch your inbox.</p>"}

const S={cat:"All",sort:"new",q:""};
function shop(){return `<div class="wrap"><section><h2 style="margin-bottom:24px">Shop</h2>
<div class="filters" id="fl"></div>
<div class="tools"><input id="q" type="search" placeholder="Search dresses, prints, colours" aria-label="Search" value="${S.q}" oninput="S.q=this.value;list()">
<select aria-label="Sort" onchange="S.sort=this.value;list()"><option value="new">Newest</option><option value="lo">Price: low to high</option><option value="hi">Price: high to low</option></select></div>
<div class="grid" id="ls"></div></section></div>`}
function list(){
$("#fl").innerHTML=["All",...CATS].map(c=>`<button class="chip ${S.cat==c?"on":""}" onclick="S.cat='${c}';list()">${c}</button>`).join("");
const q=S.q.toLowerCase().trim();
let r=P.filter(p=>(S.cat=="All"||p[2]==S.cat)&&(!q||(p[1]+p[2]+p[6]+p[4]).toLowerCase().includes(q)));
if(S.sort=="lo")r.sort((a,b)=>a[3]-b[3]);if(S.sort=="hi")r.sort((a,b)=>b[3]-a[3]);
$("#ls").innerHTML=r.length?r.map(card).join(""):`<p class="empty" style="grid-column:1/-1">Nothing matches “${S.q.replace(/</g,"")}”. Clear the search or pick another category.</p>`}

let sel={s:null,c:0};
function pdp(id){const p=get(id);if(!p)return shop();sel={s:null};
const rel=P.filter(x=>x[2]==p[2]&&x[0]!=p[0]).concat(P.filter(x=>x[2]!=p[2])).slice(0,4).map(card).join("");
return `<div class="wrap"><div class="crumb"><a href="#shop">Shop</a> / ${p[2]}</div>
<div class="pdp"><div>${art(p)}</div>
<div><h1 style="font-size:clamp(2.4rem,5vw,3.6rem)">${p[1]}</h1><div class="price">${money(p[3])}</div><p style="color:var(--mut);max-width:46ch">${p[6]}</p>
<p><b>Colour:</b> ${p[4]}</p>
<b>Size</b><div class="opts" id="so">${sizes(p).map(s=>`<button class="opt" onclick="pick(this,'${s}')">${s}</button>`).join("")}</div>
<button class="btn tc" id="add" onclick="addC(${p[0]})">Add to cart</button><p id="msg" style="color:var(--tc);min-height:1.5em" role="status"></p>
<p style="color:var(--mut);font-size:.9rem">Free exchanges within 14 days. Ships in 3 to 5 working days.</p></div></div>
<section><h2 style="margin-bottom:22px">You may also like</h2><div class="grid">${rel}</div></section></div>`}
function pick(b,s){sel.s=s;document.querySelectorAll("#so .opt").forEach(x=>x.classList.toggle("on",x==b));$("#msg").textContent=""}
function addC(id){const p=get(id);const sz=sizes(p);if(sz.length==1)sel.s=sz[0];
if(!sel.s){$("#msg").textContent="Choose a size to add this to your cart.";return}
const k=id+"|"+sel.s,e=cart.find(c=>c.k==k);e?e.q++:cart.push({k,id,s:sel.s,q:1});save();openCart()}

function about(){return `<div class="wrap about"><section><h1 style="font-size:clamp(2.6rem,6vw,4.4rem)">About Aveline</h1><p style="margin-top:20px">Aveline began with one print and a sewing table. Today we design every pattern in-house, then cut and sew in small runs with partner workshops we visit often.</p><p>We make dresses, co-ords, tops and skirts for women who want clothes with a point of view. Sizes run XS to XL, and every piece is tested for fit on more than one body.</p></section><hr class="rule">
<section id="contact" class="contact"><div><h2>Contact</h2><p style="margin-top:14px">Questions about sizing, orders or styling? We reply within a day.</p><p>hello@aveline.example<br>Mon to Sat, 9am to 6pm</p><a class="btn tc" href="https://wa.me/15550100123?text=Hi%20Aveline" target="_blank" rel="noopener">Chat on WhatsApp</a></div>
<form class="f" onsubmit="event.preventDefault();this.innerHTML='<p>Thanks. We’ll reply within a day.</p>'"><input required placeholder="Your name" aria-label="Name"><input type="email" required placeholder="Email" aria-label="Email"><textarea required placeholder="How can we help?" aria-label="Message"></textarea><button class="btn">Send message</button></form></section></div>`}

/* cart */
let step="cart";
function openCart(){step="cart";drawer();$("#dr").classList.add("open");$("#ov").style.display="block"}
function closeCart(){$("#dr").classList.remove("open");$("#ov").style.display="none"}
function qty(k,d){const e=cart.find(c=>c.k==k);e.q+=d;if(e.q<1)cart=cart.filter(c=>c.k!=k);save();drawer()}
const total=()=>cart.reduce((a,c)=>a+get(c.id)[3]*c.q,0);
function drawer(){let h=`<div class="top"><h2 style="font-size:2rem">${step=="co"?"Checkout":step=="done"?"Order ready":"Your cart"}</h2><button class="x" onclick="closeCart()" aria-label="Close cart">×</button></div><div class="body">`;
if(step=="done")h+=`<p>Your order summary opened in WhatsApp. Send it to confirm with us.</p><button class="btn" onclick="closeCart()">Keep browsing</button>`;
else if(!cart.length)h+=`<p class="empty">Your cart is empty. <a href="#shop" onclick="closeCart()">Browse the shop</a>.</p>`;
else if(step=="co")h+=`<form class="f" id="cf" onsubmit="order(event)"><input name="n" required placeholder="Full name" aria-label="Full name"><input name="t" type="tel" required placeholder="Phone number" aria-label="Phone number"><textarea name="a" required placeholder="Delivery address" aria-label="Delivery address"></textarea><p style="color:var(--mut);font-size:.9rem">Total ${money(total())}. We’ll confirm payment and delivery in WhatsApp.</p><button class="btn tc">Send order on WhatsApp</button><button type="button" class="btn line" onclick="step='cart';drawer()">Back to cart</button></form>`;
else h+=cart.map(c=>{const p=get(c.id);return `<div class="ci">${art(p)}<div><b>${p[1]}</b><br><small>${p[4]}, ${c.s}</small><div class="q"><button onclick="qty('${c.k}',-1)" aria-label="Remove one">−</button> ${c.q} <button onclick="qty('${c.k}',1)" aria-label="Add one">+</button></div></div><b>${money(p[3]*c.q)}</b></div>`}).join("");
h+=`</div>`;
if(step=="cart"&&cart.length)h+=`<div><div style="display:flex;justify-content:space-between;margin-bottom:12px"><b>Subtotal</b><b>${money(total())}</b></div><button class="btn tc" style="width:100%" onclick="step='co';drawer()">Checkout</button></div>`;
$("#dr").innerHTML=h}
function order(e){e.preventDefault();const f=new FormData(e.target);
const lines=cart.map(c=>{const p=get(c.id);return `${c.q} x ${p[1]} (${p[4]}, ${c.s}) - ${money(p[3]*c.q)}`}).join("\n");
const t=`New order from Aveline\n${lines}\nTotal: ${money(total())}\nName: ${f.get("n")}\nPhone: ${f.get("t")}\nAddress: ${f.get("a")}`;
window.open("https://wa.me/15550100123?text="+encodeURIComponent(t),"_blank","noopener");
cart=[];save();step="done";drawer()}

/* router */
function route(){const h=location.hash.slice(1)||"home",a=$("#app");closeCart();
if(h=="shop"){a.innerHTML=shop();list()}
else if(h.startsWith("p-")){const id=+h.slice(2);a.innerHTML=pdp(id);}
else if(h=="about"||h=="contact"){a.innerHTML=about();if(h=="contact")$("#contact").scrollIntoView();else scrollTo(0,0);document.querySelectorAll("nav a[data-r]").forEach(x=>x.classList.toggle("on",x.dataset.r==h));return}
else{a.innerHTML=home()}
scrollTo(0,0);
document.querySelectorAll("nav a[data-r]").forEach(x=>x.classList.toggle("on",x.dataset.r==(h.startsWith("p-")?"shop":h)))}
addEventListener("hashchange",route);
document.addEventListener("keydown",e=>{if(e.key=="Escape")closeCart()});
save();route();