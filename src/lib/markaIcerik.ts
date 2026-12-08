/**
 * Kategori × marka sayfaları için ikinci el alım rehberleri.
 * Anahtar: "kategori-slug/marka-slug". Anahtarı olmayan sayfa metinsiz
 * çalışmaya devam eder.
 *
 * Model, beden, uyumluluk ve mevcut kondisyon birlikte değerlendirilir.
 * Etiket ve belgeler tek başına orijinallik veya kondisyon garantisi sayılmaz.
 * İçerikler marka ortaklığı veya platform güvencesi ifade etmez; marka
 * hakkında doğrulanamayan olgu (yıl, ülke, teknoloji adı) yazılmaz.
 */
export interface MarkaIcerik {
  giris: string[];
  sss: { soru: string; cevap: string }[];
}

export const MARKA_ICERIK: Record<string, MarkaIcerik> = {
  'kask/ls2': {
    giris: [
      'İkinci el LS2 kaskta önce etiketteki tam model adını, bedeni ve homologasyon bilgisini kontrol et. Başka bir kaskta kullandığın bedenle yetinmeden ilgili modelin beden tablosuna bak ve mümkünse dene. Darbe ve kullanım geçmişini öğren; dış kabuğun temiz görünmesi iç yapının durumunu kanıtlamaz.',
      'Satıcıdan kayış, kilit, iç astar, vizör ve kabuğun farklı açılardan fotoğraflarını iste. İlan verirken kullanım ve saklama geçmişini, bilinen darbeleri ve değiştirilen parçaları açıkça belirt.',
    ],
    sss: [
      { soru: 'İkinci el LS2 kask fiyatı neye göre belirlenir?', cevap: 'Tam model, kondisyon, kullanım geçmişi ve dahil olan vizör veya diğer aksesuarlar fiyatı etkiler. Beden ve mevcut parçaların durumu da karşılaştırmaya katılır; belirsiz darbe geçmişini uygun fiyat gerekçesiyle göz ardı etme.' },
      { soru: 'LS2 kask bedenini nasıl seçmeliyim?', cevap: 'Baş çevreni üreticinin tarif ettiği şekilde ölç ve ilgili modelin beden tablosuyla karşılaştır. Kalıp başka markalarda kullandığın kasktan farklı olabilir; deneme sırasında oturuşu ve kayış ayarını kontrol et.' },
      { soru: 'LS2 kaskın modelini ve orijinalliğini nasıl araştırabilirim?', cevap: 'Ürün etiketini, model kodunu ve homologasyon bilgilerini üreticinin resmi açıklamalarıyla karşılaştır. Varsa satın alma belgesini iste; tutarsızlık gördüğünde üreticiye danış, etiket fotoğrafını kesin orijinallik kanıtı sayma.' },
    ],
  },

  'kask/mt-helmets': {
    giris: [
      'MT Helmets kask ilanında dış görünümden önce ürünün tam modelini ve geçmişini netleştir. Etiketteki beden ve homologasyon bilgilerini incele, farklı markalardaki beden deneyimini ilgili modelin tablosuyla yeniden değerlendir. Kaza, darbe veya iç parça değişimi yaşanıp yaşanmadığını sor.',
      'İç pedlerin, kayış bağlantılarının ve vizör mekanizmasının yakın çekimlerini iste. Kaskını satarken aşınmaları, mevcut belgeleri ve ürünle birlikte verdiğin parçaları açıklamaya ekle; fotoğrafların görünmeyen iç hasarı dışlayamayacağını dikkate al.',
    ],
    sss: [
      { soru: 'İkinci el MT Helmets kask fiyatı neye göre belirlenir?', cevap: 'Model, kullanım ve saklama geçmişi, iç pedlerin durumu ve dahil olan parçalar fiyat değerlendirmesinde önemlidir. Benzer ilanları karşılaştırırken vizör ve mekanizma kusurlarını da hesaba kat.' },
      { soru: 'Kullandığım kaskın bedeni MT Helmets için de geçerli olur mu?', cevap: 'Aynı beden işareti aynı oturuş anlamına gelmeyebilir. İlgili modelin resmi beden tablosunu kullan ve mümkünse deneyerek iç pedlerin başına oturuşunu kontrol et.' },
      { soru: 'MT Helmets ilanındaki ürün bilgilerini nasıl doğrularım?', cevap: 'Etiketteki model ve homologasyon bilgilerini ilan açıklamasıyla, ardından üreticinin resmi ürün bilgileriyle karşılaştır. Belge veya fotoğraflarda uyuşmazlık varsa açıklama iste; orijinallik konusunda şüphe sürüyorsa üreticiye başvur.' },
    ],
  },

  'kask/scorpion': {
    giris: [
      'İkinci el Scorpion kaskta kayışın, kilidin ve vizör mekanizmasının durumunu model bilgisiyle birlikte değerlendir. Tam model, beden ve homologasyon etiketini kontrol ederek markalar arasında değişebilen kalıbı ilgili beden tablosundan incele. Darbe geçmişi belirsiz ürünlerde yalnızca yüzey fotoğraflarına dayanarak karar verme.',
      'Satıcıya iç astar ve vizör gibi parçaların değiştirilip değiştirilmediğini, değiştiyse hangi parçaların kullanıldığını sor. İlan hazırlarken kabuğu, iç kısmı ve etiketleri göster; bilinen hasarları ve dahil olan aksesuarları ayrı ayrı belirt.',
    ],
    sss: [
      { soru: 'İkinci el Scorpion kask fiyatı neye göre belirlenir?', cevap: 'Model, kondisyon, değiştirilen parçalar ve kullanım geçmişi fiyatı etkiler. Vizör, iç astar ve bağlantı mekanizmalarının durumu ile dahil olan aksesuarları benzer ürünlerle birlikte değerlendir.' },
      { soru: 'Scorpion kaskı denerken nelere bakmalıyım?', cevap: 'Önce ilgili modelin beden tablosuna göre seçim yap, ardından üreticinin oturuş kontrolünü uygula. Başka bir markada rahat ettiğin beden burada farklı hissedebilir; kullanılmış pedlerin gevşemiş olabileceğini de dikkate al.' },
      { soru: 'Scorpion kaskın doğru model olduğunu nasıl kontrol ederim?', cevap: 'İç etiketteki bilgileri, ürün kodunu ve görünen donanımı üreticinin resmi kaynaklarıyla eşleştir. Varsa satın alma belgesiyle karşılaştır; yalnızca logo veya dış tasarıma bakarak orijinallik kararı verme.' },
    ],
  },

  'mont/alpinestars': {
    giris: [
      'Alpinestars montta etiketteki tam model ve bedeni kontrol ederken hangi koruyucuların dahil olduğunu da öğren. İlgili beden tablosunu kullan; başka bir markadaki bedenin aynı oturuşu sağlamayabilir. Omuz, dirsek ve sırt bölgelerini sürtünme izleri açısından incele.',
      'Satıcıdan koruyucuların, astarların ve fermuarların fotoğraflarını iste. Montunu ilan ederken eksik parçaları, varsa onarımları ve sürüş sırasında kullanılan çıkarılabilir katmanları açıkça belirt.',
    ],
    sss: [
      { soru: 'İkinci el Alpinestars mont fiyatı neye göre belirlenir?', cevap: 'Model, kondisyon, belirtilen koruma sınıfı ve dahil olan koruyucular fiyatı etkiler. Astarların durumu, beden ve mevsim özelliklerini de benzer ilanlarla karşılaştır.' },
      { soru: 'Alpinestars mont bedenini nasıl değerlendirmeliyim?', cevap: 'Modelin resmi beden tablosunu kullan ve mümkünse montu sürüş pozisyonunda dene. Kolların hareketini ve koruyucuların konumunu kontrol et; farklı markalardaki bedenini otomatik olarak esas alma.' },
      { soru: 'Alpinestars montun modelini ve orijinalliğini nasıl araştırırım?', cevap: 'Model kodu, beden ve bakım etiketlerini üreticinin resmi bilgileriyle karşılaştır. Varsa satın alma belgesini incele ve tutarsızlıkları üreticiye sor; etiketler mevcut kondisyonu veya orijinalliği kesin olarak doğrulamaz.' },
    ],
  },

  'mont/clover': {
    giris: [
      'İkinci el Clover montta çıkarılabilir astarların ve bunları sabitleyen bağlantıların durumuna bak. Etiketten tam modeli öğren, beden tablosunu kontrol et ve farklı markalarda kullandığın bedene doğrudan güvenme. Koruyucuların hangilerinin montla birlikte verildiğini netleştir.',
      'İç yüzey, astar bağlantıları, kol uçları ve kapama noktalarının fotoğraflarını iste. İlan veren taraftaysan yıkama ve bakım geçmişini, kayıp parçaları ve kumaştaki kusurları açıklamaya ekle.',
    ],
    sss: [
      { soru: 'İkinci el Clover mont fiyatı neye göre belirlenir?', cevap: 'Tam model, kumaş ve astar kondisyonu, koruyucu donanımı ve beden fiyatı etkiler. Çıkarılabilir katmanların eksiksizliği ile varsa onarımları da değerlendirmeye kat.' },
      { soru: 'Clover montu hangi giysilerle denemeliyim?', cevap: 'Montun altında sürüşte kullanmayı planladığın giysilerle deneme yap. Modelin beden tablosundan başlayarak hareket rahatlığını ve koruyucuların yerini kontrol et; başka markadaki bedenin yalnızca başlangıç bilgisi olsun.' },
      { soru: 'Clover mont ilanında model bilgisi nasıl kontrol edilir?', cevap: 'Okunaklı ürün ve bakım etiketi fotoğraflarını iste, model kodunu resmi üretici bilgileriyle karşılaştır. Açıklamadaki astar ve donanım bilgileri uyuşmuyorsa satıcıdan açıklama al; şüpheli durumda üreticiye danış.' },
    ],
  },

  'mont/dainese': {
    giris: [
      'Dainese mont alırken tam model etiketini, bedenini ve koruyucu donanımını birlikte incele. İlgili beden tablosuyla başlayıp sürüş pozisyonunda oturuşu değerlendir; kalıp başka markalardan farklı olabilir. Dirsek ve omuz dikişlerinde açılma, yüzeyde aşınma veya onarım bulunup bulunmadığını sor.',
      'Koruyucuların etiketlerini, montun arka yüzünü ve bağlantı fermuarlarını gösteren fotoğraflar iste. Satıcı olarak hangi koruyucuları ve astarları verdiğini, varsa tadilatları ve bilinen kusurları açıkça yaz.',
    ],
    sss: [
      { soru: 'İkinci el Dainese mont fiyatı neye göre belirlenir?', cevap: 'Model, malzeme, mevcut kondisyon ve koruma sınıfı fiyat karşılaştırmasını etkiler. Beden, dahil olan koruyucular ve astarlar ile onarım geçmişini birlikte değerlendir.' },
      { soru: 'Dainese montun koruyucuları üzerimde nasıl durmalı?', cevap: 'Modelin beden tablosunu kontrol ettikten sonra montu sürüş pozisyonunda dene. Koruyucuların ilgili bölgelerde kalmasını ve hareketini kısıtlamamasını üreticinin kullanım talimatlarına göre değerlendir.' },
      { soru: 'Dainese montun orijinalliğini araştırırken ne istemeliyim?', cevap: 'Model kodu, ürün etiketleri ve varsa satın alma belgesinin ürün bilgilerini iste. Bunları üreticinin resmi açıklamalarıyla karşılaştır; logo ve etiket fotoğraflarını tek başına kesin kanıt kabul etme.' },
    ],
  },

  'mont/prosev': {
    giris: [
      'Prosev mont ilanında model ve beden bilgisinin yanında fermuar, cep ve ayar parçalarının çalışmasını kontrol et. Beden seçimini ilgili modelin tablosuyla yap; alışık olduğun başka bir markanın kalıbı aynı olmayabilir. Omuz, dirsek ve sırt koruyucularının mevcut olup olmadığını sor.',
      'Satıcıdan kol uçları, bel ayarları, iç astar ve hasarlı bölgelerin yakın çekimlerini iste. İlan verirken tamir edilen fermuarları, eksik koruyucuları ve çıkarılabilir parçaların durumunu belirt.',
    ],
    sss: [
      { soru: 'İkinci el Prosev mont fiyatı neye göre belirlenir?', cevap: 'Model, kumaş ve bağlantı parçalarının kondisyonu, beden ve dahil olan koruyucular fiyatı etkiler. Eksik astar veya onarım gerektiren bölümleri benzer ilanlarla karşılaştırırken dikkate al.' },
      { soru: 'Prosev montta beden dışında hangi ölçüler yararlı olur?', cevap: 'Resmi beden tablosuna ek olarak satıcıdan göğüs, kol ve boy ölçülerini nasıl aldığını açıklamasını iste. Bu bilgiler ön değerlendirmeyi kolaylaştırır; mümkünse sürüş giysilerinle deneyerek oturuşu kontrol et.' },
      { soru: 'Prosev montun modelini nasıl teyit edebilirim?', cevap: 'İç etiketlerdeki model ve ürün bilgilerini okunaklı fotoğraflardan incele. Üreticinin resmi bilgileri ve varsa satın alma belgesiyle karşılaştır; eşleşmeyen ayrıntıları satıcıya veya üreticiye sor.' },
    ],
  },

  'mont/revit': {
    giris: [
      'Rev’it montta kullanımına uygun havalandırma, astar ve kapama özelliklerini tam model üzerinden araştır. Etiketteki bedeni ilgili tabloyla karşılaştır; başka markalarda kullandığın beden aynı oturuşu vermeyebilir. Koruyucuların ve varsa çıkarılabilir katmanların dahil olduğunu netleştir.',
      'İç katmanları, koruyucu ceplerini ve dikişleri ayrı ayrı gösteren fotoğraflar iste. Montunu satarken bakım yöntemini, eksik parçaları ve varsa su alma deneyimini açıklamaya ekle.',
    ],
    sss: [
      { soru: 'İkinci el Rev’it mont fiyatı neye göre belirlenir?', cevap: 'Tam model, kondisyon, belirtilen koruma sınıfı ve mevsim özellikleri fiyatı etkiler. Koruyucuların, astarların ve bağlantı parçalarının eksiksizliğini de karşılaştırmaya dahil et.' },
      { soru: 'Rev’it montun bedenini katmanlarla birlikte nasıl seçerim?', cevap: 'İlgili modelin beden tablosunu esas al ve kullanacağın iç giysilerle deneme yap. Astarlar takılıyken hareket rahatlığını, kol uzunluğunu ve koruyucuların konumunu kontrol et.' },
      { soru: 'Rev’it montun doğru ürün olduğunu nasıl araştırabilirim?', cevap: 'Model kodunu ve ürün etiketlerini üreticinin resmi açıklamalarındaki bilgilerle eşleştir. İlandaki katman ve donanım farklılıklarını satıcıya sor; etiketin varlığı mevcut kondisyon veya orijinallik garantisi değildir.' },
    ],
  },

  'mont/spidi': {
    giris: [
      'İkinci el Spidi montta ayar bantlarını, koruyucu ceplerini ve giysinin sürüş pozisyonundaki oturuşunu değerlendir. Tam model etiketini ve beden tablosunu kontrol ederek farklı markalar arasındaki kalıp farkını dikkate al. Dahil olan koruyucuları ve varsa değiştirilen parçaları sor.',
      'Satıcıdan omuz, dirsek, bel ve iç yüzeyin ayrıntılı fotoğraflarını iste. İlanında koruyucuların modelini biliyorsan belirt; tadilat, bakım ve onarım geçmişini saklamadan paylaş.',
    ],
    sss: [
      { soru: 'İkinci el Spidi mont fiyatı neye göre belirlenir?', cevap: 'Model, kondisyon, koruyucu donanımı, beden ve kullanım özellikleri fiyatı etkiler. Değiştirilen parçaların uyumu ve varsa tadilatları benzer ilanlarla birlikte değerlendir.' },
      { soru: 'Spidi montta beden ve koruyucu uyumu nasıl kontrol edilir?', cevap: 'Modelin beden tablosuna bakıp montu sürüş pozisyonunda dene. Koruyucular değiştirilmişse ölçü ve cep uyumunu üreticinin ilgili model için verdiği bilgilerden kontrol et.' },
      { soru: 'Spidi montta model ve orijinallik kontrolüne nereden başlamalıyım?', cevap: 'Ürün etiketi, model kodu ve varsa satın alma belgesini inceleyerek başla. Üreticinin resmi bilgileriyle uyuşmayan ayrıntılar için açıklama iste; yalnızca dış görünüm üzerinden kesin karar verme.' },
    ],
  },

  'mont/tvs': {
    giris: [
      'TVS adıyla listelenen montta ürünün kendi etiketini ve tam model bilgisini incele. Beden tablosunu ilgili giysi üzerinden kontrol et; motosiklet markasıyla ilişkilendirilmiş olması beden uyumunu belirlemez. Başka markalardaki kalıbı doğrudan esas almadan koruyucuların ve astarların dahil olup olmadığını sor.',
      'Satıcıdan iç etiketleri, koruyucuları, fermuarları ve kumaşın aşınan bölgelerini gösteren fotoğraflar iste. İlan verirken montun modelini, ürün üzerindeki marka bilgilerini ve dahil olan parçaları açıkça yaz; yalnızca logo fotoğrafıyla yetinme.',
    ],
    sss: [
      { soru: 'İkinci el TVS mont fiyatı neye göre belirlenir?', cevap: 'Doğrulanabilen model bilgisi, kondisyon, beden ve dahil olan koruyucular fiyat değerlendirmesinde önemlidir. Astar, malzeme ve onarım durumunu da benzer özellikteki montlarla karşılaştır.' },
      { soru: 'TVS montta hangi beden bilgisini esas almalıyım?', cevap: 'Montun kendi ürün etiketini ve ilgili giysi için yayımlanan resmi beden tablosunu esas al. Tabloya ulaşamıyorsan satıcıdan ölçüleri iste ve mümkünse deneyerek hareket rahatlığını kontrol et.' },
      { soru: 'TVS adıyla satılan montun ürün kimliğini nasıl araştırırım?', cevap: 'Etiketteki marka, üretici ve model bilgilerini varsa satın alma belgesiyle karşılaştır. Ürünün bağlantısını ilgili resmi kaynaklardan araştır; TVS logosu bulunmasını tek başına orijinallik kanıtı sayma.' },
    ],
  },

  'pantolon/dainese': {
    giris: [
      'Dainese pantolonda tam model ve beden etiketini kontrol ettikten sonra bel, iç bacak ve koruyucu konumunu değerlendir. Modelin beden tablosunu kullan; başka markalarda giydiğin beden farklı oturabilir. Diz ve kalça koruyucularının dahil olup olmadığını, paça veya bel tadilatı yapılıp yapılmadığını sor.',
      'Satıcıdan oturma bölgesi, dizler, ağ dikişleri ve bağlantı fermuarının fotoğraflarını iste. Pantolonunu ilan ederken ölçüm yöntemini, dahil olan koruyucuları ve varsa kısaltma ya da onarımları belirt.',
    ],
    sss: [
      { soru: 'İkinci el Dainese pantolon fiyatı neye göre belirlenir?', cevap: 'Model, malzeme, kondisyon, koruma sınıfı ve dahil olan koruyucular fiyatı etkiler. Beden, tadilat ve astar durumunu benzer ilanları karşılaştırırken dikkate al.' },
      { soru: 'Dainese pantolonun bedenini ve montla uyumunu nasıl kontrol ederim?', cevap: 'Resmi beden tablosuna bak ve sürüş pozisyonunda diz koruyucularının yerini kontrol et. Montla birleştireceksen bağlantı fermuarının tipini ve uzunluğunu doğrula; aynı marka olması uyumu kesinleştirmez.' },
      { soru: 'Dainese pantolonun doğru model olduğunu nasıl kontrol ederim?', cevap: 'Model kodu, ürün ve bakım etiketlerini üreticinin resmi bilgileriyle karşılaştır. Varsa satın alma belgesini iste ve açıklamadaki donanımla eşleştir; şüpheli ayrıntılarda üreticiye danış.' },
    ],
  },

  'eldiven/dainese': {
    giris: [
      'Dainese eldivende avuç içi, parmak uçları ve bilek kapamasının durumuna öncelik ver. Etiketten tam modeli öğrenip ilgili beden tablosuna bak; farklı markalardaki bedenin aynı hissi vermeyebilir. Dikiş açılması veya darbe sonrası onarım bulunup bulunmadığını sor.',
      'Satıcıdan avuç içlerini ve parmak aralarını da gösteren fotoğraflar iste. Eldivenini ilan ederken astar durumunu, bakım yöntemini ve görünür aşınmaları açıklamaya ekle.',
    ],
    sss: [
      { soru: 'İkinci el Dainese eldiven fiyatı neye göre belirlenir?', cevap: 'Model, malzeme, kondisyon ve belirtilen koruyucu özellikler fiyatı etkiler. Beden, mevsim uygunluğu ve özellikle avuç içi ile kapamalardaki aşınmayı karşılaştır.' },
      { soru: 'Dainese eldiven bedenini nasıl kontrol etmeliyim?', cevap: 'Elini ilgili modelin ölçüm tarifine göre ölç ve resmi beden tablosuna bak. Parmaklarını gidon tutuşuna benzer biçimde bükerek baskı ve gereksiz boşlukları kontrol et.' },
      { soru: 'Dainese eldivenin modelini ve orijinalliğini nasıl araştırırım?', cevap: 'Ürün etiketi ve model kodunu üreticinin resmi açıklamalarıyla karşılaştır. Varsa satın alma belgesini incele; logo ve dış görünümü kesin orijinallik kanıtı olarak kabul etme.' },
    ],
  },

  'eldiven/revit': {
    giris: [
      'İkinci el Rev’it eldivende astarın yerinde kalmasını, bilek sabitlemesini ve parmak hareketini kontrol et. Model etiketinden kullanım özelliklerini araştırıp bedeni ilgili tabloyla karşılaştır; markalar arasında kalıp değişebilir. Varsa su alma ve temizlik geçmişini satıcıya sor.',
      'İç astar, bilek ağzı, avuç içi ve kapamaların fotoğraflarını iste. İlan verirken yıkama yöntemini, hasarları ve ürünün hangi parçalarında aşınma olduğunu açıkça belirt.',
    ],
    sss: [
      { soru: 'İkinci el Rev’it eldiven fiyatı neye göre belirlenir?', cevap: 'Tam model, kondisyon, astar ve kapama durumu fiyat değerlendirmesinde etkilidir. Beden, mevsim özellikleri ve belgelenebilen ürün donanımını benzer ilanlarla karşılaştır.' },
      { soru: 'Rev’it eldiveni denerken astar ve beden nasıl değerlendirilir?', cevap: 'İlgili beden tablosuyla başlayıp eldiveni giyip çıkarırken astarın toplanıp toplanmadığına bak. Elini kapattığında parmak uçlarında ve dikişlerde rahatsız edici baskı oluşmamasını kontrol et.' },
      { soru: 'Rev’it eldiven ilanındaki model bilgisi nasıl doğrulanır?', cevap: 'Etiket ve model kodunu üreticinin resmi ürün bilgileriyle eşleştir. Açıklamadaki malzeme veya kullanım özellikleri farklıysa satıcıdan belge iste; şüphe devam ederse üreticiye danış.' },
    ],
  },

  'eldiven/shima': {
    giris: [
      'Shima eldivende eklem bölgelerini, avuç içini ve parmak dikişlerini birlikte incele. Tam model ve beden etiketini kontrol edip ilgili tabloyu kullan; başka bir markadaki bedenini doğrudan eşdeğer sayma. Eldivenin onarım görüp görmediğini ve kapamaların tutuşunu sor.',
      'Satıcıdan üst yüzeyin yanında avuç içi, başparmak çevresi ve bilek bağlantılarının yakın çekimlerini iste. İlan hazırlarken beden bilgisini, kullanım ve bakım geçmişini, sertleşme veya esneme gibi fark ettiğin değişiklikleri belirt.',
    ],
    sss: [
      { soru: 'İkinci el Shima eldiven fiyatı neye göre belirlenir?', cevap: 'Model, kondisyon, malzeme ve koruyucu parçaların durumu fiyatı etkiler. Beden, sezonluk kullanım özellikleri ve varsa onarımları karşılaştırmaya dahil et.' },
      { soru: 'Shima eldivende sıkı veya bol kalma nasıl anlaşılır?', cevap: 'Ölçünü ilgili modelin beden tablosuyla karşılaştır ve mümkünse eldiveni dene. Parmaklarını büktüğünde dikişlerin baskı yapıp yapmadığına ve avuç içinde kontrolü zorlaştıran boşluk oluşup oluşmadığına bak.' },
      { soru: 'Shima eldivenin doğru model olduğunu nasıl araştırabilirim?', cevap: 'Okunaklı etiket ve model kodu fotoğrafını üreticinin resmi bilgileriyle karşılaştır. Varsa satın alma belgesini de kontrol et; etiket bulunması ürünün orijinalliğini veya bugünkü durumunu kesinleştirmez.' },
    ],
  },

  'bot-cizme/forma': {
    giris: [
      'Forma bot veya çizmede tabanın aşınmasını ve gövdeyle birleştiği yerleri incele. Tam model ile numara etiketini kontrol ederek ilgili beden tablosunu kullan; başka markalardaki numara aynı oturuşu vermeyebilir. Toka, fermuar ve iç astarın durumunu da değerlendir.',
      'Satıcıdan taban, topuk, burun ve bağlantı bölgelerinin fotoğraflarını iste. İlan verirken değişen tabanı veya tokaları, yapılan onarımları ve varsa su alma geçmişini belirt.',
    ],
    sss: [
      { soru: 'İkinci el Forma bot ve çizme fiyatı neye göre belirlenir?', cevap: 'Model, kondisyon, taban ve kapama parçalarının durumu fiyatı etkiler. Numara, kullanım özellikleri ve onarım geçmişini benzer ürünlerle birlikte değerlendir.' },
      { soru: 'Forma bot veya çizme numarasını nasıl seçmeliyim?', cevap: 'Modelin resmi beden tablosuna bak ve mümkünse sürüşte giyeceğin çorapla dene. Parmak baskısı, topuk hareketi ve kumandaları kullanırken oluşabilecek kısıtlamaları kontrol et.' },
      { soru: 'Forma ürünün modelini ve orijinalliğini nasıl araştırırım?', cevap: 'İç etiket, model kodu ve varsa kutudaki ürün bilgilerini resmi üretici açıklamalarıyla karşılaştır. Satın alma belgesi mevcutsa eşleştir; tutarsızlıkları üreticiye sor ve yalnızca logoya dayanma.' },
    ],
  },

  'bot-cizme/shima': {
    giris: [
      'İkinci el Shima botta iç topuk bölgesi, astar ve kapama sistemindeki yıpranmayı kontrol et. Model ve numara etiketini ilgili beden tablosuyla karşılaştır; farklı markalardaki kalıp deneyimini kesin ölçü kabul etme. Taban ayrılması, dikiş açılması veya onarım bulunup bulunmadığını sor.',
      'Satıcıdan botun içini, tabanını ve kapama parçalarını gösteren fotoğraflar iste. İlanında bakım geçmişini, değiştirilen parçaları ve kullanım sırasında fark ettiğin kusurları açıkça anlat.',
    ],
    sss: [
      { soru: 'İkinci el Shima bot ve çizme fiyatı neye göre belirlenir?', cevap: 'Model, kondisyon, iç astar ve tabanın durumu fiyat değerlendirmesinde önemlidir. Numara, mevsim özellikleri ve dahil olan yedek parçalar da karşılaştırmaya katılır.' },
      { soru: 'Shima botun ayağıma uyduğunu nasıl kontrol ederim?', cevap: 'Üreticinin ilgili model için verdiği beden tablosundan başla. Mümkünse deneyerek topuğun belirgin biçimde kaymadığını ve parmakların baskı altında kalmadığını kontrol et.' },
      { soru: 'Shima botta ürün bilgilerini nasıl teyit edebilirim?', cevap: 'Numara ve model etiketlerinin okunaklı fotoğraflarını iste, resmi ürün bilgileriyle karşılaştır. Varsa satın alma belgesiyle destekle; yalnızca dış tasarımın benzemesine dayanarak orijinallik kararı verme.' },
    ],
  },

  'bot-cizme/tcx': {
    giris: [
      'TCX bot veya çizmede taban tutunma yüzeyini, bilek çevresini ve dikişleri incele. Etiketteki tam model ve numarayı ilgili beden tablosuyla karşılaştır; başka markadaki numaran aynı şekilde oturmayabilir. Ürünün kullanım ve varsa tamir geçmişini öğren.',
      'Burun, topuk, taban ve iç astarın ayrıntılı fotoğraflarını iste. Satıcı olarak model bilgisini, yapılan işlemleri ve varsa su alma veya kapama sorunlarını açıklamaya ekle.',
    ],
    sss: [
      { soru: 'İkinci el TCX bot ve çizme fiyatı neye göre belirlenir?', cevap: 'Model, kondisyon, belirtilen koruyucu özellikler ve taban aşınması fiyatı etkiler. Numara, kullanım koşullarına uygunluk ve onarım geçmişini benzer ilanlarla karşılaştır.' },
      { soru: 'TCX botu denerken nelere dikkat etmeliyim?', cevap: 'İlgili beden tablosunu kontrol ettikten sonra sürüş çorabınla deneme yap. Bilek hareketini, topuk oturuşunu ve parmak rahatlığını değerlendir; numarayı otomatik olarak büyütmek yerine modele göre karar ver.' },
      { soru: 'TCX botun modelini ve orijinalliğini nasıl kontrol etmeye başlayabilirim?', cevap: 'Ürün kodunu, iç etiketleri ve varsa kutu bilgilerini üreticinin resmi kaynaklarıyla karşılaştır. Belgelerde veya ürün ayrıntılarında uyuşmazlık varsa açıklama iste; etiket mevcut kondisyonun kanıtı değildir.' },
    ],
  },

  'canta/shad': {
    giris: [
      'İkinci el SHAD çantada tam model ve bağlantı sistemini motosikletinin marka, model ve üretim yılıyla birlikte kontrol et. Montaj tablası, taşıyıcı ve adaptörlerin dahil olup olmadığını sor. Kilit, menteşe, fermuar ve bağlantı noktalarını çantanın türüne göre incele.',
      'Satıcıdan çantanın içini, tabanını ve montaj parçalarını gösteren fotoğraflar iste. İlan verirken anahtarları, adaptörleri ve varsa yağmurluğu listele; su alma, çatlak ve onarım geçmişini belirt.',
    ],
    sss: [
      { soru: 'İkinci el SHAD çanta fiyatı neye göre belirlenir?', cevap: 'Model, kondisyon, çanta tipi ve bağlantı sistemi fiyatı etkiler. Dahil olan tabla, taşıyıcı, adaptör ve anahtarları benzer ilanlarla karşılaştır.' },
      { soru: 'SHAD çantanın motosikletime uyumunu nasıl kontrol ederim?', cevap: 'Çanta ve montaj parçalarının kodlarını motosikletinin marka, model ve üretim yılı için verilen resmi uyum bilgileriyle eşleştir. Gerekli adaptörlerin dahil olduğunu doğrula ve montajda üreticinin talimatlarını izle.' },
      { soru: 'SHAD çantanın doğru model olduğunu nasıl araştırırım?', cevap: 'Ürün etiketi veya koduyla birlikte bağlantı sisteminin fotoğraflarını iste. Üreticinin resmi bilgileri ve varsa satın alma belgesiyle karşılaştır; yalnızca kapaktaki logoya göre orijinallik kararı verme.' },
    ],
  },

  'canta/voge': {
    giris: [
      'Voge adıyla listelenen çantanın ürün kimliğini, kullanıldığı motosikleti ve bağlantı sistemini ayrı ayrı öğren. Motosikletinin marka, model ve üretim yılına göre taşıyıcı ve adaptör uyumunu kontrol et. Bir motosikletten sökülmüş olması başka bir modele uyacağını göstermez.',
      'Satıcıdan ürün etiketini, kilitleri, tabanı ve tüm montaj parçalarını fotoğraflamasını iste. İlan hazırlarken çantanın üretici bilgisini, hangi motosiklette kullanıldığını ve dahil olan anahtarlarla bağlantı elemanlarını açıkça yaz.',
    ],
    sss: [
      { soru: 'İkinci el Voge çanta fiyatı neye göre belirlenir?', cevap: 'Çantanın doğrulanabilen modeli, kondisyonu ve montaj donanımı fiyatı etkiler. Taşıyıcı, adaptör ve anahtarların eksiksizliği ile varsa hasar veya onarımları birlikte değerlendir.' },
      { soru: 'Voge çanta ilanındaki bağlantılar motosikletime uyar mı?', cevap: 'Motosikletinin marka, model ve üretim yılı bilgilerini çanta taşıyıcısının uyum açıklamasıyla karşılaştır. Satıcıdan bağlantı parçalarının kodlarını iste ve belirsizliği üretici ya da montajı yapacak servisle netleştir.' },
      { soru: 'Voge adıyla listelenen çantanın ürün kimliğini nasıl doğrularım?', cevap: 'Çantanın ve taşıyıcının üzerindeki marka, etiket ve model kodlarını incele. Ürünün resmi bilgilerini ve varsa satın alma belgesini karşılaştır; Voge motosiklette kullanılmış olmasını çantanın marka veya orijinallik kanıtı sayma.' },
    ],
  },

  'aksesuar/sym': {
    giris: [
      'SYM aksesuar ilanında önce ürünün kendi markasını ve kodunu, ardından hangi motosiklet için sunulduğunu öğren. Marka, model ve üretim yılı uyumunu bağlantı noktalarıyla birlikte kontrol et. Braket, adaptör, vida ve diğer montaj parçalarının dahil olup olmadığını sor.',
      'Satıcıdan aksesuarı sökülmüş hâliyle, bağlantı yüzeyleri ve kusurları görünecek şekilde fotoğraflamasını iste. İlan verirken ürünün SYM markalı mı yoksa SYM motosiklete uyumlu bir aksesuar mı olduğunu açıkça belirt.',
    ],
    sss: [
      { soru: 'İkinci el SYM aksesuar fiyatı neye göre belirlenir?', cevap: 'Ürünün modeli, kondisyonu, uyumluluğu ve dahil olan bağlantı parçaları fiyatı etkiler. Eksik montaj elemanları ile varsa onarım veya işlev sorunlarını benzer ilanlarla karşılaştır.' },
      { soru: 'SYM aksesuarın motosikletime uyumunu nasıl araştırırım?', cevap: 'Motosikletinin tam model ve üretim yılı bilgisini aksesuar üreticisinin uyum açıklamasıyla eşleştir. Mevcut ek parçaların montajı etkileyip etkilemediğini de kontrol et.' },
      { soru: 'SYM aksesuar ilanındaki marka ve model bilgisi nasıl kontrol edilir?', cevap: 'Ürün kodu, etiket ve varsa satın alma belgesini iste; ilgili üreticinin resmi bilgileriyle karşılaştır. Bir SYM motosiklete uyumlu olması, ürünün SYM markalı veya orijinal olduğunu tek başına göstermez.' },
    ],
  },

  'aksesuar/yamaha': {
    giris: [
      'Yamaha aksesuarlarında cam, koruma parçası veya tutucu gibi ürünlerin montaj biçimini kullanım amacınla birlikte değerlendir. Ürün kodunu motosikletinin marka, model ve üretim yılı için verilen uyum bilgileriyle karşılaştır. Hareketli parçalara açıklığı ve gereken adaptörleri üreticinin talimatlarından kontrol et.',
      'Satıcıdan montaj braketleri, bağlantılar ve çizik ya da eğilme bulunan bölgelerin fotoğraflarını iste. İlan verirken ürünün kendi marka bilgisini, kullanıldığı motosikleti ve elektronik bir aksesuarsa denenmiş işlevlerini belirt.',
    ],
    sss: [
      { soru: 'İkinci el Yamaha aksesuar fiyatı neye göre belirlenir?', cevap: 'Aksesuarın türü, tam modeli, kondisyonu ve dahil olan montaj takımı fiyatı etkiler. Elektronik ürünlerde çalışma durumu ve bağlantı ekipmanları da değerlendirmeye katılır.' },
      { soru: 'Yamaha aksesuar seçerken mevcut ekipmanlarımı dikkate almalı mıyım?', cevap: 'Motosikletin model ve üretim yılı uyumunun yanında takılı diğer aksesuarları da kontrol et. Bağlantı yeri veya hareket alanı ortaksa üreticinin birlikte kullanım bilgisine bak ve gerekirse montaj servisine danış.' },
      { soru: 'Yamaha aksesuarın orijinalliğini ve modelini nasıl araştırırım?', cevap: 'Ürün üzerindeki kodu ve marka bilgisini ilgili resmi katalog veya ürün açıklamasıyla eşleştir. Varsa satın alma belgesini iste; Yamaha motosiklette kullanılmasıyla Yamaha markalı olması arasındaki ayrımı netleştir.' },
    ],
  },

  'yedek-parca/yamaha': {
    giris: [
      'İkinci el Yamaha yedek parçada parça numarasını motosikletinin tam modeli, üretim yılı ve donanımıyla eşleştir. Orijinal veya muadil bilgisini, sökülme nedenini ve varsa onarım geçmişini sor. Fren gibi güvenlik açısından önemli parçalarda değerlendirme ve montaj için üreticinin talimatlarını esas alan yetkili servise danış.',
      'Satıcıdan parça numarasının, bağlantı yüzeylerinin ve aşınan bölgelerin okunaklı fotoğraflarını iste. İlan verirken söküldüğü motosikleti, bilinen arızaları ve dahil olan bağlantı elemanlarını yaz; egzoz gibi ürünlerde mevcut homologasyon belgelerini ve değişiklikleri belirt.',
    ],
    sss: [
      { soru: 'İkinci el Yamaha yedek parça fiyatı neye göre belirlenir?', cevap: 'Parça numarası, orijinal veya muadil oluşu, kondisyon ve kullanım geçmişi fiyatı etkiler. Eksik bileşenleri, onarımları ve montaj öncesinde gereken kontrolleri benzer ilanlarla birlikte değerlendir.' },
      { soru: 'Yamaha yedek parçanın model ve yıl uyumu nasıl kontrol edilir?', cevap: 'Parça numarasını motosikletinin üretim yılı ve donanım bilgileriyle resmi parça kaynaklarında karşılaştır. Alternatif veya değiştirilmiş bir parça kodu varsa üreticiye ya da yetkili servise danış; görünüş benzerliğini yeterli sayma.' },
      { soru: 'Yamaha yedek parçanın orijinal veya muadil olduğunu nasıl araştırırım?', cevap: 'Parça üzerindeki üretici işaretlerini, numaraları ve varsa satın alma belgesini incele. Resmi bilgilerle karşılaştırıp satıcıdan ürünün kaynağını açıklamasını iste; işaret veya ambalaj bulunmasını kesin orijinallik kanıtı olarak görme.' },
    ],
  },
};
