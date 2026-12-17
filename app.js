/* BeanHarbor — coffee shop chain: menu ordering, loyalty, locations, bean shop.
   Accounts, cart, orders, points and subscriptions live in this browser only
   (localStorage). Passwords are stored as a salted hash, never in plain text. */
const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)];
const money=n=>'$'+Number(n).toFixed(2);
const store={get(k,d){try{const v=localStorage.getItem(k);return v?JSON.parse(v):d}catch(e){return d}},set(k,v){localStorage.setItem(k,JSON.stringify(v))}};

const MENU=[
{id:'espresso',name:'Harbor Espresso',cat:'Espresso',price:3.20,img:'324028.jpg',cal:5,rating:4.8,desc:'Double shot of our Anchor Blend — dark chocolate, toasted hazelnut, a whisper of orange peel.',tags:['Vegan','Gluten-free']},
{id:'cappuccino',name:'Classic Cappuccino',cat:'Espresso',price:4.60,img:'312418.jpg',cal:120,rating:4.9,desc:'Equal parts espresso, steamed milk and airy foam, dusted with single-origin cocoa.',tags:['Vegetarian']},
{id:'latte',name:'Velvet Latte',cat:'Espresso',price:5.10,img:'302899.jpg',cal:190,rating:4.9,desc:'Silky micro-foamed milk poured over a double shot, finished with hand-poured latte art.',tags:['Vegetarian','Bestseller']},
{id:'flatwhite',name:'Flat White',cat:'Espresso',price:4.90,img:'851555.jpg',cal:150,rating:4.8,desc:'Ristretto shots under a thin veil of velvet milk. Small cup, big flavour.',tags:['Vegetarian']},
{id:'mocha',name:'Midnight Mocha',cat:'Espresso',price:5.60,img:'1235717.jpg',cal:290,rating:4.7,desc:'Espresso, 70% dark chocolate and steamed milk with a torched marshmallow top.',tags:['Vegetarian']},
{id:'macchiato',name:'Caramel Macchiato',cat:'Espresso',price:5.40,img:'1187317.jpg',cal:250,rating:4.7,desc:'Vanilla milk marked with espresso and a lattice of house salted caramel.',tags:['Vegetarian']},
{id:'filter',name:'Harbor Filter of the Day',cat:'Brewed',price:3.50,img:'373888.jpg',cal:5,rating:4.8,desc:'Rotating single origin, batch-brewed every 45 minutes. Free refill for Harbor Club members.',tags:['Vegan','Gluten-free']},
{id:'pourover',name:'Slow Pour-Over',cat:'Brewed',price:6.20,img:'4350058.jpg',cal:5,rating:4.9,desc:'Your choice of three single origins, brewed to order on the V60 bar. Notes card included.',tags:['Vegan','Gluten-free']},
{id:'aeropress',name:'AeroPress Reserve',cat:'Brewed',price:6.50,img:'2067404.jpg',cal:8,rating:4.8,desc:'Competition-style AeroPress of our limited microlot — bright, sweet, tea-like finish.',tags:['Vegan','Gluten-free','Limited']},
{id:'turkish',name:'Cardamom Turkish Coffee',cat:'Brewed',price:4.80,img:'2074122.jpg',cal:40,rating:4.6,desc:'Finely ground coffee simmered with green cardamom, served in a copper cezve with lokum.',tags:['Vegan']},
{id:'coldbrew',name:'18-Hour Cold Brew',cat:'Cold',price:4.90,img:'5946963.jpg',cal:15,rating:4.8,desc:'Steeped cold for 18 hours for a naturally sweet, low-acid cup over hand-cut ice.',tags:['Vegan','Gluten-free','Bestseller']},
{id:'icedlatte',name:'Iced Velvet Latte',cat:'Cold',price:5.30,img:'6612571.jpg',cal:170,rating:4.8,desc:'Double shot over cold milk and ice — add vanilla, hazelnut or salted caramel.',tags:['Vegetarian']},
{id:'frappe',name:'Harbor Frappé',cat:'Cold',price:5.90,img:'1055272.jpg',cal:340,rating:4.6,desc:'Blended espresso, milk and ice under whipped cream and cocoa nib crunch.',tags:['Vegetarian']},
{id:'affogato',name:'Affogato',cat:'Cold',price:6.40,img:'1120970.jpg',cal:210,rating:4.9,desc:'A double shot poured over vanilla-bean gelato. Dessert and coffee in one glass.',tags:['Vegetarian']},
{id:'matcha',name:'Ceremonial Matcha Latte',cat:'Tea & More',price:5.80,img:'1417945.jpg',cal:180,rating:4.7,desc:'Stone-ground Uji matcha whisked to order with your choice of milk.',tags:['Vegetarian']},
{id:'chai',name:'Spiced Harbor Chai',cat:'Tea & More',price:5.20,img:'1187317.jpg',cal:220,rating:4.7,desc:'Black tea simmered with ginger, cinnamon, clove and black pepper, steamed with milk.',tags:['Vegetarian']},
{id:'hotchoc',name:'70% Hot Chocolate',cat:'Tea & More',price:5.00,img:'312418.jpg',cal:310,rating:4.8,desc:'Real melted dark chocolate whisked into steamed milk, torched marshmallow on top.',tags:['Vegetarian']},
{id:'berrytea',name:'Wild Berry Iced Tea',cat:'Tea & More',price:4.40,img:'1417945.jpg',cal:90,rating:4.5,desc:'Hibiscus and berry infusion, lightly sweetened, with fresh mint.',tags:['Vegan','Gluten-free']},
{id:'croissant',name:'Butter Croissant',cat:'Kitchen',price:3.90,img:'3892469.jpg',cal:310,rating:4.9,desc:'27 layers of cultured butter, baked in-house every morning at 6 a.m.',tags:['Vegetarian','Bestseller']},
{id:'avocado',name:'Smashed Avocado Toast',cat:'Kitchen',price:8.90,img:'1351238.jpg',cal:420,rating:4.7,desc:'Sourdough, smashed avocado, chilli crunch, seeds and a squeeze of lime.',tags:['Vegan']},
{id:'sandwich',name:'Harbor Club Sandwich',cat:'Kitchen',price:9.60,img:'1647163.jpg',cal:560,rating:4.8,desc:'Grilled chicken, egg, tomato, greens and herb mayo on toasted multigrain.',tags:[]},
{id:'pancakes',name:'Buttermilk Pancake Stack',cat:'Kitchen',price:9.20,img:'376464.jpg',cal:640,rating:4.9,desc:'Three fluffy pancakes, maple butter, toasted pecans and seasonal berries.',tags:['Vegetarian']},
{id:'breakfast',name:'Full Harbor Breakfast',cat:'Kitchen',price:12.50,img:'103124.jpg',cal:780,rating:4.8,desc:'Eggs any style, hash browns, grilled tomato, mushrooms, beans and sourdough.',tags:[]},
{id:'berrytart',name:'Wild Berry Tart',cat:'Kitchen',price:5.40,img:'461431.jpg',cal:380,rating:4.8,desc:'Vanilla custard, glazed strawberries and blueberries in a crisp almond shell.',tags:['Vegetarian']},
{id:'sourdough',name:'Country Sourdough Loaf',cat:'Kitchen',price:6.80,img:'209206.jpg',cal:120,rating:4.7,desc:'48-hour fermented loaf from our bakery — take one home for the weekend.',tags:['Vegan']}
];
const BEANS=[
{id:'anchor',name:'Anchor Blend',origin:'Brazil · Colombia',notes:'Dark chocolate, hazelnut, orange',roast:'Medium-dark',price:16.50,img:'1695052.jpg',rating:4.9},
{id:'ethiopia',name:'Yirgacheffe Dawn',origin:'Ethiopia',notes:'Jasmine, peach, bergamot',roast:'Light',price:19.00,img:'4109749.jpg',rating:4.8},
{id:'sumatra',name:'Sumatra Deep',origin:'Indonesia',notes:'Cedar, cocoa, molasses',roast:'Dark',price:17.50,img:'894695.jpg',rating:4.7},
{id:'colombia',name:'Huila Sweet',origin:'Colombia',notes:'Caramel, red apple, panela',roast:'Medium',price:17.00,img:'373888.jpg',rating:4.8},
{id:'decaf',name:'Night Harbor Decaf',origin:'Peru (Swiss Water)',notes:'Milk chocolate, plum',roast:'Medium',price:16.00,img:'324028.jpg',rating:4.6},
{id:'kenya',name:'Nyeri Bright',origin:'Kenya',notes:'Blackcurrant, grapefruit',roast:'Light-medium',price:19.50,img:'4350058.jpg',rating:4.9},
{id:'guatemala',name:'Antigua Ember',origin:'Guatemala',notes:'Toffee, baking spice',roast:'Medium-dark',price:17.80,img:'2067404.jpg',rating:4.7},
{id:'espressoroast',name:'Dockside Espresso',origin:'Brazil · Vietnam',notes:'Crema-rich, cocoa, walnut',roast:'Dark',price:15.50,img:'302899.jpg',rating:4.8}
];
const STORES=[
{id:'pier',name:'Pier 9 Flagship',area:'Harborfront',address:'9 Pier Walk, Harborfront',hours:'6:30–22:00 daily',phone:'+1 (555) 014-2909',seats:84,rating:4.9,img:'1307698.jpg',feat:['Roastery viewing bar','Waterfront terrace','Laptop lounge']},
{id:'oldtown',name:'Old Town Roastery',area:'Old Town',address:'14 Lantern Lane, Old Town',hours:'7:00–21:00 daily',phone:'+1 (555) 014-2914',seats:46,rating:4.8,img:'683039.jpg',feat:['On-site roastery','Cupping Saturdays','Bakery counter']},
{id:'university',name:'University Gate',area:'University District',address:'221 College Avenue',hours:'6:00–23:00 daily',phone:'+1 (555) 014-2921',seats:120,rating:4.7,img:'1307698.jpg',feat:['Study booths','Free refills 14:00–17:00','Group rooms']},
{id:'market',name:'Central Market',area:'Downtown',address:'Stall 4, Central Market Hall',hours:'7:30–20:00 daily',phone:'+1 (555) 014-2930',seats:28,rating:4.8,img:'683039.jpg',feat:['Express pickup window','Fresh beans daily']},
{id:'garden',name:'Garden District',area:'Garden District',address:'58 Magnolia Street',hours:'7:00–21:30 daily',phone:'+1 (555) 014-2944',seats:62,rating:4.9,img:'1307698.jpg',feat:['Garden terrace','Dog friendly','Kids corner']},
{id:'station',name:'Grand Station',area:'Station Quarter',address:'Concourse B, Grand Station',hours:'5:30–23:30 daily',phone:'+1 (555) 014-2952',seats:36,rating:4.6,img:'683039.jpg',feat:['2-minute express lane','Order-ahead pickup shelf']},
{id:'marina',name:'Marina Bay',area:'Marina',address:'3 Sailmaker Row, Marina Bay',hours:'6:30–22:30 daily',phone:'+1 (555) 014-2967',seats:74,rating:4.9,img:'1307698.jpg',feat:['Sunset terrace','Cold-brew tower']},
{id:'northgate',name:'Northgate',area:'Northgate',address:'410 Northgate Boulevard',hours:'6:00–22:00 daily',phone:'+1 (555) 014-2973',seats:58,rating:4.7,img:'683039.jpg',feat:['Drive-through','Family seating']}
];
const REWARDS=[{pts:50,name:'Free pastry of your choice'},{pts:100,name:'Free handcrafted drink (any size)'},{pts:200,name:'Free bag of Anchor Blend 250g'},{pts:350,name:'Harbor Club brunch for two'}];

