import { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Kontakt | Sakskøbing Murerfirma ApS',
  description: 'Få et uforpligtende tilbud på dit murer- eller betonprojekt på Lolland-Falster. Kontakt Jan Hansen hos Sakskøbing Murerfirma i dag.',
};

export default function KontaktLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}
