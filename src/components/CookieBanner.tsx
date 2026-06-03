'use client';

import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import Link from 'next/link';

export default function CookieBanner() {
  const [isOpen, setIsOpen] = useState(false);

  useEffect(() => {
    // Check if user has already accepted/declined cookies
    const cookieConsent = localStorage.getItem('sax_cookie_consent');
    if (!cookieConsent) {
      // Show banner after a short delay
      const timer = setTimeout(() => setIsOpen(true), 1500);
      return () => clearTimeout(timer);
    }
  }, []);

  const handleAccept = () => {
    localStorage.setItem('sax_cookie_consent', 'accepted');
    setIsOpen(false);
  };

  const handleDecline = () => {
    localStorage.setItem('sax_cookie_consent', 'declined');
    setIsOpen(false);
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ y: 100, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          exit={{ y: 100, opacity: 0 }}
          transition={{ type: 'spring', stiffness: 260, damping: 20 }}
          style={{
            position: 'fixed',
            bottom: 24,
            left: 24,
            maxWidth: 420,
            zIndex: 9999,
            backgroundColor: 'rgba(255, 255, 255, 0.95)',
            backdropFilter: 'blur(16px)',
            WebkitBackdropFilter: 'blur(16px)',
            padding: 24,
            borderRadius: 8,
            boxShadow: '0 12px 48px rgba(26,26,24,0.15)',
            border: '1px solid rgba(26,26,24,0.08)'
          }}
        >
          <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
            <div>
              <h4 style={{ fontFamily: 'DM Sans, sans-serif', fontSize: 16, fontWeight: 700, color: '#1A1A18', display: 'flex', alignItems: 'center', gap: 8, marginBottom: 8 }}>
                <span>🍪</span> Cookie-indstillinger
              </h4>
              <p style={{ fontFamily: 'Inter, sans-serif', fontSize: 13, color: '#4A4A45', lineHeight: 1.6 }}>
                Vi bruger cookies for at forbedre din oplevelse, måle trafik og optimere vores SEO. 
                Ved at klikke "Accepter alle", giver du samtykke. Læs mere i vores{' '}
                <Link href="/privatlivspolitik" style={{ color: '#2D5016', textDecoration: 'underline' }}>
                  privatlivspolitik
                </Link>.
              </p>
            </div>
            
            <div style={{ display: 'flex', gap: 12, justifyContent: 'flex-end', marginTop: 8 }}>
              <button
                onClick={handleDecline}
                style={{
                  padding: '10px 16px',
                  border: '1px solid rgba(26,26,24,0.2)',
                  backgroundColor: 'transparent',
                  color: '#4A4A45',
                  fontFamily: 'DM Sans, sans-serif',
                  fontSize: 13,
                  fontWeight: 600,
                  borderRadius: 4,
                  cursor: 'pointer',
                  transition: 'all 0.2s'
                }}
                onMouseEnter={e => e.currentTarget.style.borderColor = '#1A1A18'}
                onMouseLeave={e => e.currentTarget.style.borderColor = 'rgba(26,26,24,0.2)'}
              >
                Afvis
              </button>
              <button
                onClick={handleAccept}
                style={{
                  padding: '10px 16px',
                  border: 'none',
                  backgroundColor: '#2D5016',
                  color: '#FFFFFF',
                  fontFamily: 'DM Sans, sans-serif',
                  fontSize: 13,
                  fontWeight: 600,
                  borderRadius: 4,
                  cursor: 'pointer',
                  transition: 'background-color 0.2s'
                }}
                onMouseEnter={e => e.currentTarget.style.backgroundColor = '#1A1A18'}
                onMouseLeave={e => e.currentTarget.style.backgroundColor = '#2D5016'}
              >
                Accepter alle
              </button>
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
