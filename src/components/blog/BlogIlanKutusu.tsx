import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { ListingCard } from '@/components/listings/ListingCard';
import { SSR_API_URL } from '@/lib/apiBase';

/**
 * Blog yazısının altında, konusuyla ilgili ilanlar.
 *
 * Blog trafik getiriyor ama okuyucuyu ilanlara taşımıyordu: yazının
 * sonundaki tek düğme ana sayfaya gidiyordu. Bu kutu hem okuyucuyu ilgili
 * ilanlara götürür hem de kategori sayfalarına iç bağlantı verir (Google
 * için "bu sayfa önemli" sinyali).
 *
 * Konu eşlemesi başlık + etiketlerdeki anahtar kelimelerle yapılıyor; ilk
 * eşleşen kategori kazanır, sıra bu yüzden özelden genele. Eşleşme yoksa
 * en yeni ilanlar gösterilir.
 */
const KONULAR: { kelimeler: string[]; slug: string; ad: string }[] = [
  { kelimeler: ['kask', 'shoei', 'arai', 'agv', 'ece 22'], slug: 'kask', ad: 'Kask' },
  { kelimeler: ['eldiven'], slug: 'eldiven', ad: 'Eldiven' },
  { kelimeler: ['bot', 'çizme', 'cizme'], slug: 'bot-cizme', ad: 'Bot / Çizme' },
  { kelimeler: ['pantolon'], slug: 'pantolon', ad: 'Pantolon' },
  { kelimeler: ['airbag', 'koruyucu', 'en 1621', 'sırt'], slug: 'koruma', ad: 'Koruma Ekipmanları' },
  { kelimeler: ['çanta', 'canta', 'kamp', 'topcase'], slug: 'canta', ad: 'Çanta' },
  { kelimeler: ['egzoz', 'akrapovic', 'fren', 'zincir', 'lastik', 'statör', 'akü'], slug: 'yedek-parca', ad: 'Yedek Parça' },
  { kelimeler: ['interkom', 'intercom', 'sena', 'cardo', 'led', 'far', 'gps'], slug: 'aksesuar', ad: 'Aksesuar' },
  { kelimeler: ['mont', 'ceket', 'yağmurluk', 'gore-tex', 'dainese', 'alpinestars', 'ekipman', 'kış'], slug: 'mont', ad: 'Mont' },
];

function konuBul(metin: string) {
  const m = metin.toLocaleLowerCase('tr');
  return KONULAR.find(k => k.kelimeler.some(w => m.includes(w)));
}

async function ilanlariGetir(kategori?: string) {
  const q = kategori ? `categorySlug=${kategori}&` : '';
  try {
    const res = await fetch(`${SSR_API_URL}/listings?${q}limit=4&sort=newest`, { next: { revalidate: 600 } });
    if (!res.ok) return [];
    const j = await res.json();
    return (j.items ?? []) as any[];
  } catch {
    return [];
  }
}

export async function BlogIlanKutusu({ baslik, etiketler }: { baslik: string; etiketler: string[] }) {
  const konu = konuBul([baslik, ...etiketler].join(' '));
  let ilanlar = konu ? await ilanlariGetir(konu.slug) : [];
  const konulu = ilanlar.length > 0;
  if (!konulu) ilanlar = await ilanlariGetir();
  if (ilanlar.length === 0) return null;

  const hedef = konulu && konu ? `/kategori/${konu.slug}` : '/ara';
  const ust = konulu && konu ? `İkinci el ${konu.ad.toLocaleLowerCase('tr')} ilanları` : 'Yeni eklenen ilanlar';

  return (
    <section style={{ marginTop: 36 }} aria-label={ust}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', gap: 12, marginBottom: 14 }}>
        <h3 className="m-display" style={{ fontSize: 20, margin: 0 }}>{ust}</h3>
        <Link href={hedef} style={{ fontSize: 14, fontWeight: 600, color: 'var(--accent)', textDecoration: 'none', display: 'inline-flex', alignItems: 'center', gap: 4, whiteSpace: 'nowrap' }}>
          Tümünü gör <ArrowRight size={14} />
        </Link>
      </div>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(140px, 1fr))', gap: 14 }}>
        {ilanlar.map(l => <ListingCard key={l.id} listing={l} />)}
      </div>
    </section>
  );
}