/* ---------- accounts ---------- */
function hashPw(pw,salt){let h=5381;const s=salt+'::'+pw;for(let r=0;r<60;r++)for(let i=0;i<s.length;i++)h=((h<<5)+h+s.charCodeAt(i))>>>0;return 'h'+h.toString(16)}
const users=()=>store.get('bh_users',[]);
const session=()=>store.get('bh_session',null);
const me=()=>{const e=session();return e?users().find(u=>u.email===e)||null:null};
function saveUser(u){const us=users();const i=us.findIndex(x=>x.email===u.email);if(i>=0)us[i]=u;else us.push(u);store.set('bh_users',us)}
function toast(msg){const t=$('#toast');t.textContent=msg;t.classList.add('show');clearTimeout(t._h);t._h=setTimeout(()=>t.classList.remove('show'),3400)}
function openModal(html){$('#modal-box').innerHTML=html;$('#modal').classList.add('open')}
function closeModal(){$('#modal').classList.remove('open')}

/* ---------- cart ---------- */
const cart=()=>store.get('bh_cart',[]);
function setCart(c){store.set('bh_cart',c);renderCartBadge()}
function cartCount(){return cart().reduce((a,i)=>a+i.qty,0)}
function cartTotal(){return cart().reduce((a,i)=>a+i.qty*i.price,0)}
function addToCart(item){const c=cart();const key=item.id+'|'+(item.opts||'');const ex=c.find(i=>i.key===key);if(ex)ex.qty+=item.qty||1;else c.push({...item,key,qty:item.qty||1});setCart(c);toast(item.name+' added to your order');openDrawer()}
function renderCartBadge(){const b=$('#cart-badge');if(b){b.textContent=cartCount();b.style.display=cartCount()?'block':'none'}}
function openDrawer(){renderDrawer();$('#drawer').classList.add('open');$('#scrim').classList.add('open')}
function closeDrawer(){$('#drawer').classList.remove('open');$('#scrim').classList.remove('open')}
function renderDrawer(){const c=cart();const box=$('#drawer-items');if(!box)return;
 box.innerHTML=c.length?c.map((i,x)=>`<div class="cartline"><img src="images/${i.img}" alt=""><div style="flex:1"><b>${i.name}</b><div class="meta">${i.opts||''}</div><div class="row between mt"><span class="qty"><button onclick="chgQty(${x},-1)">−</button>${i.qty}<button onclick="chgQty(${x},1)">+</button></span><b>${money(i.price*i.qty)}</b></div></div><button class="iconbtn" onclick="chgQty(${x},-999)" aria-label="Remove">✕</button></div>`).join(''):'<div class="empty">☕<br>Your order is empty.<br><a class="btn small mt" href="menu.html">Browse the menu</a></div>';
 $('#drawer-foot').innerHTML=c.length?`<div class="row between"><span>Subtotal</span><b>${money(cartTotal())}</b></div><p class="meta">Taxes and loyalty points calculated at checkout.</p><a class="btn" style="width:100%" href="checkout.html">Checkout · pickup or delivery</a>`:'';
}
window.chgQty=(x,d)=>{const c=cart();c[x].qty+=d;if(c[x].qty<=0)c.splice(x,1);setCart(c);renderDrawer();if(document.body.dataset.page==='checkout')renderCheckout()};

