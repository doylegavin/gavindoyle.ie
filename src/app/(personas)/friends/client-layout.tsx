'use client';
import Footer from '@/components/Footer';
import NetflixNavbar from '@/components/NetflixNavbar';

export default function FriendsClientLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <>
      <NetflixNavbar
        personaSlug="friends"
        links={[
          { label: 'The Legends', href: '/friends' },
          { label: 'Get On the Page', href: '/friends#join' },
          { label: 'Blog', href: '/blog' },
          { label: 'Connect', href: '/contact' },
        ]}
      />
      {children}
      <Footer />
    </>
  );
}
