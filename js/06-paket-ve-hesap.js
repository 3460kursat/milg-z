"use strict";
/* HAZIR PAKETLER */
document.querySelectorAll(".add").forEach(btn=>{
btn.addEventListener("click",()=>{
addCart(btn.dataset.name||btn.dataset.u,null);
btn.textContent="Listeye eklendi ✓";
});
});

/* KAYIT SÜRESİ HESAPLAMA */
$("hr").addEventListener("change",()=>{$("hb").value=$("hr").value});
$("hb").value=$("hr").value;
function calculate(){
const count=Math.min(64,Math.max(1,+$("hn").value||1));
const resolution=+$("hr").value;
const compression=+$("hc").value;
const bitrate=+$("hb").value;
const fps=+$("hf2").value;
const mode=+$("ht").value;
const disk=+$("hd").value;
/* Bitrate seçimi temel değer kabul edilir.
   FPS değişimi 25 FPS'e göre ölçeklenir. */
const daily=count*bitrate*10.8*compression*(fps/25)*mode;
const days=disk*950/daily;
const required=daily*30/950;
$("h1").textContent=days<10?days.toFixed(1).replace(".",",")+" gün":Math.floor(days)+" gün";
$("h2").textContent="Yaklaşık "+Math.round(daily)+" GB/gün tüketim. 30 günlük kayıt için "+required.toFixed(1).replace(".",",")+" TB kullanılabilir kapasite gerekir.";
const recommended=diskSizes.find(d=>d*950>=daily*30);
$("h3").textContent=recommended?
"30 gün için önerilen disk: "+recommended+" TB":
"30 gün için birden fazla disk veya daha yüksek kapasiteli depolama gerekebilir.";
}
document.querySelectorAll("#hf input,#hf select").forEach(el=>{
el.addEventListener("input",calculate);
el.addEventListener("change",calculate);
});
calculate();

