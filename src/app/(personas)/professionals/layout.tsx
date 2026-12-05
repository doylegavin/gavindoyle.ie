import { Metadata } from 'next';
import { BIO_DESCRIPTION } from '@/data/facts';
import ProfessionalsClientLayout from './client-layout';

export const metadata: Metadata = {
  title: 'Gavin Doyle | Founder, Developer & 3x AI Award Winner',
  description: BIO_DESCRIPTION,
  openGraph: {
    title: 'Gavin Doyle | Founder, Developer & 3x AI Award Winner',
    description: BIO_DESCRIPTION,
    url: 'https://gavindoyle.ie/professionals',
    siteName: 'Gavin Doyle',
    type: 'profile',
    images: ['https://gavindoyle.ie/images/AIAwards2026-stage.jpeg'],
  },
  alternates: {
    canonical: 'https://gavindoyle.ie/professionals',
  },
};

export default function ProfessionalsLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <ProfessionalsClientLayout>{children}</ProfessionalsClientLayout>;
}