/* ---------- header / footer ---------- */
function chrome(){const u=me();const page=document.body.dataset.page;
 const links=[['index.html','Home','home'],['menu.html','Menu','menu'],['locations.html','Locations','locations'],['loyalty.html','Harbor Club','loyalty'],['shop.html','Beans & Gifts','shop'],['about.html','Our Story','about']];
 $('#site-header').innerHTML=`<div class="topbar"><div class="wrap"><span>☕ Harbor Club: double points every Tuesday</span><span>${u?`Welcome back, ${u.name.split(' ')[0]} · ${u.points} points`:'Join Harbor Club — your first drink earns 25 bonus points'}</span></div></div>
 <header class="site"><div class="wrap nav"><a class="logo" href="index.html"><span class="bean">☕</span>BeanHarbor</a>
 <button class="iconbtn" id="burger" aria-label="Menu">☰</button>
 <nav id="mainnav">${links.map(l=>`<a href="${l[0]}" class="${page===l[2]?'active':''}">${l[1]}</a>`).join('')}</nav>
 <button class="iconbtn" id="theme-btn" aria-label="Toggle theme">🌙</button>
 ${u?`<a class="iconbtn" href="dashboard.html">👤 ${u.name.split(' ')[0]}</a>`:`<a class="iconbtn" href="login.html">Sign in</a>`}
 <button class="iconbtn" id="cart-btn">🧺 Order<span class="badge" id="cart-badge"></span></button>
 </div></header>`;
 $('#site-footer').innerHTML=`<footer class="site"><div class="wrap"><div class="cols">
 <div><a class="logo" href="index.html" style="color:#fff8ec"><span class="bean">☕</span>BeanHarbor</a><p style="opacity:.85;max-width:340px">Small-lot coffee, roasted in-house since 2012. Eight neighbourhood cafés, one roastery, and a harbor full of regulars.</p><p>hello@beanharbor.coffee<br>+1 (555) 014-2900</p></div>
 <div><h3>Explore</h3><a href="menu.html">Menu & ordering</a><a href="locations.html">Locations</a><a href="shop.html">Beans & gift cards</a><a href="loyalty.html">Harbor Club loyalty</a></div>
 <div><h3>Company</h3><a href="about.html">Our story</a><a href="about.html#sourcing">Sourcing & roasting</a><a href="contact.html">Contact & catering</a><a href="faq.html">FAQ</a></div>
 <div><h3>Account</h3>${u?'<a href="dashboard.html">My dashboard</a><a href="dashboard.html#orders">My orders</a>':'<a href="login.html">Sign in</a><a href="signup.html">Join Harbor Club</a><a href="forgot.html">Reset password</a>'}<a href="checkout.html">Checkout</a></div>
 </div><hr style="border-color:#4a3222;margin:2rem 0 1rem"><div class="row between"><span>© ${new Date().getFullYear()} BeanHarbor Coffee Co. All rights reserved.</span><span>Roasted at Pier 9 · Est. 2012</span></div></div></footer>
 <div class="mobilebar"><a href="index.html"><span>🏠</span>Home</a><a href="menu.html"><span>☕</span>Menu</a><a href="locations.html"><span>📍</span>Stores</a><a href="loyalty.html"><span>⭐</span>Club</a><a href="${u?'dashboard.html':'login.html'}"><span>👤</span>${u?'Account':'Sign in'}</a></div>`;
 document.body.insertAdjacentHTML('beforeend',`<div class="scrim" id="scrim"></div><aside class="drawer" id="drawer"><div class="head"><h3 style="margin:0">Your order</h3><button class="iconbtn" id="drawer-x">✕</button></div><div class="items" id="drawer-items"></div><div class="foot" id="drawer-foot"></div></aside>`);
 $('#cart-btn').onclick=openDrawer;$('#drawer-x').onclick=closeDrawer;$('#scrim').onclick=closeDrawer;
 $('#burger').onclick=()=>$('#mainnav').classList.toggle('open');
 const tb=$('#theme-btn');const apply=()=>{tb.textContent=document.documentElement.dataset.theme==='dark'?'☀️':'🌙'};apply();
 tb.onclick=()=>{const d=document.documentElement.dataset.theme==='dark'?'light':'dark';document.documentElement.dataset.theme=d;store.set('bh_theme',d);apply()};
 renderCartBadge();
}
document.documentElement.dataset.theme=store.get('bh_theme','light');

