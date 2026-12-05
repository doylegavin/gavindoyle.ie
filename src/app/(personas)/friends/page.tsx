'use client';

import React from 'react';
import NetflixCard from '@/components/NetflixCard';
import Billboard from '@/components/Billboard';
import { NavigationProvider } from '@/components/NavigationProvider';
import NavSection from '@/components/NavSection';
import FriendSubmissionForm from '@/components/FriendSubmissionForm';
import { HEROES } from '@/data/heroes';
import { FRIENDS, FRIEND_GROUPS } from '@/data/friends';

const hero = HEROES.friends;

export default function FriendsPage() {
  const groups = Object.keys(FRIEND_GROUPS);

  return (
    <NavigationProvider>
      <div className="netflix-page">
        <Billboard
          title="The Friends"
          tagline="The people who made it all bearable"
          description="Every founder story skips the bit where your mates keep you sane. Not this one. These are the legends: the best friends, the Belfast era, and the squads. If you belong on this page, there's a form at the bottom — state your case."
          imageUrl={hero.image}
          focalDesktop={hero.focalDesktop}
          focalMobile={hero.focalMobile}
          contentAlign={hero.textSide}
          match="100% Match"
          year="Est. forever"
          parts={`${FRIENDS.length} Legends`}
          badge="Fan Favourites"
          ratingFlag="Certified Sound"
          meta={['Best Friends', 'Belfast', 'The Squads']}
          primaryCta={{ text: 'Get On the Page', href: '#join' }}
          secondaryCta={{ text: 'The Blog', href: '/blog' }}
        />

        {groups.map((g) => (
          <NavSection key={g} title={FRIEND_GROUPS[g]}>
            {FRIENDS.filter((f) => f.group === g).map((f) => (
              <NetflixCard
                key={f.image}
                title={f.title}
                subtitle={f.date}
                description={f.caption}
                imageUrl={f.image}
                tags={[FRIEND_GROUPS[g]]}
                imagePosition={6}
              />
            ))}
          </NavSection>
        ))}

        <section className="netflix-section" id="join">
          <h2 className="netflix-section-title">Reckon You Belong Up There?</h2>
          <p className="connect-sub">
            Send me the memory and the photos. Nothing goes on the site automatically — it
            comes to me by email, and I add the good ones myself. By submitting you confirm
            you&apos;re happy to appear here, and that anyone else in the photos is too.
          </p>
          <FriendSubmissionForm />
        </section>
      </div>
    </NavigationProvider>
  );
}
