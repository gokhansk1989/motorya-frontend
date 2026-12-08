import type { Metadata } from 'next';
import Link from 'next/link';
import { ListingCard } from '@/components/listings/ListingCard';
import Image from 'next/image';
import { notFound, redirect } from 'next/navigation';
import { CITY_MAP, CITIES } from '@/lib/cities';
import { CategoryIcon as CatIcon } from '@/components/icons/CategoryIcons';
import { jsonLdHtml } from '@/lib/jsonLd';
import { SSR_API_URL } from '@/lib/apiBase';
import { bulunmaEki } from '@/lib/turkceEk';
import { robotsIcinIlanSayisi } from '@/lib/seoRobots';

const BASE_URL = 'https://motorya.com.tr';

interface Category {
  id: string; name: string; slug: string; parentId: string | null; iconKey?: string | null;
}

interface CategoryData {
  category: Category;
  children: Category[];
}

interface Listing {
  id: string; slug?: string; title: string; price: string | number;
  images?: { url: string }[]; city?: string; condition: string;
}

async function fetchCategoryData(slug: string): Promise<CategoryData | null> {
  try {
    const res = await fetch(`${SSR_API_URL}/listings/meta/category/${slug}`, { next: { revalidate: 60 } });
    if (!res.ok) {
      console.error(`[kategori/${slug}/sehir] category fetch failed: ${res.status}`);
      return null;
    }
    return await res.json();
  } catch (err) {
    console.error(`[kategori/${slug}/sehir] category fetch error:`, err);
    return null;
  }
}

async function fetchAllL1Categories(): Promise<Category[]> {
  try {
    const res = await fetch(`${SSR_API_URL}/listings/meta/categories`, { next: { revalidate: 300 } });
    if (!res.ok) return [];
    const all: Category[] = await res.json();
    return all.filter(c => !c.parentId);
  } catch (err) {
    console.error('[kategori/sehir] categories fetch error:', err);
    return [];
  }
}

async function fetchListings(categoryId: string, city: string): Promise<Listing[]> {
  try {
    const params = new URLSearchParams({ categoryId, city, limit: '24' });
    const res = await fetch(`${SSR_API_URL}/listings?${params}`, { next: { revalidate: 60 } });
    if (!res.ok) {
      console.error(`[kategori/sehir] listings fetch failed: ${res.status}`);
      return [];
    }
    const data = await res.json();
    return data.items ?? [];
  } catch (err) {
    console.error('[kategori/sehir] listings fetch error:', err);
    return [];
  }
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string; sehir: string }> }): Promise<Metadata> {
  const { slug, sehir } = await params;
  const [data, city] = [await fetchCategoryData(slug), CITY_MAP[sehir]];
  if (!data || !city) return { title: 'Sayfa Bulunamadı' };

  const { category } = data;

  // Şehir × kategori sayfalarının büyük çoğunluğunda hiç ilan yok
  // (11 kategori × 20 şehir = 220 sayfa, 10 ilan). Boş olanlar
  // indekslenmesin. Sayfa bileşeni aynı isteği yapıyor, Next dedupe ediyor.
  const sehirIlanlari = await fetchListings(category.id, city);
  const title = `${city} İkinci El ${category.name}`;
  const socialTitle = `${title} | Motorya`;
  const description = `${city} ilanlarında ikinci el motosiklet ${category.name.toLowerCase()} al ya da sat. E-posta doğrulamalı üyeler, ücretsiz ilan — Motorya'da.`;
  const canonical = `${BASE_URL}/kategori/${slug}/${sehir}`;

  return {
    title,
    description,
    robots: robotsIcinIlanSayisi(sehirIlanlari.length),
    alternates: { canonical },
    keywords: [`${city} ${category.name}`, `${city} ikinci el ${category.name}`],
    openGraph: { title: socialTitle, description, url: canonical, type: 'website' },
  };
}

export const dynamic = 'force-dynamic';

