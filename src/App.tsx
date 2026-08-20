import { useEffect, useState, type CSSProperties, type FormEvent } from 'react'
import { BrowserRouter, Link, Route, Routes, useLocation } from 'react-router-dom'
import { MotionConfig, motion, useScroll, useSpring } from 'motion/react'
import { Activity, ArrowRight, Building2, Camera, Check, ChevronRight, Clock3, Crown, Droplets, Eye, Flower2, Gem, Heart, Home, Leaf, Mail, MapPin, Menu, Package, Palette, Phone, Scissors, ShieldCheck, Sparkles, Star, Truck, Users, Warehouse, Waves, X, Zap, type LucideIcon } from 'lucide-react'
import { siteConfig as c } from './content/site'
import type { Service, SiteMode } from './content/types'

const icons: Record<string, LucideIcon> = { Activity, Building2, Crown, Droplets, Eye, Flower2, Gem, Heart, Home, Leaf, Package, Palette, Scissors, ShieldCheck, Sparkles, Truck, Users, Warehouse, Waves, Zap }
const baseInitial = { opacity: 0, x: 0, y: 20, scale: 1, rotate: 0, skewX: 0, filter: 'blur(0px)' }
const scrollProfiles: Record<string, typeof baseInitial> = {
  'barber-cut': { ...baseInitial, x: -24, y: 8, skewX: -2 },
  'hair-editorial': { ...baseInitial, y: 24, scale: .975 },
  'logistics-route': { ...baseInitial, x: -30, y: 4 },
  'nail-pop': { ...baseInitial, y: 22, scale: .98, rotate: -1.2 },
  'wellness-organic': { ...baseInitial, y: 18, scale: .97, filter: 'blur(3px)' },
  'clean-wave': { ...baseInitial, y: 26, scale: .985 },
  'clean-grid': { ...baseInitial, x: 14, y: 14 },
  liquid: { ...baseInitial, y: 28, scale: .965 },
  industrial: { ...baseInitial, x: -22, y: 0 },
  soft: { ...baseInitial, y: 16, scale: .98, filter: 'blur(2px)' },
  editorial: { ...baseInitial, y: 30, scale: .99 },
  cinematic: { ...baseInitial, y: 20, filter: 'blur(5px)' },
  'ink-noir': { ...baseInitial, y: 24, scale: .98, skewX: -1.1, filter: 'blur(3px)' },
}
const scrollInitial = scrollProfiles[c.designVariant] || baseInitial
const reveal = { initial: scrollInitial, whileInView: { opacity: 1, x: 0, y: 0, scale: 1, rotate: 0, skewX: 0, filter: 'blur(0px)' }, viewport: { once: true, amount: .16 }, transition: { duration: .58, ease: 'easeOut' as const } }

function App() {
  // Tema ve sayfa yapısı yalnızca src/content/site.ts dosyasından okunur.
  const mode = c.siteMode
  const theme = c.themes.find(t => t.id === c.defaultTheme) || c.themes[0]
  const style = Object.fromEntries(Object.entries(theme.colors).map(([k, v]) => [`--${k}`, v])) as CSSProperties
  return <div className="site" style={style} data-theme={theme.id} data-variant={c.designVariant}>
    <MotionConfig reducedMotion="user"><BrowserRouter><Shell mode={mode} /></BrowserRouter></MotionConfig>
  </div>
}

function ScrollProgress() {
  const { scrollYProgress } = useScroll()
  const scaleX = useSpring(scrollYProgress, { stiffness: 105, damping: 26, mass: .22 })
  return <motion.div className="scroll-progress" style={{ scaleX }} aria-hidden="true"/>
}

