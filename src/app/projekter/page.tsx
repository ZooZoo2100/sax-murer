import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';

export const metadata: Metadata = {
  title: 'Vores Projekter & Referencer | Sakskøbing Murerfirma ApS',
  description: 'Se vores udvalgte murer-, beton- og epoxy-projekter udført for private og erhverv på Lolland-Falster og Sjælland. Få inspiration til dit næste byggeprojekt.',
};

const projects = [
  { id:1, title:'Epoxygulv & Støbning', cat:'Erhvervsværksted', img:'/images/work_1.jpg', desc:'Fugefrit industrielt epoxygulv med stærkt betonunderlag. Designet til at modstå tung slitage, kemikalier og daglig industriel brug.' },
  { id:2, title:'Teglfacade', cat:'Nybyg', img:'/images/work_2.jpg', desc:'Komplet teglfacade på nyt enfamiliehus. Klassisk nordisk udtryk med præcise fuger og et holdbart resultat i mange årtier.' },
  { id:3, title:'Fugerenovering', cat:'Restaurering', img:'/images/work_3.jpg', desc:'Totaludskiftning af fuger på ældre ejendom. Kalkbaseret fugemasse giver optimal vejrbestandighed og respekterer bygningens karakter.' },
  { id:4, title:'Netpuds', cat:'Facaderenovering', img:'/images/work_4.jpg', desc:'Udvendigt netpuds som facadebehandling. Stærk og vejrbestandig overflade med lang levetid og lavt vedligeholdsbehov.' },
  { id:5, title:'Badeværelse', cat:'Vådrum', img:'/images/work_5.jpg', desc:'Komplet totalrenovering af privat badeværelse. Ny vådrumsopbygning, membraner og flisebelægning i stort format.' },
  { id:6, title:'Betongulv', cat:'Undergulv', img:'/images/gulv01.jpg', desc:'Støbning og afretning af nyt betongulv i produktionslokale – klar til efterfølgende gulvbelægning.' },
];

