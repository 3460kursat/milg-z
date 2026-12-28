"use strict";
/* ÜRÜN KATALOĞU
   price: null ise fiyat bilgisi girilmemiş demektir.
   Gerçek satış fiyatlarını buradan düzenleyebilirsiniz.
*/
const products=[
{
id:"hik-ip-bullet",brand:"Hikvision",category:"camera",
name:"4 MP Smart Hybrid Light Bullet IP Kamera",model:"DS-2CD1043G2-LIU · 2.8 / 4 mm",
spec:"2560×1440, 1/3” CMOS, H.265+, dahili mikrofon, insan/araç algılama, IP67, IR + beyaz ışık 30 m. Uygun opsiyonel varyantlarda 512 GB microSD.",
image:"",
price:null
},

{
id:"hik-dome-4mp",brand:"Hikvision",category:"camera",
name:"4 MP Smart Hybrid Light Dome IP Kamera",model:"DS-2CD1143G2-LIU · 2.8 / 4 mm",
spec:"2560×1440, 1/3” CMOS, H.265+, mikrofon, insan/araç algılama, IP67 + IK08, IR/beyaz ışık 30 m. Opsiyonel SD yuvalı varyantlarda 512 GB'a kadar.",
image:"",price:null
},
{
id:"hik-wifi-4mp",brand:"Hikvision",category:"camera",
name:"4 MP Wi-Fi Dış Ortam Kamera",model:"DS-2CV2041G2-IDW",
spec:"4 MP, 2.4 GHz 802.11 b/g/n Wi-Fi, çift anten, IP66, IR 30 m, çift yönlü ses, RJ45, microSD/microSDXC 512 GB'a kadar.",
image:"",price:null
},

{
id:"hik-color",brand:"Hikvision",category:"camera",
name:"ColorVu Kamera",model:"ColorVu serisi",
spec:"Uygun modellerde düşük ışıkta renkli görüntü ve akıllı gece görüşü.",
price:null
},
{
id:"hik-ptz",brand:"Hikvision",category:"camera",
name:"PTZ Kamera",model:"PTZ serisi",
spec:"Pan, tilt ve zoom. Geniş alanları hareketli olarak izleme.",
price:null
},
{
id:"dahua-dome",brand:"Dahua",category:"camera",
name:"IP Dome Kamera",model:"2 MP / 4 MP / 8 MP",
spec:"PoE, gece görüşü ve H.265 destekli farklı model seçenekleri.",
price:null
},
{
id:"dahua-bullet",brand:"Dahua",category:"camera",
name:"IP Bullet Kamera",model:"2 MP / 4 MP / 8 MP",
spec:"Dış ortam gövdesi, IR gece görüşü ve farklı lens seçenekleri.",
price:null
},
{
id:"dahua-full",brand:"Dahua",category:"camera",
name:"Full Color Kamera",model:"Full Color serisi",
spec:"Düşük ışıkta renkli görüntü sunan modeller.",
price:null
},
{
id:"hilook-dome",brand:"HiLook",category:"camera",
name:"IP Dome Kamera",model:"2 MP / 4 MP",
spec:"Ekonomik IP kamera çözümü, PoE destekli modeller.",
price:null
},
{
id:"hilook-bullet",brand:"HiLook",category:"camera",
name:"IP Bullet Kamera",model:"2 MP / 4 MP",
spec:"Dış ortam kullanımı, IR gece görüşü ve ağ bağlantısı.",
price:null
},
{
id:"reolink-wifi",brand:"Reolink",category:"camera",
name:"Wi-Fi Kamera",model:"Wi-Fi serisi",
spec:"Kablosuz ağ üzerinden bağlantı, uygulama ile uzaktan izleme.",
price:null
},
{
id:"reolink-solar",brand:"Reolink",category:"camera",
name:"Solar / 4G Kamera",model:"Solar serisi",
spec:"Altyapı olmayan alanlar için uygun model seçenekleri.",
price:null
},
{
id:"hik-nvr",brand:"Hikvision",category:"recorder",
name:"8 Kanal 4K PoE NVR",model:"DS-7608NI-K2/8P",
spec:"8 IP kanal, 8 PoE port, 80 Mbps giriş, H.265+/H.265/H.264+/H.264, HDMI 4K, 2 SATA yuvası (disk başına 16 TB'a kadar).",
image:"",
price:null
},
{
id:"dahua-nvr",brand:"Dahua",category:"recorder",
name:"NVR Kayıt Cihazı",model:"4 / 8 / 16 / 32 kanal",
spec:"IP kamera desteği, uzaktan izleme ve ağ üzerinden kayıt.",
price:null
},
{
id:"hik-dvr",brand:"Hikvision",category:"recorder",
name:"4 Kanal PoE 4K NVR",model:"DS-7604NI-K1/4P",
spec:"4 IP kanal, 4 PoE port, 40 Mbps giriş, H.265+/H.265/H.264+/H.264, HDMI 4K, 1 SATA yuvası, disk başına 8 TB'a kadar.",
image:"",
price:null
},
{
id:"dahua-dvr",brand:"Dahua",category:"recorder",
name:"XVR / DVR Kayıt Cihazı",model:"4 / 8 / 16 kanal",
spec:"Uyumlu analog HD kamera formatlarını destekleyen kayıt cihazları.",
price:null
},
{
id:"hilook-nvr",brand:"HiLook",category:"recorder",
name:"NVR Kayıt Cihazı",model:"4 / 8 kanal",
spec:"IP kamera sistemleri için ekonomik kayıt çözümü.",
price:null
},
{
id:"wd-purple",brand:"Western Digital",category:"disk",
name:"WD Purple 4 TB Gözetim Diski",model:"WD43PURZ · 3.5” SATA",
spec:"4 TB, SATA 6 Gb/s, CMR, 5400 RPM, 256 MB önbellek, 175 MB/s'e kadar aktarım, 180 TB/yıl iş yükü, 3 yıl sınırlı garanti.",
image:"",
price:null
},
{
id:"seagate-skyhawk",brand:"Seagate",category:"disk",
name:"Seagate SkyHawk Gözetim Diski",model:"1 / 2 / 4 / 6 / 8 TB serisi",
spec:"7/24 DVR/NVR video kaydı için tasarlanmış SkyHawk gözetim diski. Görsel ürün ailesini temsil eder; kapasiteye göre etiket ve model değişebilir.",
image:"",price:null
},
{
id:"hikvision-microsd",brand:"Hikvision",category:"disk",
name:"Güvenlik Kamerası microSD Kartı",model:"HS-TF-L2 · 32 / 64 / 128 / 256 GB",
spec:"Video gözetim için microSD kart serisi. Kapasite ve hız sınıfı kart modeline göre değişir; sürekli yoğun kayıt için endurance sınıfı kart ve kamera uyumluluğu kontrol edilmelidir.",
price:null
},
{
id:"hiksemi-guard-microsd",brand:"HIKSEMI",category:"disk",
name:"GUARD Gözetim microSD Kartı",model:"HS-TF-L2 · 32 GB – 1 TB varyantlar",
spec:"Video gözetim için tasarlanmış microSD serisi; üretici 24/7 sürekli kayıt kullanımını belirtir. Kapasite, yazma hızı ve kamera uyumluluğu seçilen varyanta göre doğrulanmalıdır.",
price:null
},
{
id:"tplink-poe",brand:"TP-Link",category:"network",
name:"PoE Switch",model:"4 / 8 / 16 port",
spec:"IP kameralara ağ bağlantısı ve uygun modellerde PoE güç aktarımı.",
price:null
},
{
id:"uniview-switch",brand:"Uniview",category:"network",
name:"PoE Switch",model:"4 / 8 / 16 port",
spec:"Kamera ağları için PoE switch çözümleri.",
price:null
},
{
id:"network-router",brand:"Diğer",category:"network",
name:"Router / Modem",model:"Çeşitli modeller",
spec:"Uzaktan erişim ve kamera ağı için bağlantı ekipmanları.",
price:null
},
{
id:"cable",brand:"Diğer",category:"accessory",
name:"Güvenlik Kamera Kablosu",model:"CAT6 / Koaksiyel",
spec:"IP ve analog sistemler için kablo seçenekleri.",
price:null
},
{
id:"connector",brand:"Diğer",category:"accessory",
name:"Konnektör ve Bağlantı",model:"RJ45 / BNC / DC",
spec:"Kamera ve kayıt sistemi bağlantı aksesuarları.",
price:null
},
{
id:"box",brand:"Diğer",category:"accessory",
name:"Buat ve Kamera Ayağı",model:"İç / dış mekân",
spec:"Kablo koruma ve montaj aksesuarları.",
price:null
},
{
id:"alarm",brand:"Diğer",category:"alarm",
name:"Hırsız Alarm Sistemi",model:"Kablolu / Kablosuz",
spec:"Alarm paneli, sensör, siren ve kumanda seçenekleri.",
price:null
},
{
id:"intercom",brand:"Diğer",category:"alarm",
name:"Görüntülü Diafon",model:"Apartman / Villa",
spec:"Görüntülü konuşma ve kapı kontrol sistemleri.",
price:null
},
{
id:"access",brand:"Diğer",category:"alarm",
name:"Geçiş Kontrol Sistemi",model:"Kartlı / Şifreli",
spec:"Kapı geçiş kontrolü ve kullanıcı yetkilendirme.",
price:null
}
];

