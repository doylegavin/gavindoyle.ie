import { Metadata } from 'next';
import MyMamClientLayout from './client-layout';

export const metadata: Metadata = {
  title: 'My Mam | The Woman Who Raised a Great Son',
  description:
    'A tribute to my mam: the family album, the baby photos, and a timeline of everything she gets credit for. Which is everything.',
  openGraph: {
    title: 'My Mam | The Woman Who Raised a Great Son',
    description: 'The family album, the baby photos, and everything she gets credit for.',
    url: 'https://gavindoyle.ie/my-mam',
    siteName: 'Gavin Doyle',
    type: 'profile',
    images: ['https://gavindoyle.ie/images/MeandNanawithIrishTimes.jpeg'],
  },
  alternates: {
    canonical: 'https://gavindoyle.ie/my-mam',
  },
};

export default function MyMamLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <MyMamClientLayout>{children}</MyMamClientLayout>;
}
