import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';

export const metadata: Metadata = {
  title: 'Murer & Entreprenør Ydelser | Sakskøbing Murerfirma',
  description: 'Vi tilbyder alt inden for murerarbejde, støbning af betongulve, epoxygulve, totalentreprise og badeværelsesrenovering på Lolland-Falster. Høj kvalitet og garanti.',
};

const services = [
  {
    id: 'murerarbejde',
    num: '01',
    img: '/images/work_2.jpg',
    title: 'Murerarbejde',
    subtitle: 'Nybyg, tilbygninger, facaderenovering og klassisk teglarbejde.',
    body1: 'Vi udfører alle typer murerarbejde for både private og erhverv. Med stor respekt for det traditionelle håndværk og øje for moderne løsninger sikrer vi et resultat, der er både æstetisk og holdbart.',
    body2: 'Uanset om det gælder opbygning af en ny facade, renovering af fuger eller mindre reparationsopgaver, garanterer vi et professionelt forløb fra start til slut.',
    points: ['Nybyg & tilbygninger', 'Reparation og vedligehold', 'Facaderenovering', 'Fugerenovering', 'Skorstene & brændeovne', 'Fundamenter & sokler']
  },
  {
    id: 'epoxy-beton',
    num: '02',
    img: '/images/work_1.jpg',
    title: 'Epoxy & Beton',
    subtitle: 'Slidstærke fugefrie gulve.',
    body1: 'Beton- og epoxygulve er den optimale løsning, hvor der stilles høje krav til slidstyrke, rengøringsvenlighed og hygiejne. Vi støber og behandler gulve, der kan holde til selv de mest krævende miljøer.',
    body2: 'Vi tilbyder også skræddersyede designgulve til private hjem, hvor et råt og minimalistisk udtryk ønskes, uden at gå på kompromis med funktionaliteten.',
    points: ['Industrielle betongulve', 'Epoxygulve til erhverv', 'Garage- og kældergulve', 'Private designgulve', 'Undergulve & afretning', 'Kemikalieresistente overflader']
  },
  {
    id: 'badevaerelser',
    num: '03',
    img: '/images/work_5.jpg',
    title: 'Badeværelser',
    subtitle: 'Totalrenovering og nyetablering.',
    body1: 'Badeværelset er et af hjemmets vigtigste rum, og et veludført vådrum kræver faglig ekspertise. Vi står for alt fra nedrivning til opbygning af det nye badeværelse i henhold til gældende standarder.',
    body2: 'Vi har stor erfaring med flise- og klinkearbejde i alle formater og mønstre, og vi lægger vægt på præcision, så de færdige linjer fremstår skarpe og indbydende.',
    points: ['Totalrenovering', 'Vådrumsopbygning & membran', 'Flise- & klinkelægning', 'Alle formater & mønstre', 'Opsætning af sanitet', 'DS-norm overholdelse']
  },
  {
    id: 'totalentreprise',
    num: '04',
    img: '/images/work_3.jpg',
    title: 'Totalentreprise',
    subtitle: 'Ét kontaktpunkt for hele projektet.',
    body1: 'Når du vælger os til totalentreprise, tager vi ansvaret for hele byggeprocessen. Du får ét fast kontaktpunkt, som koordinerer alle håndværkere, tidsplaner og materialeleverancer.',
    body2: 'Vi samarbejder udelukkende med betroede fagspecialister, hvilket sikrer, at dit projekt afleveres til tiden, inden for budgettet og i den aftalte høje kvalitet.',
    points: ['Ét fast kontaktpunkt', 'Koordinering af faggrupper', 'Styring af tidsplan', 'Opfølgning på kvalitet', 'Gennemsigtig økonomi', 'Professionel projektledelse']
  }
];

