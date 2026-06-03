'use client';

import { motion } from 'framer-motion';
import Image from 'next/image';
import Link from 'next/link';
import { ArrowRight, Phone } from 'lucide-react';

const fadeUp = (delay = 0) => ({
  initial: { opacity: 0, y: 32 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.8, delay },
});

const services = [
  { num: '01', title: 'Murerarbejde', short: 'Nybyg, tilbygninger, facaderenovering og traditionelt teglarbejde med over 30 års erfaring.' },
  { num: '02', title: 'Epoxy & Beton', short: 'Slidstærke, fugefrie gulve til industri, erhverv og private – rengøringsvenlige og holdbare.' },
  { num: '03', title: 'Badeværelser', short: 'Totalrenovering med korrekt vådrumsopbygning og kompromisløs flise- og klinkelægning.' },
  { num: '04', title: 'Totalentreprise', short: 'Ét kontaktpunkt. Vi koordinerer hele projektet – fra planlægning til aflevering.' },
];

const projects = [
  { title: 'Epoxygulv', cat: 'Erhverv', img: '/images/work_1.jpg' },
  { title: 'Teglfacade', cat: 'Nybyg', img: '/images/work_2.jpg' },
  { title: 'Badeværelse', cat: 'Vådrum', img: '/images/work_5.jpg' },
  { title: 'Betongulv', cat: 'Undergulv', img: '/images/gulv01.jpg' },
];

