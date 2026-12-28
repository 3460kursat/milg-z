"use strict";
/* ÜRÜN KATALOĞU */
let productsVisible=6;
const PRODUCTS_PER_LOAD=6;
/* Kurumsal kategori görselleri: model fotoğrafı olmayan ürünlerde kullanılır. */
const CATEGORY_ARTWORK={"camera":"img/kategori-camera.jpg","recorder":"img/kategori-recorder.jpg","disk":"img/kategori-disk.jpg","network":"img/kategori-network.jpg","accessory":"img/kategori-accessory.jpg","alarm":"img/kategori-alarm.jpg"};
function productArtwork(category){
 const label={camera:'KAMERA SİSTEMLERİ',recorder:'KAYIT CİHAZLARI',disk:'DEPOLAMA ÜRÜNLERİ',network:'AĞ ÜRÜNLERİ',accessory:'MONTAJ & AKSESUAR',alarm:'ALARM & DİAFON'}[category]||'GÜVENLİK ÜRÜNLERİ';
 const src=CATEGORY_ARTWORK[category]||CATEGORY_ARTWORK.accessory;
 return `<div class="catalog-placeholder" aria-label="${label} temsilî kategori görseli"><img src="${src}" alt="${label} için temsilî ürün görseli" loading="lazy" decoding="async"><span class="placeholder-label">${label} · TEMSİLÎ GÖRSEL</span></div>`;
}
function renderProducts(){
 const brand=$("brandFilter").value;
 const cat=$("productFilter").value;
 const search=$("searchProduct").value.toLocaleLowerCase("tr-TR").trim();
 const area=$("products");
 area.textContent="";
 const list=products.filter(p=>(brand==="all"||p.brand===brand)&&(cat==="all"||p.category===cat)&&(p.name+" "+p.brand+" "+p.model+" "+p.spec).toLocaleLowerCase("tr-TR").includes(search));
 const visible=list.slice(0,productsVisible);
 $("catalogCount").textContent=`${list.length} ürün listelendi`;
 if(!list.length){area.innerHTML='<div class="empty">Aramanızla eşleşen ürün bulunamadı.</div>';$("loadMoreProducts").hidden=true;$("catalogMoreInfo").textContent="";return;}
 visible.forEach(p=>{
  const card=document.createElement("article");card.className="card product";
  const photo=document.createElement("div");photo.className="product-photo";
  const fallback=()=>{photo.innerHTML=productArtwork(p.category)};
  if(p.image){const img=document.createElement("img");img.src=p.image;img.alt=p.brand+" "+p.name;img.loading="lazy";img.decoding="async";img.onerror=()=>{img.remove();fallback()};photo.append(img)}else fallback();
  const info=document.createElement("div");info.className="product-info";
  const brandEl=document.createElement("div");brandEl.className="brand";brandEl.textContent=p.brand;
  const title=document.createElement("h3");title.textContent=p.name;
  const model=document.createElement("span");model.className="model-chip";model.textContent=p.model;
  const spec=document.createElement("p");spec.className="spec";spec.textContent=p.spec;
  const price=document.createElement("div");price.className="price";price.textContent=p.price===null?"Fiyat için teklif alın":money(p.price);
  const button=document.createElement("button");button.className="btn";button.type="button";button.textContent="Teklif listeme ekle";button.onclick=()=>addCart(p.brand+" "+p.name+" ("+p.model+")",p.price);
  const bottom=document.createElement("div");bottom.className="bottom";bottom.append(price,button);
  info.append(brandEl,title,model,spec,bottom);card.append(photo,info);area.append(card);
 });
 const more=$("loadMoreProducts");
 const remaining=list.length-visible.length;
 more.hidden=remaining===0;
 $("catalogMoreInfo").textContent=remaining>0?`${remaining} ürün daha görüntülenebilir.`:"Tüm ürünler gösteriliyor.";
}
$("loadMoreProducts").addEventListener("click",()=>{productsVisible+=PRODUCTS_PER_LOAD;renderProducts()});
["brandFilter","productFilter","searchProduct"].forEach(id=>{
$(id).addEventListener(id==="searchProduct"?"input":"change",()=>{productsVisible=PRODUCTS_PER_LOAD;renderProducts()});
});

