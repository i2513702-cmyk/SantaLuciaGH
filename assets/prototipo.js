const $ = (s, c=document) => c.querySelector(s);
const $$ = (s, c=document) => [...c.querySelectorAll(s)];
const state = JSON.parse(localStorage.getItem('sl_proto') || '{"cart":[]}');
const save = () => localStorage.setItem('sl_proto', JSON.stringify(state));
const money = n => 'S/ ' + Number(n).toFixed(2);
function toast(msg){ let w=$('.toast-wrap'); if(!w){w=document.createElement('div');w.className='toast-wrap';document.body.appendChild(w);} const t=document.createElement('div'); t.className='toast'; t.textContent=msg; w.appendChild(t); setTimeout(()=>t.remove(),2600); }
function cartCount(){ const c=state.cart.reduce((a,i)=>a+i.qty,0); $$('#cartCount,[data-cart-count]').forEach(e=>e.textContent=c); }
function addToCart(item){ const f=state.cart.find(i=>i.id===item.id); if(f) f.qty+=item.qty||1; else state.cart.push({...item,qty:item.qty||1}); save(); cartCount(); toast('Producto agregado al carrito'); renderCart(); }
function renderCart(){ const body=$('#cartBody'); if(!body) return; if(!state.cart.length){ body.innerHTML=`<tr><td colspan="5" class="muted" style="padding:2rem;text-align:center">Tu carrito está vacío. <a href="tienda.html" style="color:var(--primary-dark);font-weight:700">Ir al catálogo</a></td></tr>`; }
 else { body.innerHTML=state.cart.map(i=>`<tr><td><div style="display:flex;gap:.75rem;align-items:center"><img src="${i.img}" alt="" style="width:56px;height:56px;object-fit:cover;border-radius:8px"><div><strong>${i.name}</strong><div class="muted" style="font-size:.85rem">${i.brand}</div></div></div></td><td>${money(i.price)}</td><td><div class="qty"><button onclick="qty('${i.id}',-1)">−</button><span>${i.qty}</span><button onclick="qty('${i.id}',1)">+</button></div></td><td><strong>${money(i.price*i.qty)}</strong></td><td><button class="btn btn-ghost" onclick="removeItem('${i.id}')">Eliminar</button></td></tr>`).join(''); }
 const sub=state.cart.reduce((a,i)=>a+i.price*i.qty,0), igv=sub*0.18, total=sub+igv;
 ['#subTotal','#igvTotal','#grandTotal'].forEach((id,v)=>{const e=$(id); if(e) e.textContent=money([sub,igv,total][['#subTotal','#igvTotal','#grandTotal'].indexOf(id)]);});
}
function qty(id,d){ const i=state.cart.find(x=>x.id===id); if(!i) return; i.qty=Math.max(1,i.qty+d); save(); cartCount(); renderCart(); }
function removeItem(id){ state.cart=state.cart.filter(i=>i.id!==id); save(); cartCount(); renderCart(); toast('Producto eliminado'); }
function clearCart(){ state.cart=[]; save(); cartCount(); renderCart(); closeModal('confirmModal'); toast('Carrito vaciado'); }
function openModal(id){ const m=document.getElementById(id); if(m) m.classList.add('show'); }
function closeModal(id){ const m=document.getElementById(id); if(m) m.classList.remove('show'); }
function bindGlobal(){
 cartCount();
 const menu=$('#menuBtn'), mobile=$('#mobileNav'); if(menu&&mobile) menu.onclick=()=>mobile.classList.toggle('open');
 $$('.modal-backdrop').forEach(m=>m.addEventListener('click',e=>{ if(e.target===m) m.classList.remove('show'); }));
 $$('[data-add-cart]').forEach(btn=>btn.addEventListener('click',()=>addToCart({id:btn.dataset.id,name:btn.dataset.name,brand:btn.dataset.brand||'Santa Lucía',price:Number(btn.dataset.price),img:btn.dataset.img,qty:1})));
 renderCart();
}
document.addEventListener('DOMContentLoaded', bindGlobal);