import { Metadata } from 'next';
import Link from 'next/link';
import { ArrowLeft } from 'lucide-react';

export const metadata: Metadata = {
  title: 'Privatlivspolitik og Cookies | Sakskøbing Murerfirma ApS',
  description: 'Læs om hvordan vi hos Sakskøbing Murerfirma ApS håndterer dine personoplysninger og bruger cookies (GDPR).',
};

export default function Privatlivspolitik() {
  return (
    <main style={{ backgroundColor: '#F7F4EF', minHeight: '100vh', padding: '160px 32px 80px 32px' }}>
      <div style={{ maxWidth: 800, margin: '0 auto' }}>
        <Link 
          href="/" 
          style={{ 
            display: 'inline-flex', 
            alignItems: 'center', 
            gap: 8, 
            fontFamily: 'DM Sans, sans-serif', 
            fontSize: 12, 
            fontWeight: 600, 
            letterSpacing: '0.1em', 
            textTransform: 'uppercase', 
            color: '#4A4A45', 
            textDecoration: 'none',
            marginBottom: 40
          }}
        >
          <ArrowLeft size={16} /> Tilbage til forsiden
        </Link>
        
        <h1 style={{ fontFamily: 'Fraunces, serif', fontWeight: 300, fontSize: 'clamp(32px, 5vw, 56px)', color: '#1A1A18', marginBottom: 40, lineHeight: 1.1 }}>
          Privatlivspolitik og Cookies
        </h1>
        
        <div style={{ fontFamily: 'Inter, sans-serif', fontSize: 16, color: '#4A4A45', lineHeight: 1.8, display: 'flex', flexDirection: 'column', gap: 24 }}>
          
          <section>
            <h2 style={{ fontFamily: 'DM Sans, sans-serif', fontSize: 20, fontWeight: 700, color: '#1A1A18', marginBottom: 16 }}>1. Dataansvarlig</h2>
            <p>
              Sakskøbing Murerfirma ApS er dataansvarlig for behandlingen af de personoplysninger, som vi modtager om dig. Du finder vores kontaktoplysninger herunder:
            </p>
            <p style={{ marginTop: 8 }}>
              Sakskøbing Murerfirma ApS<br/>
              Rønnebærvej 3a<br/>
              4990 Sakskøbing<br/>
              CVR: 13589070<br/>
              Telefon: +45 40 94 92 85<br/>
              E-mail: jan@sax-murer.dk
            </p>
          </section>

          <section>
            <h2 style={{ fontFamily: 'DM Sans, sans-serif', fontSize: 20, fontWeight: 700, color: '#1A1A18', marginBottom: 16 }}>2. Formål med behandling af personoplysninger</h2>
            <p>
              Når du kontakter os via vores kontaktformular, e-mail eller telefon, indsamler vi de oplysninger du giver os (fx navn, e-mail, telefonnummer og beskrivelse af din opgave). Formålet er udelukkende at kunne besvare din henvendelse, udarbejde et tilbud og eventuelt udføre det aftalte arbejde.
            </p>
          </section>

          <section>
            <h2 style={{ fontFamily: 'DM Sans, sans-serif', fontSize: 20, fontWeight: 700, color: '#1A1A18', marginBottom: 16 }}>3. Opbevaring og sletning</h2>
            <p>
              Vi opbevarer kun dine personoplysninger, så længe det er nødvendigt for at opfylde de formål, de er indsamlet til. Oplysninger relateret til fakturering og regnskab opbevares i henhold til bogføringslovens regler (i 5 år fra udgangen af det regnskabsår, materialet vedrører).
            </p>
          </section>

          <section>
            <h2 style={{ fontFamily: 'DM Sans, sans-serif', fontSize: 20, fontWeight: 700, color: '#1A1A18', marginBottom: 16 }}>4. Dine rettigheder (GDPR)</h2>
            <p>
              Efter databeskyttelsesforordningen har du en række rettigheder i forhold til vores behandling af oplysninger om dig:
            </p>
            <ul style={{ listStyleType: 'disc', paddingLeft: 24, marginTop: 8, display: 'flex', flexDirection: 'column', gap: 8 }}>
              <li><strong>Ret til indsigt:</strong> Du har ret til at se de oplysninger, vi behandler om dig.</li>
              <li><strong>Ret til berigtigelse:</strong> Du har ret til at få urigtige oplysninger om dig selv rettet.</li>
              <li><strong>Ret til sletning:</strong> I særlige tilfælde har du ret til at få slettet oplysninger om dig, inden tidspunktet for vores almindelige generelle sletning indtræffer.</li>
              <li><strong>Ret til indsigelse:</strong> Du har i visse tilfælde ret til at gøre indsigelse mod vores ellers lovlige behandling af dine personoplysninger.</li>
            </ul>
            <p style={{ marginTop: 8 }}>
              Ønsker du at gøre brug af dine rettigheder, bedes du kontakte os på jan@sax-murer.dk.
            </p>
          </section>

          <section>
            <h2 style={{ fontFamily: 'DM Sans, sans-serif', fontSize: 20, fontWeight: 700, color: '#1A1A18', marginBottom: 16 }}>5. Cookies</h2>
            <p>
              En cookie er en lille tekstfil, der gemmes på din computer, mobil eller tilsvarende for at kunne genkende den, huske indstillinger, udføre statistik og målrette annoncer. Cookies kan ikke indeholde skadelig kode som f.eks. virus.
            </p>
            <p style={{ marginTop: 8 }}>
              På vores hjemmeside bruger vi cookies til at forbedre brugeroplevelsen og analysere trafik. Når du besøger siden første gang, præsenteres du for et cookie-banner, hvor du kan give dit samtykke (acceptere eller afvise).
            </p>
            <p style={{ marginTop: 8 }}>
              <strong>Sådan afviser eller sletter du dine cookies:</strong><br/>
              Du kan altid afvise cookies på din computer ved at ændre indstillingerne i din browser. Du kan også slette cookies, der tidligere er accepteret, via din browsers indstillinger.
            </p>
          </section>

        </div>
      </div>
    </main>
  );
}