function Shell({ mode }: { mode: SiteMode }) {
  const [menu, setMenu] = useState(false)
  const location = useLocation()
  useEffect(() => { setMenu(false); window.scrollTo({ top: 0, behavior: 'smooth' }) }, [location.pathname])
  useEffect(() => {
    const pageLabels: Record<string, string> = { '/services': 'Hizmetler', '/gallery': 'Galeri', '/about': 'Hakkımızda', '/contact': 'İletişim' }
    const pageLabel = mode === 'multi' ? pageLabels[location.pathname.replace(/\/$/, '')] : undefined
    document.title = pageLabel ? `${pageLabel} | ${c.title}` : `${c.title} | ${c.sector}`
  }, [location.pathname, mode])
  return <>
    <ScrollProgress/>
    <div className="announcement">{c.announcement}</div>
    <header className="header"><div className="shell nav-wrap">
      <NavTarget id="home" mode={mode} className="brand"><span>{c.title.split(' ')[0]}</span>{c.title.split(' ').slice(1).join(' ')}</NavTarget>
      <nav className={menu ? 'nav open' : 'nav'} aria-label="Ana menü">
        {c.nav.map(n => <NavTarget key={n.id} id={n.id} mode={mode}>{n.label}</NavTarget>)}
        <a className="nav-call" href={`tel:${c.contact.phone.replace(/\s/g, '')}`}><Phone size={16}/>{c.contact.phone}</a>
      </nav>
      <button className="menu-btn" onClick={() => setMenu(!menu)} aria-label="Menüyü aç/kapat">{menu ? <X/> : <Menu/>}</button>
    </div></header>
    {mode === 'single' ? <SinglePage/> : <MultiPage/>}
    <Footer mode={mode}/>
    <a className="whatsapp" href={`https://wa.me/${c.contact.whatsapp}`} target="_blank" rel="noreferrer" aria-label="WhatsApp"><Phone size={22}/></a>
    <div className="contact-dock" aria-label="Hızlı iletişim"><a href={`tel:${c.contact.phone.replace(/\s/g, '')}`}><Phone size={18}/>Hemen Ara</a><a href={`https://wa.me/${c.contact.whatsapp}?text=${encodeURIComponent(c.form.title)}`} target="_blank" rel="noreferrer"><Sparkles size={18}/>WhatsApp</a></div>
  </>
}

function NavTarget({ id, mode, className = '', children }: { id: string; mode: SiteMode; className?: string; children: React.ReactNode }) {
  const target = id === 'home' ? '/' : `/${id}`
  return mode === 'multi' ? <Link className={className} to={target}>{children}</Link> : <a className={className} href={id === 'home' ? '#top' : `#${id}`}>{children}</a>
}

function SinglePage() { return <main id="top"><Hero/><ProofBar/><Services/><Artists/><Spotlight/><Stats/><About/><Expertise/><Process/><ConversionBand/><Gallery/><Testimonials/><Faq/><Contact/></main> }
function MultiPage() { return <main id="top"><Routes>
  <Route path="/" element={<><Hero multi/><ProofBar/><Services limit={3}/><Artists/><Spotlight/><Stats/><About/><Expertise/><Process/><ConversionBand/><Testimonials/><Faq/></>}/>
  <Route path="/services" element={<Page><Services bare/><Artists/><Spotlight/><Expertise/></Page>}/><Route path="/gallery" element={<Page><Gallery bare/><Testimonials/></Page>}/>
  <Route path="/about" element={<Page><About bare/><Expertise/><Process/><Testimonials/></Page>}/><Route path="/contact" element={<Page><Faq/><Contact bare/></Page>}/>
  <Route path="*" element={<Page><Hero/></Page>}/>
</Routes></main> }
function Page({ children }: { children: React.ReactNode }) { return <div className="page-wrap">{children}</div> }

function Hero({ multi = false }: { multi?: boolean }) { return <section className="hero"><div className="shell hero-grid">
  <motion.div className="hero-copy" initial={{opacity:0,x:-30}} animate={{opacity:1,x:0}} transition={{duration:.7}}>
    <div className="eyebrow"><span/>{c.hero.eyebrow}</div><div className="badge">{c.badge}</div>
    <h1>{c.hero.title} <em>{c.hero.accent}</em> {c.hero.title2}</h1><p>{c.hero.copy}</p>
    <div className="hero-actions">{multi ? <><Link className="btn primary" to="/contact">{c.hero.primary}<ArrowRight size={18}/></Link><Link className="btn ghost" to="/services">{c.hero.secondary}</Link></> : <><a className="btn primary" href="#contact">{c.hero.primary}<ArrowRight size={18}/></a><a className="btn ghost" href="#services">{c.hero.secondary}</a></>}</div>
    <div className="rating"><div className="stars">★★★★★</div><span>{c.reviewSummary}</span></div>
    <div className="hero-trust">{c.about.points.slice(0,3).map(point => <span key={point}><Check size={15}/>{point}</span>)}</div>
  </motion.div>
  <motion.div className="hero-media" initial={{opacity:0,scale:.96}} animate={{opacity:1,scale:1}} transition={{duration:.8,delay:.1}}>
    <img src={c.hero.image} alt={`${c.title} ${c.sector} deneyimi`}/><div className="media-note"><Sparkles/><span><small>{c.hero.noteLabel}</small>{c.hero.note}</span></div>
  </motion.div>
</div></section> }