/* ---------- product cards & customise ---------- */
const favs=()=>store.get('bh_favs_'+(session()||'guest'),[]);
function toggleFav(id){let f=favs();const on=f.includes(id);f=on?f.filter(x=>x!==id):[...f,id];store.set('bh_favs_'+(session()||'guest'),f);toast(on?'Removed from favourites':'Saved to favourites');return !on}
window.favBtn=(id,btn)=>{const on=toggleFav(id);btn.textContent=on?'♥':'♡';btn.style.color=on?'#dc2626':''};
function menuCard(m){const f=favs().includes(m.id);return `<article class="card"><img src="images/${m.img}" alt="${m.name}" loading="lazy"><div class="body">
 <div class="row between"><span class="tag">${m.cat}</span><button class="iconbtn" style="padding:.25rem .6rem;${f?'color:#dc2626':''}" onclick="favBtn('${m.id}',this)" aria-label="Favourite">${f?'♥':'♡'}</button></div>
 <h3>${m.name}</h3><p>${m.desc}</p><div class="meta">★ ${m.rating} · ${m.cal} kcal ${m.tags.length?'· '+m.tags.join(' · '):''}</div>
 <div class="row between mt"><span class="price">${money(m.price)}</span><button class="btn small" onclick="customise('${m.id}')">Add to order</button></div></div></article>`}
window.customise=id=>{const m=MENU.find(x=>x.id===id);const drink=m.cat!=='Kitchen';
 let size='Regular',milk='Whole milk',shots=0,sweet='Regular sweetness',qty=1;
 const price=()=>m.price+(size==='Large'?0.90:size==='Small'?-0.50:0)+(milk==='Oat milk'||milk==='Almond milk'?0.60:0)+shots*0.80;
 const opts=(name,vals,cur)=>`<b>${name}</b><div class="optgrid">${vals.map(v=>`<div class="opt ${v===cur?'on':''}" data-g="${name}" data-v="${v}">${v}</div>`).join('')}</div>`;
 function draw(){openModal(`<div class="row between"><h3 style="margin:0">${m.name}</h3><button class="iconbtn" onclick="closeModal()">✕</button></div>
 <img src="images/${m.img}" alt="${m.name}" style="border-radius:14px;height:190px;width:100%;object-fit:cover;margin:.8rem 0"><p class="meta">${m.desc} · ${m.cal} kcal</p>
 ${drink?opts('Size',['Small','Regular','Large'],size)+opts('Milk',['Whole milk','Oat milk','Almond milk','Skim milk','No milk'],milk)+opts('Sweetness',['No sugar','Half sweetness','Regular sweetness','Extra sweet'],sweet)+`<div class="row between"><b>Extra espresso shots</b><span class="qty"><button id="sh-">−</button>${shots}<button id="sh+">+</button></span></div>`:''}
 <div class="row between mt"><b>Quantity</b><span class="qty"><button id="q-">−</button>${qty}<button id="q+">+</button></span></div>
 <button class="btn" id="add" style="width:100%;margin-top:1.2rem">Add ${qty} to order · ${money(price()*qty)}</button>`);
  $$('.opt').forEach(o=>o.onclick=()=>{const g=o.dataset.g,v=o.dataset.v;if(g==='Size')size=v;if(g==='Milk')milk=v;if(g==='Sweetness')sweet=v;draw()});
  const bind=(id,fn)=>{const el=$(id);if(el)el.onclick=fn};
  bind('#sh-',()=>{shots=Math.max(0,shots-1);draw()});bind('#sh+',()=>{shots=Math.min(4,shots+1);draw()});
  bind('#q-',()=>{qty=Math.max(1,qty-1);draw()});bind('#q+',()=>{qty=Math.min(20,qty+1);draw()});
  $('#add').onclick=()=>{closeModal();addToCart({id:m.id,name:m.name,img:m.img,price:price(),qty,opts:drink?`${size} · ${milk} · ${sweet}${shots?` · +${shots} shot${shots>1?'s':''}`:''}`:'Fresh from the kitchen'})};
 }
 draw();
};

/* ---------- pages ---------- */
function renderHome(){const feat=MENU.filter(m=>m.tags.includes('Bestseller')).concat(MENU.slice(0,2)).slice(0,4);
 $('#featured').innerHTML=feat.map(menuCard).join('');
 $('#home-stores').innerHTML=STORES.slice(0,3).map(storeCard).join('');
 $('#hero-search').onsubmit=e=>{e.preventDefault();const q=new FormData(e.target).get('q');location.href='menu.html?q='+encodeURIComponent(q)};
}
function storeCard(s){return `<article class="card"><img src="images/${s.img}" alt="BeanHarbor ${s.name}" loading="lazy"><div class="body">
 <span class="tag">${s.area}</span><h3>${s.name}</h3><p>📍 ${s.address}<br>🕐 ${s.hours}<br>☎ ${s.phone}</p>
 <div class="meta">★ ${s.rating} · ${s.seats} seats · ${s.feat.join(' · ')}</div>
 <div class="row mt"><button class="btn small" onclick="pickStore('${s.id}')">Order pickup here</button><a class="btn small ghost" href="locations.html">All stores</a></div></div></article>`}
