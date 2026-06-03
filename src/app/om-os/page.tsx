import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { ArrowRight, Phone } from 'lucide-react';

export const metadata: Metadata = {
  title: 'Om Os | Murer Jan Hansen | Sakskøbing Murerfirma ApS',
  description: 'Sakskøbing Murerfirma v/ Jan Hansen leverer solidt murerhåndværk til private og erhverv på Lolland-Falster. Stiftet i 1990 og medlem af Byg Garanti.',
};

export default function OmOs() {
  return (
    <main style={{ backgroundColor: '#F7F4EF' }}>
      {/* Hero section */}
      <section style={{ backgroundColor: '#EDE9E1', paddingTop: 160, paddingBottom: 80, paddingLeft: 32, paddingRight: 32 }}>
        <div style={{ maxWidth: 1200, margin: '0 auto' }}>
          <p style={{ fontFamily: 'DM Sans, sans-serif', fontSize: 12, fontWeight: 600, letterSpacing: '0.15em', textTransform: 'uppercase', color: '#2D5016', marginBottom: 12 }}>
            Virksomheden
          </p>
          <h1 style={{ fontFamily: 'Fraunces, serif', fontWeight: 300, letterSpacing: '-0.03em', fontSize: 'clamp(48px, 6vw, 80px)', color: '#1A1A18', marginBottom: 24, lineHeight: 1.1 }}>
            Stolt håndværk i over 30 år.
          </h1>
          <p style={{ fontFamily: 'Inter, sans-serif', fontSize: 18, color: '#4A4A45', maxWidth: 600, lineHeight: 1.6 }}>
            Sakskøbing Murerfirma er grundlagt i 1990 og har siden leveret kvalitetsmurerhåndværk til private og erhverv på Lolland-Falster.
          </p>
        </div>
      </section>

      {/* Jan story section */}
      <section style={{ backgroundColor: '#F7F4EF', padding: '88px 32px' }}>
        <div style={{ maxWidth: 1200, margin: '0 auto', display: 'grid', gridTemplateColumns: '1fr', gap: 64, alignItems: 'center' }} className="story-grid">
          
          <div style={{ position: 'relative', aspectRatio: '4/5', maxWidth: 480, overflow: 'hidden', borderRadius: 4 }}>
            <Image src="/images/jan.jpg" alt="Jan Hansen" fill style={{ objectFit: 'cover', objectPosition: 'center top' }} />
            <div style={{ position: 'absolute', bottom: 0, left: 0, right: 0, padding: 28, background: 'linear-gradient(to top, rgba(0,0,0,0.75), transparent)' }}>
              <p style={{ fontFamily: 'Fraunces, serif', fontSize: 24, color: '#FFFFFF', marginBottom: 4 }}>
                Jan Hansen
              </p>
              <p style={{ fontFamily: 'DM Sans, sans-serif', fontSize: 11, fontWeight: 600, letterSpacing: '0.1em', textTransform: 'uppercase', color: 'rgba(255,255,255,0.8)' }}>
                Murermester & Ejer siden 1990
              </p>
            </div>
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: 32 }}>
            <div>
              <p style={{ fontFamily: 'DM Sans, sans-serif', fontSize: 12, fontWeight: 600, letterSpacing: '0.15em', textTransform: 'uppercase', color: '#2D5016', marginBottom: 12 }}>
                Om os
              </p>
              <h2 style={{ fontFamily: 'Fraunces, serif', fontWeight: 300, letterSpacing: '-0.03em', fontSize: 'clamp(36px, 4vw, 52px)', color: '#1A1A18', lineHeight: 1.1 }}>
                En virksomhed bygget på tillid.
              </h2>
            </div>
            
            <div style={{ display: 'flex', flexDirection: 'column', gap: 20 }}>
              <p style={{ fontFamily: 'Inter, sans-serif', fontSize: 15, lineHeight: 1.75, color: '#4A4A45' }}>
                Da Sakskøbing Murerfirma blev etableret i 1990, var det med en klar vision om at levere lokalt, ærligt og solidt håndværk. Gennem årtier har vi opbygget et stærkt fundament af tilfredse kunder og faste samarbejdspartnere på hele Lolland-Falster.
              </p>
              <p style={{ fontFamily: 'Inter, sans-serif', fontSize: 15, lineHeight: 1.75, color: '#4A4A45' }}>
                Vi går aldrig på kompromis med kvaliteten. Vores tilgang er altid løsningsorienteret, og vi lægger vægt på en tæt og åben dialog under hele byggeprocessen. Uanset opgavens størrelse, er målet et resultat, der kan stå imod tidens tand.
              </p>
              <p style={{ fontFamily: 'Inter, sans-serif', fontSize: 15, lineHeight: 1.75, color: '#4A4A45' }}>
                Som en anerkendelse af vores finansielle sundhed og pålidelighed er vi tildelt AAA-kreditrating. Dertil er vi naturligvis medlem af Byg Garanti, hvilket sikrer dig tryghed i samarbejdet.
              </p>
            </div>

            <div style={{ display: 'flex', gap: 48, marginTop: 16 }}>
              <div>
                <p style={{ fontFamily: 'Fraunces, serif', fontSize: 48, color: '#2D5016', lineHeight: 1 }}>30+</p>
                <p style={{ fontFamily: 'DM Sans, sans-serif', fontSize: 12, fontWeight: 600, letterSpacing: '0.1em', textTransform: 'uppercase', color: '#8A8A82', marginTop: 8 }}>Års erfaring</p>
              </div>
              <div>
                <p style={{ fontFamily: 'Fraunces, serif', fontSize: 48, color: '#2D5016', lineHeight: 1 }}>AAA</p>
                <p style={{ fontFamily: 'DM Sans, sans-serif', fontSize: 12, fontWeight: 600, letterSpacing: '0.1em', textTransform: 'uppercase', color: '#8A8A82', marginTop: 8 }}>Kreditrating</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Trust section */}
      <section style={{ backgroundColor: '#EDE9E1', padding: '88px 32px' }}>
        <div style={{ maxWidth: 1200, margin: '0 auto' }}>
          <p style={{ fontFamily: 'DM Sans, sans-serif', fontSize: 12, fontWeight: 600, letterSpacing: '0.15em', textTransform: 'uppercase', color: '#2D5016', marginBottom: 12 }}>
            Tryghed
          </p>
          <h2 style={{ fontFamily: 'Fraunces, serif', fontWeight: 300, letterSpacing: '-0.03em', fontSize: 'clamp(32px, 4vw, 48px)', color: '#1A1A18', marginBottom: 24, lineHeight: 1.1 }}>
            Din tryghed, vores ansvar.
          </h2>
          <p style={{ fontFamily: 'Inter, sans-serif', fontSize: 16, color: '#4A4A45', maxWidth: 600, lineHeight: 1.6, marginBottom: 48 }}>
            Vi bygger på tillid, og vi har papirer på at tingene er i orden. Som kunde hos os er du dækket ind og kan sove trygt om natten.
          </p>

          <div style={{ display: 'grid', gridTemplateColumns: '1fr', gap: 24 }} className="trust-grid-2">
            <div style={{ backgroundColor: '#EEF4E8', padding: 40, borderRadius: 4 }}>
              <div style={{ marginBottom: 20 }}>
                <Image src="/images/aaa-dk.jpg" alt="AAA Kreditrating" width={80} height={40} style={{ objectFit: 'contain' }} />
              </div>
              <h3 style={{ fontFamily: 'DM Sans, sans-serif', fontSize: 16, fontWeight: 600, color: '#1A1A18', marginBottom: 12 }}>
                Økonomisk stabil partner
              </h3>
              <p style={{ fontFamily: 'Inter, sans-serif', fontSize: 14, lineHeight: 1.7, color: '#8A8A82' }}>
                Vi er stolte af vores højeste AAA-kreditrating. Det er et bevis på langvarig økonomisk stabilitet, soliditet og sund forretningsførelse. For dig betyder det, at du arbejder med en sikker samarbejdspartner, der er her – også i morgen.
              </p>
            </div>

            <div style={{ backgroundColor: '#EEF4E8', padding: 40, borderRadius: 4 }}>
              <div style={{ marginBottom: 20 }}>
                <Image src="/images/byg_garanti.png" alt="Byg Garanti" width={110} height={29} style={{ objectFit: 'contain' }} />
              </div>
              <h3 style={{ fontFamily: 'DM Sans, sans-serif', fontSize: 16, fontWeight: 600, color: '#1A1A18', marginBottom: 12 }}>
                Ekstra tryghed for private
              </h3>
              <p style={{ fontFamily: 'Inter, sans-serif', fontSize: 14, lineHeight: 1.7, color: '#8A8A82' }}>
                Som medlem af Dansk Byggeri og Byg Garanti ordningen, er du som privatkunde sikret mod håndværksmæssige fejl og mangler op til 150.000 kr. inkl. moms. Det er din garanti for et fejlfrit resultat.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Reviews section */}
      <section style={{ backgroundColor: '#2D5016', padding: '88px 32px' }}>
        <div style={{ maxWidth: 1200, margin: '0 auto' }}>
          <div style={{ textAlign: 'center', marginBottom: 64 }}>
            <p style={{ fontFamily: 'DM Sans, sans-serif', fontSize: 12, fontWeight: 600, letterSpacing: '0.15em', textTransform: 'uppercase', color: 'rgba(255,255,255,0.5)', marginBottom: 12 }}>
              Anmeldelser
            </p>
            <h2 style={{ fontFamily: 'Fraunces, serif', fontWeight: 300, letterSpacing: '-0.03em', fontSize: 'clamp(32px, 4vw, 48px)', color: '#FFFFFF', lineHeight: 1.1 }}>
              Hvad kunderne siger.
            </h2>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: '1fr', gap: 24 }} className="review-grid">
            {[
              { text: 'Det bliver bare SÅ flot!! Super stærkt arbejde, Jan og co. Jeg er mega tilfreds!', author: 'Privat Kunde, 2024' },
              { text: 'Jan og co. stod for støbning af betongulvet til vores nye lager. Det er udført til UG, og tidsplanen holdt hele vejen.', author: 'Storstrøms Vindkraft' },
              { text: 'Gode medarbejdere og god mester, er lig med godt arbejde!', author: 'Erhvervskunde' },
            ].map((review, idx) => (
              <div key={idx} style={{ backgroundColor: 'rgba(255,255,255,0.07)', padding: 36, borderRadius: 4, border: '1px solid rgba(255,255,255,0.12)', display: 'flex', flexDirection: 'column' }}>
                <svg width="32" height="32" viewBox="0 0 24 24" fill="rgba(255,255,255,0.25)" xmlns="http://www.w3.org/2000/svg" style={{ marginBottom: 24 }}>
                  <path d="M14.017 18L14.017 10.609C14.017 4.905 17.748 1.039 23 0L23.995 2.151C21.563 3.068 20 5.789 20 8H24V18H14.017ZM0 18V10.609C0 4.905 3.748 1.038 9 0L9.996 2.151C7.563 3.068 6 5.789 6 8H9.983L9.983 18L0 18Z" />
                </svg>
                <p style={{ fontFamily: 'Fraunces, serif', fontStyle: 'italic', fontSize: 18, color: 'rgba(255,255,255,0.9)', lineHeight: 1.6, flex: 1, marginBottom: 32 }}>
                  "{review.text}"
                </p>
                <div style={{ height: 1, backgroundColor: 'rgba(255,255,255,0.1)', marginBottom: 24 }}></div>
                <p style={{ fontFamily: 'DM Sans, sans-serif', fontSize: 11, fontWeight: 600, letterSpacing: '0.1em', textTransform: 'uppercase', color: 'rgba(255,255,255,0.5)' }}>
                  {review.author}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section style={{ backgroundColor: '#F7F4EF', padding: '80px 32px', borderTop: '1px solid rgba(26,26,24,0.10)' }}>
        <div style={{ maxWidth: 1200, margin: '0 auto', display: 'flex', flexDirection: 'column', gap: 40, justifyContent: 'space-between', alignItems: 'flex-start' }} className="final-cta-flex">
          <div>
            <h2 style={{ fontFamily: 'Fraunces, serif', fontWeight: 300, letterSpacing: '-0.03em', fontSize: 'clamp(32px, 4vw, 48px)', color: '#1A1A18', marginBottom: 12, lineHeight: 1.1 }}>
              Vi glæder os til at høre fra dig.
            </h2>
            <p style={{ fontFamily: 'Inter, sans-serif', fontSize: 16, color: '#4A4A45' }}>
              Uanset om du har et konkret projekt i tankerne, eller blot ønsker rådgivning, står vi klar.
            </p>
          </div>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 24, alignItems: 'center' }}>
            <Link href="/kontakt" style={{ backgroundColor: '#2D5016', color: '#FFFFFF', padding: '14px 28px', borderRadius: 2, fontFamily: 'DM Sans, sans-serif', fontSize: 14, fontWeight: 600, letterSpacing: '0.06em', textTransform: 'uppercase', textDecoration: 'none', display: 'inline-flex', gap: 10, alignItems: 'center', transition: 'background-color 0.3s' }}>
              Kontakt os <ArrowRight size={16} />
            </Link>
            <a href="tel:+4540949285" style={{ color: '#4A4A45', textDecoration: 'none', display: 'inline-flex', alignItems: 'center', gap: 10, fontFamily: 'DM Sans, sans-serif', fontSize: 14, fontWeight: 600 }}>
              <Phone size={16} />
              +45 40 94 92 85
            </a>
          </div>
        </div>
      </section>

      <style>{`
        @media (min-width: 768px) {
          .story-grid { grid-template-columns: 480px 1fr !important; }
          .trust-grid-2 { grid-template-columns: 1fr 1fr !important; }
          .review-grid { grid-template-columns: 1fr 1fr 1fr !important; }
          .final-cta-flex { flexDirection: row !important; alignItems: center !important; }
        }
      `}</style>
    </main>
  );
}
