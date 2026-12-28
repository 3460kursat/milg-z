"use strict";
/* SET OLUŞTURUCU */
let selectedType="install";
const diskSizes=[1,2,4,6,8,10,12,16,20,24];
let diskSelection=4;

function makeField(label,id,options){
const wrap=document.createElement("label");
wrap.textContent=label;
const select=document.createElement("select");
select.id=id;
options.forEach(o=>select.add(new Option(o.label,o.value)));
wrap.append(select);
return wrap;
}
function makeNumber(label,id,value,min,max){
const wrap=document.createElement("label");
wrap.textContent=label;
const input=document.createElement("input");
input.type="number";input.id=id;input.value=value;
input.min=min;input.max=max;
wrap.append(input);
return wrap;
}
function setBuilder(){
const area=$("builder");
area.textContent="";
const type=selectedType;
if(type==="install"||type==="camera"){
 const systemField=makeField("Kamera altyapısı","bSystem",[
  {label:"IP kamera sistemi (NVR)",value:"IP / NVR"},
  {label:"Analog HD kamera sistemi (DVR / XVR)",value:"Analog HD / DVR"}
 ]);
 area.append(systemField);
 const cameraField=makeField("Kamera gövde / bağlantı türü","bCamera",[]);area.append(cameraField);
 const storageField=makeField("Kayıt yöntemi","bStorage",[]);area.append(storageField);
 const sdField=makeField("microSD kart kapasitesi","bSdSize",[
  {label:"128 GB",value:"128 GB"},{label:"256 GB",value:"256 GB"},{label:"512 GB",value:"512 GB"},{label:"Kapasite önerilsin",value:"Kapasite keşifte belirlenecek"}
 ]);sdField.id="bSdField";sdField.className="sd-capacity-field";area.append(sdField);
 const brandField=makeField("Marka tercihi","bBrand",[
  {label:"Marka fark etmez",value:"Marka fark etmez"},{label:"Hikvision",value:"Hikvision"},{label:"Dahua",value:"Dahua"},{label:"HiLook",value:"HiLook"},{label:"Reolink",value:"Reolink"},{label:"Diğer",value:"Diğer"}
 ]);area.append(brandField);
 area.append(makeField("Çözünürlük","bResolution",[
  {label:"2 MP",value:"2"},{label:"4 MP",value:"4"},{label:"5 MP",value:"5"},{label:"8 MP (4K)",value:"8"}
 ]));
 area.append(makeNumber("Kamera adedi","bCount",4,1,32));
 const refreshCompatibility=()=>{
  const analog=$("bSystem").value==="Analog HD / DVR";
  const cam=$("bCamera");const oldCam=cam.value;
  const cameraOptions=analog?[
   ["Analog HD Dome","Dome"],["Analog HD Bullet","Bullet"],["Analog HD PTZ","PTZ"]
  ]:[
   ["IP Dome","Dome"],["IP Bullet","Bullet"],["IP PTZ","PTZ"],["Wi-Fi IP kamera","Wi-Fi"],["4G / Solar IP kamera","4G / Solar"]
  ];
  cam.replaceChildren(...cameraOptions.map(x=>new Option(x[0],x[1])));
  if(cameraOptions.some(x=>x[1]===oldCam))cam.value=oldCam;
  const st=$("bStorage"),oldStorage=st.value;
  const storageOptions=analog?[
   ["DVR / XVR merkezi kayıt","DVR / XVR merkezi kayıt"]
  ]:[
   ["NVR merkezi kayıt","NVR merkezi kayıt"],
   ["Kamera içi microSD yerel kayıt (uyumlu modeller)","microSD kartlı yerel kayıt"],
   ["microSD + NVR çift kayıt","microSD + NVR çift kayıt"],
   ["Kayıt cihazı olmadan canlı izleme","kayıt cihazı olmadan canlı izleme"]
  ];
  st.replaceChildren(...storageOptions.map(x=>new Option(x[0],x[1])));
  if(storageOptions.some(x=>x[1]===oldStorage))st.value=oldStorage;
  $("bSdField").hidden=analog||!st.value.includes("microSD");
  const diskControls=$("centralDiskControls");
  if(diskControls)diskControls.hidden=!(st.value.includes("NVR merkezi")||st.value.includes("DVR / XVR"));
 };
 refreshCompatibility();
 $("bSystem").addEventListener("change",()=>{refreshCompatibility();updateBuilder()});
 $("bCamera").addEventListener("change",updateBuilder);
 $("bStorage").addEventListener("change",()=>{refreshCompatibility();updateBuilder()});
 if(type==="install"){
  const diskControls=document.createElement("div");diskControls.id="centralDiskControls";diskControls.style.gridColumn="1/-1";area.append(diskControls);
  const diskTitle=document.createElement("h3");diskTitle.textContent="Merkezi kayıt cihazı ve hard disk";diskTitle.style.marginTop="20px";diskControls.append(diskTitle);
  const diskInfo=document.createElement("p");diskInfo.className="muted small";diskInfo.textContent="Bu alan yalnızca NVR veya DVR/XVR merkezi kayıt seçildiğinde kullanılır.";diskControls.append(diskInfo);
  const diskLabel=document.createElement("label");diskLabel.textContent="Hard disk kapasitesi";const diskSelect=document.createElement("select");diskSelect.id="bDisk";diskSizes.forEach(x=>diskSelect.add(new Option(x+" TB",x)));diskLabel.append(diskSelect);diskControls.append(diskLabel);
  const diskGoal=document.createElement("label");diskGoal.textContent="Hedef kayıt süresi";const goal=document.createElement("select");goal.id="bGoal";[15,30,45,60,90].forEach(x=>goal.add(new Option(x+" gün",x)));goal.value="30";diskGoal.append(goal);diskControls.append(diskGoal);
  const diskOptions=document.createElement("div");diskOptions.id="diskOptions";diskOptions.className="disk-options-grid";diskControls.append(diskOptions);
 }
}else if(type==="network"){
 area.append(makeField("Ürün türü","bNetwork",[
  {label:"NVR kayıt cihazı",value:"NVR kayıt cihazı"},{label:"DVR / XVR kayıt cihazı",value:"DVR / XVR kayıt cihazı"},{label:"Güvenlik hard diski",value:"Güvenlik hard diski"},{label:"PoE Switch",value:"PoE Switch"},{label:"Router / Modem",value:"Router / Modem"}
 ]));
 area.append(makeField("Marka","bBrand",[
  {label:"Marka fark etmez",value:"Marka fark etmez"},{label:"Hikvision",value:"Hikvision"},{label:"Dahua",value:"Dahua"},{label:"HiLook",value:"HiLook"},{label:"TP-Link",value:"TP-Link"},{label:"Uniview",value:"Uniview"}
 ]));area.append(makeNumber("Adet","bCount",1,1,99));
}else{
 area.append(makeField("Ürün türü","bOther",[
  {label:"Hırsız alarm sistemi",value:"Hırsız alarm sistemi"},{label:"Görüntülü diafon",value:"Görüntülü diafon"},{label:"Geçiş kontrol sistemi",value:"Geçiş kontrol sistemi"},{label:"Kartlı / şifreli geçiş",value:"Kartlı / şifreli geçiş"}
 ]));
 area.append(makeField("Marka tercihi","bBrand",[{label:"Marka fark etmez",value:"Marka fark etmez"},{label:"Hikvision",value:"Hikvision"},{label:"Dahua",value:"Dahua"},{label:"Diğer",value:"Diğer"}]));area.append(makeNumber("Adet","bCount",1,1,99));
}
area.querySelectorAll("input,select").forEach(el=>{el.addEventListener("input",updateBuilder);el.addEventListener("change",updateBuilder)});
if(type==="install"){$("bDisk").value=String(diskSelection);const st=$("bStorage").value;$("centralDiskControls").hidden=!(st.includes("NVR merkezi")||st.includes("DVR / XVR"));}
updateBuilder();
}

