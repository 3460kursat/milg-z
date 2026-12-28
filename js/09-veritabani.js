"use strict";
if(window.supabase&&!DB_URL.includes("PROJE-KODU")){
 const db=supabase.createClient(DB_URL,DB_KEY);
 $("quoteForm").addEventListener("submit",async()=>{
  const v=id=>$(id).value.trim();
  const {error}=await db.from("teklifler").insert({ad:v("customerName"),telefon:v("customerPhone"),semt:v("district"),
   alan:v("place"),montaj:v("installation"),notu:v("customerNote"),
   urunler:cart.map(x=>x.name+" x"+x.qty).join("\n")});
  if(error)console.warn("Teklif kaydedilemedi",error.message);
 });
 db.from("products").select("id,brand,category,name,model,spec,image,price").then(({data})=>{
  if(data&&data.length){products.splice(0,products.length,...data);renderProducts();}
 });
}