export default function Home() {
  return (
    <main style={{ background: '#F7F4EF', overflowX: 'hidden', width: '100%' }}>

      {/* ─── HERO ─── */}
      <section style={{ position: 'relative', minHeight: '100svh', display: 'flex', alignItems: 'flex-end', width: '100%' }}>
        {/* Background image */}
        <div style={{ position: 'absolute', inset: 0, backgroundImage: 'url(/images/hero-vault.jpg)', backgroundSize: 'cover', backgroundPosition: 'center', backgroundRepeat: 'no-repeat' }}>
          <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(to top, rgba(26,26,24,0.95) 0%, rgba(26,26,24,0.40) 50%, rgba(26,26,24,0.85) 100%)' }} />
        </div>

        {/* Content */}
        <div style={{ position: 'relative', zIndex: 2, maxWidth: 1200, margin: '0 auto', padding: '0 32px', paddingBottom: 80, paddingTop: 120, width: '100%' }}>
          <motion.span
            {...fadeUp(0.3)}
            style={{ display: 'inline-block', fontFamily: 'DM Sans', fontSize: 12, fontWeight: 600, letterSpacing: '0.15em', textTransform: 'uppercase', color: '#B5D48A', marginBottom: 24 }}
          >
            Grundlagt 1990 · AAA Kreditrating · Byg Garanti
          </motion.span>

          <motion.h1
            {...fadeUp(0.5)}
            style={{ fontFamily: 'Fraunces, serif', fontWeight: 300, fontSize: 'clamp(52px, 8vw, 108px)', lineHeight: 1.0, letterSpacing: '-0.03em', color: '#fff', marginBottom: 32, maxWidth: 800 }}
          >
            Solid kvalitet,<br />
            <em style={{ fontStyle: 'italic', color: '#B5D48A' }}>hver gang.</em>
          </motion.h1>

          <motion.p
            {...fadeUp(0.7)}
            style={{ fontFamily: 'Inter', fontSize: 18, lineHeight: 1.65, color: 'rgba(255,255,255,0.70)', maxWidth: 460, marginBottom: 48 }}
          >
            Pålideligt murerhåndværk på Lolland-Falster. Vi løser opgaven korrekt – første gang.
          </motion.p>

          <motion.div {...fadeUp(0.9)} style={{ display: 'flex', flexWrap: 'wrap', gap: 16 }}>
            <Link href="/kontakt" style={{
              display: 'inline-flex', alignItems: 'center', gap: 10,
              background: '#2D5016', color: '#fff',
              fontFamily: 'DM Sans', fontSize: 14, fontWeight: 600, letterSpacing: '0.06em', textTransform: 'uppercase',
              padding: '16px 32px', borderRadius: 2, textDecoration: 'none',
              transition: 'background 0.3s',
            }}
              onMouseEnter={e => (e.currentTarget.style.background = '#1a3009')}
              onMouseLeave={e => (e.currentTarget.style.background = '#2D5016')}
            >
              Få et uforpligtende tilbud <ArrowRight size={16} />
            </Link>
            <Link href="/projekter" style={{
              display: 'inline-flex', alignItems: 'center', gap: 10,
              background: 'transparent', color: '#fff',
              fontFamily: 'DM Sans', fontSize: 14, fontWeight: 600, letterSpacing: '0.06em', textTransform: 'uppercase',
              padding: '15px 32px', border: '1px solid rgba(255,255,255,0.35)', borderRadius: 2, textDecoration: 'none',
            }}>
              Se vores projekter
            </Link>
          </motion.div>
        </div>

        {/* Scroll indicator */}
        <div style={{ position: 'absolute', bottom: 32, left: '50%', transform: 'translateX(-50%)', zIndex: 2 }}>
          <div style={{ width: 1, height: 48, background: 'linear-gradient(to bottom, rgba(255,255,255,0.5), transparent)', margin: '0 auto' }} />
        </div>
      </section>

      {/* ─── INTRO STRIP ─── */}
      <section style={{ background: '#2D5016', padding: '28px 32px' }}>
        <div style={{ maxWidth: 1200, margin: '0 auto', display: 'flex', flexWrap: 'wrap', gap: 32, justifyContent: 'space-between', alignItems: 'center' }}>
          {[
            { val: '30+', label: 'Års erfaring' },
            { val: 'AAA', label: 'Højeste kreditrating' },
            { val: 'Byg Garanti', label: 'Godkendt håndværker' },
            { val: '100%', label: 'Lokalt forankret' },
          ].map(item => (
            <div key={item.val} style={{ display: 'flex', alignItems: 'center', gap: 16 }}>
              <span style={{ fontFamily: 'Fraunces, serif', fontSize: 28, fontWeight: 400, color: '#B5D48A', letterSpacing: '-0.02em' }}>{item.val}</span>
              <span style={{ fontFamily: 'DM Sans', fontSize: 13, color: 'rgba(255,255,255,0.65)', letterSpacing: '0.05em', textTransform: 'uppercase' }}>{item.label}</span>
            </div>
          ))}
        </div>
      </section>

      {/* ─── SERVICES ─── */}
      <section style={{ padding: '96px 32px', maxWidth: 1200, margin: '0 auto' }}>
        {/* Header */}
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', marginBottom: 64, flexWrap: 'wrap', gap: 24 }}>
          <div>
            <p style={{ fontFamily: 'DM Sans', fontSize: 12, fontWeight: 600, letterSpacing: '0.15em', textTransform: 'uppercase', color: '#2D5016', marginBottom: 12 }}>Ydelser</p>
            <h2 style={{ fontFamily: 'Fraunces, serif', fontSize: 'clamp(36px, 5vw, 56px)', fontWeight: 300, letterSpacing: '-0.03em', lineHeight: 1.05, color: '#1A1A18', maxWidth: 480 }}>
              Hvad vi<br />udfører for dig.
            </h2>
          </div>
          <Link href="/ydelser" style={{ display: 'inline-flex', alignItems: 'center', gap: 8, fontFamily: 'DM Sans', fontSize: 13, fontWeight: 600, letterSpacing: '0.08em', textTransform: 'uppercase', color: '#2D5016', textDecoration: 'none', borderBottom: '1.5px solid #2D5016', paddingBottom: 3 }}>
            Se alle ydelser <ArrowRight size={14} />
          </Link>
        </div>

        {/* Service list */}
        <div style={{ borderTop: '1px solid rgba(26,26,24,0.10)' }}>
          {services.map((s, i) => (
            <Link key={s.num} href="/ydelser" style={{ textDecoration: 'none' }}>
              <div
                style={{ display: 'flex', alignItems: 'center', gap: 32, padding: '28px 0', borderBottom: '1px solid rgba(26,26,24,0.10)', cursor: 'pointer', transition: 'background 0.2s' }}
                onMouseEnter={e => (e.currentTarget.style.background = 'rgba(45,80,22,0.04)')}
                onMouseLeave={e => (e.currentTarget.style.background = 'transparent')}
              >
                <span style={{ fontFamily: 'Fraunces, serif', fontSize: 14, color: 'rgba(26,26,24,0.30)', fontWeight: 300, minWidth: 32 }}>{s.num}</span>
                <div style={{ flex: 1, display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', alignItems: 'center', gap: 16 }}>
                  <h3 style={{ fontFamily: 'Fraunces, serif', fontSize: 'clamp(22px, 3vw, 32px)', fontWeight: 300, letterSpacing: '-0.02em', color: '#1A1A18' }}>{s.title}</h3>
                  <p style={{ fontFamily: 'Inter', fontSize: 14, color: '#8A8A82', lineHeight: 1.6, maxWidth: 380 }}>{s.short}</p>
                </div>
                <ArrowRight size={18} color="rgba(26,26,24,0.25)" style={{ flexShrink: 0 }} />
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* ─── PROJECTS ─── */}
      <section style={{ background: '#EDE9E1', padding: '96px 32px' }}>
        <div style={{ maxWidth: 1200, margin: '0 auto' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', marginBottom: 56, flexWrap: 'wrap', gap: 24 }}>
            <div>
              <p style={{ fontFamily: 'DM Sans', fontSize: 12, fontWeight: 600, letterSpacing: '0.15em', textTransform: 'uppercase', color: '#2D5016', marginBottom: 12 }}>Projekter</p>
              <h2 style={{ fontFamily: 'Fraunces, serif', fontSize: 'clamp(36px, 5vw, 56px)', fontWeight: 300, letterSpacing: '-0.03em', lineHeight: 1.05, color: '#1A1A18' }}>
                Udvalgt arbejde.
              </h2>
            </div>
            <Link href="/projekter" style={{ display: 'inline-flex', alignItems: 'center', gap: 8, fontFamily: 'DM Sans', fontSize: 13, fontWeight: 600, letterSpacing: '0.08em', textTransform: 'uppercase', color: '#2D5016', textDecoration: 'none', borderBottom: '1.5px solid #2D5016', paddingBottom: 3 }}>
              Se alle projekter <ArrowRight size={14} />
            </Link>
          </div>

          {/* Grid: 1 large + 3 small */}
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gridTemplateRows: 'auto auto', gap: 16 }} className="projects-grid">
            {/* Large featured */}
            <Link href="/projekter" style={{ textDecoration: 'none', gridRow: '1 / 3', position: 'relative', overflow: 'hidden', borderRadius: 4, display: 'block', aspectRatio: '3/4' }} className="feat-col">
              <Image src={projects[0].img} alt={projects[0].title} fill style={{ objectFit: 'cover', transition: 'transform 0.6s ease' }}
                onMouseEnter={e => ((e.currentTarget as HTMLImageElement).style.transform = 'scale(1.04)')}
                onMouseLeave={e => ((e.currentTarget as HTMLImageElement).style.transform = 'scale(1)')}
              />
              <div style={{ position: 'absolute', bottom: 0, left: 0, right: 0, padding: '32px 28px', background: 'linear-gradient(to top, rgba(26,26,24,0.85), transparent)' }}>
                <span style={{ fontFamily: 'DM Sans', fontSize: 11, fontWeight: 600, letterSpacing: '0.12em', textTransform: 'uppercase', color: '#B5D48A', display: 'block', marginBottom: 6 }}>{projects[0].cat}</span>
                <span style={{ fontFamily: 'Fraunces, serif', fontSize: 28, fontWeight: 300, color: '#fff', letterSpacing: '-0.02em' }}>{projects[0].title}</span>
              </div>
            </Link>

            {/* Small grid right */}
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 16 }} className="small-grid">
              {projects.slice(1).map(p => (
                <Link key={p.title} href="/projekter" style={{ textDecoration: 'none', position: 'relative', overflow: 'hidden', borderRadius: 4, display: 'block', aspectRatio: '1/1' }}>
                  <Image src={p.img} alt={p.title} fill style={{ objectFit: 'cover', transition: 'transform 0.6s ease' }}
                    onMouseEnter={e => ((e.currentTarget as HTMLImageElement).style.transform = 'scale(1.06)')}
                    onMouseLeave={e => ((e.currentTarget as HTMLImageElement).style.transform = 'scale(1)')}
                  />
                  <div style={{ position: 'absolute', bottom: 0, left: 0, right: 0, padding: '20px 18px', background: 'linear-gradient(to top, rgba(26,26,24,0.80), transparent)' }}>
                    <span style={{ fontFamily: 'DM Sans', fontSize: 10, fontWeight: 600, letterSpacing: '0.12em', textTransform: 'uppercase', color: '#B5D48A', display: 'block', marginBottom: 4 }}>{p.cat}</span>
                    <span style={{ fontFamily: 'Fraunces, serif', fontSize: 18, fontWeight: 300, color: '#fff', letterSpacing: '-0.01em' }}>{p.title}</span>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ─── TRUST + REVIEW ─── */}
      <section style={{ padding: '96px 32px', maxWidth: 1200, margin: '0 auto' }}>
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 64, alignItems: 'start' }} className="trust-grid">
          
          {/* Left: certifications */}
          <div>
            <p style={{ fontFamily: 'DM Sans', fontSize: 12, fontWeight: 600, letterSpacing: '0.15em', textTransform: 'uppercase', color: '#2D5016', marginBottom: 12 }}>Tryghed</p>
            <h2 style={{ fontFamily: 'Fraunces, serif', fontSize: 'clamp(32px, 4vw, 48px)', fontWeight: 300, letterSpacing: '-0.03em', lineHeight: 1.1, color: '#1A1A18', marginBottom: 40 }}>
              Din sikkerhed<br />er vores ansvar.
            </h2>

            <div style={{ display: 'flex', flexDirection: 'column', gap: 24 }}>
              <div style={{ display: 'flex', gap: 24, alignItems: 'flex-start', padding: 28, background: '#EEF4E8', borderRadius: 4 }}>
                <Image src="/images/aaa-dk.jpg" alt="AAA Kreditrating" width={72} height={36} style={{ objectFit: 'contain', flexShrink: 0, marginTop: 4 }} />
                <div>
                  <h4 style={{ fontFamily: 'DM Sans', fontSize: 14, fontWeight: 600, color: '#1A1A18', marginBottom: 8 }}>AAA Kreditrating</h4>
                  <p style={{ fontFamily: 'Inter', fontSize: 13, lineHeight: 1.65, color: '#8A8A82' }}>Vores AAA-rating bekræfter at vi er en sund og stabil virksomhed. Din garanti for et trygt og sikkert samarbejde.</p>
                </div>
              </div>

              <div style={{ display: 'flex', gap: 24, alignItems: 'flex-start', padding: 28, background: '#EEF4E8', borderRadius: 4 }}>
                <Image src="/images/byg_garanti.png" alt="Byg Garanti" width={80} height={21} style={{ objectFit: 'contain', flexShrink: 0, marginTop: 4 }} />
                <div>
                  <h4 style={{ fontFamily: 'DM Sans', fontSize: 14, fontWeight: 600, color: '#1A1A18', marginBottom: 8 }}>Byg Garanti-godkendt</h4>
                  <p style={{ fontFamily: 'Inter', fontSize: 13, lineHeight: 1.65, color: '#8A8A82' }}>Som Byg Garanti-godkendt firma er private kunder dækket mod fejl og mangler op til 150.000 kr.</p>
                </div>
              </div>
            </div>
          </div>

          {/* Right: review + Jan photo */}
          <div>
            <div style={{ position: 'relative', aspectRatio: '4/5', overflow: 'hidden', borderRadius: 4, marginBottom: 32 }}>
              <Image src="/images/jan.jpg" alt="Jan Hansen, Murermester" fill style={{ objectFit: 'cover', objectPosition: 'center top' }} />
              <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(to top, rgba(26,26,24,0.70) 0%, transparent 50%)' }} />
              <div style={{ position: 'absolute', bottom: 28, left: 28 }}>
                <p style={{ fontFamily: 'Fraunces, serif', fontSize: 22, fontWeight: 300, color: '#fff', marginBottom: 4 }}>Jan Hansen</p>
                <p style={{ fontFamily: 'DM Sans', fontSize: 12, fontWeight: 500, letterSpacing: '0.10em', textTransform: 'uppercase', color: 'rgba(255,255,255,0.65)' }}>Murermester & Ejer</p>
              </div>
            </div>

            <blockquote style={{ borderLeft: '3px solid #2D5016', paddingLeft: 24 }}>
              <p style={{ fontFamily: 'Fraunces, serif', fontSize: 20, fontWeight: 300, fontStyle: 'italic', lineHeight: 1.55, color: '#1A1A18', marginBottom: 16 }}>
                "Kan kun give den varmeste anbefaling til Sakskøbing Murerfirma. Kompetent vejledning, grundigt arbejde og søde mennesker."
              </p>
              <cite style={{ fontFamily: 'DM Sans', fontSize: 12, fontWeight: 600, letterSpacing: '0.10em', textTransform: 'uppercase', color: '#8A8A82', fontStyle: 'normal' }}>
                — Pi Rasmussen, 5 stjerner
              </cite>
            </blockquote>
          </div>
        </div>
      </section>

      {/* ─── AI SEO / FAQ ─── */}
      <section style={{ padding: '96px 32px', background: '#F7F4EF', maxWidth: 1200, margin: '0 auto' }}>
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 64, alignItems: 'start' }} className="trust-grid">
          <div>
            <p style={{ fontFamily: 'DM Sans', fontSize: 12, fontWeight: 600, letterSpacing: '0.15em', textTransform: 'uppercase', color: '#2D5016', marginBottom: 12 }}>FAQ & Info</p>
            <h2 style={{ fontFamily: 'Fraunces, serif', fontSize: 'clamp(32px, 4vw, 48px)', fontWeight: 300, letterSpacing: '-0.03em', lineHeight: 1.1, color: '#1A1A18', marginBottom: 24 }}>
              Ofte stillede spørgsmål.
            </h2>
            <p style={{ fontFamily: 'Inter', fontSize: 16, color: '#4A4A45', lineHeight: 1.6, maxWidth: 400 }}>
              Kort og præcis information om vores murerfirma på Lolland-Falster. Har du andre spørgsmål? Så ring til os.
            </p>
          </div>
          
          <div style={{ display: 'flex', flexDirection: 'column', gap: 24 }}>
            <div style={{ borderBottom: '1px solid rgba(26,26,24,0.1)', paddingBottom: 24 }}>
              <h3 style={{ fontFamily: 'DM Sans', fontSize: 16, fontWeight: 700, color: '#1A1A18', marginBottom: 8 }}>Hvilke områder dækker Sakskøbing Murerfirma?</h3>
              <p style={{ fontFamily: 'Inter', fontSize: 14, color: '#4A4A45', lineHeight: 1.6 }}>Vi udfører murerarbejde, totalentreprise og epoxygulve over hele Lolland, Falster og Sydsjælland.</p>
            </div>
            
            <div style={{ borderBottom: '1px solid rgba(26,26,24,0.1)', paddingBottom: 24 }}>
              <h3 style={{ fontFamily: 'DM Sans', fontSize: 16, fontWeight: 700, color: '#1A1A18', marginBottom: 8 }}>Er I medlem af Byg Garanti?</h3>
              <p style={{ fontFamily: 'Inter', fontSize: 14, color: '#4A4A45', lineHeight: 1.6 }}>Ja, Sakskøbing Murerfirma ApS er medlem af Byg Garanti. Det sikrer vores private kunder et trygt og kvalitetssikret byggeforløb dækket op til 150.000 kr.</p>
            </div>
            
            <div style={{ borderBottom: '1px solid rgba(26,26,24,0.1)', paddingBottom: 24 }}>
              <h3 style={{ fontFamily: 'DM Sans', fontSize: 16, fontWeight: 700, color: '#1A1A18', marginBottom: 8 }}>Laver I epoxy- og betongulve for private?</h3>
              <p style={{ fontFamily: 'Inter', fontSize: 14, color: '#4A4A45', lineHeight: 1.6 }}>Ja, vi støber rå betongulve (New Yorker gulve) og lægger fugefrie epoxygulve for både industri/erhverv og private boligejere.</p>
            </div>

            <div>
              <h3 style={{ fontFamily: 'DM Sans', fontSize: 16, fontWeight: 700, color: '#1A1A18', marginBottom: 8 }}>Tilbyder I totalentreprise på badeværelser?</h3>
              <p style={{ fontFamily: 'Inter', fontSize: 14, color: '#4A4A45', lineHeight: 1.6 }}>Ja, vi står for hele processen ved badeværelsesrenovering og koordinerer vvs, el, maler og murer, så du kun har ét kontaktpunkt.</p>
            </div>
          </div>
        </div>
      </section>

      {/* ─── CTA BANNER ─── */}
      <section style={{ background: '#2D5016', padding: '80px 32px' }}>
        <div style={{ maxWidth: 1200, margin: '0 auto', display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', alignItems: 'center', gap: 40 }}>
          <div>
            <h2 style={{ fontFamily: 'Fraunces, serif', fontSize: 'clamp(36px, 5vw, 60px)', fontWeight: 300, letterSpacing: '-0.03em', color: '#fff', lineHeight: 1.05, marginBottom: 16 }}>
              Har du et projekt<br /><em style={{ fontStyle: 'italic', color: '#B5D48A' }}>der venter?</em>
            </h2>
            <p style={{ fontFamily: 'Inter', fontSize: 16, color: 'rgba(255,255,255,0.65)', maxWidth: 380, lineHeight: 1.65 }}>
              Kontakt os i dag. Vi giver et præcist og uforpligtende overslag hurtigst muligt.
            </p>
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
            <Link href="/kontakt" style={{
              display: 'inline-flex', alignItems: 'center', gap: 10,
              background: '#fff', color: '#2D5016',
              fontFamily: 'DM Sans', fontSize: 14, fontWeight: 700, letterSpacing: '0.06em', textTransform: 'uppercase',
              padding: '16px 32px', borderRadius: 2, textDecoration: 'none',
            }}>
              Skriv til os <ArrowRight size={16} />
            </Link>
            <a href="tel:+4540949285" style={{
              display: 'inline-flex', alignItems: 'center', gap: 10,
              color: 'rgba(255,255,255,0.75)',
              fontFamily: 'DM Sans', fontSize: 14, fontWeight: 500,
              textDecoration: 'none', justifyContent: 'center',
            }}>
              <Phone size={16} />
              +45 40 94 92 85
            </a>
          </div>
        </div>
      </section>

      <style>{`
        @media (max-width: 768px) {
          .projects-grid { grid-template-columns: 1fr !important; }
          .feat-col { grid-row: auto !important; aspect-ratio: 4/3 !important; }
          .small-grid { grid-template-columns: 1fr 1fr !important; }
          .trust-grid { grid-template-columns: 1fr !important; }
        }
      `}</style>
    </main>
  );
}
