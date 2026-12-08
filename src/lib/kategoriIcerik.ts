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
};