window.pickStore=id=>{store.set('bh_store',id);toast('Pickup store set to '+STORES.find(s=>s.id===id).name);location.href='menu.html'};

function renderMenu(){const cats=['All','Espresso','Brewed','Cold','Tea & More','Kitchen'];let cat='All';
 const params=new URLSearchParams(location.search);let q=params.get('q')||'';$('#menu-q').value=q;
 $('#menu-cats').innerHTML=cats.map(c=>`<button data-c="${c}" class="${c==='All'?'on':''}">${c}</button>`).join('');
 function draw(){const sort=$('#menu-sort').value;const diet=$('#menu-diet').value;
  let list=MENU.filter(m=>(cat==='All'||m.cat===cat)&&(m.name+' '+m.desc).toLowerCase().includes(q.toLowerCase())&&(!diet||m.tags.includes(diet)));
  if(sort==='price-asc')list.sort((a,b)=>a.price-b.price);if(sort==='price-desc')list.sort((a,b)=>b.price-a.price);
  if(sort==='rating')list.sort((a,b)=>b.rating-a.rating);if(sort==='name')list.sort((a,b)=>a.name.localeCompare(b.name));
  $('#menu-grid').innerHTML=list.length?list.map(menuCard).join(''):'<div class="empty">No items match — try another search or category.</div>';
  $('#menu-count').textContent=list.length+' items · prices include cup & lid, oat milk +$0.60';
 }
 $$('#menu-cats button').forEach(b=>b.onclick=()=>{cat=b.dataset.c;$$('#menu-cats button').forEach(x=>x.classList.toggle('on',x===b));draw()});
 $('#menu-q').oninput=e=>{q=e.target.value;draw()};$('#menu-sort').onchange=draw;$('#menu-diet').onchange=draw;draw();
}
function renderLocations(){let q='';
 function draw(){$('#store-grid').innerHTML=STORES.filter(s=>(s.name+s.area+s.address).toLowerCase().includes(q)).map(storeCard).join('')||'<div class="empty">No store found in that area yet.</div>'}
 $('#store-q').oninput=e=>{q=e.target.value.toLowerCase();draw()};draw();
}
function renderShop(){
 $('#bean-grid').innerHTML=BEANS.map(b=>`<article class="card"><img src="images/${b.img}" alt="${b.name} coffee beans" loading="lazy"><div class="body">
 <span class="tag">${b.roast} roast</span><h3>${b.name}</h3><p>${b.origin}<br>${b.notes}</p><div class="meta">★ ${b.rating} · 250g whole bean · roasted this week</div>
 <div class="row between mt"><span class="price">${money(b.price)}</span><span class="row"><button class="btn small ghost" onclick="subscribeBean('${b.id}')">Subscribe −15%</button><button class="btn small" onclick="buyBean('${b.id}')">Add bag</button></span></div></div></article>`).join('');
 $('#gift-form').onsubmit=e=>{e.preventDefault();const f=new FormData(e.target);const amt=+f.get('amount');
  addToCart({id:'gift'+amt,name:`BeanHarbor Gift Card ${money(amt)}`,img:'1187317.jpg',price:amt,qty:1,opts:'For '+f.get('to')+' · delivered by email'})};
}
window.buyBean=id=>{const b=BEANS.find(x=>x.id===id);addToCart({id:'bean-'+id,name:b.name+' 250g',img:b.img,price:b.price,qty:1,opts:'Whole bean · '+b.roast+' roast'})};
window.subscribeBean=id=>{const b=BEANS.find(x=>x.id===id);const u=me();
 openModal(`<h3>Subscribe to ${b.name}</h3><p class="meta">Fresh 250g bag, roasted to order, 15% off every delivery. Pause or cancel anytime from your dashboard.</p>
 <b>Delivery rhythm</b><div class="optgrid" id="freq">${['Every week','Every 2 weeks','Every month'].map((v,i)=>`<div class="opt ${i===1?'on':''}" data-v="${v}">${v}</div>`).join('')}</div>
 <div class="row between"><span>Per delivery</span><b>${money(b.price*0.85)} <s class="meta">${money(b.price)}</s></b></div>
 <button class="btn" id="sub-go" style="width:100%;margin-top:1rem">${u?'Start subscription':'Sign in to subscribe'}</button>`);
 let freq='Every 2 weeks';$$('#freq .opt').forEach(o=>o.onclick=()=>{freq=o.dataset.v;$$('#freq .opt').forEach(x=>x.classList.toggle('on',x===o))});
 $('#sub-go').onclick=()=>{if(!u){location.href='login.html?next=shop.html';return}
  const subs=store.get('bh_subs_'+u.email,[]);subs.push({id:'SUB'+Date.now().toString(36).toUpperCase(),bean:b.name,freq,price:+(b.price*0.85).toFixed(2),status:'Active',next:new Date(Date.now()+14*864e5).toDateString()});
  store.set('bh_subs_'+u.email,subs);closeModal();toast('Subscription started — first bag roasts tomorrow')};
};
function renderLoyalty(){const u=me();const pts=u?u.points:0;
 const tier=pts>=350?'Harbor Captain':pts>=200?'First Mate':pts>=100?'Regular':'Deckhand';
 const next=REWARDS.find(r=>r.pts>pts);
 $('#loyalty-state').innerHTML=u?`<div class="tile"><div class="row between"><div><span class="chip">${tier}</span><h2 style="margin:.4rem 0">${pts} points</h2><p class="meta">${next?`${next.pts-pts} points to: ${next.name}`:'You have unlocked every reward — nice sailing!'}</p></div><div style="font-size:3rem">⭐</div></div>
 <div class="progress mt"><i style="width:${Math.min(100,pts/350*100)}%"></i></div>
 <div class="row between meta mt"><span>Deckhand 0</span><span>Regular 100</span><span>First Mate 200</span><span>Captain 350</span></div></div>`
 :`<div class="tile" style="text-align:center"><h2>Join Harbor Club free</h2><p class="meta">25 bonus points on your first order, a free drink on your birthday, and double points every Tuesday.</p><a class="btn" href="signup.html">Create my account</a> <a class="btn ghost" href="login.html">Sign in</a></div>`;
 $('#reward-grid').innerHTML=REWARDS.map(r=>`<div class="tile"><div class="ic">🎁</div><h3>${r.name}</h3><p>${r.pts} points</p>
 <button class="btn small" ${!u||pts<r.pts?'disabled':''} onclick="redeem(${r.pts},'${r.name.replace(/'/g,"\\'")}')">${!u?'Sign in to redeem':pts<r.pts?`Need ${r.pts-pts} more points`:'Redeem now'}</button></div>`).join('');
}
window.redeem=(pts,name)=>{const u=me();if(!u||u.points<pts)return;u.points-=pts;saveUser(u);
 const code='HARBOR-'+Math.random().toString(36).slice(2,8).toUpperCase();
 const r=store.get('bh_rewards_'+u.email,[]);r.push({name,code,when:new Date().toDateString()});store.set('bh_rewards_'+u.email,r);
 openModal(`<div style="text-align:center"><div style="font-size:3rem">🎉</div><h3>${name}</h3><p class="meta">Show this code at any BeanHarbor counter, or apply it at checkout.</p><h2 style="letter-spacing:.12em">${code}</h2><button class="btn" onclick="closeModal();renderLoyalty()">Lovely, thanks</button></div>`)};
