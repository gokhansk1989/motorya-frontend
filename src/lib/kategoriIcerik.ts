/**
 * Ana kategori sayfalarının altındaki rehber metni ve SSS.
 *
 * Kategori sayfalarında ~300 kelime vardı, çoğu ilan kartı ve menü metni;
 * Google sayfayı ince bulup 2. sayfada (ortalama konum ~12) tutuyordu.
 * Metin alıcının gerçekten sorduğu şeyleri cevaplıyor ve SSS, FAQPage
 * yapılandırılmış verisi olarak da basılıyor.
 *
 * Kural: rakam ve iddia yalnızca genel kabul görmüş bilgiler (ECE 22.06,
 * EN 17092, EN 13634, EN 13594). "Binlerce ilan" gibi envantere bağlı
 * iddia yazma; envanter küçük ve metin statik.
 */
export interface KategoriIcerik {
  baslik: string;
  paragraflar: string[];
  sss: { soru: string; cevap: string }[];
}

export const KATEGORI_ICERIK: Record<string, KategoriIcerik> = {
  kask: {
    baslik: 'İkinci el kask alırken nelere dikkat etmeli?',
    paragraflar: [
      'Kask, ikinci el alınırken en çok dikkat isteyen ekipmandır; çünkü koruma gücü dışarıdan görünmez. Kabuğun içindeki EPS köpük, tek bir sert darbede ezilip görevini yapar ve dışarıdan bakınca sağlam görünen bir kask artık koruma sağlamayabilir. Bu yüzden satıcıya kaskın düşüp düşmediğini, kaza geçirip geçirmediğini açıkça sor.',
      'Etiketteki homologasyona bak: Türkiye ve Avrupa’da geçerli güncel standart ECE 22.06’dır, bir önceki ECE 22.05 de hâlâ yaygındır. Üretim tarihini çenelik kayışının altındaki ya da iç astar altındaki etiketten kontrol et; üreticilerin çoğu kaskı 5–7 yıl içinde yenilemeyi önerir.',
      'Beden en önemli konudur. Kask yeni taktığında yanaklarını hafifçe sıkmalı, başını sağa sola çevirdiğinde kask başınla birlikte dönmelidir. Mümkünse satıcıyla buluşup denemeden alma. İç astarın çıkarılıp yıkanabilir olması ve vizörün çiziksiz olması da fiyatı doğrudan etkiler.',
    ],
    sss: [
      { soru: 'İkinci el kask almak güvenli mi?', cevap: 'Kaza geçirmemiş, düşmemiş, homologasyonlu ve üretim tarihi makul bir kask güvenle kullanılabilir. Darbe geçmişini bilmediğin kaskları almaman önerilir.' },
      { soru: 'Kaskın ömrü kaç yıldır?', cevap: 'Üreticilerin çoğu, kullanım yoğunluğuna bağlı olarak üretimden itibaren 5–7 yıl içinde kaskın değiştirilmesini önerir. Tarih, kaskın içindeki etikette yazar.' },
      { soru: 'ECE 22.05 ile ECE 22.06 arasındaki fark nedir?', cevap: 'ECE 22.06 daha yeni standarttır; farklı hızlarda ve noktalarda darbe testi ile dönme (rotasyonel) darbe testleri ekler. 22.05 kasklar hâlâ kullanılabilir, ancak yeni üretimler 22.06 ile gelir.' },
      { soru: 'Kask bedenimi nasıl bilirim?', cevap: 'Kaşlarının hemen üstünden başının çevresini mezura ile ölç; çıkan santim değeri markanın beden tablosuna göre bedene karşılık gelir. Markalar arasında kalıp farkı olduğu için denemek her zaman en doğrusudur.' },
    ],
  },
  mont: {
    baslik: 'İkinci el motosiklet montu seçme rehberi',
    paragraflar: [
      'Motosiklet montu, sıradan bir ceketten farklı olarak sürtünmeye dayanıklı dış kumaş ve omuz, dirsek, sırt gibi noktalarda koruyucu (protektör) taşır. İkinci el bakarken önce montun hangi mevsime göre tasarlandığını belirle: yazlık (file/mesh), üç mevsim ve kışlık (su geçirmez membranlı) montlar farklı ihtiyaçlara hitap eder.',
      'Etikette EN 17092 sınıfına bak (AAA, AA, A gibi); bu, montun bütün olarak koruma seviyesini gösterir. Koruyucular için EN 1621 etiketi aranır; Level 2 koruyucular Level 1’e göre daha fazla darbe emer. Sırt koruyucusu çoğu montta ayrı satılır, ilanda var olup olmadığını sor.',
      'Kontrol edilecekler: fermuarların sorunsuz çalışması, dikiş ve kumaşta sürtünme izi olup olmadığı, su geçirmez montlarda iç membranın sağlamlığı. Beden seçerken sürüş pozisyonunda kolların kısa kalmamasına ve koruyucuların dirsek ile omuzun tam üstüne oturmasına dikkat et.',
    ],
    sss: [
      { soru: 'Yazlık mı, üç mevsim mi, kışlık mont mu almalıyım?', cevap: 'Türkiye’nin çoğu bölgesinde çıkarılabilir iç astarlı üç mevsim mont en esnek seçenektir. Sıcak bölgelerde yaz için ayrıca file mont, kışın da sürüyorsan membranlı kışlık mont önerilir.' },
      { soru: 'Mont koruyucuları ikinci elde değiştirilebilir mi?', cevap: 'Evet. Çoğu montta koruyucular cepler içindedir ve aynı markanın ya da uyumlu ölçüdeki Level 2 koruyucularla değiştirilebilir.' },
      { soru: 'EN 17092 AA ve A sınıfı ne demek?', cevap: 'EN 17092 motosiklet giysilerinin koruma seviyesini gösterir. AAA en yüksek, AA orta, A daha temel korumadır. Şehir içi kullanım için AA iyi bir dengedir.' },
      { soru: 'Deri mont mu tekstil mont mu?', cevap: 'Deri sürtünmeye daha dayanıklıdır ve pistte tercih edilir. Tekstil montlar havalandırma, su geçirmezlik ve dört mevsim kullanım açısından daha pratiktir.' },
    ],
  },
  eldiven: {
    baslik: 'İkinci el motosiklet eldiveni alırken',
    paragraflar: [
      'Bir düşüşte ellerin ilk refleksle yere uzanır; bu yüzden eldiven kısa sürüşlerde bile vazgeçilmezdir. Yazlık eldivenler havalandırmayı, kışlık eldivenler ısı yalıtımını ve su geçirmezliği öne çıkarır. Üç mevsim eldivenler ikisinin arasında yer alır.',
      'Koruma için avuç içi ve parmak eklemlerine bak. Avuç içinde ek deri ya da kaydırıcı (slider), eklemlerde sert koruyucu olan eldivenler daha güvenlidir. Etiketteki EN 13594 standardı eldivenin motosiklet için test edildiğini gösterir.',
      'İkinci el eldivende dikişlerin, özellikle parmak aralarının sağlam olduğuna, cırt bantların iyi tuttuğuna ve avuç içinde aşınma ya da delik olmadığına dikkat et. Eldiven parmak uçlarında boşluk bırakmamalı ama gidonu tutarken de sıkmamalıdır.',
    ],
    sss: [
      { soru: 'Yazlık eldiven kışın kullanılır mı?', cevap: 'Soğukta parmaklar hızla uyuşur ve fren/debriyaj tepkisi yavaşlar. 10°C’nin altında kışlık ya da en azından üç mevsim eldiven önerilir.' },
      { soru: 'Eldiven bedeni nasıl seçilir?', cevap: 'Elinin en geniş yerinden (başparmak hariç avuç çevresi) ölç ve markanın tablosuna bak. Deri eldivenler kullandıkça bir miktar genişler.' },
      { soru: 'Dokunmatik ekran uyumlu eldiven gerekir mi?', cevap: 'Navigasyon için telefon kullanıyorsan işaret parmağı ve başparmağı dokunmatik uyumlu eldiven pratiklik sağlar.' },
    ],
  },
  pantolon: {
    baslik: 'Motosiklet pantolonu: kot, tekstil ya da deri?',
    paragraflar: [
      'Motosiklet pantolonu, düşüşte kalça ve dizleri koruyan, sürtünmeye dayanıklı kumaştan yapılmış pantolondur. Kevlar ya da aramid takviyeli motosiklet kotları günlük görünümü korur; tekstil pantolonlar su geçirmezlik ve havalandırma sunar; deri pantolonlar en yüksek sürtünme direncini verir.',
      'Diz ve kalça koruyucularının varlığını kontrol et; çoğu pantolonda koruyucu cebi bulunur ama koruyucu ayrı satılabilir. Etikette EN 17092 sınıfına bak. Montla birleştirmek istiyorsan bel fermuarının montunla uyumlu olup olmadığını sor.',
      'İkinci elde kumaşta, özellikle diz ve kalçada sürtünme izi olup olmadığına, dikişlerin ve fermuarların sağlamlığına dikkat et. Sürüş pozisyonunda paçaların yukarı kaçmaması ve diz koruyucunun dizin tam üstünde kalması gerekir.',
    ],
    sss: [
      { soru: 'Motosiklet kotu normal kottan farklı mı?', cevap: 'Evet. Motosiklet kotları aramid ya da yüksek dayanımlı lif takviyesi ve diz/kalça koruyucu cepleri içerir; normal kot sürtünmede saniyeler içinde yırtılır.' },
      { soru: 'Pantolonda koruyucu şart mı?', cevap: 'Diz koruyucusu en önemlisidir; düşüşlerde diz sık darbe alır. Kalça koruyucusu da önerilir.' },
      { soru: 'Mont ve pantolon aynı marka mı olmalı?', cevap: 'Şart değil, ama bel fermuarıyla birleşen takımlar düşüşte montun yukarı sıyrılmasını önler. Aynı markada bu uyum garantidir.' },
    ],
  },
  'bot-cizme': {
    baslik: 'İkinci el motosiklet botu ve çizmesi seçerken',
    paragraflar: [
      'Motosiklet botları ayak bileğini burkulmaya, ayağı ezilmeye ve sürtünmeye karşı korur. Şehir içi kullanım için bilek boyu kısa botlar pratiktir; touring ve uzun yol için su geçirmez, yarım ya da tam boy botlar; pist için sert koruyuculu yarış çizmeleri tercih edilir.',
      'Etikette EN 13634 standardına bak; bu, botun motosiklet için darbe, kesilme ve sürtünme testlerinden geçtiğini gösterir. Ayak bileğinde iki yanda sert koruyucu, burun ve topukta takviye ve vites pedalı bölgesinde koruma pedi olup olmadığını kontrol et.',
      'İkinci el botta tabanın aşınma durumu, su geçirmez modellerde iç membranın sağlamlığı ve fermuar/toka sistemlerinin çalışması önemlidir. Bot yeni taktığında topuk kalkmamalı, parmaklar ucu zorlamamalıdır.',
    ],
    sss: [
      { soru: 'Normal bot motosiklette kullanılır mı?', cevap: 'Kullanılabilir ama motosiklet botlarındaki bilek koruması, burun takviyesi ve vites pedi normal botlarda yoktur; düşüşte bilek burkulması riski artar.' },
      { soru: 'Gore-Tex bot gerekli mi?', cevap: 'Yağmurlu havada ya da kışın sürüyorsan Gore-Tex gibi nefes alan su geçirmez membranlı botlar ayağı kuru tutar. Sadece yaz şehir içi için şart değildir.' },
      { soru: 'Bot bedeni günlük ayakkabı bedeniyle aynı mı?', cevap: 'Genelde aynıdır, ancak kalın çorapla giyeceksen ve markanın kalıbı darsa yarım beden büyük alınabilir. Denemek en doğrusudur.' },
    ],
  },
};