function recordingEstimate(count,resolution,disk){
/* Ortalama H.265 bitrate varsayımları:
   2 MP: 2 Mbps, 4 MP: 4 Mbps,
   5 MP: 5 Mbps, 8 MP: 8 Mbps.
   1 Mbps yaklaşık 10.8 GB/gün.
*/
const bitrate=Number(resolution);
const daily=count*bitrate*10.8;
const usable=disk*950;
return usable/daily;
}
function diskRecommendation(count,resolution,goal){
return diskSizes.find(d=>recordingEstimate(count,resolution,d)>=goal)||null;
}
function updateBuilder(){
const type=selectedType;
const summary=$("summary");
const result=$("diskResult");
const notice=$("builderNotice");
result.textContent="";
notice.textContent="Seçimlerinizi tamamlayıp listenize ekleyebilirsiniz.";
let text="";
if(type==="install"||type==="camera"){
const count=Math.min(32,Math.max(1,+$("bCount").value||1));
const system=$("bSystem").value;
const camera=$("bCamera").value;
const brand=$("bBrand").value;
const resolution=$("bResolution").value;
const storage=$("bStorage")?$("bStorage").value:"NVR merkezi kayıt";
const sd=$("bSdSize")?$("bSdSize").value:"";
const analog=system==="Analog HD / DVR";
const compatibleRecorder=analog?"DVR / XVR":"NVR";
text=count+" adet "+resolution+" MP "+brand+" "+(analog?"Analog HD ":"IP ")+camera+" kamera, "+system+" altyapısı; kayıt: "+storage+(storage.includes("microSD")?" (kamera başına "+sd+")":"");
if(type==="install"){
const recorder=compatibleRecorder;
const goal=+$("bGoal").value;
const centralRecording=storage.includes("NVR merkezi")||storage.includes("DVR / XVR");
const required=centralRecording?diskRecommendation(count,+resolution,goal):null;
const disk=+$("bDisk").value;
const days=recordingEstimate(count,+resolution,disk);
text="Kurulumlu sistem: "+text+(centralRecording?", uyumlu "+recorder+", "+disk+" TB hard disk":", merkezi kayıt cihazı / hard disk seçilmedi")+". Montaj dahil teklif.";
if(centralRecording){
const rec=document.createElement("div");
rec.className="notice";
rec.textContent=goal+" gün hedefi için önerilen disk: "+(required?required+" TB":"Birden fazla disk veya daha yüksek kapasiteli çözüm")+".";
result.append(rec);
const actual=document.createElement("p");
actual.textContent="Seçilen "+disk+" TB disk ile yaklaşık "+Math.floor(days)+" gün kayıt.";
result.append(actual);
if(days<goal){
const warn=document.createElement("div");
warn.className="warning";
warn.textContent="Seçtiğiniz disk "+goal+" günlük kayıt hedefini karşılamıyor. En az "+(required?required+" TB":"daha yüksek kapasiteli disk sistemi")+" öneriyoruz.";
result.append(warn);
}else{
const ok=document.createElement("div");
ok.className="notice";
ok.textContent="Seçtiğiniz disk hedeflenen kayıt süresini karşılıyor.";
result.append(ok);
}
const options=$("diskOptions");
options.textContent="";
diskSizes.forEach((d,i)=>{
if(Math.abs(i-diskSizes.indexOf(disk))>1&&d!==required)return;
const days=Math.floor(recordingEstimate(count,+resolution,d));
const item=document.createElement("div");
item.className="disk-option"+(d===required?" recommended":"")+(d===disk?" selected":"");
const title=document.createElement("strong");
title.textContent=d+" TB hard disk";
const val=document.createElement("div");
val.className="days";
val.textContent=days+" gün";
const btn=document.createElement("button");
btn.type="button";btn.textContent=d===disk?"✓ Seçildi":"Bu kapasiteyi seç";
btn.setAttribute("aria-pressed",String(d===disk));
btn.onclick=()=>{$("bDisk").value=String(d);updateBuilder()};
item.append(title,val,btn);
options.append(item);
});
}else{result.textContent="Seçilen kayıt yöntemi kameranın kendi microSD kartını kullanır. Her kamera için kart yuvası bulunan IP model ve uygun endurance microSD kart seçilmelidir; DVR/NVR hard diski bu seçime dahil değildir.";}
}else{
text="Sadece ürün: "+text+". Montaj dahil değil.";
}
}else if(type==="network"){
text=$("bBrand").value+" "+$("bNetwork").value+" · "+$("bCount").value+" adet";
}else{
text=$("bBrand").value+" "+$("bOther").value+" · "+$("bCount").value+" adet";
}
summary.textContent=text;
document.querySelector(".summary-panel h3").textContent="Seçtiğiniz sistem";
}
function setStep(n){document.querySelectorAll(".set-flow-step").forEach((e,i)=>e.classList.toggle("active",i===n))}
$("builder").addEventListener("change",()=>setStep(1));
$("categoryGrid").querySelectorAll("button").forEach(btn=>{
btn.onclick=()=>{
selectedType=btn.dataset.type;
setStep(1);
$("categoryGrid").querySelectorAll("button").forEach(b=>b.classList.toggle("active",b===btn));
setBuilder();
};
});

$("addSet").onclick=()=>{
const text=$("summary").textContent;
if(!text)return;
addCart(text);
setStep(2);
$("builderNotice").textContent="Seçiminiz teklif listenize eklendi.";
};
setBuilder();