export default function Projekter() {
  const featured = projects[0];
  const gridProjects = projects.slice(1);

  return (
    <main style={{ backgroundColor: '#F7F4EF' }}>
      {/* Hero section */}
      <section style={{ backgroundColor: '#EDE9E1', paddingTop: 160, paddingBottom: 80, paddingLeft: 32, paddingRight: 32 }}>
        <div style={{ maxWidth: 1200, margin: '0 auto' }}>
          <p style={{ fontFamily: 'DM Sans, sans-serif', fontSize: 12, fontWeight: 600, letterSpacing: '0.15em', textTransform: 'uppercase', color: '#2D5016', marginBottom: 12 }}>
            Projekter
          </p>
          <h1 style={{ fontFamily: 'Fraunces, serif', fontWeight: 300, letterSpacing: '-0.03em', fontSize: 'clamp(48px, 6vw, 80px)', color: '#1A1A18', marginBottom: 24, lineHeight: 1.1 }}>
            Vores udvalgte arbejde.
          </h1>
          <p style={{ fontFamily: 'Inter, sans-serif', fontSize: 18, color: '#4A4A45', maxWidth: 500, lineHeight: 1.6 }}>
            Se et udpluk af de opgaver, vi har udført for private og erhverv. Vi sætter en ære i at levere synlig kvalitet, uanset projektets størrelse.
          </p>
        </div>
      </section>

      {/* Featured project */}
      <section style={{ backgroundColor: '#F7F4EF', padding: '64px 32px' }}>
        <div style={{ maxWidth: 1200, margin: '0 auto' }}>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr', gap: 64, minHeight: 520 }} className="featured-grid">
            <div style={{ position: 'relative', overflow: 'hidden', borderRadius: 4, aspectRatio: '3/2' }} className="feat-img-container">
              <Image src={featured.img} alt={featured.title} fill style={{ objectFit: 'cover', transition: 'transform 0.5s' }} className="feat-img" />
            </div>
            
            <div style={{ display: 'flex', flexDirection: 'column', justifyContent: 'center', gap: 16 }}>
              <p style={{ fontFamily: 'DM Sans, sans-serif', fontSize: 12, fontWeight: 600, letterSpacing: '0.15em', textTransform: 'uppercase', color: '#2D5016' }}>
                Fremhævet Projekt
              </p>
              <h2 style={{ fontFamily: 'Fraunces, serif', fontWeight: 300, letterSpacing: '-0.03em', fontSize: 'clamp(32px, 4vw, 48px)', color: '#1A1A18', lineHeight: 1.1 }}>
                {featured.title}
              </h2>
              <div>
                <span style={{ display: 'inline-block', backgroundColor: '#EEF4E8', padding: '5px 12px', borderRadius: 2, fontFamily: 'DM Sans, sans-serif', fontSize: 11, textTransform: 'uppercase', letterSpacing: '0.06em', color: '#2D5016', fontWeight: 600 }}>
                  {featured.cat}
                </span>
              </div>
              <p style={{ fontFamily: 'Inter, sans-serif', fontSize: 15, lineHeight: 1.7, color: '#4A4A45', maxWidth: 460 }}>
                {featured.desc}
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Project grid */}
      <section style={{ backgroundColor: '#EDE9E1', padding: '80px 32px' }}>
        <div style={{ maxWidth: 1200, margin: '0 auto' }}>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr', gap: 32 }} className="project-grid">
            {gridProjects.map((proj) => (
              <article key={proj.id} style={{ backgroundColor: '#FFFFFF', borderRadius: 4, overflow: 'hidden', boxShadow: '0 4px 16px rgba(26,26,24,0.04)' }} className="proj-card">
                <div style={{ aspectRatio: '3/2', position: 'relative', overflow: 'hidden' }}>
                  <Image src={proj.img} alt={proj.title} fill style={{ objectFit: 'cover', transition: 'transform 0.5s' }} className="proj-img" />
                </div>
                <div style={{ padding: 24 }}>
                  <p style={{ fontFamily: 'DM Sans, sans-serif', fontSize: 11, fontWeight: 600, letterSpacing: '0.1em', textTransform: 'uppercase', color: '#2D5016', marginBottom: 8 }}>
                    {proj.cat}
                  </p>
                  <h3 style={{ fontFamily: 'Fraunces, serif', fontWeight: 300, letterSpacing: '-0.02em', fontSize: 22, color: '#1A1A18', marginBottom: 12 }}>
                    {proj.title}
                  </h3>
                  <p style={{ fontFamily: 'Inter, sans-serif', fontSize: 14, lineHeight: 1.6, color: '#8A8A82', marginBottom: 20 }}>
                    {proj.desc}
                  </p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Bottom CTA */}
      <section style={{ backgroundColor: '#2D5016', padding: '64px 32px', textAlign: 'center' }}>
        <div style={{ maxWidth: 800, margin: '0 auto', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 24 }}>
          <h2 style={{ fontFamily: 'Fraunces, serif', fontWeight: 300, letterSpacing: '-0.03em', fontSize: 'clamp(32px, 4vw, 48px)', color: '#FFFFFF', lineHeight: 1.1 }}>
            Klar til et nyt projekt?
          </h2>
          <p style={{ fontFamily: 'Inter, sans-serif', fontSize: 16, color: 'rgba(255,255,255,0.65)', maxWidth: 400 }}>
            Lad os tage en snak om dine byggeplaner og finde den rigtige løsning.
          </p>
          <Link href="/kontakt" style={{ backgroundColor: '#FFFFFF', color: '#1A1A18', padding: '14px 28px', borderRadius: 2, fontFamily: 'DM Sans, sans-serif', fontSize: 14, fontWeight: 600, letterSpacing: '0.06em', textTransform: 'uppercase', textDecoration: 'none', display: 'inline-flex', gap: 10, alignItems: 'center', marginTop: 16, transition: 'background-color 0.3s' }}>
            Kontakt os <ArrowRight size={16} />
          </Link>
        </div>
      </section>

      <style>{`
        @media (min-width: 768px) {
          .featured-grid { grid-template-columns: 55% 45% !important; }
          .project-grid { grid-template-columns: repeat(auto-fit, minmax(300px, 1fr)) !important; }
        }
        .feat-img-container:hover .feat-img { transform: scale(1.03); }
        .proj-card:hover .proj-img { transform: scale(1.03); }
      `}</style>
    </main>
  );
}
