'use client';
import Footer from '@/components/Footer';
import NetflixNavbar from '@/components/NetflixNavbar';

export default function MyMamClientLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <>
      <NetflixNavbar
        personaSlug="my-mam"
        links={[
          { label: 'The Fridge Door', href: '/my-mam' },
          { label: 'What She Raised', href: '/my-mam#raised' },
          { label: 'About', href: '/about' },
          { label: 'Connect', href: '/contact' },
        ]}
      />
      {children}
      <Footer />
    </>
  );
}