function Stats() { return <section className="stats"><div className="shell stats-grid">{c.stats.map(s => <div key={s.label}><strong>{s.value}</strong><span>{s.label}</span></div>)}</div></section> }

function ProofBar() { const items = [{ Icon: ShieldCheck, title: c.about.points[0], copy: 'Güven veren standart' }, { Icon: Star, title: c.reviewSummary, copy: c.reviewLabel }, { Icon: Clock3, title: c.about.points[1], copy: 'Planlı ve açık süreç' }, { Icon: Phone, title: 'Doğrudan iletişim', copy: c.contact.phone }]; return <section className="proof-bar"><div className="shell proof-grid">{items.map(({Icon,title,copy},i)=><motion.div key={title} {...reveal} transition={{duration:.42,delay:i*.05}}><span><Icon size={19}/></span><div><strong>{title}</strong><small>{copy}</small></div></motion.div>)}</div></section> }

function SectionHead({ kicker, title, copy }: { kicker: string; title: string; copy?: string }) { return <motion.div className="section-head" {...reveal}><span>{kicker}</span><h2>{title}</h2>{copy && <p>{copy}</p>}</motion.div> }

function Services({ limit, bare = false }: { limit?: number; bare?: boolean }) { const items = limit ? c.services.slice(0, limit) : c.services; return <section id="services" className={bare ? 'section first-section' : 'section'}><div className="shell">
  <SectionHead kicker={c.servicesIntro.kicker} title={c.servicesIntro.title} copy={c.servicesIntro.copy}/>
  <div className="services-grid">{items.map((s, i) => <ServiceCard key={s.name} service={s} index={i}/>)}</div>
  {limit && <div className="center"><Link className="text-link" to="/services">Tüm hizmetleri incele <ArrowRight size={18}/></Link></div>}
</div></section> }
function ServiceCard({ service: s, index }: { service: Service; index: number }) { const Icon = icons[s.icon] || Sparkles; const message = `${s.name} hakkında fiyat ve uygunluk bilgisi almak istiyorum.`; return <motion.article className="service-card" {...reveal} transition={{duration:.5,delay:index*.06}}><div className="service-top"><div className="service-icon"><Icon/></div><span>0{index+1}</span></div><h3>{s.name}</h3><p>{s.description}</p><div className="service-bottom"><strong>{s.price}</strong><span><Clock3 size={14}/>{s.meta}</span></div><a className="service-cta" href={`https://wa.me/${c.contact.whatsapp}?text=${encodeURIComponent(message)}`} target="_blank" rel="noreferrer">Fiyat ve uygunluk sor <ArrowRight size={16}/></a></motion.article> }


function Artists() { return <section className="section artists-section"><div className="shell"><div className="artists-heading"><SectionHead kicker="RESIDENT ARTISTS" title="Doğru stil. Doğru el." copy="Her sanatçının dili farklı. Portfolyoyu inceleyin; projenizi en doğru kişiyle eşleştirelim."/><span>ART / 03</span></div><div className="artists-grid">{c.artists.map((artist,i)=><motion.article className="artist-card" key={artist.name} {...reveal} transition={{duration:.55,delay:i*.08}}><div className="artist-image"><img src={artist.image} alt={artist.name}/><span>0{i+1}</span></div><div className="artist-info"><small>{artist.role}</small><h3>{artist.name}</h3><p>{artist.specialty}</p><a href={`https://wa.me/${c.contact.whatsapp}?text=${encodeURIComponent(artist.name+' ile proje görüşmesi yapmak istiyorum.')}`} target="_blank" rel="noreferrer">Portfolyo & görüşme <ArrowRight size={16}/></a></div></motion.article>)}</div></div></section> }