function renderCheckout(){const c=cart();const u=me();
 if(!c.length){$('#checkout-main').innerHTML='<div class="empty">☕<h2>Your order is empty</h2><p>Add something delicious first.</p><a class="btn" href="menu.html">Browse the menu</a></div>';return}
 const storeId=store.get('bh_store','pier');
 $('#checkout-main').innerHTML=`<div class="split" style="align-items:start"><div>
 <h3>1 · How would you like it?</h3><div class="optgrid" id="mode">${['Pickup','Delivery'].map((v,i)=>`<div class="opt ${i===0?'on':''}" data-v="${v}">${v==='Pickup'?'🏪 Pickup':'🛵 Delivery'}</div>`).join('')}</div>
 <div id="pickup-fields"><div class="field"><label>Pickup store</label><select id="ck-store">${STORES.map(s=>`<option value="${s.id}" ${s.id===storeId?'selected':''}>${s.name} — ${s.address}</option>`).join('')}</select></div>
 <div class="field"><label>Pickup time</label><select id="ck-time"><option>As soon as possible (~10 min)</option><option>In 30 minutes</option><option>In 1 hour</option><option>Tomorrow 8:00 a.m.</option></select></div></div>
 <div id="delivery-fields" style="display:none"><div class="field"><label>Delivery address</label><input id="ck-addr" placeholder="Street, building, apartment"></div><p class="meta">Delivery fee $2.90 · free over $25 · arrives in 25–40 min.</p></div>
 <h3>2 · Your details</h3>
 <div class="field"><label>Name</label><input id="ck-name" value="${u?u.name:''}" placeholder="Your name"></div>
 <div class="field"><label>Phone</label><input id="ck-phone" value="${u?u.phone||'':''}" placeholder="+1 ..."></div>
 <div class="field"><label>Promo code</label><div class="row"><input id="ck-promo" placeholder="Try HARBOR10" style="flex:1"><button class="btn small ghost" id="promo-btn">Apply</button></div><div class="err" id="promo-msg"></div></div>
 <h3>3 · Payment</h3><div class="optgrid" id="pay">${['Card at counter','Cash','Harbor Wallet'].map((v,i)=>`<div class="opt ${i===0?'on':''}" data-v="${v}">${v}</div>`).join('')}</div>
 </div><div class="tile"><h3>Order summary</h3><div id="ck-lines"></div><div id="ck-totals"></div>
 <button class="btn" id="place" style="width:100%;margin-top:1rem">Place order</button>
 <p class="meta" style="text-align:center">${u?'You will earn <b id="earn"></b> Harbor points on this order.':'<a href="login.html?next=checkout.html" style="color:var(--acc);font-weight:700">Sign in</a> to earn Harbor points.'}</p></div></div>`;
 let mode='Pickup',pay='Card at counter',discount=0;
 const totals=()=>{const sub=cartTotal();const fee=mode==='Delivery'?(sub>=25?0:2.90):0;const tax=(sub-discount)*0.08;return{sub,fee,tax,total:sub-discount+fee+tax}};
 function draw(){const t=totals();
  $('#ck-lines').innerHTML=cart().map((i,x)=>`<div class="cartline"><img src="images/${i.img}" alt=""><div style="flex:1"><b>${i.name}</b><div class="meta">${i.opts||''}</div><span class="qty"><button onclick="chgQty(${x},-1)">−</button>${i.qty}<button onclick="chgQty(${x},1)">+</button></span></div><b>${money(i.price*i.qty)}</b></div>`).join('');
  $('#ck-totals').innerHTML=`<div class="row between mt"><span>Subtotal</span><span>${money(t.sub)}</span></div>${discount?`<div class="row between"><span>Promo discount</span><span>−${money(discount)}</span></div>`:''}<div class="row between"><span>${mode==='Delivery'?'Delivery':'Pickup'}</span><span>${t.fee?money(t.fee):'Free'}</span></div><div class="row between"><span>Tax (8%)</span><span>${money(t.tax)}</span></div><hr style="border-color:var(--line)"><div class="row between"><b>Total</b><b class="price">${money(t.total)}</b></div>`;
  const e=$('#earn');if(e)e.textContent=Math.floor(t.sub)+' points';
 }
 $$('#mode .opt').forEach(o=>o.onclick=()=>{mode=o.dataset.v;$$('#mode .opt').forEach(x=>x.classList.toggle('on',x===o));$('#pickup-fields').style.display=mode==='Pickup'?'block':'none';$('#delivery-fields').style.display=mode==='Delivery'?'block':'none';draw()});
 $$('#pay .opt').forEach(o=>o.onclick=()=>{pay=o.dataset.v;$$('#pay .opt').forEach(x=>x.classList.toggle('on',x===o))});
 $('#promo-btn').onclick=()=>{const code=$('#ck-promo').value.trim().toUpperCase();const sub=cartTotal();
  if(code==='HARBOR10'){discount=sub*0.10;$('#promo-msg').style.color='var(--acc)';$('#promo-msg').textContent='HARBOR10 applied — 10% off.'}
  else if(code==='WELCOME15'){discount=sub*0.15;$('#promo-msg').style.color='var(--acc)';$('#promo-msg').textContent='WELCOME15 applied — 15% off.'}
  else{discount=0;$('#promo-msg').style.color='#dc2626';$('#promo-msg').textContent='That code is not valid.'}draw()};
 $('#place').onclick=()=>{const name=$('#ck-name').value.trim(),phone=$('#ck-phone').value.trim();
  if(name.length<2)return toast('Please add your name for the order');
  if(phone.replace(/\D/g,'').length<7)return toast('Please add a valid phone number');
  if(mode==='Delivery'&&$('#ck-addr').value.trim().length<8)return toast('Please add a full delivery address');
  const t=totals();const earned=u?Math.floor(t.sub):0;
  const order={id:'BH-'+Math.random().toString(36).slice(2,8).toUpperCase(),when:new Date().toLocaleString(),mode,pay,total:+t.total.toFixed(2),earned,
   where:mode==='Pickup'?STORES.find(s=>s.id===$('#ck-store').value).name+' · '+$('#ck-time').value:$('#ck-addr').value.trim(),
   items:cart().map(i=>({name:i.name,qty:i.qty,price:i.price,opts:i.opts})),status:'Preparing'};
  const key='bh_orders_'+(u?u.email:'guest');const os=store.get(key,[]);os.unshift(order);store.set(key,os);
  if(u){const first=os.length===1;u.points+=earned+(first?25:0);saveUser(u)}
  setCart([]);
  $('#checkout-main').innerHTML=`<div class="tile" style="text-align:center;max-width:620px;margin:0 auto"><div style="font-size:3.4rem">☕</div><h2>Order confirmed, ${name.split(' ')[0]}!</h2>
  <p class="meta">Order <b>${order.id}</b> · ${order.mode} · ${order.where}<br>Payment: ${pay} · Total ${money(order.total)}${earned?`<br>⭐ +${earned} Harbor points added to your account`:''}</p>
  <div class="progress mt"><i style="width:35%"></i></div><p class="meta">Status: <b>Preparing</b> — we will text ${phone} when it is ready.</p>
  <a class="btn" href="menu.html">Order something else</a> ${u?'<a class="btn ghost" href="dashboard.html#orders">View my orders</a>':''}</div>`;
  window.scrollTo({top:0,behavior:'smooth'});
 };
 draw();
}
function authForms(){const page=document.body.dataset.page;const next=new URLSearchParams(location.search).get('next')||'dashboard.html';
 if(page==='signup'){$('#auth-form').onsubmit=e=>{e.preventDefault();const f=new FormData(e.target);
  const name=f.get('name').trim(),email=f.get('email').trim().toLowerCase(),phone=f.get('phone').trim(),pw=f.get('password'),pw2=f.get('confirm');
  const err=m=>{$('#auth-err').textContent=m};
  if(name.length<2)return err('Please enter your full name.');
  if(!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(email))return err('Please enter a valid email address.');
  if(users().some(u=>u.email===email))return err('An account with this email already exists — sign in instead.');
  if(pw.length<8)return err('Password must be at least 8 characters.');
  if(pw!==pw2)return err('Passwords do not match.');
  saveUser({name,email,phone,pw:hashPw(pw,email),points:0,joined:new Date().toDateString()});
  store.set('bh_session',email);toast('Welcome to Harbor Club, '+name.split(' ')[0]+'!');setTimeout(()=>location.href=next,600)}};
 if(page==='login'){$('#auth-form').onsubmit=e=>{e.preventDefault();const f=new FormData(e.target);
  const email=f.get('email').trim().toLowerCase(),pw=f.get('password');
  const u=users().find(x=>x.email===email);
  if(!u||u.pw!==hashPw(pw,email)){$('#auth-err').textContent='Email or password is incorrect. New here? Join Harbor Club free.';return}
  store.set('bh_session',email);toast('Welcome back, '+u.name.split(' ')[0]+'!');setTimeout(()=>location.href=next,600)}};
 if(page==='forgot'){$('#auth-form').onsubmit=e=>{e.preventDefault();const f=new FormData(e.target);
  const email=f.get('email').trim().toLowerCase(),pw=f.get('password'),pw2=f.get('confirm');
  const u=users().find(x=>x.email===email);
  if(!u){$('#auth-err').textContent='No account found for that email.';return}
  if(pw.length<8){$('#auth-err').textContent='New password must be at least 8 characters.';return}
  if(pw!==pw2){$('#auth-err').textContent='Passwords do not match.';return}
  u.pw=hashPw(pw,email);saveUser(u);toast('Password updated — sign in with your new password');setTimeout(()=>location.href='login.html',700)}};
}
function renderDashboard(){const u=me();if(!u){location.href='login.html?next=dashboard.html';return}
 const orders=store.get('bh_orders_'+u.email,[]);const subs=store.get('bh_subs_'+u.email,[]);
 const rewards=store.get('bh_rewards_'+u.email,[]);const favItems=MENU.filter(m=>favs().includes(m.id));
 const spent=orders.reduce((a,o)=>a+o.total,0);
 $('#dash-main').innerHTML=`
 <div class="kpi"><div class="tile"><span class="meta">Harbor points</span><b>⭐ ${u.points}</b><a href="loyalty.html" style="color:var(--acc);font-weight:700">Redeem rewards →</a></div>
 <div class="tile"><span class="meta">Orders placed</span><b>${orders.length}</b><span class="meta">${money(spent)} total spent</span></div>
 <div class="tile"><span class="meta">Active subscriptions</span><b>${subs.filter(s=>s.status==='Active').length}</b><a href="shop.html" style="color:var(--acc);font-weight:700">Bean subscriptions →</a></div>
 <div class="tile"><span class="meta">Member since</span><b style="font-size:1.3rem">${u.joined}</b><span class="meta">${u.email}</span></div></div>
 <h2 id="orders">My orders</h2>${orders.length?`<div class="tile" style="overflow:auto"><table><tr><th>Order</th><th>When</th><th>Items</th><th>Where</th><th>Total</th><th>Status</th><th></th></tr>
 ${orders.map((o,i)=>`<tr><td><b>${o.id}</b></td><td>${o.when}</td><td>${o.items.map(x=>x.qty+'× '+x.name).join('<br>')}</td><td>${o.mode}<br><span class="meta">${o.where}</span></td><td>${money(o.total)}</td><td><span class="tag">${o.status}</span></td><td><button class="btn small ghost" onclick="reorder(${i})">Reorder</button></td></tr>`).join('')}</table></div>`
 :'<div class="tile empty">No orders yet — your first earns 25 bonus points.<br><a class="btn small mt" href="menu.html">Order your first coffee</a></div>'}
 <h2 class="mt">Bean subscriptions</h2>${subs.length?subs.map((s,i)=>`<div class="tile row between" style="margin-bottom:.8rem"><div><b>${s.bean}</b><div class="meta">${s.freq} · ${money(s.price)} per delivery · next ${s.next} · <span class="tag">${s.status}</span></div></div>
 <span class="row"><button class="btn small ghost" onclick="subAction(${i},'toggle')">${s.status==='Active'?'Pause':'Resume'}</button><button class="btn small ghost" onclick="subAction(${i},'cancel')">Cancel</button></span></div>`).join('')
 :'<div class="tile empty">No subscription yet. Save 15% on every bag.<br><a class="btn small mt" href="shop.html">Browse beans</a></div>'}
 <h2 class="mt">My favourites</h2>${favItems.length?`<div class="grid">${favItems.map(menuCard).join('')}</div>`:'<div class="tile empty">Tap the ♡ on any menu item to save it here.</div>'}
 ${rewards.length?`<h2 class="mt">Reward codes</h2><div class="tile">${rewards.map(r=>`<div class="row between" style="padding:.5rem 0;border-bottom:1px solid var(--line)"><span>${r.name} <span class="meta">(${r.when})</span></span><b style="letter-spacing:.1em">${r.code}</b></div>`).join('')}</div>`:''}
 <h2 class="mt">Profile</h2><form class="tile" id="profile-form" style="max-width:560px">
 <div class="field"><label>Full name</label><input name="name" value="${u.name}" required></div>
 <div class="field"><label>Phone</label><input name="phone" value="${u.phone||''}"></div>
 <div class="field"><label>Home store</label><select name="store">${STORES.map(s=>`<option ${store.get('bh_store','pier')===s.id?'selected':''} value="${s.id}">${s.name}</option>`).join('')}</select></div>
 <div class="row"><button class="btn" type="submit">Save profile</button><button class="btn ghost" type="button" id="logout">Sign out</button></div></form>`;
 $('#profile-form').onsubmit=e=>{e.preventDefault();const f=new FormData(e.target);u.name=f.get('name').trim();u.phone=f.get('phone').trim();saveUser(u);store.set('bh_store',f.get('store'));toast('Profile saved');chrome()};
 $('#logout').onclick=()=>{localStorage.removeItem('bh_session');toast('Signed out — see you at the counter');setTimeout(()=>location.href='index.html',600)};
}
window.reorder=i=>{const u=me();const o=store.get('bh_orders_'+u.email,[])[i];o.items.forEach(x=>{const m=MENU.find(y=>y.name===x.name);addToCart({id:m?m.id:'item',name:x.name,img:m?m.img:'302899.jpg',price:x.price,qty:x.qty,opts:x.opts||''})});toast('Order added back to your basket')};
window.subAction=(i,act)=>{const u=me();let subs=store.get('bh_subs_'+u.email,[]);
 if(act==='cancel'){subs.splice(i,1);toast('Subscription cancelled')}else{subs[i].status=subs[i].status==='Active'?'Paused':'Active';toast('Subscription '+subs[i].status.toLowerCase())}
 store.set('bh_subs_'+u.email,subs);renderDashboard()};
