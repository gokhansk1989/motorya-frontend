import { notFound, permanentRedirect } from 'next/navigation';
import Link from 'next/link';
import Image from 'next/image';
import { ChevronRight, PackageSearch } from 'lucide-react';
import { CategoryIcon as CatIcon } from '@/components/icons/CategoryIcons';
import { EmptyState } from '@/components/ui/EmptyState';
import { jsonLdHtml } from '@/lib/jsonLd';
import { MARKA_ICERIK } from '@/lib/markaIcerik';
import { SSR_API_URL } from '@/lib/apiBase';
import { robotsIcinIlanSayisi } from '@/lib/seoRobots';
import { formatPrice } from '@/lib/utils';

// Bu sayfa API'ye kendi GENEL adresimiz üzerinden gidiyordu: istek sunucudan
// çıkıp Cloudflare'e dönüyor, kenar kurallarına takılıyor ve sunucunun kendi
// isteği 403 alabiliyordu. Diğer sunucu sayfaları bu yüzden SSR_API_URL'e
// geçirilmişti; burası atlanmış. SSR_API_URL sunucuda iç adrese (127.0.0.1),
// tarayıcıda genel adrese çözülüyor.
const API = SSR_API_URL;

async function getCategory(slug: string) {
  try {
    const res = await fetch(`${API}/listings/meta/category/${slug}`, { next: { revalidate: 60 } });
    if (!res.ok) {
      console.error(`[kategori/${slug}/marka] category fetch failed: ${res.status}`);
      return null;
    }
    // API { category, children } donduruyor; bu sayfa dogrudan
    // category.name/id okuyordu, ikisi de undefined geliyordu: baslik
    // genel kaliyor, ilanlar kategoriye gore suzulmuyordu.
    const j = await res.json();
    return j?.category ?? j;
  } catch (err) {
    console.error(`[kategori/${slug}/marka] category fetch error:`, err);
    return null;
  }
}

async function getBrandsForCategory(categorySlug: string) {
  try {
    const res = await fetch(`${API}/listings/meta/brands-by-category/${categorySlug}`, { next: { revalidate: 60 } });
    if (!res.ok) {
      console.error(`[kategori/${categorySlug}/marka] brands fetch failed: ${res.status}`);
      return [];
    }
    return await res.json();
  } catch (err) {
    console.error(`[kategori/${categorySlug}/marka] brands fetch error:`, err);
    return [];
  }
}

async function getListings(categorySlug: string, brandSlug: string) {
  try {
    const [category, brands] = await Promise.all([
      getCategory(categorySlug),
      getBrandsForCategory(categorySlug),
    ]);
    if (!category) return { items: [], total: 0 };
    const brand = (brands as any[]).find((b: any) => b.slug === brandSlug);
    if (!brand) return { items: [], total: 0 };
    const res = await fetch(
      `${API}/listings?categoryId=${category.id}&brandId=${brand.id}&limit=24&sort=newest`,
      { next: { revalidate: 60 } }
    );
    if (!res.ok) {
      console.error(`[kategori/${categorySlug}/marka/${brandSlug}] listings fetch failed: ${res.status}`);
      return { items: [], total: 0 };
    }
    // API toplamı meta.total içinde veriyor; hata dallarıyla aynı şekli
    // döndürmek için burada düzleştiriyoruz (önceden yanıt olduğu gibi
    // dönüyordu, yani total yalnızca hata durumunda tanımlıydı).
    const json = await res.json();
    return { items: json.items ?? [], total: json.meta?.total ?? 0 };
  } catch (err) {
    console.error(`[kategori/${categorySlug}/marka/${brandSlug}] listings fetch error:`, err);
    return { items: [], total: 0 };
  }
}

interface Props { params: Promise<{ slug: string; brand: string }> }

