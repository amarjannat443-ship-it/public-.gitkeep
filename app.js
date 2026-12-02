const $=s=>document.querySelector(s); let products=[], cart=JSON.parse(localStorage.getItem("jr_cart")||"[]"), wishes=JSON.parse(localStorage.getItem("jr_wishes")||"[]"), whatsapp="";
function toast(t){const x=$("#toast");x.textContent=t;x.style.display="block";setTimeout(()=>x.style.display="none",2200)}
function counts(){$("#cartCount").textContent=cart.reduce((n,p)=>n+p.qty,0);$("#wishCount").textContent=wishes.length}
function save(){localStorage.setItem("jr_cart",JSON.stringify(cart));localStorage.setItem("jr_wishes",JSON.stringify(wishes));counts()}
function money(n){return "৳"+Number(n).toLocaleString("en-BD")}
function card(p){return `<article class="product"><a href="/product.html?id=${p.id}"><img src="${p.image||''}" alt="${p.name}" onerror="this.src='https://placehold.co/600x700?text=JR+FASHION'"></a><h3>${p.name}</h3><div class="price">${money(p.price)} ${p.old_price?`<span class="old">${money(p.old_price)}</span>`:""}</div><div class="product-actions"><button onclick="addCart(${p.id})">Add to Bag</button><button class="wish" onclick="wish(${p.id})">♡</button></div></article>`}
async function load(){try{const c=await fetch("/api/config").then(r=>r.json());whatsapp=c.whatsapp;products=await fetch("/api/products").then(r=>r.json());render()}catch(e){$("#productGrid").innerHTML="<p>Products could not be loaded. Please refresh.</p>"}}
function render(){const cat=$("#categoryFilter")?.value||"All", q=$("#searchInput")?.value.toLowerCase()||"";const list=products.filter(p=>(cat==="All"||p.category===cat)&&(!q||p.name.toLowerCase().includes(q)||p.description.toLowerCase().includes(q)));$("#productGrid").innerHTML=list.length?list.map(card).join(""):"<p>No products found in this category.</p>";counts()}
function addCart(id){const p=products.find(x=>x.id===id);if(!p)return;const found=cart.find(x=>x.id===id);found?found.qty++:cart.push({...p,qty:1});save();toast("Added to your bag")}
function wish(id){wishes=wishes.includes(id)?wishes.filter(x=>x!==id):[...wishes,id];save();toast("Wishlist updated")}
$("#categoryFilter")?.addEventListener("change",render);$("#searchForm")?.addEventListener("submit",e=>{e.preventDefault();render();location.hash="products"});
document.querySelectorAll("[data-cat]").forEach(a=>a.addEventListener("click",()=>{const c=a.dataset.cat;$("#categoryFilter").value=c;render()}));
window.addCart=addCart;window.wish=wish;load();
