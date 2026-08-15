const products=[
{id:'17',name:'iPhone 17 Pro Max',storage:'256GB',color:'Cosmic Orange',price:218080,oldPrice:229999,tag:'New',img:'assets/iphone-17-pro-max.svg',kind:'new',rating:4.9,reviews:128,desc:'Premium iPhone 17 Pro Max in Cosmic Orange.'},
{id:'16',name:'iPhone 16 Pro Max',storage:'256GB',color:'Natural Titanium',price:189999,oldPrice:199999,tag:'Popular',img:'assets/iphone-16-pro-max.svg',kind:'new',rating:4.9,reviews:146,desc:'iPhone 16 Pro Max with a premium titanium finish.'},
{id:'15',name:'iPhone 15 Pro Max',storage:'256GB',color:'Natural Titanium',price:159999,oldPrice:169999,tag:'Deal',img:'assets/iphone-15-pro-max.svg',kind:'deal',rating:4.8,reviews:102,desc:'iPhone 15 Pro Max with 256GB storage.'},
{id:'14',name:'iPhone 14 Pro Max',storage:'128GB',color:'Deep Purple',price:129999,oldPrice:139999,tag:'Deal',img:'assets/iphone-14-pro-max.svg',kind:'deal',rating:4.7,reviews:88,desc:'iPhone 14 Pro Max with 128GB storage.'}
];
let cart=JSON.parse(localStorage.getItem('iphoneMallCart')||'[]').filter(x=>x&&x.id),filter='all',query='';
const $=s=>document.querySelector(s), $$=s=>[...document.querySelectorAll(s)];
const money=n=>'KSh '+Number(n).toLocaleString('en-KE');
function save(){localStorage.setItem('iphoneMallCart',JSON.stringify(cart));updateCart()}
function open(id){$(id).classList.add('open')}
function close(){ $$('.modal').forEach(x=>x.classList.remove('open'))}
function render(){
 const list=products.filter(p=>(filter==='all'||p.kind===filter)&&(p.name+' '+p.storage+' '+p.color).toLowerCase().includes(query));
 $('#products').innerHTML=list.length?list.map(p=>`<article class="card"><button class="cardImg" onclick="showProduct('${p.id}')"><img src="${p.img}" alt="${p.name}"></button><span class="tag">${p.tag}</span><div class="rating">★★★★★ <span>${p.rating} (${p.reviews})</span></div><h3>${p.name}</h3><div class="meta">${p.storage} · ${p.color}</div><div class="price">${money(p.price)} <del>${money(p.oldPrice)}</del></div><div class="cardActions"><button class="secondary" onclick="showProduct('${p.id}')">Details</button><button class="primary" onclick="add('${p.id}')">Add to Cart</button></div></article>`).join(''):`<div><h3>No Pro Max found</h3></div>`;
}
function showProduct(id){
 const p=products.find(x=>x.id===id); if(!p)return;
 $('#productDetail').innerHTML=`<div class="productGrid"><div class="productPhoto"><img src="${p.img}" alt="${p.name}"></div><div><span class="tag">${p.tag}</span><h2>${p.name}</h2><p class="meta">${p.storage} · ${p.color}</p><div class="rating">★★★★★ <span>${p.rating} · ${p.reviews} reviews</span></div><div class="bigPrice">${money(p.price)} <del>${money(p.oldPrice)}</del></div><p>${p.desc}</p><div class="safeList"><span>✓ Kenya-wide delivery</span><span>✓ Product details before checkout</span><span>✓ Never share your M-Pesa PIN</span></div><button class="primary full" onclick="add('${p.id}');close()">Add to cart</button></div></div>`;
 open('#productModal');
}
function add(id){const p=products.find(x=>x.id===id);if(!p)return;const f=cart.find(x=>x.id===id);f?f.qty++:cart.push({...p,qty:1});save()}
function change(id,d){const x=cart.find(p=>p.id===id);if(!x)return;x.qty+=d;if(x.qty<1)cart=cart.filter(p=>p.id!==id);save()}
function total(){return cart.reduce((s,p)=>s+p.price*p.qty,0)}
function updateCart(){
 $('#cartCount').textContent=cart.reduce((s,p)=>s+p.qty,0);$('#cartTotal').textContent=money(total());
 $('#cartItems').innerHTML=cart.length?cart.map(p=>`<div class="cartItem"><img src="${p.img}" alt=""><div class="cartInfo"><b>${p.name}</b><span>${p.storage} · ${p.color}</span><strong>${money(p.price)}</strong><div class="qty"><button onclick="change('${p.id}',-1)">−</button><b>${p.qty}</b><button onclick="change('${p.id}',1)">+</button></div></div></div>`).join(''):`<p>Your cart is empty.</p>`;
}
$('#search').oninput=e=>{query=e.target.value.toLowerCase().trim();render()};
$$('.filters button').forEach(b=>b.onclick=()=>{$$('.filters button').forEach(x=>x.classList.remove('active'));b.classList.add('active');filter=b.dataset.filter;render()});
$('#cartBtn').onclick=()=>{updateCart();open('#cartModal')};$('#checkoutCart').onclick=()=>alert(cart.length?'Checkout is ready. Connect your approved payment backend before accepting real payments.':'Your cart is empty.');
$('#shopNow').onclick=()=>$('#phones').scrollIntoView();$('#buyHero').onclick=()=>showProduct('17');$('#cartHero').onclick=()=>add('17');
$$('[data-close]').forEach(b=>b.onclick=close);$$('.modal').forEach(m=>m.onclick=e=>{if(e.target===m)close()});
$('#helpFab').onclick=()=>$('#helpBox').classList.toggle('open');$('#closeHelp').onclick=()=>$('#helpBox').classList.remove('open');
$('#helpSend').onclick=()=>{const q=$('#helpInput').value.toLowerCase();$('#helpText').textContent=q.includes('price')?'The 17 Pro Max offer shown is KSh 218,080.':q.includes('cart')?'Use Add to Cart, then open Cart.':'I can help with Pro Max prices, products, cart and checkout.';$('#helpInput').value=''};
render();updateCart();
