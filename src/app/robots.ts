import { MetadataRoute } from 'next';

/**
 * robots.txt — TEK KAYNAK burası.
 *
 * Önceden public/robots.txt da vardı ve bu dosyayı eziyordu: aşağıdaki
 * disallow kuralları hiç yayınlanmadı, canlıda herkese "Allow: /" gidiyordu.
 * Sonuç (8 Ara 2026 nginx günlüğü, ~2 hafta): Googlebot /alarmlarim?…,
 * /giris?devam=…, /kayit?devam=…, /sifremi-unuttum?devam=… adreslerine
 * ~1.850 kez gitti; ilanlara 150, bloga 32 kez. Search Console'da 4.661
 * "noindex ile hariç tutuldu" sayfasının büyük kısmı bu parametreli
 * adresler. Tarama bütçesi değerli sayfalara gitsin diye engelleniyor.
 *
 * /api-backend/ BİLEREK engellenmiyor: Googlebot sayfayı işlerken
 * istemci tarafı bileşenler bu uçlardan veri çekiyor; engellenirse Google
 * bazı bölümleri iskelet olarak görür.
 */
const HESAP_VE_KIMLIK = [
  '/profilim',
  '/ilanlarim',
  '/mesajlarim',
  '/bildirimler',
  '/favoriler',
  '/tekliflerim',
  '/alarmlarim',
  '/giris',
  '/kayit',
  '/sifremi-unuttum',
  '/sifre-sifirla',
  '/email-dogrula',
  '/email-gonderildi',
  '/kullanici-adi',
  '/onaylar',
  '/callback',
  '/api/',
  // Yalnizca mobil uygulamanin WebView'i icin var; dizine girmesi
  // kullaniciyi yaniltir.
  '/turnstile-mobil',
];

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      { userAgent: '*', allow: '/', disallow: HESAP_VE_KIMLIK },
      // public/robots.txt'teki yapay zekâ tarayıcısı izinleri aynen korunuyor.
      {
        userAgent: ['GPTBot', 'ChatGPT-User', 'Google-Extended', 'anthropic-ai', 'ClaudeBot', 'PerplexityBot'],
        allow: '/',
        disallow: HESAP_VE_KIMLIK,
      },
    ],
    sitemap: 'https://motorya.com.tr/sitemap.xml',
  };
}
