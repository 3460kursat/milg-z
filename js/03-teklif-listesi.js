"use strict";
/* TEKLİF LİSTESİ */
let cart=[];
try{cart=JSON.parse(localStorage.getItem("milgoz_cart")||"[]")}catch(e){cart=[]}
if(!Array.isArray(cart))cart=[];

function saveCart(){
try{localStorage.setItem("milgoz_cart",JSON.stringify(cart))}catch(e){}
renderCart();
}
function addCart(name,price=null,qty=1){
const found=cart.find(x=>x.name===name);
if(found)found.qty+=qty;
else cart.push({name,price,qty});
saveCart();
}
function removeCart(i){cart.splice(i,1);saveCart()}
function changeQty(i,q){
if(q<=0)return removeCart(i);
cart[i].qty=Math.min(99,q);
saveCart();
}
function renderCart(){
const total=cart.reduce((s,x)=>s+x.qty,0);
$("count").textContent=total;
if($("barCount"))$("barCount").textContent=total;
$("quoteList").textContent="";
if(!cart.length){
const p=document.createElement("p");
p.className="empty";
p.textContent="Listeniz boş. Ürün seçmeden de teklif isteyebilirsiniz.";
$("quoteList").append(p);
return;
}
cart.forEach((x,i)=>{
const box=document.createElement("div");
box.className="card";
box.style.marginBottom="10px";
const name=document.createElement("strong");
name.textContent=x.name;
const row=document.createElement("div");
row.className="row between";
const qty=document.createElement("div");
qty.className="qty";
const minus=document.createElement("button");
minus.textContent="−";
minus.type="button";
minus.onclick=()=>changeQty(i,x.qty-1);
const number=document.createElement("input");
number.type="number";number.min="1";number.max="99";number.value=x.qty;
number.onchange=()=>changeQty(i,Math.max(1,+number.value||1));
const plus=document.createElement("button");
plus.textContent="+";
plus.type="button";
plus.onclick=()=>changeQty(i,x.qty+1);
qty.append(minus,number,plus);
const del=document.createElement("button");
del.type="button";del.textContent="Sil";
del.onclick=()=>removeCart(i);
row.append(qty,del);
box.append(name,row);
if(x.price!==null&&x.price!==undefined){
const p=document.createElement("p");
p.className="muted";
p.textContent="Birim fiyat: "+money(x.price);
box.append(p);
}
$("quoteList").append(box);
});
}
function money(v){
return new Intl.NumberFormat("tr-TR",{style:"currency",currency:"TRY",maximumFractionDigits:2}).format(v);
}