export default function Ydelser() {
  return (
    <main style={{ backgroundColor: '#F7F4EF' }}>
      {/* Page hero */}
      <section style={{ backgroundColor: '#EDE9E1', paddingTop: 160, paddingBottom: 80, paddingLeft: 32, paddingRight: 32 }}>
        <div style={{ maxWidth: 1200, margin: '0 auto' }}>
          <p style={{ fontFamily: 'DM Sans, sans-serif', fontSize: 12, fontWeight: 600, letterSpacing: '0.15em', textTransform: 'uppercase', color: '#2D5016', marginBottom: 12 }}>
            Ydelser
          </p>
          <h1 style={{ fontFamily: 'Fraunces, serif', fontWeight: 300, letterSpacing: '-0.03em', fontSize: 'clamp(48px, 6vw, 80px)', color: '#1A1A18', marginBottom: 24, lineHeight: 1.1 }}>
            Hvad vi laver for dig.
          </h1>
          <p style={{ fontFamily: 'Inter, sans-serif', fontSize: 18, color: '#4A4A45', maxWidth: 520, lineHeight: 1.6 }}>
            Vi tilbyder en bred vifte af ydelser inden for murerfaget. Fra det traditionelle håndværk til moderne specialløsninger. Altid med fokus på kvalitet og holdbarhed.
          </p>
        </div>
      </section>

      {/* Services */}
      {services.map((service, idx) => {
        const isOdd = idx % 2 !== 0;
        const bg = idx % 2 === 0 ? '#F7F4EF' : '#EDE9E1';

        return (
          <section key={service.id} id={service.id} style={{ backgroundColor: bg, paddingTop: 80, paddingBottom: 80, paddingLeft: 32, paddingRight: 32 }}>
            <div style={{ maxWidth: 1200, margin: '0 auto', display: 'grid', gridTemplateColumns: '1fr', gap: 64, alignItems: 'center' }} className="service-grid">
              
              <div style={{ order: 1 }} className={isOdd ? "order-2" : "order-1"}>
                <p style={{ fontFamily: 'Fraunces, serif', fontSize: 13, color: 'rgba(26,26,24,0.30)', marginBottom: 16 }}>
                  {service.num}
                </p>
                <h2 style={{ fontFamily: 'Fraunces, serif', fontWeight: 300, letterSpacing: '-0.03em', fontSize: 'clamp(36px, 4vw, 52px)', color: '#1A1A18', marginBottom: 16, lineHeight: 1.1 }}>
                  {service.title}
                </h2>
                <p style={{ fontFamily: 'Fraunces, serif', fontStyle: 'italic', fontSize: 20, color: '#4A4A45', marginBottom: 24 }}>
                  {service.subtitle}
                </p>
                <p style={{ fontFamily: 'Inter, sans-serif', fontSize: 15, lineHeight: 1.7, color: '#4A4A45', marginBottom: 16 }}>
                  {service.body1}
                </p>
                <p style={{ fontFamily: 'Inter, sans-serif', fontSize: 15, lineHeight: 1.7, color: '#4A4A45', marginBottom: 32 }}>
                  {service.body2}
                </p>
                
                <ul style={{ listStyle: 'none', padding: 0, margin: 0, marginBottom: 40, display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: 12 }}>
                  {service.points.map((point, pIdx) => (
                    <li key={pIdx} style={{ fontFamily: 'Inter, sans-serif', fontSize: 14, color: '#4A4A45', display: 'flex', alignItems: 'center', gap: 8 }}>
                      <span style={{ display: 'inline-block', width: 6, height: 6, backgroundColor: '#2D5016' }}></span>
                      {point}
                    </li>
                  ))}
                </ul>

                <Link href="/kontakt" style={{ backgroundColor: '#2D5016', color: '#FFFFFF', padding: '14px 28px', borderRadius: 2, fontFamily: 'DM Sans, sans-serif', fontSize: 14, fontWeight: 600, letterSpacing: '0.06em', textTransform: 'uppercase', textDecoration: 'none', display: 'inline-flex', gap: 10, alignItems: 'center', transition: 'background-color 0.3s' }}>
                  Få et tilbud <ArrowRight size={16} />
                </Link>
              </div>

              <div style={{ position: 'relative', aspectRatio: '4/3', overflow: 'hidden', borderRadius: 4, boxShadow: '0 4px 24px rgba(26,26,24,0.08)', order: 2 }} className={isOdd ? "order-1" : "order-2"}>
                <Image src={service.img} alt={service.title} fill style={{ objectFit: 'cover' }} />
              </div>

            </div>
          </section>
        );
      })}

      {/* Bottom CTA */}
      <section style={{ backgroundColor: '#2D5016', padding: '60px 32px' }}>
        <div style={{ maxWidth: 1200, margin: '0 auto', display: 'flex', flexDirection: 'column', gap: 32, justifyContent: 'space-between', alignItems: 'center' }} className="cta-flex">
          <div style={{ textAlign: 'center' }} className="cta-text">
            <h2 style={{ fontFamily: 'Fraunces, serif', fontWeight: 300, letterSpacing: '-0.03em', fontSize: 'clamp(32px, 4vw, 48px)', color: '#FFFFFF', marginBottom: 12, lineHeight: 1.1 }}>
              Klar til at starte?
            </h2>
            <p style={{ fontFamily: 'Inter, sans-serif', fontSize: 16, color: 'rgba(255,255,255,0.60)' }}>
              Vi giver et præcist og uforpligtende overslag.
            </p>
          </div>
          <Link href="/kontakt" style={{ backgroundColor: '#FFFFFF', color: '#1A1A18', padding: '14px 28px', borderRadius: 2, fontFamily: 'DM Sans, sans-serif', fontSize: 14, fontWeight: 600, letterSpacing: '0.06em', textTransform: 'uppercase', textDecoration: 'none', display: 'inline-flex', gap: 10, alignItems: 'center', transition: 'background-color 0.3s' }}>
            Kontakt os <ArrowRight size={16} />
          </Link>
        </div>
      </section>

      <style>{`
        @media (min-width: 768px) {
          .service-grid { grid-template-columns: 1fr 1fr !important; }
          .order-1 { order: 1 !important; }
          .order-2 { order: 2 !important; }
          .cta-flex { flexDirection: row !important; }
          .cta-text { textAlign: left !important; }
        }
      `}</style>
    </main>
  );
}
