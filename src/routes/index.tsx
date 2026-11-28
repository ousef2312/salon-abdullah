import { createFileRoute } from '@tanstack/react-router';
import { SalonWebsite } from '@/components/salon-website';
export const Route = createFileRoute('/')({
 head: () => ({ meta: [
  { title: 'SALOAN ABDULLAH — Men’s Grooming | صالون عبدالله' },
  { name: 'description', content: 'Discover the real cuts and considered details of SALOAN ABDULLAH. Explore our work and contact the salon directly. Open daily, 11 AM to midnight.' },
  { property: 'og:title', content: 'SALOAN ABDULLAH — Cuts with character' },
  { property: 'og:description', content: 'Original looks, personal grooming, and the Abdullah perspective. صالون عبدالله — الفرق في التفاصيل.' },
  { property: 'og:type', content: 'website' },
  { name: 'twitter:card', content: 'summary_large_image' },
 ] }),
 component: SalonWebsite,
});
