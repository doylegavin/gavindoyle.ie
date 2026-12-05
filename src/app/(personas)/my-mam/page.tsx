'use client';

import React from 'react';
import NetflixCard from '@/components/NetflixCard';
import Billboard from '@/components/Billboard';
import { NavigationProvider } from '@/components/NavigationProvider';
import NavSection from '@/components/NavSection';
import { HEROES } from '@/data/heroes';
import { FAMILY, FAMILY_GROUPS, RAISED_TIMELINE } from '@/data/family';

const hero = HEROES['my-mam'];

export default function MyMamPage() {
  const groups = Object.keys(FAMILY_GROUPS);

  return (
    <NavigationProvider>
      <div className="netflix-page">
        <Billboard
          title="My Mam"
          tagline="The woman who raised a great son"
          description="Every award on this website, every headline, every pint of basketball sweat: she takes the credit. This page is her fridge door, scaled up. She has earned every pixel of it."
          imageUrl={hero.image}
          focalDesktop={hero.focalDesktop}
          focalMobile={hero.focalMobile}
          contentAlign={hero.textSide}
          match="100% Match"
          year="Since 1998"
          parts="28 Seasons"
          badge="Executive Producer"
          ratingFlag="Her Fault"
          meta={['Family Album', 'Baby Photos', 'Full Credit']}
          primaryCta={{ text: 'What She Raised', href: '#raised' }}
          secondaryCta={{ text: 'The Thank You', href: '#thanks' }}
        />

        {groups.map((g) => (
          <NavSection key={g} title={FAMILY_GROUPS[g]}>
            {FAMILY.filter((f) => f.group === g).map((f) => (
              <NetflixCard
                key={f.image}
                title={f.title}
                subtitle={f.date}
                description={f.caption}
                imageUrl={f.image}
                tags={[FAMILY_GROUPS[g]]}
                imagePosition={6}
              />
            ))}
          </NavSection>
        ))}

        <NavSection title="Look What She Raised" id="raised">
          {RAISED_TIMELINE.map((t) => (
            <NetflixCard
              key={t.image}
              title={t.title}
              subtitle="Her doing"
              description={t.caption}
              imageUrl={t.image}
              tags={['Full Credit to Mam']}
              imagePosition={6}
            />
          ))}
        </NavSection>

        <section className="netflix-section" id="thanks">
          <h2 className="netflix-section-title">A Note for Mam</h2>
          <div className="mam-note">
            <p className="mam-note-placeholder">
              [PLACEHOLDER — Gavin will rewrite this himself. Do not treat the wording below
              as his.]
            </p>
            <p>
              Mam — none of this happens without you. The grinds you and Dad worked extra
              hours to pay for, the lifts to training, the dinners after every loss and every
              win. I built Examinaite so other kids get the help you made sure I had. Every
              award on this page is at least half yours. Thank you. I love you.
            </p>
          </div>
        </section>
      </div>
    </NavigationProvider>
  );
}