function Spotlight() { const focus = c.services[0]; return <section className="section spotlight-section"><div className="shell spotlight-grid"><motion.div className="spotlight-media" {...reveal}><img src={c.gallery[1] || c.gallery[0]} alt={`${focus.name} uygulaması`}/><div className="spotlight-proof"><strong>{c.stats[0].value}</strong><span>{c.stats[0].label}</span></div><span className="spotlight-index">01 / Signature</span></motion.div><motion.div className="spotlight-panel" {...reveal}><span className="spotlight-kicker">ÖNE ÇIKAN DENEYİM</span><h2>{focus.name}</h2><p>{c.about.copy}</p><ul>{c.about.points.map(point=><li key={point}><Check size={17}/>{point}</li>)}</ul><div className="spotlight-footer"><div><small>Başlangıç</small><strong>{focus.price}</strong><span>{focus.meta}</span></div><a className="btn primary" href={`https://wa.me/${c.contact.whatsapp}?text=${encodeURIComponent(focus.name+' için bilgi almak istiyorum.')}`} target="_blank" rel="noreferrer">Bilgi Al<ArrowRight size={18}/></a></div></motion.div></div></section> }

function About({ bare = false }: { bare?: boolean }) { return <section id="about" className={bare ? 'section first-section' : 'section about'}><div className="shell about-grid">
  <motion.div className="about-visual" {...reveal}><img src={c.gallery[0]} alt={c.about.title}/><div className="experience"><strong>{c.stats[0].value}</strong><span>{c.stats[0].label}</span></div></motion.div>
  <div className="about-copy"><SectionHead kicker={c.about.kicker} title={c.about.title} copy={c.about.copy}/><ul>{c.about.points.map(p => <li key={p}><Check size={18}/>{p}</li>)}</ul><a className="text-link" href="#contact">Tanışalım <ArrowRight size={18}/></a></div>
</div></section> }

function Expertise() { const descriptions = c.process.steps.slice(0,3); return <section className="section expertise-section"><div className="shell"><div className="expertise-heading"><SectionHead kicker="NEDEN BİZ?" title={`${c.title} farkı.`} copy="İyi tasarım kadar iyi hizmet de detaylarda kendini gösterir."/><span className="expertise-mark">{c.title.slice(0,1)}</span></div><div className="expertise-grid">{c.about.points.map((point,i)=><motion.article key={point} {...reveal} transition={{duration:.5,delay:i*.07}}><span>0{i+1}</span><div className="service-icon"><ShieldCheck/></div><h3>{point}</h3><p>{descriptions[i]?.copy}</p></motion.article>)}</div></div></section> }

function Process() { return <section className="section process-section"><div className="shell"><SectionHead kicker={c.process.kicker} title={c.process.title}/><div className="process-grid">{c.process.steps.map((step,i)=><motion.article key={step.title} className="process-card" {...reveal} transition={{duration:.5,delay:i*.08}}><span>0{i+1}</span><div><h3>{step.title}</h3><p>{step.copy}</p></div></motion.article>)}</div></div></section> }

function ConversionBand() { return <section className="conversion-band"><div className="shell conversion-inner"><motion.div {...reveal}><span>{c.conversion.eyebrow}</span><h2>{c.conversion.title}</h2><p>{c.conversion.copy}</p></motion.div><div className="conversion-actions"><a className="btn primary" href={`https://wa.me/${c.contact.whatsapp}?text=${encodeURIComponent(c.conversion.title)}`} target="_blank" rel="noreferrer">{c.conversion.primary}<ArrowRight size={18}/></a><a className="btn ghost" href={`tel:${c.contact.phone.replace(/\s/g, '')}`}>{c.conversion.secondary}</a></div></div></section> }

function Gallery({ bare = false }: { bare?: boolean }) { return <section id="gallery" className={bare ? 'section first-section' : 'section gallery-section'}><div className="shell"><SectionHead kicker={c.galleryIntro.kicker} title={c.galleryIntro.title} copy={c.galleryIntro.copy}/><div className="gallery-grid">{c.gallery.map((src,i)=><motion.figure key={src} {...reveal} transition={{duration:.6,delay:i*.08}}><img src={src} alt={`${c.title} galeri ${i+1}`}/><figcaption>{c.sector} • 0{i+1}</figcaption></motion.figure>)}</div></div></section> }