export async function generateMetadata({ params }: Props) {
  const { slug, brand: brandSlug } = await params;
  const [category, brands] = await Promise.all([getCategory(slug), getBrandsForCategory(slug)]);
  if (!category?.name) return {};
  const brand = (brands as any[]).find((b: any) => b.slug === brandSlug);
  if (!brand?.name) return {};
  const catName = category.name as string;
  const brandName = brand.name as string;

  // Markada hiç ilan kalmamışsa sayfa indekslenmesin — kategori × marka
  // kombinasyonları en çok boş sayfa üreten kırılım.
  const { total = 0 } = (await getListings(slug, brandSlug)) as { total?: number };
  // Marka soneki kök layout'taki title template'inden gelir; OG başlığı
  // template'ten geçmediği için markayı ona ayrıca ekliyoruz.
  const title = `İkinci El ${brandName} ${catName}`;
  const socialTitle = `${title} | Motorya`;
  const description = `Motorya'da ${brandName} ${catName} ilanları. İkinci el ${brandName} ${catName.toLowerCase()} al sat. Ücretsiz ilan, platform içi mesajlaşma.`;
  return {
    title,
    description,
    keywords: `${brandName} ${catName} ikinci el, ${brandName} ${catName.toLowerCase()} fiyatları, ikinci el ${brandName}`,
    robots: robotsIcinIlanSayisi(total),
    // Kok layout'un canonical'i (ana sayfa) miras kaliyordu.
    alternates: { canonical: `https://motorya.com.tr/kategori/${slug}/marka/${brandSlug}` },
    openGraph: { title: socialTitle, description, url: `https://motorya.com.tr/kategori/${slug}/marka/${brandSlug}` },
  };
}

export const dynamic = 'force-dynamic';

export async function generateStaticParams() {
  return [];
}