function conditionLabel(c: string) {
  const map: Record<string, string> = {
    NEW: 'Sıfır', LIKE_NEW: 'Sıfır Gibi', GOOD: 'İyi', FAIR: 'Makul', POOR: 'Kullanılmış',
  };
  return map[c] ?? c;
}

// Sehirde ilan yoksa aliciya "baska sehirlerde su an neler var" diye kisa
// bir secki gosteriyoruz; bos sayfadan geri donmek yerine devam edebilsin.
async function fetchDigerSehirler(categoryId: string, city: string): Promise<Listing[]> {
  try {
    const params = new URLSearchParams({ categoryId, limit: '8' });
    const res = await fetch(`${SSR_API_URL}/listings?${params}`, { next: { revalidate: 60 } });
    if (!res.ok) return [];
    const data = await res.json();
    return (data.items ?? []).filter((l: Listing) => l.city !== city).slice(0, 4);
  } catch {
    return [];
  }
}

export default async function CityListingPage({ params }: { params: Promise<{ slug: string; sehir: string }> }) {
  const { slug: catSlug, sehir } = await params;
  const city = CITY_MAP[sehir];
  if (!city) notFound();

  const [catData, l1Categories] = await Promise.all([
    fetchCategoryData(catSlug),
    fetchAllL1Categories(),
  ]);
  if (!catData) redirect('/kategoriler');

  const { category } = catData;
  const listings = await fetchListings(category.id, city);
  const digerSehirler = listings.length === 0
    ? await fetchDigerSehirler(category.id, city)
    : [];

  const isL2 = !!category.parentId;
  const parentL1 = isL2 ? l1Categories.find(c => c.id === category.parentId) ?? null : null;
  const activeL1Slug = isL2 ? (parentL1?.slug ?? null) : catSlug;

  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'CollectionPage',
    name: `${city} İkinci El ${category.name}`,
    description: `${bulunmaEki(city)} satılık ikinci el ${category.name.toLowerCase()} ilanları`,
    url: `${BASE_URL}/kategori/${catSlug}/${sehir}`,
    breadcrumb: {
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Anasayfa', item: BASE_URL },
        { '@type': 'ListItem', position: 2, name: category.name, item: `${BASE_URL}/kategori/${catSlug}` },
        { '@type': 'ListItem', position: 3, name: `${city} ${category.name}`, item: `${BASE_URL}/kategori/${catSlug}/${sehir}` },
      ],
    },
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLdHtml(jsonLd) }} />
      <div className="m-wrap" style={{ paddingTop: 32, paddingBottom: 64 }}>

        {/* Breadcrumb */}
        <nav style={{ fontSize: 13, color: 'var(--ink-3)', marginBottom: 20, display: 'flex', gap: 6, alignItems: 'center', flexWrap: 'wrap' }}>
          <Link href="/" style={{ color: 'var(--ink-3)', textDecoration: 'none' }}>Anasayfa</Link>
          <span>›</span>
          {parentL1 && <>
            <Link href={`/kategori/${parentL1.slug}`} style={{ color: 'var(--ink-3)', textDecoration: 'none' }}>{parentL1.name}</Link>
            <span>›</span>
          </>}
          <Link href={`/kategori/${catSlug}`} style={{ color: 'var(--ink-3)', textDecoration: 'none' }}>{category.name}</Link>
          <span>›</span>
          <span style={{ color: 'var(--ink)' }}>{city}</span>
        </nav>

        <h1 className="m-display" style={{ fontSize: 28, marginBottom: 8, display: 'flex', alignItems: 'center', gap: 12 }}>
          <CatIcon slug={catSlug} size={32} iconUrl={category.iconKey} /> {city} İkinci El {category.name}
        </h1>
        <p style={{ color: 'var(--ink-3)', fontSize: 15, marginBottom: 20 }}>
          {bulunmaEki(city)} {listings.length > 0 ? `${listings.length}+ ` : ''}ikinci el motosiklet {category.name.toLowerCase()} ilanı. Kargoyla ya da yüz yüze teslim.
        </p>

        {/* L1 kategori navigasyonu — şehir bağlamını korur */}
        <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap', marginBottom: 28 }}>
          {l1Categories.map(cat => (
            <Link key={cat.slug} href={`/kategori/${cat.slug}/${sehir}`} className="m-chip"
              style={{ height: 34, fontSize: 13, textDecoration: 'none',
                background: cat.slug === activeL1Slug ? 'var(--accent)' : undefined,
                color: cat.slug === activeL1Slug ? '#fff' : undefined }}>
              <CatIcon slug={cat.slug} size={21} iconUrl={cat.iconKey} /> {cat.name}
            </Link>
          ))}
        </div>

        {listings.length === 0 ? (
          <div style={{ padding: '40px 0' }}>
            <div style={{ textAlign: 'center', color: 'var(--ink-3)', marginBottom: 28 }}>
              <img src="/icons/empty-listing.webp" alt="" width={100} height={100} style={{ objectFit: 'contain', opacity: 0.85, display: 'block', margin: '0 auto 16px' }} />
              <p style={{ fontSize: 18, marginBottom: 8, color: 'var(--ink)' }}>
                Şu an {bulunmaEki(city)} {category.name.toLowerCase()} ilanı yok
              </p>
              <p style={{ fontSize: 14, marginBottom: 20 }}>
                Haber verelim, başka şehirlere bakalım ya da ilk ilanı sen ver.
              </p>
              {/* Alarm, kayitli arama altyapisini kullaniyor; bu altyapi hem
                  kategori hem sehir kosulunu destekliyor, yani dugme gercek
                  bir is yapiyor. Giris gerekiyorsa secilen kosullar adres
                  uzerinden tasiniyor ve giristen sonra korunuyor. */}
              <div style={{ display: 'flex', gap: 10, justifyContent: 'center', flexWrap: 'wrap' }}>
                <Link
                  href={`/alarmlarim?yeni=1&categoryId=${category.id}&city=${encodeURIComponent(city)}&label=${encodeURIComponent(`${category.name} · ${city}`)}`}
                  className="m-btn m-btn-primary"
                  style={{ display: 'inline-flex', textDecoration: 'none' }}
                >
                  {bulunmaEki(city)} yeni ilan gelince haber ver
                </Link>
                <Link href={`/kategori/${catSlug}`} className="m-btn" style={{ display: 'inline-flex', textDecoration: 'none' }}>
                  Tüm {category.name} ilanları
                </Link>
                <Link href="/ilan-ver" className="m-btn m-btn-ghost" style={{ display: 'inline-flex', textDecoration: 'none' }}>
                  İlk ilanı sen ver
                </Link>
              </div>
            </div>

            {digerSehirler.length > 0 && (
              <div>
                <h2 className="m-display" style={{ fontSize: 17, margin: '0 0 12px' }}>
                  Başka şehirlerdeki {category.name.toLowerCase()} ilanları
                </h2>
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(200px, 1fr))', gap: 16 }}>
                  {digerSehirler.map(l => (<ListingCard key={l.id} listing={l as any} />))}
                </div>
              </div>
            )}
          </div>
        ) : (
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(200px, 1fr))', gap: 16 }}>
            {listings.map((l, i) => (<ListingCard key={l.id} listing={l as any} sira={i} />))}
          </div>
        )}

        {/* İç linkler: diğer şehirler */}
        <section style={{ marginTop: 48 }}>
          <h2 style={{ fontSize: 16, fontWeight: 700, marginBottom: 14, color: 'var(--ink-2)' }}>
            Diğer şehirlerde {category.name}
          </h2>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8 }}>
            {CITIES.filter(([k]) => k !== sehir).map(([citySlug, cityName]) => (
              <Link key={citySlug} href={`/kategori/${catSlug}/${citySlug}`} className="m-chip" style={{ height: 32, fontSize: 13 }}>
                {cityName}
              </Link>
            ))}
          </div>
        </section>

      </div>
    </>
  );
}