function Testimonials() { return <section className="section testimonials"><div className="shell"><SectionHead kicker={c.testimonialsIntro.kicker} title={c.testimonialsIntro.title} copy={c.testimonialsIntro.copy}/><div className="quote-grid">{c.testimonials.map((t,i)=><motion.blockquote key={t.name} {...reveal} transition={{duration:.5,delay:i*.06}}><Star className="quote-star"/><p>{t.quote}</p><footer>{t.name}<span>{c.reviewLabel}</span></footer></motion.blockquote>)}</div></div></section> }

function Faq() { return <section className="section faq-section"><div className="shell faq-layout"><div className="faq-intro"><SectionHead kicker={c.faq.kicker} title={c.faq.title} copy={c.faq.copy}/><a className="btn ghost" href={`https://wa.me/${c.contact.whatsapp}?text=${encodeURIComponent('Bir sorum var.')}`} target="_blank" rel="noreferrer">Başka bir şey sorun<ArrowRight size={18}/></a></div><motion.div className="faq-list" {...reveal}>{c.faq.items.map((item,i)=><details key={item.question} open={i===0}><summary><span>0{i+1}</span>{item.question}<i/></summary><p>{item.answer}</p></details>)}</motion.div></div></section> }

function Contact({ bare = false }: { bare?: boolean }) { const submit = (e: FormEvent<HTMLFormElement>) => { e.preventDefault(); const data = new FormData(e.currentTarget); const lines = Array.from(data.entries()).map(([k,v]) => `${k}: ${v}`).join('\n'); window.open(`https://wa.me/${c.contact.whatsapp}?text=${encodeURIComponent(c.form.title+'\n'+lines)}`, '_blank') }; return <section id="contact" className={bare ? 'section first-section contact-section' : 'section contact-section'}><div className="shell contact-grid">
  <div><SectionHead kicker="İLETİŞİM" title={c.form.title} copy={c.form.copy}/><div className="contact-list"><a href={`tel:${c.contact.phone}`}><Phone/><span><small>Telefon</small>{c.contact.phone}</span></a><a href={`mailto:${c.contact.email}`}><Mail/><span><small>E-posta</small>{c.contact.email}</span></a><a href={c.contact.mapUrl} target="_blank"><MapPin/><span><small>Adres</small>{c.contact.address}</span></a><a href="#"><Camera/><span><small>Instagram</small>{c.contact.instagram}</span></a></div><div className="hours">{c.hours.map(h=><div key={h.day}><span>{h.day}</span><strong>{h.time}</strong></div>)}</div></div>
  <motion.form className="lead-form" onSubmit={submit} {...reveal}>{c.form.fields.map((f,i)=><label key={f}>{f}<input name={f} type={i===1?'tel':'text'} placeholder={i===0?'Adınızı yazın':f} required={i<2}/></label>)}<label>Notunuz<textarea name="Not" placeholder="Eklemek istediğiniz detaylar..." rows={3}/></label><button className="btn primary" type="submit">{c.form.button}<ChevronRight/></button><small>Form gönderildiğinde WhatsApp açılır; veriler sunucuda saklanmaz.</small></motion.form>
</div></section> }

function Footer({ mode }: { mode: SiteMode }) { return <footer className="footer"><div className="shell footer-grid"><div><div className="brand light"><span>{c.title.split(' ')[0]}</span>{c.title.split(' ').slice(1).join(' ')}</div><p>{c.hero.copy}</p></div><div><strong>Hızlı erişim</strong>{c.nav.map(n=><NavTarget key={n.id} id={n.id} mode={mode}>{n.label}</NavTarget>)}</div><div><strong>İletişim</strong><a href={`tel:${c.contact.phone}`}>{c.contact.phone}</a><a href={`mailto:${c.contact.email}`}>{c.contact.email}</a><span>{c.contact.address}</span></div></div><div className="shell copyright">© {new Date().getFullYear()} {c.title}. Tüm hakları saklıdır.<span>Özenle tasarlandı.</span></div></footer> }

export default App
