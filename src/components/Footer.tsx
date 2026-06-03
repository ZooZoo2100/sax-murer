'use client';

import Link from 'next/link';
import Image from 'next/image';

export default function Footer() {
  const yr = new Date().getFullYear();

  const colHead = (t: string) => (
    <p style={{ fontFamily: 'DM Sans', fontSize: 11, fontWeight: 600, letterSpacing: '0.12em', textTransform: 'uppercase', color: 'rgba(255,255,255,0.35)', marginBottom: 20 }}>{t}</p>
  );

  const footLink = (href: string, label: string, external?: boolean) => (
    <Link
      href={href}
      target={external ? '_blank' : undefined}
      rel={external ? 'noopener noreferrer' : undefined}
      style={{ display: 'block', fontFamily: 'DM Sans', fontSize: 14, color: 'rgba(255,255,255,0.60)', textDecoration: 'none', marginBottom: 12, transition: 'color 0.2s' }}
      onMouseEnter={e => (e.currentTarget.style.color = '#fff')}
      onMouseLeave={e => (e.currentTarget.style.color = 'rgba(255,255,255,0.60)')}
    >
      {label}
    </Link>
  );

  return (
    <footer style={{ background: '#1A1A18', color: '#fff', paddingTop: 72, paddingBottom: 40 }}>
      <div style={{ maxWidth: 1200, margin: '0 auto', padding: '0 32px' }}>
        
        {/* Top grid */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: 48, paddingBottom: 56, borderBottom: '1px solid rgba(255,255,255,0.08)' }}>
          
          {/* Brand */}
          <div>
            <Image
              src="/images/logo.png"
              alt="Sakskøbing Murerfirma"
              width={140}
              height={45}
              style={{ objectFit: 'contain', filter: 'brightness(0) invert(1)', opacity: 0.85, marginBottom: 20 }}
            />
            <p style={{ fontFamily: 'Inter', fontSize: 14, lineHeight: 1.7, color: 'rgba(255,255,255,0.45)', maxWidth: 240 }}>
              Professionelt murerhåndværk på Lolland-Falster siden 1990. AAA-kreditvurderet og Byg Garanti-godkendt.
            </p>
          </div>

          {/* Navigation */}
          <div>
            {colHead('Navigation')}
            {footLink('/', 'Forside')}
            {footLink('/ydelser', 'Ydelser')}
            {footLink('/projekter', 'Projekter')}
            {footLink('/om-os', 'Om Os')}
            {footLink('/kontakt', 'Kontakt')}
          </div>

          {/* Contact */}
          <div>
            {colHead('Kontakt')}
            <a href="tel:+4540949285" style={{ display: 'block', fontFamily: 'DM Sans', fontSize: 14, color: 'rgba(255,255,255,0.60)', textDecoration: 'none', marginBottom: 12 }}>+45 40 94 92 85</a>
            <a href="mailto:jan@sax-murer.dk" style={{ display: 'block', fontFamily: 'DM Sans', fontSize: 14, color: 'rgba(255,255,255,0.60)', textDecoration: 'none', marginBottom: 12 }}>jan@sax-murer.dk</a>
            <p style={{ fontFamily: 'DM Sans', fontSize: 14, color: 'rgba(255,255,255,0.60)', lineHeight: 1.6, marginBottom: 12 }}>
              Rønnebærvej 3a<br />4990 Sakskøbing
            </p>
            {footLink('https://www.facebook.com/profile.php?id=100053630334109', 'Facebook', true)}
          </div>

          {/* Certifications */}
          <div>
            {colHead('Certificeringer')}
            <div style={{ display: 'flex', flexDirection: 'column', gap: 16, alignItems: 'flex-start' }}>
              <div style={{ background: '#fff', padding: '4px 8px', borderRadius: 2 }}>
                <Image src="/images/aaa-dk.jpg" alt="AAA Kreditrating" width={54} height={27} style={{ objectFit: 'contain' }} />
              </div>
              <Image src="/images/byg_garanti.png" alt="Byg Garanti" width={110} height={29} style={{ objectFit: 'contain', filter: 'brightness(0) invert(1)', opacity: 0.85 }} />
            </div>
          </div>
        </div>

        {/* Bottom bar */}
        <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', alignItems: 'center', gap: 16, paddingTop: 28 }}>
          <p style={{ fontFamily: 'DM Sans', fontSize: 12, color: 'rgba(255,255,255,0.25)', letterSpacing: '0.05em' }}>
            © {yr} Sakskøbing Murerfirma ApS — CVR 13589070
          </p>
          <div style={{ display: 'flex', gap: 24 }}>
            {footLink('/privatlivspolitik', 'Privatlivspolitik')}
          </div>
        </div>
      </div>
    </footer>
  );
}