function faq(){$$('.faqitem button').forEach(b=>b.onclick=()=>b.parentElement.classList.toggle('open'))}
function contactForm(){const f=$('#contact-form');if(!f)return;f.onsubmit=e=>{e.preventDefault();const d=new FormData(f);
 if(d.get('name').trim().length<2||!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(d.get('email'))||d.get('message').trim().length<10){toast('Please complete name, a valid email and a short message');return}
 const msgs=store.get('bh_messages',[]);msgs.push({name:d.get('name'),email:d.get('email'),topic:d.get('topic'),message:d.get('message'),when:new Date().toLocaleString()});store.set('bh_messages',msgs);
 f.reset();openModal('<div style="text-align:center"><div style="font-size:3rem">💌</div><h3>Message sent</h3><p class="meta">Our team replies within one working day. For catering, we will include a tasting invitation.</p><button class="btn" onclick="closeModal()">Done</button></div>')}}
function newsletter(){const f=$('#news-form');if(!f)return;f.onsubmit=e=>{e.preventDefault();const email=new FormData(f).get('email');
 if(!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(email)){toast('Please enter a valid email');return}
 const list=store.get('bh_newsletter',[]);if(!list.includes(email))list.push(email);store.set('bh_newsletter',list);f.reset();toast('You are on the list — first brew letter lands Friday')}}

document.addEventListener('DOMContentLoaded',()=>{chrome();
 const page=document.body.dataset.page;
 ({home:renderHome,menu:renderMenu,locations:renderLocations,shop:renderShop,loyalty:renderLoyalty,checkout:renderCheckout,dashboard:renderDashboard}[page]||(()=>{}))();
 authForms();faq();contactForm();newsletter();
 const m=$('#modal');if(m)m.addEventListener('click',e=>{if(e.target===m)closeModal()});
});
