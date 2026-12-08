import type { Metadata } from 'next';
import Link from 'next/link';
import React from 'react';
import { ListingCard } from '@/components/listings/ListingCard';
import Image from 'next/image';
import { SlidersHorizontal } from 'lucide-react';
import { notFound, redirect } from 'next/navigation';
import { AdSlot } from '@/components/ui/AdSlot';
import { CategoryIcon as CatIcon } from '@/components/icons/CategoryIcons';
import { CITIES } from '@/lib/cities';
import { jsonLdHtml } from '@/lib/jsonLd';
import { KATEGORI_ICERIK } from '@/lib/kategoriIcerik';
import { SSR_API_URL } from '@/lib/apiBase';
import { robotsIcinIlanSayisi } from '@/lib/seoRobots';

const BASE_URL = 'https://motorya.com.tr';

interface Category {
  id: string; name: string; slug: string; parentId: string | null; iconKey?: string | null;
}

interface CategoryData {
  category: Category;
  children: Category[];
  grandchildren: Category[];
}

interface Listing {
  id: string; slug?: string; title: string; price: string | number;
  images?: { url: string }[]; city?: string; condition: string;
}

/**
 * Bu kategoride ilanı olan şehirler. Sayfa önceden 81 şehrin hepsine
 * bağlantı veriyordu; çoğu boş ve noindex. Googlebot son iki haftada boş
 * şehir sayfalarını 559 kez tararken kategori sayfalarını bir elin
 * parmakları kadar taradı: tarama bütçesi boş sayfalara gidiyordu.
 */
async function ilanliSehirler(slug: string): Promise<Set<string>> {
  try {
    const res = await fetch(`${SSR_API_URL}/listings/meta/facets?categorySlug=${slug}`, { next: { revalidate: 300 } });
    if (!res.ok) return new Set();
    const j = await res.json();
    return new Set(((j.cities ?? []) as { value: string; count: number }[])
      .filter(c => c.count > 0).map(c => c.value.toLocaleLowerCase('tr')));
  } catch {
    return new Set();
  }
}

async function fetchCategoryData(slug: string): Promise<CategoryData | null> {
  try {
    const res = await fetch(`${SSR_API_URL}/listings/meta/category/${slug}`, { next: { revalidate: 60 } });
    if (!res.ok) {
      console.error(`[kategori/${slug}] category fetch failed: ${res.status}`);
      return null;
    }
    return await res.json();
  } catch (err) {
    console.error(`[kategori/${slug}] category fetch error:`, err);
    return null;
  }
}

async function fetchListings(categoryId: string, city?: string): Promise<{ items: Listing[]; total: number }> {
  try {
    const params = new URLSearchParams({ categoryId, limit: '48', page: '1' });
    if (city) params.set('city', city);
    const res = await fetch(`${SSR_API_URL}/listings?${params}`, { next: { revalidate: 60 } });
    if (!res.ok) {
      console.error(`[kategori] listings fetch failed for categoryId=${categoryId}: ${res.status}`);
      return { items: [], total: 0 };
    }
    const data = await res.json();
    return { items: data.items || [], total: data.meta?.total ?? 0 };
  } catch (err) {
    console.error(`[kategori] listings fetch error for categoryId=${categoryId}:`, err);
    return { items: [], total: 0 };
  }
}

async function fetchAllL1Categories(): Promise<Category[]> {
  try {
    const res = await fetch(`${SSR_API_URL}/listings/meta/categories`, { next: { revalidate: 300 } });
    if (!res.ok) {
      console.error(`[kategori] categories fetch failed: ${res.status}`);
      return [];
    }
    const all: Category[] = await res.json();
    return all.filter(c => !c.parentId);
  } catch (err) {
    console.error('[kategori] categories fetch error:', err);
    return [];
  }
}

