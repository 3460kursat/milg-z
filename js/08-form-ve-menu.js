"use strict";
/* TEKLİF PENCERESİ */
$("openQuote").onclick=()=>$("quoteDialog").showModal();
$("closeQuote").onclick=()=>$("quoteDialog").close();
$("quoteDialog").addEventListener("click",e=>{
if(e.target===$("quoteDialog"))$("quoteDialog").close();
});
$("quoteForm").addEventListener("submit",e=>{
e.preventDefault();
if(!WHATSAPP||WHATSAPP.length<10){
$("formMessage").textContent="WhatsApp numarası henüz ayarlanmamış.";
return;
}
const v=id=>$(id).value.trim();
const items=cart.map(x=>x.name+" x"+x.qty).join("\n")||"Henüz seçmedim, öneri istiyorum";
const message=
"Merhaba, Milgöz Güvenlik Sistemleri üzerinden teklif istiyorum.\n\n"+
"Ürünler:\n"+items+"\n\n"+
"Ad Soyad: "+v("customerName")+"\n"+
"Telefon: "+v("customerPhone")+"\n"+
"Semt: "+v("district")+"\n"+
"Uygulama alanı: "+v("place")+"\n"+
"Montaj tercihi: "+v("installation")+"\n"+
"Not: "+v("customerNote");
window.open("https://wa.me/"+WHATSAPP+"?text="+encodeURIComponent(message),"_blank");
$("formMessage").textContent="WhatsApp açılıyor. Mesajı kontrol edip gönderebilirsiniz.";
});

/* NAVİGASYON — her ekranda sürekli görünür, açılır menü yok */
document.querySelectorAll("#mainNav a").forEach(a=>a.addEventListener("click",()=>{
 const target=document.querySelector(a.getAttribute("href"));const details=target&&target.querySelector(":scope > details");if(details)details.open=true;
 if(a.id==="navQuote"||a.id==="serviceQuote"){setTimeout(()=>$("quoteDialog").showModal(),0)}
}));
$("serviceQuote").addEventListener("click",e=>{e.preventDefault();$("quoteDialog").showModal()});
const packageCarousel=$("packageCarousel");
const pkgPrev=$("pkgPrev"),pkgNext=$("pkgNext");
function updatePackageArrows(){
 if(!packageCarousel||!pkgPrev||!pkgNext)return;
 const max=Math.max(0,packageCarousel.scrollWidth-packageCarousel.clientWidth);
 const position=Math.max(0,packageCarousel.scrollLeft);
 pkgPrev.disabled=position<=2;
 pkgNext.disabled=max<=2||position>=max-2;
}
function movePackage(direction){
 const cards=packageCarousel?[...packageCarousel.querySelectorAll(".package-card")]:[];
 if(!cards.length)return;
 const first=cards[0];
 const cardWidth=first.getBoundingClientRect().width;
 const styles=getComputedStyle(packageCarousel);
 const gap=parseFloat(styles.columnGap||styles.gap)||14;
 const distance=Math.max(200,cardWidth+gap);
 const max=Math.max(0,packageCarousel.scrollWidth-packageCarousel.clientWidth);
 const destination=Math.max(0,Math.min(max,packageCarousel.scrollLeft+direction*distance));
 packageCarousel.scrollTo({left:destination,behavior:"smooth"});
 window.setTimeout(updatePackageArrows,350);
}
if(packageCarousel&&pkgPrev&&pkgNext){
 pkgPrev.addEventListener("click",event=>{event.preventDefault();event.stopPropagation();movePackage(-1)});
 pkgNext.addEventListener("click",event=>{event.preventDefault();event.stopPropagation();movePackage(1)});
 packageCarousel.addEventListener("scroll",updatePackageArrows,{passive:true});
 window.addEventListener("resize",updatePackageArrows);
 if("ResizeObserver" in window){new ResizeObserver(updatePackageArrows).observe(packageCarousel)}
 requestAnimationFrame(updatePackageArrows);
}

/* BAŞLANGIÇ */
renderProducts();
renderCart();

/* MOBİL MENÜ VE ALT ÇUBUK */
const menu=$("menuToggle"),nav=$("mainNav");
function setMenu(open){nav.classList.toggle("open",open);menu.setAttribute("aria-expanded",String(open))}
menu.onclick=()=>setMenu(!nav.classList.contains("open"));
nav.addEventListener("click",e=>{if(e.target.closest("a"))setMenu(false)});
document.addEventListener("keydown",e=>{if(e.key==="Escape")setMenu(false)});
$("barQuote").onclick=()=>$("quoteDialog").showModal();
