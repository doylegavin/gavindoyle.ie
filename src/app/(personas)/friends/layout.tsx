import { Metadata } from 'next';
import FriendsClientLayout from './client-layout';

export const metadata: Metadata = {
  title: 'Friends of Gavin Doyle | The Hall of Legends',
  description:
    "The people who made it all bearable: best friends, the Belfast era, the squads. Photos, memories, and a form to get yourself on the page.",
  openGraph: {
    title: 'Friends of Gavin Doyle | The Hall of Legends',
    description: 'The people who made it all bearable: best friends, the Belfast era, the squads.',
    url: 'https://gavindoyle.ie/friends',
    siteName: 'Gavin Doyle',
    type: 'profile',
    images: ['https://gavindoyle.ie/images/bigparisgroup.JPG'],
  },
  alternates: {
    canonical: 'https://gavindoyle.ie/friends',
  },
};

export default function FriendsLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <FriendsClientLayout>{children}</FriendsClientLayout>;
}
