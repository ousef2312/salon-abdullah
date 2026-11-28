import { useEffect, useState } from 'react';
import * as Dialog from '@radix-ui/react-dialog';
import { ArrowDown, ArrowUpRight, ChevronLeft, ChevronRight, Clock3, Instagram, Menu, MessageCircle, Music2, Plus, Wallet, X } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { copy, salon, type Language } from '@/lib/salon';
import logo from '@/assets/logo.webp.asset.json';
import hair1 from '@/assets/hair1.webp.asset.json';
import hair2 from '@/assets/hair2.webp.asset.json';
import hair3 from '@/assets/hair3.webp.asset.json';
import hair4 from '@/assets/hair4.webp.asset.json';
import hair5 from '@/assets/hair5.webp.asset.json';
import hair6 from '@/assets/hair6.webp.asset.json';
import shop from '@/assets/shop.webp.asset.json';
import karim from '@/assets/karim.webp.asset.json';
const photos = [hair1, hair2, hair3, hair4, hair5, hair6];
const socialIcons = { whatsapp: MessageCircle, instagram: Instagram, tiktok: Music2, instapay: Wallet };

export function SalonWebsite() {
 const [language, setLanguage] = useState<Language>('en');
 const [menuOpen, setMenuOpen] = useState(false);
 const [selected, setSelected] = useState<number | null>(null);
 const t = copy[language];
 useEffect(() => {
  try { const saved = localStorage.getItem('abdullah-language'); if (saved === 'ar' || saved === 'en') setLanguage(saved); } catch { /* Storage can be unavailable in private browsers. */ }
 }, []);
 useEffect(() => { document.documentElement.lang = language; document.documentElement.dir = language === 'ar' ? 'rtl' : 'ltr'; }, [language]);
 useEffect(() => {
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  const observer = new IntersectionObserver(entries => { for (const entry of entries) { if (entry.isIntersecting) { entry.target.classList.add('is-revealed'); observer.unobserve(entry.target); } } }, { threshold: 0.12 });
  document.querySelectorAll('.section-heading, .gallery-item, .feature-photo, .contact-list, .introduction').forEach(element => observer.observe(element));
  return () => observer.disconnect();
 }, []);
 const changeLanguage = (next: Language) => { setLanguage(next); try { localStorage.setItem('abdullah-language', next); } catch { /* Language still works without persistence. */ } };
 const nav = <><a href="#work" onClick={() => setMenuOpen(false)}>{t.work}</a><a href="#moment" onClick={() => setMenuOpen(false)}>{t.moment}</a><a href="#contact" onClick={() => setMenuOpen(false)}>{t.contact}</a></>;
 const selectedPhoto = selected === null ? undefined : photos[selected];
 const number = (value: number) => new Intl.NumberFormat(language === 'ar' ? 'ar-EG' : 'en', { minimumIntegerDigits: 2 }).format(value);
 const brand = <><img className="brand-logo" src={logo.url} alt={t.logo} width={50} height={50}/><span><span className="brand-name">{t.brand}</span><span className="brand-subtitle">{t.salon}</span></span></>;
 return <div dir={language === 'ar' ? 'rtl' : 'ltr'}>
  <header className="site-header">
   <a href="#top" className="brand-link">{brand}</a>
   <nav className="header-nav" aria-label={t.menu}>{nav}</nav>
   <div className="header-actions"><div className="language-control" aria-label="Language / اللغة">
    <Button variant="ghost" className={language === 'en' ? 'is-active' : 'is-inactive'} onClick={() => changeLanguage('en')} aria-pressed={language === 'en'} lang="en">EN</Button><span>/</span><Button variant="ghost" className={language === 'ar' ? 'is-active' : 'is-inactive'} onClick={() => changeLanguage('ar')} aria-pressed={language === 'ar'} lang="ar">عربي</Button>
   </div><Button variant="ghost" size="icon" className="menu-control" aria-label={menuOpen ? t.close : t.menu} aria-expanded={menuOpen} onClick={() => setMenuOpen(!menuOpen)}>{menuOpen ? <X/> : <Menu/>}</Button></div>
   {menuOpen && <nav className="mobile-nav" aria-label={t.menu}>{nav}</nav>}
  </header>
  <main id="top">
   <section className="hero">
    <img className="hero-shop" src={shop.url} alt={t.shopAlt} width={900} height={1600}/><div className="hero-shop-shade"/>
    <div className="hero-topline"><span>{t.salon}</span><span>{t.eyebrow}</span></div>
    <h1 className="hero-word" lang="en" dir="ltr">ABDULLAH</h1>
    <img className="hero-portrait reveal" src={hair1.url} alt={t.heroAlt} width={904} height={1600} fetchPriority="high"/>
    <div className="hero-copy reveal"><p className="eyebrow">{t.brand}</p><h2>{t.hero}</h2><p className="hero-description">{t.heroDescription}</p><Button variant="editorial" asChild><a href="#work">{t.explore}<ArrowUpRight/></a></Button></div>
    <div className="hero-side"><p>{t.art}</p><span>{t.inside}</span></div>
    <div className="hero-bottom"><a href="#introduction"><ArrowDown/>{t.scroll}</a><span className="hero-index">{number(1)} — {number(3)}</span></div>
   </section>
   <section id="introduction" className="introduction"><div><p className="eyebrow">{t.introduction}</p><h2 className="section-title">{t.introTitle}</h2></div><div><p className="intro-text">{t.introBody}</p><span className="intro-note">{t.introNote}</span></div></section>
   <section id="work" className="content-section"><div className="section-heading"><div><p className="eyebrow">{t.galleryEyebrow}</p><h2 className="section-title">{t.galleryTitle}</h2></div><p className="section-description">{t.galleryDescription}</p></div>
    <div className="gallery-grid">{photos.map((photo, i) => <figure className="gallery-item" key={photo.asset_id}><Button variant="photo" onClick={() => setSelected(i)} aria-label={`${t.view} ${number(i + 1)}`}><img src={photo.url} alt={`${t.image} ${number(i + 1)}`} loading="lazy" width={904} height={1600}/><span className="photo-icon"><Plus/></span></Button><figcaption className="photo-caption"><span>{t.image} {number(i + 1)}</span><span>{number(i + 1)} / {number(6)}</span></figcaption></figure>)}</div><div className="gallery-footnote">{t.galleryNote}</div>
   </section>
   <section id="moment" className="feature"><div className="feature-photo"><img src={karim.url} alt={t.featureAlt} loading="lazy" width={900} height={1600}/></div><div><p className="eyebrow">{t.featureEyebrow}</p><h2 className="feature-title"><span>{t.featurePrefix}</span>{t.featureName}</h2><p className="feature-description">{t.featureDescription}</p><div className="feature-rule"/></div></section>
   <section id="contact" className="content-section contact-section"><div><p className="eyebrow">{t.contactEyebrow}</p><h2 className="section-title">{t.contactTitle}</h2><p className="section-description">{t.contactDescription}</p></div><div className="contact-list">{(Object.keys(salon.links) as Array<keyof typeof salon.links>).map(key => { const Icon = socialIcons[key]; const description = { whatsapp: t.whatsappDescription, instagram: t.instagramDescription, tiktok: t.tiktokDescription, instapay: t.instapayDescription }[key]; return <Button key={key} variant="contact" className={key} asChild><a href={salon.links[key]} target="_blank" rel="noopener noreferrer"><Icon/><span className="contact-copy"><strong>{t[key]}</strong><small>{description}{key === 'whatsapp' && <><br/><bdi>{salon.phone}</bdi></>}</small></span><ArrowUpRight className="contact-arrow"/></a></Button>; })}</div></section>
   <section className="hours-band"><p className="eyebrow"><Clock3/>{t.hoursLabel}</p><p>{t.hours}</p></section>
  </main>
  <footer className="site-footer"><div className="footer-top"><a href="#top" className="brand-link">{brand}</a><p>{t.footer}</p><div className="footer-links">{(Object.keys(salon.links) as Array<keyof typeof salon.links>).map(key => { const Icon = socialIcons[key]; return <a key={key} href={salon.links[key]} target="_blank" rel="noopener noreferrer" aria-label={t[key]} title={t[key]}><Icon/></a>; })}</div></div><div className="footer-bottom"><span>© {new Intl.NumberFormat(language === 'ar' ? 'ar-EG' : 'en', { useGrouping: false }).format(2026)} {t.brand}. {t.rights}</span><span>{t.hours}</span></div></footer>
  <Dialog.Root open={selected !== null} onOpenChange={open => { if (!open) setSelected(null); }}><Dialog.Portal><Dialog.Overlay className="lightbox-overlay"/><Dialog.Content className="lightbox" aria-describedby={undefined} dir={language === 'ar' ? 'rtl' : 'ltr'}>
   <Dialog.Close asChild><Button variant="ghost" size="icon" className="lightbox-close" aria-label={t.close} title={t.close}><X/></Button></Dialog.Close>
   {selectedPhoto && <img className="lightbox-photo" src={selectedPhoto.url} alt={`${t.image} ${number((selected ?? 0) + 1)}`}/>}
   <div className="lightbox-bar"><Dialog.Title className="lightbox-title">{t.image} {number((selected ?? 0) + 1)} / {number(6)}</Dialog.Title><div className="lightbox-controls"><Button variant="outline" size="icon" aria-label={t.previous} title={t.previous} onClick={() => setSelected(((selected ?? 0) + 5) % 6)}><ChevronLeft/></Button><Button variant="outline" size="icon" aria-label={t.next} title={t.next} onClick={() => setSelected(((selected ?? 0) + 1) % 6)}><ChevronRight/></Button></div></div>
  </Dialog.Content></Dialog.Portal></Dialog.Root>
 </div>;
}
