'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowRight, Phone, Mail, MapPin } from 'lucide-react';
import Image from 'next/image';

export default function Kontakt() {
  const [submitted, setSubmitted] = useState(false);
  const [files, setFiles] = useState<File[]>([]);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files) {
      const selectedFiles = Array.from(e.target.files);
      const totalFiles = [...files, ...selectedFiles].slice(0, 5);
      setFiles(totalFiles);
    }
    // reset input so the same file can be selected again if removed
    e.target.value = '';
  };

  const removeFile = (index: number) => {
    setFiles(files.filter((_, i) => i !== index));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <main style={{ backgroundColor: '#F7F4EF', minHeight: '100vh' }}>
      {/* Hero section */}
      <section style={{ backgroundColor: '#EDE9E1', paddingTop: 160, paddingBottom: 80, paddingLeft: 32, paddingRight: 32 }}>
        <div style={{ maxWidth: 1200, margin: '0 auto' }}>
          <p style={{ fontFamily: 'DM Sans, sans-serif', fontSize: 12, fontWeight: 600, letterSpacing: '0.15em', textTransform: 'uppercase', color: '#2D5016', marginBottom: 12 }}>
            Kontakt
          </p>
          <h1 style={{ fontFamily: 'Fraunces, serif', fontWeight: 300, letterSpacing: '-0.03em', fontSize: 'clamp(48px, 6vw, 80px)', color: '#1A1A18', marginBottom: 24, lineHeight: 1.1 }}>
            Start dit projekt.
          </h1>
          <p style={{ fontFamily: 'Inter, sans-serif', fontSize: 18, color: '#4A4A45', maxWidth: 480, lineHeight: 1.6 }}>
            Fortæl kort om opgaven, så vender vi tilbage med et uforpligtende overslag. Vi svarer inden for 1–2 hverdage.
          </p>
        </div>
      </section>

      {/* Main content */}
      <section style={{ backgroundColor: '#F7F4EF', padding: '80px 32px' }}>
        <div style={{ maxWidth: 1200, margin: '0 auto', display: 'grid', gridTemplateColumns: '1fr', gap: 80 }} className="contact-grid">
          
          {/* Left Column */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: 40, alignSelf: 'stretch' }}>
            
            {/* Contact Info Items */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: 32 }}>
              <div style={{ display: 'flex', gap: 16, alignItems: 'flex-start' }}>
                <Phone size={20} color="#2D5016" style={{ marginTop: 2, flexShrink: 0 }} />
                <div>
                  <p style={{ fontFamily: 'DM Sans, sans-serif', fontSize: 11, fontWeight: 600, textTransform: 'uppercase', letterSpacing: '0.12em', color: '#8A8A82', marginBottom: 4 }}>Telefon</p>
                  <a href="tel:+4540949285" style={{ fontFamily: 'Inter, sans-serif', fontSize: 15, fontWeight: 500, color: '#1A1A18', textDecoration: 'none' }}>+45 40 94 92 85</a>
                </div>
              </div>
              
              <div style={{ display: 'flex', gap: 16, alignItems: 'flex-start' }}>
                <Mail size={20} color="#2D5016" style={{ marginTop: 2, flexShrink: 0 }} />
                <div>
                  <p style={{ fontFamily: 'DM Sans, sans-serif', fontSize: 11, fontWeight: 600, textTransform: 'uppercase', letterSpacing: '0.12em', color: '#8A8A82', marginBottom: 4 }}>E-mail</p>
                  <a href="mailto:jan@sax-murer.dk" style={{ fontFamily: 'Inter, sans-serif', fontSize: 15, fontWeight: 500, color: '#1A1A18', textDecoration: 'none' }}>jan@sax-murer.dk</a>
                </div>
              </div>

              <div style={{ display: 'flex', gap: 16, alignItems: 'flex-start' }}>
                <MapPin size={20} color="#2D5016" style={{ marginTop: 2, flexShrink: 0 }} />
                <div>
                  <p style={{ fontFamily: 'DM Sans, sans-serif', fontSize: 11, fontWeight: 600, textTransform: 'uppercase', letterSpacing: '0.12em', color: '#8A8A82', marginBottom: 4 }}>Adresse</p>
                  <p style={{ fontFamily: 'Inter, sans-serif', fontSize: 15, fontWeight: 500, color: '#1A1A18', lineHeight: 1.5 }}>
                    Rønnebærvej 3a<br />
                    4990 Sakskøbing<br />
                    CVR: 13589070
                  </p>
                </div>
              </div>

              <div style={{ display: 'flex', gap: 16, alignItems: 'flex-start' }}>
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#2D5016" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={{ marginTop: 2, flexShrink: 0 }}><path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3.81l.39-4h-4.2V7a1 1 0 0 1 1-1h3z"></path></svg>
                <div>
                  <p style={{ fontFamily: 'DM Sans, sans-serif', fontSize: 11, fontWeight: 600, textTransform: 'uppercase', letterSpacing: '0.12em', color: '#8A8A82', marginBottom: 4 }}>Social</p>
                  <a href="https://www.facebook.com/profile.php?id=100053630334109" target="_blank" rel="noopener noreferrer" style={{ fontFamily: 'Inter, sans-serif', fontSize: 15, fontWeight: 500, color: '#1A1A18', textDecoration: 'none' }}>Følg os på Facebook</a>
                </div>
              </div>
            </div>

            {/* Response time box */}
            <div style={{ backgroundColor: '#EEF4E8', padding: 24, borderRadius: 4, borderLeft: '3px solid #2D5016' }}>
              <p style={{ fontFamily: 'DM Sans, sans-serif', fontSize: 11, fontWeight: 600, textTransform: 'uppercase', color: '#2D5016', marginBottom: 8, letterSpacing: '0.05em' }}>
                Svartid
              </p>
              <p style={{ fontFamily: 'Inter, sans-serif', fontSize: 14, color: '#4A4A45', lineHeight: 1.6 }}>
                Vi besvarer alle forespørgsler inden for 1–2 hverdage.
              </p>
            </div>

            {/* Certifications row */}
            <div style={{ display: 'flex', gap: 16, flexWrap: 'wrap', alignItems: 'center' }}>
              <Image src="/images/aaa-dk.jpg" alt="AAA Rating" width={50} height={25} style={{ objectFit: 'contain' }} />
              <Image src="/images/byg_garanti.png" alt="Byg Garanti" width={80} height={21} style={{ objectFit: 'contain' }} />
            </div>

            {/* Map */}
            <div style={{ width: '100%', flex: 1, minHeight: 240, borderRadius: 8, overflow: 'hidden', boxShadow: '0 4px 24px rgba(26,26,24,0.06)' }}>
              <iframe 
                src="https://maps.google.com/maps?q=R%C3%B8nneb%C3%A6rvej%203A%2C%204990%20Saksk%C3%B8bing&t=&z=14&ie=UTF8&iwloc=&output=embed" 
                width="100%" 
                height="100%" 
                style={{ border: 0, display: 'block' }} 
                allowFullScreen 
                loading="lazy" 
                referrerPolicy="no-referrer-when-downgrade"
                title="Google Maps over Sakskøbing Murerfirma"
              />
            </div>

          </div>

          {/* Right Column (Form) */}
          <div style={{ position: 'relative' }}>
            <AnimatePresence mode="wait">
              {!submitted ? (
                <motion.form 
                  key="form"
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -20 }}
                  transition={{ duration: 0.3 }}
                  onSubmit={handleSubmit}
                  style={{ backgroundColor: '#FFFFFF', padding: 48, borderRadius: 8, boxShadow: '0 4px 24px rgba(26,26,24,0.08)' }}
                  className="form-container"
                >
                  <p style={{ fontFamily: 'DM Sans, sans-serif', fontSize: 14, fontWeight: 600, textTransform: 'uppercase', letterSpacing: '0.1em', color: '#8A8A82', marginBottom: 32 }}>
                    Send en forespørgsel
                  </p>

                  <div style={{ marginBottom: 24 }}>
                    <label style={{ display: 'block', fontFamily: 'DM Sans, sans-serif', fontSize: 11, fontWeight: 600, letterSpacing: '0.10em', textTransform: 'uppercase', color: '#8A8A82', marginBottom: 8 }}>
                      Dit navn
                    </label>
                    <input 
                      type="text" 
                      required
                      style={{ width: '100%', padding: '14px 18px', border: '1.5px solid rgba(26,26,24,0.12)', borderRadius: 4, fontFamily: 'Inter, sans-serif', fontSize: 15, color: '#1A1A18', backgroundColor: '#FAFAF8', outline: 'none', transition: 'border-color 0.2s' }} 
                      onFocus={(e) => e.target.style.borderColor = '#2D5016'}
                      onBlur={(e) => e.target.style.borderColor = 'rgba(26,26,24,0.12)'}
                    />
                  </div>

                  <div style={{ marginBottom: 24 }}>
                    <label style={{ display: 'block', fontFamily: 'DM Sans, sans-serif', fontSize: 11, fontWeight: 600, letterSpacing: '0.10em', textTransform: 'uppercase', color: '#8A8A82', marginBottom: 8 }}>
                      Telefon eller e-mail
                    </label>
                    <input 
                      type="text" 
                      required
                      style={{ width: '100%', padding: '14px 18px', border: '1.5px solid rgba(26,26,24,0.12)', borderRadius: 4, fontFamily: 'Inter, sans-serif', fontSize: 15, color: '#1A1A18', backgroundColor: '#FAFAF8', outline: 'none', transition: 'border-color 0.2s' }} 
                      onFocus={(e) => e.target.style.borderColor = '#2D5016'}
                      onBlur={(e) => e.target.style.borderColor = 'rgba(26,26,24,0.12)'}
                    />
                  </div>

                  <div style={{ marginBottom: 24 }}>
                    <label style={{ display: 'block', fontFamily: 'DM Sans, sans-serif', fontSize: 11, fontWeight: 600, letterSpacing: '0.10em', textTransform: 'uppercase', color: '#8A8A82', marginBottom: 8 }}>
                      Type af opgave
                    </label>
                    <select 
                      style={{ width: '100%', padding: '14px 18px', border: '1.5px solid rgba(26,26,24,0.12)', borderRadius: 4, fontFamily: 'Inter, sans-serif', fontSize: 15, color: '#1A1A18', backgroundColor: '#FAFAF8', outline: 'none', transition: 'border-color 0.2s', appearance: 'none' }}
                      onFocus={(e) => e.target.style.borderColor = '#2D5016'}
                      onBlur={(e) => e.target.style.borderColor = 'rgba(26,26,24,0.12)'}
                    >
                      <option value="">Vælg...</option>
                      <option value="murerarbejde">Murerarbejde</option>
                      <option value="epoxy-beton">Epoxy & Beton</option>
                      <option value="badevaerelse">Badeværelse</option>
                      <option value="totalentreprise">Totalentreprise</option>
                      <option value="andet">Andet</option>
                    </select>
                  </div>

                  <div style={{ marginBottom: 32 }}>
                    <label style={{ display: 'block', fontFamily: 'DM Sans, sans-serif', fontSize: 11, fontWeight: 600, letterSpacing: '0.10em', textTransform: 'uppercase', color: '#8A8A82', marginBottom: 8 }}>
                      Beskriv din opgave
                    </label>
                    <textarea 
                      rows={5}
                      required
                      style={{ width: '100%', padding: '14px 18px', border: '1.5px solid rgba(26,26,24,0.12)', borderRadius: 4, fontFamily: 'Inter, sans-serif', fontSize: 15, color: '#1A1A18', backgroundColor: '#FAFAF8', outline: 'none', transition: 'border-color 0.2s', resize: 'none', height: 140 }}
                      onFocus={(e) => e.target.style.borderColor = '#2D5016'}
                      onBlur={(e) => e.target.style.borderColor = 'rgba(26,26,24,0.12)'}
                    />
                  </div>

                  <div style={{ marginBottom: 32 }}>
                    <label style={{ display: 'block', fontFamily: 'DM Sans, sans-serif', fontSize: 11, fontWeight: 600, letterSpacing: '0.10em', textTransform: 'uppercase', color: '#8A8A82', marginBottom: 8 }}>
                      Vedhæft billeder (max 5)
                    </label>
                    <input 
                      type="file" 
                      multiple 
                      accept="image/*"
                      onChange={handleFileChange}
                      style={{ width: '100%', padding: '14px 18px', border: '1.5px dashed rgba(26,26,24,0.12)', borderRadius: 4, fontFamily: 'Inter, sans-serif', fontSize: 14, color: '#8A8A82', backgroundColor: '#FAFAF8', outline: 'none', transition: 'border-color 0.2s', cursor: 'pointer' }}
                      onFocus={(e) => e.target.style.borderColor = '#2D5016'}
                      onBlur={(e) => e.target.style.borderColor = 'rgba(26,26,24,0.12)'}
                      disabled={files.length >= 5}
                    />
                    {files.length > 0 && (
                      <div style={{ marginTop: 12, display: 'flex', flexDirection: 'column', gap: 8 }}>
                        {files.map((file, idx) => (
                          <div key={idx} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '8px 12px', backgroundColor: '#EEF4E8', borderRadius: 4 }}>
                            <span style={{ fontFamily: 'Inter, sans-serif', fontSize: 13, color: '#1A1A18', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis', maxWidth: '85%' }}>{file.name}</span>
                            <button type="button" onClick={() => removeFile(idx)} style={{ background: 'none', border: 'none', cursor: 'pointer', fontFamily: 'Inter, sans-serif', fontSize: 18, color: '#2D5016', lineHeight: 1 }}>&times;</button>
                          </div>
                        ))}
                      </div>
                    )}
                  </div>

                  <button 
                    type="submit"
                    style={{ width: '100%', backgroundColor: '#2D5016', color: '#FFFFFF', padding: '16px 32px', border: 'none', borderRadius: 4, fontFamily: 'DM Sans, sans-serif', fontSize: 14, fontWeight: 600, letterSpacing: '0.06em', textTransform: 'uppercase', cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 10, transition: 'background-color 0.3s' }}
                    onMouseEnter={(e) => e.currentTarget.style.backgroundColor = '#1A1A18'}
                    onMouseLeave={(e) => e.currentTarget.style.backgroundColor = '#2D5016'}
                  >
                    Send forespørgsel <ArrowRight size={16} />
                  </button>
                </motion.form>
              ) : (
                <motion.div 
                  key="success"
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.4 }}
                  style={{ backgroundColor: '#FFFFFF', padding: 48, borderRadius: 8, boxShadow: '0 4px 24px rgba(26,26,24,0.08)', minHeight: 400, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', textAlign: 'center', gap: 24 }}
                  className="form-container"
                >
                  <div style={{ width: 80, height: 80, backgroundColor: '#2D5016', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#FFFFFF', fontSize: 32, fontWeight: 'bold' }}>
                    ✓
                  </div>
                  <h3 style={{ fontFamily: 'Fraunces, serif', fontWeight: 300, fontSize: 32, color: '#1A1A18' }}>
                    Tak for din henvendelse
                  </h3>
                  <p style={{ fontFamily: 'Inter, sans-serif', fontSize: 15, color: '#4A4A45', maxWidth: 300, lineHeight: 1.6 }}>
                    Vi har modtaget din besked, og vi vender tilbage til dig hurtigst muligt.
                  </p>
                  <button 
                    onClick={() => setSubmitted(false)}
                    style={{ background: 'none', border: 'none', fontFamily: 'DM Sans, sans-serif', fontSize: 12, textTransform: 'uppercase', textDecoration: 'underline', color: '#8A8A82', cursor: 'pointer', marginTop: 16 }}
                  >
                    Send en ny besked
                  </button>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
          
        </div>
      </section>

      <style>{`
        @media (min-width: 768px) {
          .contact-grid { grid-template-columns: 1fr 1.5fr !important; }
        }
        @media (max-width: 767px) {
          .form-container { padding: 32px 24px !important; }
        }
      `}</style>
    </main>
  );
}
