"use strict";
/* AKILLI ASİSTAN — 8 adımlı teknik ihtiyaç analizi */
const questions=[
{q:"Hangi alanı güvence altına alacağız?",hint:"Kullanım alanı kamera tipi, gövde koruması ve kayıt tasarımını etkiler.",a:[["Ev / villa","Giriş, bahçe, garaj ve yaşam alanları"],["İşyeri / mağaza","Kasa, giriş, satış ve depo alanı"],["Apartman / site","Bina girişi, otopark ve ortak alanlar"],["Ahır / çiftlik","Hayvan bölmeleri, yem deposu ve çevre alanı"],["Depo / fabrika","Geniş saha, yükleme ve üretim alanları"]]},
{q:"Kaç kamera noktasına ihtiyacınız var?",hint:"NVR kanal sayısı ve disk kapasitesi bu seçime göre hesaplanır.",a:[["1 kamera","Tek kritik nokta"],["2–4 kamera","Küçük alan"],["5–8 kamera","Orta ölçekli alan"],["9–16 kamera","Geniş alan"],["16+ kamera","Çok bölgeli proje"]]},
{q:"Kamera gövdesi nasıl olmalı?",hint:"Gövde tipi montaj yerine ve görüş açısına göre seçilir.",a:[["Dome","İç mekân, tavan ve koridor"],["Bullet","Dış cephe ve uzun görüş hattı"],["Wi-Fi kamera","Kablo çekilemeyen, Wi-Fi kapsaması olan nokta"],["PTZ / hareketli","Geniş alan, optik yakınlaştırma"],["Karışık / emin değilim","Her noktaya uygun tip seçilsin"]]},
{q:"Kamera noktalarında enerji ve kablo durumu nedir?",hint:"Wi-Fi kamera da enerji ister; yalnızca veri bağlantısını kablosuz yapar.",a:[["Ethernet + PoE mümkün","Tek kabloyla ağ ve güç"],["Elektrik var, ağ kablosu yok","Wi-Fi veya kablosuz köprü"],["Elektrik yok","Solar / akü / 4G çözümü değerlendirilmeli"],["Kablo çekilebilir","Kablolu altyapı kurulabilir"]]},
{q:"İnternet ve ağ bağlantısı nasıl?",hint:"Uzaktan izleme için internet gerekir; yerel kayıt internet kesilse de devam edebilir.",a:[["Sabit internet ve güçlü Wi-Fi var","Mevcut modem/router kullanılabilir"],["İnternet var, Wi-Fi zayıf","Access point / kablosuz köprü gerekebilir"],["Sabit internet yok, 4G/5G var","SIM kartlı router veya 4G kamera"],["İnternet yok","Yerel kayıt; uzaktan erişim internet gelene kadar olmaz"]]},
{q:"Kayıtları nerede saklamak istersiniz?",hint:"microSD her kamerada bulunmaz; ürünün tam model varyantında kart yuvası doğrulanmalıdır.",a:[["Kamera içindeki microSD kartta","NVR olmadan bağımsız yerel kayıt"],["NVR / DVR cihazında","Tek merkezden çoklu kamera kaydı"],["İkisi birlikte","Kamerada yedek + merkezî kayıt"],["Henüz karar vermedim","Maliyet ve güvenilirliğe göre öner"]]},
{q:"Kayıtları kaç gün saklamalıyız?",hint:"Süre; kamera sayısı, çözünürlük, bitrate ve hareket yoğunluğuna bağlıdır.",a:[["7 gün","Kısa saklama"],["15 gün","Orta saklama"],["30 gün","Standart hedef"],["60 gün","Uzun saklama"],["90 gün","Uzun dönem arşiv"]]},
{q:"Hangi akıllı özellikler önemli?",hint:"Özellikler seçilen kamera modelinde destekleniyorsa kullanılabilir.",a:[["İnsan / araç algılama","Yanlış alarmı azaltmaya yardımcı"],["Gece renkli görüntü","Beyaz ışık / ColorVu / Full Color"],["Ses dinleme / çift yönlü konuşma","Mikrofon ve hoparlör"],["Hareketli takip / zoom","PTZ ve otomatik takip"],["Temel görüntü yeterli","Ek analitik gerekmiyor"]]}
];
let answers=[];
function renderWizard(){
 const area=$("wz");area.textContent="";const step=answers.length;$("pr").style.width=(step/questions.length*100)+"%";
 const eyebrow=document.createElement("div");eyebrow.className="wiz-step";eyebrow.textContent="TEKNİK İHTİYAÇ ANALİZİ · ADIM "+Math.min(step+1,questions.length)+" / "+questions.length;area.append(eyebrow);
 if(step<questions.length){
  const intro=document.createElement("div");intro.className="wiz-intro";
  const copy=document.createElement("div");const h=document.createElement("h3");h.textContent=questions[step].q;const hint=document.createElement("p");hint.textContent=questions[step].hint;hint.style.color="#607286";copy.append(h,hint);
  const info=document.createElement("div");info.className="wiz-intro-card";const b=document.createElement("b");b.textContent="MILGÖZ SMART DESIGN";const t=document.createElement("span");t.textContent="Yanıtlarınıza göre kamera türü, bağlantı, kayıt yöntemi ve depolama kapasitesini birlikte şekillendiriyoruz.";info.append(b,t);intro.append(copy,info);area.append(intro);
  const buttons=document.createElement("div");buttons.className="ch";
  questions[step].a.forEach((entry)=>{const value=entry[0],desc=entry[1];const btn=document.createElement("button");btn.type="button";const title=document.createElement("span");title.className="option-title";title.textContent=value;const detail=document.createElement("span");detail.className="option-desc";detail.textContent=desc;btn.append(title,detail);btn.onclick=()=>{answers.push(value);renderWizard()};buttons.append(btn)});area.append(buttons);
 }else{
  const place=answers[0],number=answers[1],camera=answers[2],power=answers[3],network=answers[4],storage=answers[5],days=answers[6],features=answers[7];
  const counts={"1 kamera":1,"2–4 kamera":4,"5–8 kamera":8,"9–16 kamera":16,"16+ kamera":20};const count=counts[number]||4;const resolution=4;
  const dayCount=parseInt(days,10)||30;const required=diskRecommendation(count,resolution,dayCount);
  let topology=(power.includes("PoE")||power.includes("Kablo"))?"PoE IP kamera + NVR":power.includes("Elektrik var")?"Wi-Fi IP kamera + microSD / NVR":power.includes("Elektrik yok")?"Solar / akü destekli 4G kamera":"Kablolu IP altyapı";
  if(power.includes("Elektrik yok"));/* elektrik yoksa solar/4G önerisi korunur */
  else if(camera==="Dome")topology+="; dome gövde";else if(camera==="Bullet")topology+="; bullet gövde";else if(camera==="Wi-Fi kamera")topology="Wi-Fi IP kamera + yerel microSD kayıt";else if(camera==="PTZ / hareketli")topology+="; PTZ kamera";
  let record=storage.includes("microSD")?"Kamera başına microSD kart":storage.includes("NVR")?"Merkezî NVR/DVR":storage.includes("İkisi")?"microSD + NVR çift kayıt":"NVR veya microSD, keşif sonrası";
  if(storage.includes("microSD"))topology=topology.replace("+ NVR","+ microSD kayıt").replace("microSD / NVR","microSD");
  else if(storage.includes("NVR"))topology=topology.replace("yerel microSD kayıt","NVR").replace("microSD / NVR","NVR");
  else if(storage.includes("İkisi"))topology=topology.replace("+ NVR","+ NVR + microSD").replace("yerel microSD kayıt","NVR + microSD").replace("microSD / NVR","microSD + NVR");
  const title=document.createElement("h3");title.textContent="İhtiyaç analiziniz tamamlandı";area.append(title);
  const grid=document.createElement("div");grid.className="wiz-result";
  const cards=[
   ["Önerilen altyapı",topology+". "+count+" kamera noktası üzerinden planlama."],
   ["Kayıt mimarisi",record+". "+dayCount+" günlük saklama hedefi."],
   ["Depolama yaklaşımı",storage.includes("microSD")?"Her kamerada kart yuvası bulunan tam model seçilmeli. SD kart kapasitesi ve kayıt günü bitrate'e göre belirlenir.":(required?"İlk tahmin (4 MP, sürekli kayıt): yaklaşık "+required+" TB gözetim diski.":"Disk kapasitesi kamera bitrate'i ve kayıt planına göre özel hesaplanmalı.")],
   ["Uzaktan izleme",network==="İnternet yok"?"İnternet olmadan yalnızca yerel kayıt yapılır.":network.includes("Wi-Fi zayıf")?"Wi-Fi güçlendirme (access point veya köprü) gerekebilir.":network.includes("4G")?"SIM kartlı router veya 4G kamera ile erişim sağlanır.":"Mevcut internet bağlantısı üzerinden izlenebilir."],
   ["Akıllı fonksiyonlar",features+"; bu özellikleri destekleyen model seçimi yapılmalı."]
  ];
  cards.forEach((c,i)=>{const el=document.createElement("div");el.className="wiz-result-card"+(i===2?" wide":"");const strong=document.createElement("strong");strong.textContent=c[0];const p=document.createElement("p");p.textContent=c[1];el.append(strong,p);grid.append(el)});
  const caveat=document.createElement("div");caveat.className="wiz-result-card wide";const strong=document.createElement("strong");strong.textContent="Kurulum öncesi kontrol";const ul=document.createElement("ul");[
   "Ahır / çiftlikte Wi-Fi sinyali metal çatı, bölme ve mesafeden etkilenebilir; sahada sinyal ölçümü gerekir.",
   "Wi-Fi kamera da sürekli enerji ister. Elektrik olmayan noktada solar/akü ve 4G çözümü değerlendirilir.",
   "microSD kart yuvası tüm kameralarda standart değildir; tam model kodu ve donanım varyantı teyit edilmelidir."
  ].filter(x=>!x.startsWith("Ahır")||place.startsWith("Ahır")).forEach(x=>{const li=document.createElement("li");li.textContent=x;ul.append(li)});caveat.append(strong,ul);grid.append(caveat);area.append(grid);
  const actions=document.createElement("div");actions.className="wiz-actions";
  const add=document.createElement("button");add.className="btn";add.type="button";add.textContent="Bu projeyi teklif listeme ekle";add.onclick=()=>{addCart(place+" · "+number+" · "+topology+" · "+record+" · "+dayCount+" gün kayıt · "+features);$("place").value={"Ev / villa":"Ev","İşyeri / mağaza":"İşyeri","Apartman / site":"Apartman veya site","Depo / fabrika":"Depo veya atölye"}[place]||"Diğer";$("quoteDialog").showModal()};
  const reset=document.createElement("button");reset.type="button";reset.textContent="Yanıtları sıfırla";reset.onclick=()=>{answers=[];renderWizard()};actions.append(add,reset);area.append(actions);
 }
 if(step>0&&step<questions.length){const back=document.createElement("button");back.type="button";back.textContent="← Önceki soru";back.style.marginTop="12px";back.onclick=()=>{answers.pop();renderWizard()};area.append(back)}
}
renderWizard();