export default async function CategoryBrandPage({ params }: Props) {
  const { slug, brand: brandSlug } = await params;
  const [category, brands] = await Promise.all([getCategory(slug), getBrandsForCategory(slug)]);
  if (!category) permanentRedirect('/kategoriler');

  // Marka bu kategoride yoksa kategori sayfasına kalıcı olarak yönlendir.
  //
  // Önceden 404 dönüyordu ve Search Console'da 16 sayfa "Bulunamadı" olarak
  // raporlanıyordu. Bu sayfalar bir zamanlar vardı: o markadaki son ilan
  // silinince adres birdenbire 404'e düşüyor. Oysa kullanıcının aradığı şey
  // hâlâ var, bir üst kırılımda — kategori sayfası. 404 Google'a "bu adres
  // artık yok" der ve biriken sinyali çöpe atar; kalıcı yönlendirme ise o
  // sinyali kategori sayfasına aktarır ve ziyaretçiyi boş ekranla
  // karşılamaz. Kategorinin kendisi gerçekten yoksa 404 doğru kalıyor.
  const brand = (brands as any[]).find((b: any) => b.slug === brandSlug);
  if (!brand) permanentRedirect(`/kategori/${slug}`);

  const data = await getListings(slug, brandSlug);
  const listings: any[] = data.items ?? [];

  const jsonLd = {
    '@context': 'https://schema.org', '@type': 'CollectionPage',
    name: `İkinci El ${brand.name} ${category.name}`,
    description: `Motorya'da ${brand.name} ${category.name} ilanları`,
    url: `https://motorya.com.tr/kategori/${slug}/marka/${brandSlug}`,
  };

  const rehber = MARKA_ICERIK[`${slug}/${brandSlug}`];

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLdHtml(jsonLd) }} />
      {rehber && (
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLdHtml({
          '@context': 'https://schema.org', '@type': 'FAQPage',
          mainEntity: rehber.sss.map(q => ({ '@type': 'Question', name: q.soru, acceptedAnswer: { '@type': 'Answer', text: q.cevap } })),
        }) }} />
      )}
      <div className="m-wrap" style={{ paddingTop: 28, paddingBottom: 64 }}>
        {/* Breadcrumb */}
        <div style={{ display: 'flex', alignItems: 'center', gap: 6, color: 'var(--ink-3)', fontSize: 12.5, marginBottom: 20, flexWrap: 'wrap' }}>
          <Link href="/" style={{ color: 'var(--ink-3)' }}>Keşfet</Link>
          <ChevronRight size={13} style={{ opacity: 0.5 }} />
          <Link href={`/kategori/${slug}`} style={{ color: 'var(--ink-3)' }}>{category.name}</Link>
          <ChevronRight size={13} style={{ opacity: 0.5 }} />
          <span style={{ color: 'var(--ink-2)' }}>{brand.name}</span>
        </div>

        {/* Header */}
        <div style={{ marginBottom: 32 }}>
          <h1 className="m-display" style={{ fontSize: 'clamp(24px, 4vw, 36px)', margin: '0 0 8px' }}>
            <CatIcon slug={slug} size={36} /> İkinci El {brand.name} {category.name}
          </h1>
          <p style={{ color: 'var(--ink-3)', fontSize: 14.5 }}>
            {listings.length > 0 ? `${data.total ?? listings.length} ilan bulundu` : 'Bu kombinasyon için ilan bekleniyor'}
          </p>
        </div>

        {/* Diğer markalar */}
        {brands.length > 1 && (
          <div style={{ marginBottom: 28 }}>
            <p style={{ fontSize: 12, color: 'var(--ink-3)', textTransform: 'uppercase', letterSpacing: '0.05em', marginBottom: 8 }}>Diğer Markalar</p>
            <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
              {(brands as any[]).map((b: any) => (
                <Link key={b.slug} href={`/kategori/${slug}/marka/${b.slug}`}
                  className="m-chip"
                  style={{ height: 32, fontSize: 12.5, textDecoration: 'none',
                    background: b.slug === brandSlug ? 'var(--accent)' : undefined,
                    color: b.slug === brandSlug ? '#fff' : undefined }}>
                  {b.name} <span style={{ opacity: 0.6, fontSize: 11 }}>({b.listingCount})</span>
                </Link>
              ))}
            </div>
          </div>
        )}

        {/* İlan grid */}
        {listings.length === 0 ? (
          <div style={{ padding: '40px 0' }}>
            <EmptyState icon={<PackageSearch size={44} />} title={`Henüz ${brand.name} ${category.name} ilanı yok`} sub="İlk ilanı sen ver!" />
            <div style={{ textAlign: 'center', marginTop: 4 }}>
              <Link href="/ilan-ver" className="m-btn m-btn-primary" style={{ display: 'inline-flex', textDecoration: 'none' }}>
                İlan Ver
              </Link>
            </div>
          </div>
        ) : (
          <div className="m-listing-grid">
            {listings.map((listing: any, sira: number) => {
              const listingSlug = listing.slug ?? `${listing.title?.toLowerCase().replace(/[^a-z0-9]+/g, '-')}-${listing.id.slice(-6)}`;
              return (
                <Link key={listing.id} href={`/ilan/${listingSlug}`} style={{ textDecoration: 'none' }}>
                  <div className="m-surface" style={{ overflow: 'hidden', borderRadius: 'var(--radius)', cursor: 'pointer' }}>
                    <div style={{ position: 'relative', aspectRatio: '4/3', background: 'var(--bg-3)', overflow: 'hidden' }}>
                      {listing.images?.[0] ? (
                        <Image src={listing.images[0].url} alt={listing.title} fill
                          sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 240px"
                          style={{ objectFit: 'cover' }}
                          // İlk satır ekranın üstünde: lazy yüklenince mobilde LCP
                          // görseli geç iniyordu (PageSpeed LCP 4,8 sn).
                          loading={sira < 4 ? 'eager' : 'lazy'}
                          preload={sira === 0}
                          fetchPriority={sira === 0 ? 'high' : undefined} />
                      ) : (
                        <div style={{ width: '100%', height: '100%', display: 'grid', placeItems: 'center' }}><CatIcon slug={slug} size={48} /></div>
                      )}
                    </div>
                    <div style={{ padding: '12px 14px' }}>
                      <p style={{ fontSize: 13.5, fontWeight: 600, margin: '0 0 6px', lineHeight: 1.3, overflow: 'hidden', display: '-webkit-box', WebkitLineClamp: 2, WebkitBoxOrient: 'vertical' }}>
                        {listing.title}
                      </p>
                      <p style={{ fontFamily: 'var(--font-mono)', fontWeight: 700, fontSize: 15, color: 'var(--accent)', margin: 0 }}>
                        {formatPrice(Number(listing.price))}
                      </p>
                      {listing.city && <p style={{ fontSize: 11.5, color: 'var(--ink-3)', marginTop: 4 }}>{listing.city}</p>}
                    </div>
                  </div>
                </Link>
              );
            })}
          </div>
        )}

        {rehber && (
          <section style={{ marginTop: 40, maxWidth: 760 }}>
            <h2 className="m-display" style={{ fontSize: 22, margin: '0 0 14px' }}>İkinci el {brand.name} {category.name.toLocaleLowerCase('tr')} alırken</h2>
            {rehber.giris.map((p, i) => (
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
      </div>
    </>
  );
}
