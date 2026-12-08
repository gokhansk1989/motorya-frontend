/**
 * Kategori sayfaları için ikinci el ekipman rehberleri ve SSS.
 *
 * Her kategoride alıcıya yönelik üç, satıcıya yönelik bir paragraf
 * ve fiyat değerlendirmesini de içeren dört SSS bulunur.
 *
 * Sertifikalar ürünün mevcut kondisyonunu kanıtlamaz.
 * Sayısal pazarlama iddiaları ve platform adına güvence vaatleri kullanılmaz.
 * Beden, bakım ve parça uyumunda ilgili modelin üretici talimatları esas alınır.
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
      'İkinci el kaskta dış görünüş, koruyucu iç yapının durumunu tek başına göstermez. Darbe emici yapı zarar görmüş olsa bile dış kabukta belirgin iz bulunmayabilir. Satıcıya kaza, darbe, kullanım ve saklama geçmişini açıkça sor.',

      'Marka, tam model adı, beden ve homologasyon etiketini kontrol et. Üretim ve satın alma bilgilerini öğren; değiştirme zamanı için ilgili modelin üretici talimatlarını esas al. Garanti süresiyle kullanım ömrünü birbirine karıştırma.',

      'Beden kadar baş şekline uyum da önemlidir; markanın ilgili modele ait beden tablosuyla başlayıp mümkünse kaskı dene. Kayış, kilit, vizör ve iç astarın durumunu incele. Darbe geçmişi belirsiz veya koruyucu yapısı şüpheli bir kaskı almaktan kaçın.',

      'Kaskını ilana koyarken dış kabuğu farklı açılardan, homologasyon etiketini, iç astarı, kayışı ve kilidi fotoğrafla. Model, beden, kullanım geçmişi, bilinen darbeler ve dahil olan aksesuarları açıkça belirt. Ayrıntılı bilgiler alıcının güvenini artırır ve satış sürecini kolaylaştırır.',
    ],
    sss: [
      {
        soru: 'İkinci el kaskın güvenli olduğu fotoğraftan anlaşılır mı?',
        cevap:
          'Fotoğraflar görünür aşınmayı ve eksik parçaları gösterebilir; iç yapının sağlamlığını kesin olarak doğrulamaz. Geçmişi doğrulanamayan kaskı almaktan kaçın. Satıcıdan mevcut belgeleri ve ayrıntılı fotoğrafları iste, mümkünse yüz yüze incele; bu incelemenin iç hasarı tespit etmede sınırlı olduğunu aklında tut.',
      },
      {
        soru: 'Satıcıdan hangi bilgileri istemeliyim?',
        cevap:
          'Tam model adını, bedeni, üretim ve satın alma bilgilerini, kullanım ve saklama koşullarını sor. Kaza, düşme, darbe veya parça değişimi yaşanıp yaşanmadığını öğren. Homologasyon etiketi, kayış, kilit, iç astar ve vizörün ayrıntılı fotoğraflarını iste.',
      },
      {
        soru: 'İkinci el kaskta beden nasıl seçilir?',
        cevap:
          'Baş çevreni üreticinin tarif ettiği şekilde ölç ve ilgili modelin beden tablosunu kullan. Aynı beden farklı modellerde farklı oturabilir; kullanılmış iç pedlerde gevşeme olabilir. Mümkünse deneme yaparak kaskın oturuşunu ve kayış ayarını üreticinin talimatlarına göre kontrol et.',
      },
      {
        soru: 'İkinci el kask fiyatı neye göre belirlenir?',
        cevap:
          'Marka ve model, kullanım geçmişi, kondisyon, homologasyon bilgisi ve dahil olan vizör veya aksesuarlar fiyat değerlendirmesinde etkilidir. Beden ve sezonluk talep de benzer ilanların fiyatlarını etkileyebilir. Karşılaştırmayı benzer özellikteki ürünlerle yap; uygun fiyatı, belirsiz darbe geçmişini göz ardı etmek için gerekçe sayma.',
      },
    ],
  },

  mont: {
    baslik: 'İkinci el motosiklet montu seçme rehberi',
    paragraflar: [
      'Motosiklet montunu sürüş koşullarına göre karşılaştır; havalandırma, ısı yalıtımı ve yağmur koruması farklı ihtiyaçlara karşılık gelir. File yapı hava akışını, termal astar ise serin havalarda konforu destekleyebilir. Su geçirmezlik özelliğini sıcak tutma özelliğinden ayrı değerlendir.',

      'Tam model bilgisiyle birlikte koruyucu giysi etiketini ve varsa koruma sınıfını kontrol et. Sertifika, kullanılmış montun bugünkü kondisyonunu tek başına doğrulamaz. Omuz, dirsek ve sırt koruyucularından hangilerinin ürünle birlikte verildiğini öğren.',

      'Omuz, dirsek ve sırt bölgelerindeki sürtünme izlerini; dikişleri, fermuarları ve astar bağlantılarını incele. Onarım veya parça değişimi olup olmadığını sor. Mümkünse sürüş pozisyonunda deneyerek hareket rahatlığını ve koruyucuların konumunu kontrol et.',

      'Montunu ilan ederken ön ve arka görünümü, beden etiketini, koruyucuları ve varsa kusurları fotoğrafla. Hangi koruyucuların, termal astarın ve yağmur katmanının dahil olduğunu açıkça yaz. Eksiksiz bir açıklama alıcının güvenini artırır ve ürünü değerlendirmesini kolaylaştırır.',
    ],
    sss: [
      {
        soru: 'İkinci el mont için hangi fotoğrafları istemeliyim?',
        cevap:
          'Ön ve arka görünümün yanında beden ve model etiketi, koruyucular, fermuarlar ve çıkarılabilir astarların fotoğraflarını iste. Sürtünme, sökük veya onarım varsa ilgili bölgeyi yakın çekimde gör. Fotoğraflarda yer almayan kusurları satıcıya ayrıca sor.',
      },
      {
        soru: 'Koruyucular ve iç astarlar fiyata dahil mi?',
        cevap:
          'İçerik ilana göre değişir; koruyucu cebi bulunması, koruyucunun dahil olduğunu göstermez. Omuz, dirsek ve sırt koruyucularını ayrı ayrı sor. Termal astar ve varsa çıkarılabilir yağmur katmanının da ürünle birlikte verilip verilmediğini netleştir.',
      },
      {
        soru: 'Mont koruyucularını değiştirebilir miyim?',
        cevap:
          'Çıkarılabilir koruyuculu modellerde değişim mümkün olabilir. Yeni parçanın ölçüsünü, şeklini, koruma bölgesini ve montun cebiyle uyumunu kontrol et. Seçimi üreticinin ilgili model için belirttiği uyumlu parçalar üzerinden yap.',
      },
      {
        soru: 'İkinci el motosiklet montu fiyatı neye göre belirlenir?',
        cevap:
          'Marka ve model, kondisyon, koruma sınıfı, malzeme yapısı ve dahil olan koruyucular fiyatı etkiler. Termal astar, yağmur katmanı, beden ve mevsime uygunluk da karşılaştırmada önemlidir. Benzer ilanları incelerken eksik parçaları ve onarım geçmişini birlikte değerlendir.',
      },
    ],
  },

  eldiven: {
    baslik: 'İkinci el motosiklet eldiveni alırken nelere bakmalı?',
    paragraflar: [
      'Motosiklet eldiveninde hava koşullarına uygunluk kadar kumandaları rahat kullanabilmen de önemlidir. Havalandırma, ısı yalıtımı ve su geçirmezlik özelliklerini ayrı ayrı değerlendir. Kullanım koşullarına uygun modeli seçerken üreticinin ürün açıklamasına bak.',

      'Koruyucu eldiven etiketini, belirtilen performans seviyesini ve model bilgilerini kontrol et. Sert bir eklem parçası veya avuç içi kaydırıcısı bulunması, koruma performansını tek başına göstermez. Koruyucu parçaların, dikişlerin ve bilek sabitlemesinin mevcut durumunu incele.',

      'Avuç içi, parmak uçları ve parmak aralarında aşınma olup olmadığına bak. Cırt bantların tutuşunu, astarın durumunu ve varsa onarımları sor. Mümkünse gidon tutuşuna benzer bir pozisyonda deneyerek baskı yapan veya fazla bol kalan bölgeleri kontrol et.',

      'Eldivenini ilana koyarken avuç içlerini, üst yüzleri, parmak uçlarını ve bilek kapamalarını görünür şekilde fotoğrafla. Beden, model, astar durumu, bakım geçmişi ve aşınmaları açıklamaya ekle. Bu ayrıntılar alıcının güvenini artırır ve gereksiz soru trafiğini azaltarak satışı kolaylaştırır.',
    ],
    sss: [
      {
        soru: 'İkinci el eldivende hangi fotoğrafları istemeliyim?',
        cevap:
          'Avuç içlerini, üst yüzleri, parmak uçlarını, dikişleri ve bilek kapamalarını gösteren fotoğraflar iste. Beden ve ürün etiketini de kontrol et. Yalnızca üstten çekilmiş bir fotoğraf, avuç içinin ve astarın durumunu göstermez.',
      },
      {
        soru: 'Yazlık eldiven soğuk havada yeterli olur mu?',
        cevap:
          'Yeterlilik; rüzgâr, yağış, sürüş süresi ve kişisel hassasiyete göre değişir. Havalandırmalı bir model soğuk havada ihtiyacın olan yalıtımı sağlayamayabilir. Elini sıcak tutarken kumandaları rahat kullanmana da izin veren bir model seç.',
      },
      {
        soru: 'Eldiven bedenimi nasıl seçmeliyim?',
        cevap:
          'Elini üreticinin tarif ettiği şekilde ölç ve ilgili modelin beden tablosunu kullan. Parmaklarını bükerek uçlarda, dikişlerde ve avuç içinde baskı oluşup oluşmadığını kontrol et. Sıkı bir eldivenin kullanım sırasında mutlaka uygun hâle geleceğini varsayma.',
      },
      {
        soru: 'İkinci el motosiklet eldiveni fiyatı neye göre belirlenir?',
        cevap:
          'Marka ve model, kondisyon, belirtilen koruma seviyesi, malzeme ve mevsim özellikleri fiyatı etkiler. Beden, astarın durumu ve ürünle birlikte verilen aksesuarlar da değerlendirmeye katılır. Benzer ilanları karşılaştırırken özellikle avuç içi aşınmasını, dikişleri ve bilek kapamalarını dikkate al.',
      },
    ],
  },

  pantolon: {
    baslik: 'İkinci el motosiklet pantolonu seçme rehberi',
    paragraflar: [
      'Motosiklet pantolonları kot görünümlü, tekstil veya deri olabilir. Görünüm ya da malzeme adı, koruma performansını tek başına açıklamaz. Tam model, koruyucu giysi etiketi, koruma sınıfı ve mevcut kondisyon üzerinden karşılaştırma yap.',

      'Diz ve kalça koruyucularının dahil olup olmadığını sor; koruyucu ceplerini ve ayar noktalarını incele. Çıkarılabilir astarların durumunu ve eksik parçaları öğren. Montla bağlantı kuracaksan bel fermuarının tipini, uzunluğunu ve model uyumluluğunu kontrol et.',

      'Diz, kalça ve oturma bölgelerindeki aşınmayı; ağ ve yan dikişleri; fermuarları incele. Paça kısaltma veya başka bir tadilat yapılıp yapılmadığını sor. Sürüş pozisyonunda diz koruyucularının konumunu ve paçaların botla birlikte nasıl durduğunu kontrol et.',

      'Pantolonunu ilan ederken ön ve arka görünümü, beden etiketini, diz ve kalça bölgelerini ve varsa onarımları fotoğrafla. Bel ve iç bacak ölçülerini nasıl aldığını, dahil olan koruyucuları ve yapılan tadilatları belirt. Açık bilgiler alıcının güvenini artırır ve bedenle ilgili belirsizlikleri azaltır.',
    ],
    sss: [
      {
        soru: 'Motosiklet kotu ile günlük kot aynı mı?',
        cevap:
          'Motosiklet için tasarlanan kot görünümlü ürünlerde özel kumaş yapıları, takviyeler ve koruyucular bulunabilir. Ancak kot görünümü veya belirli bir lifin kullanılması, koruma performansını tek başına göstermez. İlgili modelin koruyucu giysi etiketini ve donanımını kontrol et.',
      },
      {
        soru: 'Mont ve pantolonun bağlantı fermuarı nasıl kontrol edilir?',
        cevap:
          'Fermuar tipi, uzunluğu ve bağlantı düzeninin eşleşmesi gerekir. Aynı markanın farklı modellerinde farklı bağlantılar bulunabilir. Üreticinin uyumluluk bilgisini kontrol et ve mümkünse parçaları birlikte dene.',
      },
      {
        soru: 'İkinci el pantolonda hangi ölçüleri sormalıyım?',
        cevap:
          'Etiketteki bedenin yanında bel, iç bacak ve gerekiyorsa paça ölçüsünü iste. Ölçümlerin nasıl alındığını ve üründe tadilat yapılıp yapılmadığını netleştir. Mümkünse sürüş pozisyonunda deneyerek koruyucuların konumunu kontrol et.',
      },
      {
        soru: 'İkinci el motosiklet pantolonu fiyatı neye göre belirlenir?',
        cevap:
          'Marka ve model, kondisyon, koruma sınıfı, malzeme ve dahil olan diz veya kalça koruyucuları fiyat değerlendirmesinde etkilidir. Beden, sezonluk kullanım özellikleri ve çıkarılabilir astarlar da karşılaştırmaya dahil edilir. Tadilat, onarım ve eksik parçaları benzer ilanlarla birlikte değerlendir.',
      },
    ],
  },

  'bot-cizme': {
    baslik: 'İkinci el motosiklet botu ve çizmesi seçerken',
    paragraflar: [
      'Motosiklet botunu veya çizmesini sürüş türüne, hava koşullarına ve ayağına uyumuna göre değerlendir. Şehir, touring, yarış ve arazi modellerinin tasarımları farklı ihtiyaçlara yönelik olabilir. Modelin kullanım amacını, hareket rahatlığını ve koruyucu özelliklerini birlikte incele.',

      'Koruyucu ayakkabı etiketindeki performans seviyelerini ve varsa ek koruma işaretlerini kontrol et. Sertifika, ikinci el ürünün bugünkü kondisyonunu tek başına doğrulamaz. Bilek ve kaval kemiği koruması ile suya dayanım gibi özellikleri ilgili modelin açıklamasından ayrıca öğren.',

      'Taban aşınmasını, tabanın gövdeden ayrılmasını, dikişleri ve kapama mekanizmalarını incele. İç astar, topuk ve koruyucu parçaların durumunu sor. Kullanacağın çorapla deneyerek parmak baskısını, topuk hareketini ve kumandalara uygunluğu kontrol et.',

      'Botunu veya çizmeni ilana koyarken tabanı, iç ve dış yan yüzleri, burun ve topuk bölgelerini fotoğrafla. Numara, model, astar durumu, toka veya fermuar kusurları ve yapılan onarımları açıkça belirt. Ayrıntılı fotoğraflar ve dürüst açıklamalar alıcının güvenini artırıp satışı kolaylaştırır.',
    ],
    sss: [
      {
        soru: 'İkinci el su geçirmez botun durumunu nasıl değerlendirebilirim?',
        cevap:
          'Önce ilgili modelin su geçirmezlik özelliğini kontrol et. Satıcıya su alma, astar yırtılması, onarım ve bakım geçmişini sor. Membran etiketi veya fotoğraflar, kullanılmış botun hâlâ su geçirmediğini kesin olarak doğrulamaz.',
      },
      {
        soru: 'Motosiklet botunda günlük ayakkabı numaramı mı seçmeliyim?',
        cevap:
          'İlgili modelin beden tablosunu kullan; günlük ayakkabı numaranı otomatik olarak esas alma. Mümkünse sürüşte kullanacağın çorapla dene. Parmaklarda baskı, belirgin topuk kayması ve hareketi zorlaştıran noktalar olup olmadığını kontrol et.',
      },
      {
        soru: 'Tabanı veya tokası değişmiş bir botta nelere bakmalıyım?',
        cevap:
          'Hangi işlemin yapıldığını, kullanılan parçaları ve onarımın üretici talimatlarına uygunluğunu öğren. Onarılan bölgenin fotoğraflarını ve varsa servis belgesini iste. Taban bağlantısını, kapamaların çalışmasını ve koruyucu yapının durumunu birlikte değerlendir.',
      },
      {
        soru: 'İkinci el motosiklet botu ve çizmesi fiyatı neye göre belirlenir?',
        cevap:
          'Marka ve model, kondisyon, belirtilen koruma seviyeleri, kullanım türü ve dahil olan yedek parçalar fiyatı etkiler. Numara, mevsime uygunluk, astar ve taban durumu da değerlendirmede önemlidir. Benzer ilanları karşılaştırırken onarımları, aşınmayı ve eksik parçaları dikkate al.',
      },
    ],
  },

  koruma: {
    baslik: 'İkinci el motosiklet koruma ekipmanı seçerken nelere bakmalı?',
    paragraflar: [
      'Sırt, göğüs, diz ve dirsek koruyucularında model bilgisini, koruyucu etiketi ve belirtilen standardı kontrol et. Etiket, kullanılmış ürünün bugünkü kondisyonunu kanıtlamaz. Satıcıya darbe, çatlama, şekil bozulması ve onarım geçmişini sor.',

      'Koruyucunun bedenini, ölçülerini ve kullanacağın giysiyle uyumunu öğren. Cep içine yerleşen modellerde cep şekli ve sabitleme düzenini, bağımsız modellerde kayışları ve bağlantıları incele. Boyun koruyucularında kask ve giysiyle birlikte kullanım için üreticinin uyum talimatlarını kontrol et.',

      'Airbag yelekte tetikleme sisteminin türünü, daha önce açılıp açılmadığını ve kartuşun durumunu sor. Varsa servis kayıtlarını, elektronik sistemin çalışma durumunu ve kullanıcı hesabı ya da abonelik gereksinimlerini öğren. Yeniden kullanıma hazırlama, kartuş değişimi ve bakım için ilgili modelin üretici servis talimatlarını esas al.',

      'Koruma ekipmanını ilan ederken etiketi, iç ve dış yüzeyleri, sabitleme parçalarını ve varsa hasarları fotoğrafla. Beden, uyumlu giysi bilgisi, dahil olan parçalar ve airbag modellerinde tetiklenme ile servis geçmişini açıkça yaz. Bu bilgiler alıcının güvenini artırır ve ürünü değerlendirmesini kolaylaştırır.',
    ],
    sss: [
      {
        soru: 'Koruyucunun giysimle uyumunu nasıl kontrol ederim?',
        cevap:
          'Koruyucunun modelini, ölçülerini ve hangi bölge için tasarlandığını öğren. Giysinin koruyucu cebi veya sabitleme sistemiyle eşleşmesini üreticinin uyum bilgileri üzerinden kontrol et. Mümkünse giysiyle birlikte deneyerek sürüş pozisyonunda yerinde kalıp kalmadığına bak.',
      },
      {
        soru: 'İkinci el airbag yelekte satıcıya ne sormalıyım?',
        cevap:
          'Tetikleme sistemini, açılma geçmişini, kartuşun durumunu ve yapılan servis işlemlerini sor. Elektronik modellerde şarj, hata göstergeleri, hesap devri ve varsa abonelik koşullarını öğren. Kullanıma hazırlama işlemleri için üreticinin ilgili modele ait servis talimatlarını takip et.',
      },
      {
        soru: 'Koruyucunun mevcut durumunu nasıl değerlendirebilirim?',
        cevap:
          'Çatlak, yırtık, kalıcı şekil değişikliği ve gevşemiş bağlantı olup olmadığını incele. Satıcıdan darbe geçmişini ve şüpheli bölgelerin yakın çekimlerini iste. Fotoğraflar görünmeyen hasarı kesin olarak dışlamaz; şüphe varsa üreticinin kontrol veya değiştirme yönlendirmesine başvur.',
      },
      {
        soru: 'İkinci el koruma ekipmanı fiyatı neye göre belirlenir?',
        cevap:
          'Marka ve model, kondisyon, belirtilen koruma sınıfı, beden ve dahil olan bağlantı parçaları fiyatı etkiler. Airbag yeleklerde kartuş, elektronik bileşenler ve belgelenmiş servis durumu da değerlendirmeye katılır. Benzer ürünleri karşılaştırırken eksik parçaları ve kullanım öncesinde gereken işlemleri dikkate al.',
      },
    ],
  },

  canta: {
    baslik: 'İkinci el motosiklet çantası alırken nelere dikkat etmeli?',
    paragraflar: [
      'Tank, yan, arka ve sele çantalarında motosikletinin modeliyle bağlantı sisteminin uyumunu kontrol et. Taşıyıcı, montaj tablası, adaptör ve kayışların hangilerinin dahil olduğunu sor. Sırt çantasında ise bedenine oturuşu, kayış ayarlarını ve sürüş giysinle kullanım rahatlığını değerlendir.',

      'Fermuarları, kilitleri, menteşeleri, dikişleri ve bağlantı noktalarını incele. Sert çantalarda çatlak ve şekil değişikliğini, yumuşak çantalarda aşınma ve kayış yıpranmasını kontrol et. Anahtarların, tokaların ve sökülebilir parçaların eksiksiz olup olmadığını öğren.',

      'Su geçirmezlik iddiasını ilgili modelin üretici açıklamasıyla karşılaştır ve satıcıya su alma geçmişini sor. Conta, iç kaplama ve varsa yağmurluğun durumunu incele; fotoğraflar mevcut su sızdırmazlığını kesin olarak doğrulamaz. Montaj ve yükleme için üreticinin taşıma, sabitleme ve çevredeki parçalarla açıklık talimatlarını takip et.',

      'Çantanı ilan ederken içini, dışını, tabanını ve bağlantı noktalarını fotoğrafla. Model, ölçüler, kullanıldığı motosiklet, montaj sistemi ve dahil olan adaptör, anahtar veya yağmurluğu açıkça belirt. Eksik parçaları ve su alma geçmişini paylaşmak alıcının güvenini artırır ve satışı kolaylaştırır.',
    ],
    sss: [
      {
        soru: 'Çantanın motosikletime uyduğunu nasıl kontrol ederim?',
        cevap:
          'Motosikletinin marka, model ve üretim yılı bilgilerini çantanın ve taşıyıcının uyum listesiyle karşılaştır. Montaj tablası, adaptör veya özel bağlantı parçası gerekip gerekmediğini öğren. Aynı tip çanta kullanan başka bir motosikletin fotoğrafı yerine ilgili bağlantı sisteminin bilgilerini esas al.',
      },
      {
        soru: 'Montaj aparatları ve anahtarlar fiyata dahil mi?',
        cevap:
          'İlanın içeriğine göre değişir; satıcıdan dahil olan parçaları ayrı ayrı belirtmesini iste. Taşıyıcı, tabla, adaptör, kayış, bağlantı elemanları ve anahtarları kontrol et. Eksik parçaların temin edilebilirliğini satın almadan önce araştır.',
      },
      {
        soru: 'İkinci el çantanın su geçirmezliği nasıl değerlendirilir?',
        cevap:
          'Modelin su geçirmezlik açıklamasını ve yağmurluk gerektirip gerektirmediğini kontrol et. Satıcıya yağmurda kullanım ve su alma deneyimini sor; conta, dikiş ve kaplamaların yakın çekimlerini iste. Deneme yapılacaksa ürüne zarar verebilecek yöntemlerden kaçınarak üreticinin talimatlarını esas al.',
      },
      {
        soru: 'İkinci el motosiklet çantası fiyatı neye göre belirlenir?',
        cevap:
          'Marka ve model, kondisyon, malzeme, çanta tipi ve bağlantı sistemi fiyatı etkiler. Dahil olan taşıyıcı, adaptör, anahtar, iç çanta ve yağmurluk gibi parçalar da önemlidir. Benzer ilanları karşılaştırırken motosikletine uyum için gereken ek parçaları dikkate al.',
      },
    ],
  },

  aksesuar: {
    baslik: 'İkinci el motosiklet aksesuarı seçerken nelere bakmalı?',
    paragraflar: [
      'Telefon tutucu, koruma demiri, cam, el koruma ve diğer aksesuarlarda motosikletinin marka, model ve üretim yılıyla uyumu kontrol et. Ürün kodunu ve üreticinin uyumluluk açıklamasını iste. Montaj yerini, bağlantı biçimini ve diğer ekipmanlarla birlikte kullanım koşullarını değerlendir.',

      'Braket, adaptör, vida, ara parça ve kabloların hangilerinin dahil olduğunu sor. Çatlak, eğilme, aşınma ve onarım izlerini incele; kilitlerde anahtarları ve mekanizmanın çalışmasını kontrol et. Örtü gibi ürünlerde ölçü, dikiş, iç yüzey ve sabitleme parçalarına bak.',

      'İnterkom gibi elektronik aksesuarlarda açılma, şarj, mikrofon ve hoparlör işlevlerinin gösterilmesini iste. Kısa bir çalışma videosu, bataryanın uzun süreli performansını kesin olarak göstermez. Yazılım desteğini, telefon ve diğer cihazlarla eşleştirmeyi, şarj ekipmanını ve varsa hesap bağlantısının kaldırılma koşullarını öğren.',

      'Aksesuarını ilan ederken ürün kodunu, bağlantı noktalarını, dahil olan montaj parçalarını ve kusurları fotoğrafla. Kullanıldığı motosikleti, uyum bilgisinin kaynağını ve elektronik ürünlerde denediğin işlevleri belirt. Açık bir parça listesi ve çalışma bilgisi alıcının güvenini artırıp karar vermesini kolaylaştırır.',
    ],
    sss: [
      {
        soru: 'Aksesuarın motosikletime uyumunu nasıl doğrularım?',
        cevap:
          'Ürün kodunu motosikletinin marka, model ve üretim yılı bilgileriyle birlikte üreticinin uyum listesinde kontrol et. Farklı donanım seçenekleri veya mevcut ek parçalar montajı etkileyebilir. Belirsizlik varsa üreticiden ya da montajı yapacak servisten bilgi al.',
      },
      {
        soru: 'İkinci el interkomda hangi işlevleri kontrol etmeliyim?',
        cevap:
          'Açılma, şarj alma, tuşlar, mikrofon, hoparlör ve telefon eşleştirmesini kontrol et. Birlikte kullanacağın cihazlarla bağlantı seçeneklerini ve yazılım desteğini araştır. Satıcıya batarya deneyimini, dahil olan şarj ekipmanını ve kask montaj parçalarını sor.',
      },
      {
        soru: 'Montaj parçaları eksik bir aksesuar alınır mı?',
        cevap:
          'Önce eksik parçaların modelini ve temin edilebilirliğini öğren. Üreticinin belirttiği bağlantı elemanlarını ve montaj yöntemini esas al. Uygunluğu belirsiz parçalarla montaj planlamak yerine gereken parçaları satın almadan önce netleştir.',
      },
      {
        soru: 'İkinci el motosiklet aksesuarı fiyatı neye göre belirlenir?',
        cevap:
          'Marka ve model, kondisyon, uyumluluk ve dahil olan montaj parçaları fiyat değerlendirmesinde etkilidir. Elektronik ürünlerde çalışma durumu, batarya kondisyonu, şarj ekipmanı ve yazılım desteği de önem taşır. Benzer ilanları eksik parça ve montaj ihtiyaçlarıyla birlikte karşılaştır.',
      },
    ],
  },

  'yedek-parca': {
    baslik: 'İkinci el motosiklet yedek parçası alırken nelere dikkat etmeli?',
    paragraflar: [
      'Parça numarasını motosikletinin marka, model, üretim yılı ve ilgili donanım bilgileriyle karşılaştır. Satıcıdan parçanın orijinal mi muadil mi olduğunu ve hangi motosikletten söküldüğünü açıkça belirtmesini iste. Görsel benzerlik, uyumluluğu tek başına kanıtlamaz.',

      'Egzoz, aydınlatma, ayna ve kaporta parçalarında bağlantıları, çatlakları, onarımları ve eksik bileşenleri incele. Egzozda homologasyon işaretlerini, mevcut belgeleri, yapılan değişiklikleri ve yasal uygunluğa ilişkin bilgileri satıcıya sor. Kullanım yerin ve motosikletin için ilgili mevzuatı ve üretici açıklamalarını kontrol et.',

      'Fren parçaları ve zincir-dişli gibi aşınmaya duyarlı ürünlerde kullanım geçmişini ve üreticinin kontrol ölçütlerini öğren. Güvenlik açısından önemli parçaların değerlendirilmesi ve montajında üreticinin talimatlarını esas alarak yetkili servise danış. Parçanın yeniden kullanıma uygunluğu belirsizse satın alma kararını bu inceleme sonrasına bırak.',

      'Parçanı ilan ederken ürün numarasını, bağlantı yüzeylerini, aşınan bölgeleri ve varsa onarımları fotoğrafla. Orijinal veya muadil bilgisini, söküldüğü modeli, sökülme nedenini ve dahil olan parçaları açıkça yaz. Ayrıntılı bilgiler alıcının güvenini artırır ve yanlış parça seçimi ihtimalini azaltır.',
    ],
    sss: [
      {
        soru: 'Parça numarası ve model uyumu nasıl kontrol edilir?',
        cevap:
          'Parça üzerindeki numarayı okunaklı fotoğraftan kontrol et ve ilgili üretici kataloğuyla karşılaştır. Motosikletin üretim yılı ve donanım seçeneğini de eşleştir. Numara değişikliği veya alternatif parça söz konusuysa üreticiden ya da yetkili servisten bilgi al.',
      },
      {
        soru: 'İkinci el egzozda hangi belgeleri ve bilgileri istemeliyim?',
        cevap:
          'Tam model, ürün kodu ve homologasyon işaretlerinin fotoğraflarını iste. Susturucu bileşenlerinde değişiklik, eksik parça veya onarım olup olmadığını sor. Belgelerin motosikletinle ilişkisini ve kullanım koşullarını üretici açıklamaları ve ilgili mevzuat üzerinden kontrol et.',
      },
      {
        soru: 'İkinci el fren parçalarında nasıl ilerlemeliyim?',
        cevap:
          'Parçanın geçmişini, aşınmasını ve varsa onarımını satıcıdan öğren. Uygunluk ve yeniden kullanım değerlendirmesi için üreticinin kontrol talimatlarını esas alan yetkili servise danış. Montaj öncesinde gereken kontrolleri ve değiştirilecek bağlantı veya sarf parçalarını netleştir.',
      },
      {
        soru: 'İkinci el motosiklet yedek parçası fiyatı neye göre belirlenir?',
        cevap:
          'Marka, parça numarası, orijinal veya muadil oluşu, kondisyon ve model uyumu fiyatı etkiler. Aşınma, onarım geçmişi ve dahil olan bağlantı parçaları da değerlendirmeye katılır. Benzer ilanları karşılaştırırken kontrol, eksik parça ve montaj ihtiyaçlarını dikkate al.',
      },
    ],
  },

  'surucu-aksesuarlari': {
    baslik: 'İkinci el sürücü aksesuarı seçerken nelere dikkat etmeli?',
    paragraflar: [
      'Boyunluk, termal içlik, yağmurluk ve kask içi bonede beden, malzeme ve kullanım amacını birlikte değerlendir. Ürünün diğer sürüş giysilerinle nasıl kullanılacağını düşün. Isı yalıtımı, hava geçirgenliği ve yağmur koruması özelliklerini ilgili modelin açıklamasından kontrol et.',

      'Satıcıya ürünün kullanılıp kullanılmadığını, nasıl temizlendiğini ve hangi koşullarda saklandığını sor. Temiz görünmesi, hijyen durumunu kesin olarak doğrulamaz. Ciltle temas eden ürünlerde kendi tercihlerini ve üreticinin temizlik talimatlarını esas al.',

      'Dikiş, esneklik, fermuar ve kaplamalarda bozulma olup olmadığını incele. Kulak tıkacında ürünün yeniden kullanıma uygunluğunu, temizleme yöntemini ve kişiye özel olup olmadığını öğren. Kişisel kullanım ürünlerini ikinci el tercih etmek istemiyorsan kullanılmamış seçenekleri değerlendirebilirsin.',

      'Sürücü aksesuarını ilan ederken beden ve bakım etiketini, kumaşı ve varsa kusurları fotoğrafla. Kullanım, yıkama, saklama ve ambalaj durumunu açıkça belirt. Bu açıklık farklı hijyen tercihlerine sahip alıcıların güvenle değerlendirme yapmasına yardımcı olur.',
    ],
    sss: [
      {
        soru: 'Kişisel kullanım ürünlerinde satıcıya ne sormalıyım?',
        cevap:
          'Ürünün kullanım ve temizlik geçmişini, saklama koşullarını ve mevcut kusurlarını sor. Malzeme ile bakım etiketinin fotoğrafını iste. Kendi hijyen tercihlerine uymayan bir ürünü seçmek zorunda değilsin.',
      },
      {
        soru: 'Termal içlik ve yağmurlukta beden nasıl seçilir?',
        cevap:
          'İlgili modelin beden tablosuna bak ve ürünü hangi giysinin altında veya üstünde kullanacağını dikkate al. Satıcıdan ölçüleri ve ölçüm şeklini iste. Mümkünse hareket rahatlığını ve sürüş pozisyonundaki oturuşunu kontrol et.',
      },
      {
        soru: 'İkinci el kulak tıkacında nelere dikkat etmeliyim?',
        cevap:
          'Üreticinin ürün için belirttiği kullanım ve temizlik koşullarını kontrol et. Kişiye özel kalıplanmış olup olmadığını, uçların değiştirilebilirliğini ve ambalaj durumunu öğren. Paylaşımlı kullanıma uygunluğu belirsiz ürünlerde kendi hijyen tercihini esas alarak karar ver.',
      },
      {
        soru: 'İkinci el sürücü aksesuarı fiyatı neye göre belirlenir?',
        cevap:
          'Marka ve model, malzeme, kondisyon, beden ve sezonluk kullanım özellikleri fiyatı etkiler. Kullanılmış veya kullanılmamış olması, ambalaj durumu ve dahil olan parçalar da önemlidir. Benzer ürünleri karşılaştırırken temizlik geçmişini ve kişisel kullanım tercihlerini dikkate al.',
      },
    ],
  },

  bakim: {
    baslik: 'İkinci el motosiklet bakım ürünü alırken nelere dikkat etmeli?',
    paragraflar: [
      'Zincir yağı, temizlik spreyi ve vizör temizleyici gibi ürünlerde ambalajın açılıp açılmadığını ve varsa son kullanma bilgisini kontrol et. Açılma zamanı, saklama koşulları ve kalan miktar hakkında satıcıdan açıklama iste. Etiketi okunmayan veya içeriği belirsiz bir ürünü almaktan kaçın.',

      'Kimyasal ürünün motosikletindeki yüzey, kaplama, zincir veya vizör malzemesiyle uyumunu üretici açıklamasından kontrol et. Uygulama, koruyucu önlem ve saklama için üreticinin kullanım talimatlarını izle. Aynı amaçla satılan ürünlerin farklı malzemeler için farklı kullanım koşulları olabileceğini dikkate al.',

      'Şarj ve akü bakım cihazlarında akü tipiyle uyumu, çalışma modlarını, kabloları ve bağlantı uçlarını kontrol et. Kısa süre çalışması, cihazın tüm işlevlerinin ve bağlantılarının sağlıklı olduğunu tek başına göstermez. Sehpalarda model uyumunu, gerekli adaptörleri, kaynak noktalarını ve kaldırma yöntemini üreticinin talimatlarına göre değerlendir.',

      'Bakım ürününü ilan ederken ambalajı, okunaklı etiketi ve varsa tarih bilgisini fotoğrafla; açılma ve saklama durumunu belirt. Cihaz ve sehpalarda model etiketini, bağlantıları, adaptörleri ve kusurları göster. Ayrıntılı açıklamalar alıcının güvenini artırır ve ihtiyacına uygun ürünü seçmesini kolaylaştırır.',
    ],
    sss: [
      {
        soru: 'Açılmış bakım ürününde hangi bilgileri istemeliyim?',
        cevap:
          'Açılma zamanı, saklama koşulları, kalan miktar ve varsa son kullanma bilgisini sor. Ambalajın sızdırıp sızdırmadığını ve ürünün kendi etiketli kabında olup olmadığını öğren. Kullanılabilirliği konusunda belirsizlik varsa üreticinin saklama ve kullanım talimatlarına başvur.',
      },
      {
        soru: 'Şarj cihazının aküme uyumunu nasıl kontrol ederim?',
        cevap:
          'Akünün tipini ve teknik bilgilerini cihazın desteklediği özelliklerle karşılaştır. Gerekli çalışma modu, bağlantı uçları ve kabloları kontrol et. Satıcıdan çalışma durumunu göstermesini iste ve kullanım için ilgili cihazın üretici talimatlarını esas al.',
      },
      {
        soru: 'İkinci el motosiklet sehpasında nelere bakmalıyım?',
        cevap:
          'Motosikletinle ve kaldırma noktalarıyla uyumunu, gerekli adaptörleri ve dahil olan parçaları öğren. Eğilme, çatlak, kaynak onarımı, tekerlek ve bağlantı sorunlarını incele. Kurulum ve kullanımda üreticinin kaldırma ve denge talimatlarını takip et.',
      },
      {
        soru: 'İkinci el motosiklet bakım ürünü fiyatı neye göre belirlenir?',
        cevap:
          'Marka ve model, ürün türü, kondisyon ve dahil olan parçalar fiyatı etkiler. Kimyasal ürünlerde açılma durumu, kalan miktar, saklama geçmişi ve varsa son kullanma bilgisi önemlidir. Cihaz ve sehpalarda çalışma durumu, uyumluluk, kablo ve adaptörlerin eksiksizliğini benzer ilanlarla karşılaştır.',
      },
    ],
  },
};