export const dynamic = 'force-dynamic';

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const data = await fetchCategoryData(slug);
  if (!data) return { title: 'Kategori Bulunamadı' };

  const { category } = data;

  // Sayfada hiç ilan yoksa indekslenmesin. Sayfa bileşeni birazdan aynı
  // isteği aynı seçeneklerle yapıyor, Next bunu tek fetch'e indiriyor —
  // ekstra bir tur maliyeti yok.
  const { total } = await fetchListings(category.id);

  // Marka soneki kök layout'taki title template'inden gelir; OG başlığı
  // template'ten geçmediği için markayı ona ayrıca ekliyoruz.
  const title = `İkinci El ${category.name}`;
  const socialTitle = `${title} | Motorya`;
  const description = `İkinci el motosiklet ${category.name.toLowerCase()} al ya da sat. Türkiye genelinde e-posta doğrulamalı üyeler, ücretsiz ilan. Motorya'da ${category.name} ilanlarını incele.`;
  const canonical = `${BASE_URL}/kategori/${slug}`;

  return {
    title,
    description,
    keywords: [`ikinci el ${category.name}`, `motosiklet ${category.name}`, `${category.name} satış`, `${category.name} fiyatları`],
    robots: robotsIcinIlanSayisi(total),
    alternates: { canonical },
    openGraph: { title: socialTitle, description, url: canonical, type: 'website' },
  };
}

function conditionLabel(c: string) {
  const map: Record<string, string> = {
    NEW: 'Sıfır', LIKE_NEW: 'Sıfır Gibi', GOOD: 'İyi', FAIR: 'Makul', POOR: 'Kullanılmış',
  };
  return map[c] ?? c;
}

