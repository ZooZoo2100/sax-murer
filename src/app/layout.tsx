import type { Metadata } from 'next';
import './globals.css';
import StructuredData from '../components/StructuredData';
import CookieBanner from '../components/CookieBanner';
import Nav from '../components/Nav';
import Footer from '../components/Footer';

export const metadata: Metadata = {
  title: 'Sakskøbing Murerfirma ApS | Professionelt Murerhåndværk Lolland-Falster',
  description: 'Murerfirma i Sakskøbing (Sax-Murer) tilbyder murerarbejde, beton- og epoxygulve samt totalentreprise på Lolland-Falster. Medlem af Byg Garanti.',
  keywords: [
    'Murer Sakskøbing',
    'Murer Lolland-Falster',
    'Betongulve',
    'Epoxygulve',
    'Badeværelsesrenovering',
    'Totalentreprise',
    'Byg Garanti',
    'Jan Hansen',
    'Sakskøbing Murerfirma'
  ],
  authors: [{ name: 'Sakskøbing Murerfirma ApS' }],
  creator: 'Sakskøbing Murerfirma ApS',
  publisher: 'Sakskøbing Murerfirma ApS',
  robots: { index: true, follow: true },
  openGraph: {
    type: 'website',
    locale: 'da_DK',
    url: 'https://www.sax-murer.dk/',
    title: 'Sakskøbing Murerfirma ApS | Murer & Entreprenør',
    description: 'Bæredygtigt murerhåndværk, beton- og epoxygulve i topkvalitet på Lolland-Falster. Ring for et uforpligtende tilbud.',
    siteName: 'Sakskøbing Murerfirma'
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Sakskøbing Murerfirma ApS',
    description: 'Professionelt murerhåndværk og totalentreprise på Lolland-Falster.',
  }
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="da-DK" className="scroll-smooth">
      <head>
        <StructuredData />
      </head>
      <body style={{ background: '#F7F4EF', color: '#1A1A18', minHeight: '100vh' }}>
        <Nav />
        {children}
        <Footer />
        <CookieBanner />
      </body>
    </html>
  );
}
