'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import Image from 'next/image';
import { Menu, X } from 'lucide-react';

const links = [
  { href: '/ydelser',  label: 'Ydelser' },
  { href: '/projekter', label: 'Projekter' },
  { href: '/om-os',   label: 'Om Os' },
];

export default function Nav() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const pathname = usePathname();
  const isHome = pathname === '/';

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const solid = !isHome || scrolled;

  return (
    <>
      <header
        style={{
          position: 'fixed', top: 0, left: 0, right: 0, zIndex: 100,
          transition: 'background 0.4s, box-shadow 0.4s',
          background: solid ? '#F7F4EF' : 'transparent',
          borderBottom: solid ? '1px solid rgba(26,26,24,0.10)' : 'none',
        }}
      >
        <div style={{ maxWidth: 1200, margin: '0 auto', padding: '0 32px', height: 90, display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
          
          {/* Logo */}
          <Link href="/" style={{ display: 'flex', alignItems: 'center', flexShrink: 0 }}>
            <Image
              src="/images/logo.png"
              alt="Sakskøbing Murerfirma ApS"
              width={220}
              height={70}
              style={{
                objectFit: 'contain',
                filter: solid ? 'none' : 'brightness(0) invert(1)',
                transition: 'filter 0.4s',
              }}
              priority
            />
          </Link>

          {/* Desktop nav */}
          <nav style={{ display: 'flex', alignItems: 'center', gap: 40 }} className="hidden-mobile">
            {links.map(l => (
              <Link
                key={l.href}
                href={l.href}
                style={{
                  fontFamily: 'DM Sans, sans-serif',
                  fontSize: 13,
                  fontWeight: 500,
                  letterSpacing: '0.08em',
                  textTransform: 'uppercase',
                  textDecoration: 'none',
                  color: solid
                    ? (pathname === l.href ? '#2D5016' : '#4A4A45')
                    : (pathname === l.href ? '#fff' : 'rgba(255,255,255,0.80)'),
                  transition: 'color 0.3s',
                  borderBottom: pathname === l.href ? '1.5px solid currentColor' : 'none',
                  paddingBottom: 2,
                }}
              >
                {l.label}
              </Link>
            ))}
            <div style={{ display: 'flex', alignItems: 'center', gap: 16 }}>
              <Link
                href="/kontakt"
                style={{
                  fontFamily: 'DM Sans, sans-serif',
                  fontSize: 13,
                  fontWeight: 600,
                  letterSpacing: '0.08em',
                  textTransform: 'uppercase',
                  textDecoration: 'none',
                  color: '#fff',
                  background: '#2D5016',
                  padding: '11px 24px',
                  borderRadius: 2,
                  transition: 'background 0.3s',
                }}
                onMouseEnter={e => (e.currentTarget.style.background = '#1A1A18')}
                onMouseLeave={e => (e.currentTarget.style.background = '#2D5016')}
              >
                Kontakt
              </Link>
              <a
                href="https://www.facebook.com/profile.php?id=100053630334109"
                target="_blank"
                rel="noopener noreferrer"
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  width: 38,
                  height: 38,
                  borderRadius: '50%',
                  background: solid ? '#2D5016' : '#fff',
                  color: solid ? '#fff' : '#1A1A18',
                  transition: 'transform 0.3s'
                }}
                onMouseEnter={e => e.currentTarget.style.transform = 'scale(1.1)'}
                onMouseLeave={e => e.currentTarget.style.transform = 'scale(1)'}
                aria-label="Facebook"
              >
                <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3.81l.39-4h-4.2V7a1 1 0 0 1 1-1h3z"></path>
                </svg>
              </a>
            </div>
          </nav>

          {/* Hamburger */}
          <button
            onClick={() => setOpen(true)}
            style={{ background: 'none', border: 'none', cursor: 'pointer', padding: 8, color: solid ? '#1A1A18' : '#fff' }}
            className="show-mobile"
            aria-label="Åbn menu"
          >
            <Menu size={24} />
          </button>
        </div>
      </header>

      {/* Mobile drawer */}
      {open && (
        <div
          style={{
            position: 'fixed', inset: 0, zIndex: 200,
            background: '#2D5016',
            display: 'flex', flexDirection: 'column',
            padding: '28px 32px',
          }}
        >
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 64 }}>
            <Image src="/images/logo.png" alt="Sakskøbing Murerfirma" width={120} height={38} style={{ filter: 'brightness(0) invert(1)', objectFit: 'contain' }} />
            <button onClick={() => setOpen(false)} style={{ background: 'none', border: 'none', cursor: 'pointer', color: '#fff' }} aria-label="Luk">
              <X size={28} />
            </button>
          </div>

          <nav style={{ flex: 1, display: 'flex', flexDirection: 'column', gap: 4 }}>
            {[{ href: '/', label: 'Forside' }, ...links, { href: '/kontakt', label: 'Kontakt' }].map(l => (
              <Link
                key={l.href}
                href={l.href}
                onClick={() => setOpen(false)}
                style={{
                  fontFamily: 'Fraunces, serif',
                  fontSize: 'clamp(36px, 8vw, 56px)',
                  fontWeight: 300,
                  color: pathname === l.href ? '#B5D48A' : '#fff',
                  textDecoration: 'none',
                  lineHeight: 1.25,
                  letterSpacing: '-0.02em',
                }}
              >
                {l.label}
              </Link>
            ))}
          </nav>

          <div style={{ borderTop: '1px solid rgba(255,255,255,0.15)', paddingTop: 24, display: 'flex', flexDirection: 'column', gap: 8 }}>
            <a href="tel:+4540949285" style={{ color: 'rgba(255,255,255,0.7)', fontFamily: 'DM Sans', fontSize: 14, textDecoration: 'none' }}>+45 40 94 92 85</a>
            <a href="https://www.facebook.com/profile.php?id=100053630334109" target="_blank" rel="noopener noreferrer" style={{ display: 'flex', alignItems: 'center', gap: 8, color: 'rgba(255,255,255,0.7)', fontFamily: 'DM Sans', fontSize: 14, textDecoration: 'none', marginTop: 4 }}>
              <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3.81l.39-4h-4.2V7a1 1 0 0 1 1-1h3z"></path>
              </svg> Følg os på Facebook
            </a>
            <span style={{ color: 'rgba(255,255,255,0.4)', fontFamily: 'DM Sans', fontSize: 12, letterSpacing: '0.1em', textTransform: 'uppercase', marginTop: 8 }}>CVR 13589070</span>
          </div>
        </div>
      )}

      <style>{`
        @media (min-width: 768px) { .hidden-mobile { display: flex !important; } .show-mobile { display: none !important; } }
        @media (max-width: 767px) { .hidden-mobile { display: none !important; } .show-mobile { display: flex !important; } }
      `}</style>
    </>
  );
}