export default async function CategoryPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const [catData, l1Categories, doluSehirler] = await Promise.all([
    fetchCategoryData(slug),
    fetchAllL1Categories(),
    ilanliSehirler(slug),
  ]);

  // Gecersiz kategori slug'i (orn. /kategori/media — bot/eski index)
  // notFound yerine ana kategori sayfasina yonlendiriliyor: kullanici
  // bos 404 yerine kategorileri goruyor, 404 gurultusu de kesiliyor.
  if (!catData) redirect('/kategoriler');

  const { items: listings, total } = await fetchListings(catData.category.id);

  const { category, children } = catData;

  // L2 sayfasında parent L1'i bul, ve parent'ın alt kategorilerini getir
  const isL2 = !!category.parentId;
  const parentL1 = isL2 ? l1Categories.find(c => c.id === category.parentId) ?? null : null;
  const activeL1Slug = isL2 ? (parentL1?.slug ?? null) : slug;

  // L2 ise kardeş kategorileri (parent'ın children'ı) getir
  const siblingData = isL2 && parentL1 ? await fetchCategoryData(parentL1.slug) : null;
  const subcategories = isL2 ? (siblingData?.children ?? []) : children;

  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'CollectionPage',
    name: `İkinci El ${category.name}`,
    description: `İkinci el motosiklet ${category.name.toLowerCase()} al-sat. Motorya Türkiye motosiklet ekipman pazarı.`,
    url: `${BASE_URL}/kategori/${slug}`,
    numberOfItems: total,
    ...(listings.length > 0 && {
      mainEntity: {
        '@type': 'ItemList',
        itemListElement: listings.slice(0, 10).map((l, i) => ({
          '@type': 'ListItem',
          position: i + 1,
          url: `${BASE_URL}/ilan/${l.slug ?? l.id}`,
          name: l.title,
        })),
      },
    }),
  };

  const rehber = KATEGORI_ICERIK[slug];
  const sehirLinkleri = CITIES.filter(([, ad]) => doluSehirler.has(ad.toLocaleLowerCase('tr')));

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLdHtml(jsonLd) }} />
      {rehber && (
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLdHtml({
          '@context': 'https://schema.org', '@type': 'FAQPage',
          mainEntity: rehber.sss.map(q => ({ '@type': 'Question', name: q.soru, acceptedAnswer: { '@type': 'Answer', text: q.cevap } })),
        }) }} />
      )}
      <div className="m-wrap" style={{ paddingBottom: 48 }}>

        {/* Breadcrumb */}
        <div style={{ padding: '20px 0 0', display: 'flex', alignItems: 'center', gap: 6, color: 'var(--ink-3)', fontSize: 12.5 }}>
          <Link href="/" style={{ color: 'var(--ink-3)' }}>Keşfet</Link>
          <span style={{ opacity: 0.5 }}>›</span>
          {parentL1 && <>
            <Link href={`/kategori/${parentL1.slug}`} style={{ color: 'var(--ink-3)' }}>{parentL1.name}</Link>
            <span style={{ opacity: 0.5 }}>›</span>
          </>}
          <span style={{ color: 'var(--ink-2)' }}>{category.name}</span>
        </div>

        {/* Header */}
        <div style={{ padding: '16px 0 24px' }}>
          <h1 className="m-display" style={{ fontSize: 28, margin: '0 0 8px', display: 'flex', alignItems: 'center', gap: 12 }}>
            <CatIcon slug={slug} size={40} iconUrl={category.iconKey} /> İkinci El {category.name}
          </h1>
          {/* Filtreye giris sonuc sayisinin yaninda: alttaki baglanti
              ilanlarin altinda kaldigi icin gorulmuyordu. Ayri bir filtre
              arayuzu kurmuyor, kategori secili halde aramaya goturuyor. */}
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 12, flexWrap: 'wrap' }}>
            <p style={{ color: 'var(--ink-3)', fontSize: 14.5, margin: 0 }}>
              {total > 0 ? `${total.toLocaleString('tr-TR')} ilan bulundu` : 'Bu kategoride ilan bekleniyor'}
            </p>
            {total > 0 && (
              <Link href={`/ara?categoryId=${category.id}`} className="m-btn" style={{ height: 44, gap: 7, fontSize: 14, textDecoration: 'none' }}>
                <SlidersHorizontal size={16} aria-hidden="true" /> Filtrele
              </Link>
            )}
          </div>
        </div>

        {/* L1 kategori navigasyonu.

            Mobilde sarmak yerine tek satır yatay kayıyor (m-kat-serit).
            Ölçümde 11 kategori telefonda 5 satıra sarıyor, alt kategoriler
            de altında ayrı bir blok olunca navigasyon ~390px tutuyor ve ilk
            ilan 637. piksele düşüyordu — 812px'lik bir ekranda kaydırmadan
            tek ürün görünmüyor. Bağlantılar aynen kalıyor, yalnızca
            dizilişleri değişiyor; adresler ve dizine giren sayfalar
            etkilenmiyor. Masaüstünde sarma davranışı korunuyor. */}
        <div className="m-kat-serit-sar" style={{ marginBottom: subcategories.length > 0 ? 16 : 28 }}>
        <div className="m-kat-serit" style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
          {l1Categories.map(cat => (
            <Link key={cat.slug} href={`/kategori/${cat.slug}`} className="m-chip"
              style={{ height: 34, fontSize: 13, textDecoration: 'none',
                background: cat.slug === activeL1Slug ? 'var(--accent)' : undefined,
                color: cat.slug === activeL1Slug ? '#fff' : undefined }}>
              <CatIcon slug={cat.slug} size={21} iconUrl={cat.iconKey} /> {cat.name}
            </Link>
          ))}
        </div>
        </div>

        {/* Alt kategoriler — L1'de children, L2'de kardeşler */}
        {subcategories.length > 0 && (
          <div style={{ marginBottom: 28 }}>
            <p style={{ fontSize: 12, color: 'var(--ink-3)', margin: '0 0 8px', textTransform: 'uppercase', letterSpacing: '0.05em' }}>
              Alt Kategoriler
            </p>
            <div className="m-kat-serit-sar">
            <div className="m-kat-serit" style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
              {subcategories.map(child => (
                <Link key={child.slug} href={`/kategori/${child.slug}`} className="m-chip"
                  style={{ height: 32, fontSize: 12.5, textDecoration: 'none',
                    border: '1px solid var(--accent)', color: 'var(--accent)',
                    background: child.slug === slug ? 'var(--accent)' : undefined,
                    ...(child.slug === slug ? { color: '#fff' } : {}) }}>
                  {child.name}
                </Link>
              ))}
            </div>
            </div>
          </div>
        )}

        {/* İlan grid */}
        {listings.length === 0 ? (
          <div style={{ textAlign: 'center', padding: '64px 0', color: 'var(--ink-3)' }}>
            <img src="/icons/empty-listing.webp" alt="" width={100} height={100} style={{ objectFit: 'contain', marginBottom: 16, opacity: 0.85, display: 'block', margin: '0 auto 16px' }} />
            <p style={{ fontSize: 18, marginBottom: 8, color: 'var(--ink)' }}>Bu kategoride henüz ilan yok</p>
            <p style={{ fontSize: 14, marginBottom: 20 }}>Haber verelim ya da ilk ilanı sen ver.</p>
            {/* Alarm kayitli arama altyapisini kullaniyor ve kategori kosulunu
                destekliyor; dugme gercek bir alarm olusturuyor. */}
            <div style={{ display: 'flex', gap: 10, justifyContent: 'center', flexWrap: 'wrap' }}>
              <Link
                href={`/alarmlarim?yeni=1&categoryId=${category.id}&label=${encodeURIComponent(`${category.name} Alarmı`)}`}
                className="m-btn m-btn-primary"
                style={{ display: 'inline-flex', textDecoration: 'none' }}
              >
                Yeni ilan gelince haber ver
              </Link>
              <Link href="/ara" className="m-btn" style={{ display: 'inline-flex', textDecoration: 'none' }}>
                Tüm ilanlara bak
              </Link>
              <Link href="/ilan-ver" className="m-btn m-btn-ghost" style={{ display: 'inline-flex', textDecoration: 'none' }}>
                İlk ilanı sen ver
              </Link>
            </div>
          </div>
        ) : (
          <>
            {/* Kart başlıkları h3; h1'den doğrudan h3'e atlamasın (erişilebilirlik) */}
            <h2 className="sr-only">{category.name} ilanları</h2>
            <div className="m-listing-grid m-listing-grid--sonuc">
              {listings.map((listing, i) => (
                <React.Fragment key={listing.id}>
                  <ListingCard listing={listing as any} sira={i} />
                  {(i + 1) % 8 === 0 && (
                    <div style={{ gridColumn: '1/-1' }}>
                      <AdSlot slot={process.env.NEXT_PUBLIC_ADSENSE_SLOT_LISTING ?? ''} format="auto" />
                    </div>
                  )}
                </React.Fragment>
              ))}
            </div>

            {/* Ara bağlantısı */}
            <div style={{ textAlign: 'center', marginTop: 24 }}>
              <Link href={`/ara?categoryId=${catData.category.id}`} className="m-btn"
                style={{ textDecoration: 'none', display: 'inline-flex' }}>
                Tümünü Gör & Filtrele
              </Link>
            </div>
          </>
        )}

        {/* Şehir linkleri — yalnızca ilanı olan şehirler */}
        {sehirLinkleri.length > 0 && <div style={{ marginTop: 48, marginBottom: 32 }}>
          <h2 style={{ fontSize: 15, fontWeight: 700, color: 'var(--ink-2)', marginBottom: 12 }}>
            Şehre Göre {category.name}
          </h2>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8 }}>
            {sehirLinkleri.map(([citySlug, cityName]) => (
              <Link key={citySlug} href={`/kategori/${slug}/${citySlug}`} className="m-chip"
                style={{ height: 32, fontSize: 12.5, textDecoration: 'none' }}>
                {cityName}
              </Link>
            ))}
          </div>
        </div>}

        {rehber && (
          <section style={{ marginTop: 40, maxWidth: 760 }}>
            <h2 className="m-display" style={{ fontSize: 22, margin: '0 0 14px' }}>{rehber.baslik}</h2>
            {rehber.paragraflar.map((p, i) => (
              <p key={i} style={{ color: 'var(--ink-2)', fontSize: 15, lineHeight: 1.7, margin: '0 0 14px' }}>{p}</p>
            ))}
            <h2 className="m-display" style={{ fontSize: 20, margin: '28px 0 10px' }}>Sıkça sorulanlar</h2>
            {rehber.sss.map(q => (
              <details key={q.soru} style={{ borderBottom: '1px solid var(--line-soft)', padding: '12px 0' }}>
                <summary style={{ cursor: 'pointer', fontWeight: 600, fontSize: 15, color: 'var(--ink)' }}>{q.soru}</summary>
                <p style={{ color: 'var(--ink-2)', fontSize: 14.5, lineHeight: 1.65, margin: '8px 0 0' }}>{q.cevap}</p>
              </details>
            ))}
          </section>
        )}

        {/* CTA */}
        <div style={{ marginTop: 32, padding: '24px', background: 'var(--bg-2)', borderRadius: 'var(--radius)', border: '1px solid var(--line-soft)', textAlign: 'center' }}>
          <h2 className="m-display" style={{ fontSize: 18, margin: '0 0 8px' }}>
            Satmak istediğin {category.name} var mı?
          </h2>
          <p style={{ color: 'var(--ink-3)', fontSize: 14, margin: '0 0 16px' }}>
            Motorya'da ilanını ücretsiz ver, motosiklet ekipmanı arayan alıcılara ulaş.
          </p>
          <Link href="/ilan-ver" className="m-btn m-btn-primary" style={{ display: 'inline-flex', textDecoration: 'none' }}>
            Ücretsiz İlan Ver
          </Link>
        </div>
      </div>
    </>
  );
}
