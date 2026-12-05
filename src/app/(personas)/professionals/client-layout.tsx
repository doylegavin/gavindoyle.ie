'use client';
import Footer from '@/components/Footer';
import NetflixNavbar from '@/components/NetflixNavbar';

export default function ProfessionalsClientLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <>
      <NetflixNavbar
        personaSlug="professionals"
        links={[
          { label: 'Overview', href: '/professionals' },
          { label: 'Awards', href: '/professionals#awards' },
          { label: 'Projects', href: '/professionals#projects' },
          { label: 'Press', href: '/professionals#press' },
          { label: 'Contact', href: '/contact' },
        ]}
      />
      {children}
      <Footer />
    </>
  );
}
