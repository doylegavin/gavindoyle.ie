'use client';

import React from 'react';
import NetflixCard from '@/components/NetflixCard';
import Billboard from '@/components/Billboard';
import ContactModal from '@/components/ContactModal';
import JsonLd, { personSchema } from '@/components/JsonLd';
import { NavigationProvider } from '@/components/NavigationProvider';
import NavSection from '@/components/NavSection';
import { HEROES } from '@/data/heroes';
import { FACTS } from '@/data/facts';

const hero = HEROES.professionals;

const contactOptions = [
  {
    id: 'email',
    title: 'Email Me',
    subtitle: 'Quick Response',
    description: 'Get a detailed response within 24 hours. Perfect for project discussions and initial consultations.',
    icon: '/images/general/logos/gmail-logo.svg',
    link: 'mailto:doyle.d.gavin@gmail.com',
    color: '#EA4335',
  },
  {
    id: 'linkedin',
    title: 'LinkedIn Connect',
    subtitle: 'Professional Network',
    description: 'Connect professionally and see my full background, recommendations, and career journey.',
    icon: '/images/general/logos/linkedin-logo.svg',
    link: 'https://www.linkedin.com/in/doyle-gavin',
    color: '#0A66C2',
  },
  {
    id: 'calendly',
    title: 'Schedule a Call',
    subtitle: '30-Minute Chat',
    description: 'Book a focused call to discuss your project, timeline, and how we can work together.',
    icon: '/images/general/logos/calendly-logo.svg',
    link: 'https://calendly.com/doyle-d-gavin/30min',
    color: '#006BFF',
  },
  {
    id: 'github',
    title: 'View My Code',
    subtitle: 'GitHub Portfolio',
    description: 'Explore my repositories, contributions, and coding style. See the technical quality behind the projects.',
    icon: '/images/general/logos/github-logo.svg',
    link: 'https://github.com/doylegavin',
    color: '#24292e',
  },
];

export default function ProfessionalsPage() {
  return (
    <NavigationProvider>
      <div className="netflix-page">
        <JsonLd data={personSchema} />

        <Billboard
          title="Gavin Doyle"
          tagline="Founder, Developer & Educator"
          description={`Self-taught developer and 3x AI Award winner 2026. Built Examinaite into a platform used by ${FACTS.examinaiteReach}, top 10 on the App Store on launch day. Chief Marketing Officer at Annora. 7 years teaching PE and Maths before any of it.`}
          imageUrl={hero.image}
          focalDesktop={hero.focalDesktop}
          focalMobile={hero.focalMobile}
          contentAlign={hero.textSide}
          match="100% Match"
          year="2026"
          parts="The Full Record"
          badge="3x AI Award Winner 2026"
          ratingFlag="Open to Work"
          meta={['Founder', 'CMO', 'Full-Stack', 'Keynote Speaker']}
          primaryCta={{ text: 'Get In Touch', href: '/contact' }}
          secondaryCta={{ text: 'LinkedIn', href: 'https://www.linkedin.com/in/doyle-gavin' }}
        />

        <NavSection title="AI Awards 2026 — Three Wins" id="awards">
          <NetflixCard
            title="On Stage at the AI Awards"
            subtitle="Two wins for Examinaite"
            description="Accepting at the AI Awards 2026, Ireland's national AI awards. Examinaite won Best Application of AI in the Public Sector and Best Application of AI to Achieve Social Good — against finalists that included the HSE."
            imageUrl="/images/AIAwards2026-stage.jpeg"
            tags={['AI Awards 2026', 'Public Sector', 'Social Good']}
            imagePosition={6}
          />
          <NetflixCard
            title="The Official Photo"
            subtitle="17 November 2026"
            description="The official winners' photo from the AI Awards 2026 at the Radisson Blu Royal Hotel, Dublin."
            imageUrl="/images/AI-awards-winner.jpg"
            tags={['Winner', 'Official', '2026']}
            imagePosition={6}
          />
          <NetflixCard
            title="The AI Awards Podcast"
            subtitle="Plus one for Annora"
            description="On the AI Awards podcast set. Annora, where I'm Chief Marketing Officer, won Best Application of AI in a Startup the same night — three awards, one night."
            imageUrl="/images/AIAwards2026-podcast.jpg"
            tags={['Podcast', 'Annora', 'CMO']}
            imagePosition={5}
          />
        </NavSection>

        <NavSection title="Press & Media" id="press">
          <NetflixCard
            title="The Irish Times"
            subtitle="Teacher quit job to build AI revision platform"
            description="The Irish Times on the jump from the classroom to founding Examinaite."
            imageUrl="/images/TheIrishTimesArticle.jpg"
            tags={['Irish Times', 'Press', 'Feature']}
            href={FACTS.press[0].url}
            imagePosition={8}
          />
          <NetflixCard
            title="First Newspaper Article"
            subtitle="My first ever feature"
            description="My first newspaper article — Examinaite in the Irish Times."
            imageUrl="/images/personas/employers/examinaite_irish_times_article.png"
            tags={['Irish Times', 'Examinaite', 'Milestone']}
            imagePosition={8}
          />
          <NetflixCard
            title="Irish Independent"
            subtitle="Taking over the national news"
            description="The Irish Independent on the teacher-tech duo using AI as an alternative to grinds for Leaving Cert students."
            imageUrl="/images/IrishIndependentArticle.jpg"
            tags={['Irish Independent', 'Press', 'National']}
            href={FACTS.press[1].url}
            imagePosition={7}
          />
          <NetflixCard
            title="Making Nana Proud"
            subtitle="The clipping that matters"
            description="Tired, but making Nana proud — with the Irish Times article."
            imageUrl="/images/MeandNanawithIrishTimes.jpeg"
            tags={['Nana', 'Irish Times', 'Proud']}
            imagePosition={5}
          />
        </NavSection>

        <NavSection title="Roles">
          <NetflixCard
            title="Founder & CEO, Examinaite"
            subtitle="2025 — present"
            description={`AI exam preparation for the Leaving Cert: photograph a handwritten answer and it's marked against the official marking scheme in under 30 seconds. Used by ${FACTS.examinaiteReach}. Backed by Enterprise Ireland.`}
            imageUrl="/images/Me_and_the_Examinaite_team.JPG"
            tags={['Founder', 'EdTech', 'Enterprise Ireland']}
            href="https://examinaite.ie"
            imagePosition={7}
          />
          <NetflixCard
            title="CMO, Annora"
            subtitle="2026 — present"
            description="Annora builds AI on top of the business software machinery and equipment manufacturers already use. I built a self-improving social media system that reviews every post, measures performance, and adjusts the next ones."
            imageUrl="/images/IMG_0553.jpg"
            tags={['Annora', 'CMO', 'AI']}
            href="https://annora.ai"
            imagePosition={5}
          />
          <NetflixCard
            title="Maths & PE Teacher"
            subtitle="7 years in the classroom"
            description="7 years teaching PE and Mathematics across some of Ireland's highest-achieving and lowest-achieving secondary schools. It's where Examinaite comes from."
            imageUrl="/images/personas/investors/teaching-in-class-examinaite.JPG"
            tags={['Teaching', 'Maths', 'PE']}
            imagePosition={8}
          />
          <NetflixCard
            title="Freelance Developer"
            subtitle="2024 — present"
            description="Client sites built end-to-end with React, Next.js and Tailwind. 95+ Lighthouse scores across all projects."
            imageUrl="/images/projects/dronan-dashboard.jpg"
            tags={['Freelance', 'React', 'Next.js']}
            imagePosition={5}
          />
          <NetflixCard
            title="AI CPD Trainer"
            subtitle="GPTZero Ambassador"
            description="Certified to train teachers on AI in the classroom. AI CPD workshops for teachers and school leaders, and a mentor on the Patch programme for young founders."
            imageUrl="/images/400A6901.jpg"
            tags={['CPD', 'GPTZero', 'Patch']}
            imagePosition={5}
          />
        </NavSection>

        <NavSection title="Flagship Project: Examinaite" id="projects">
          <NetflixCard
            title="Classroom Integration"
            subtitle="Live teaching"
            description="In-classroom teaching with Examinaite — the platform working in practice."
            imageUrl="/images/personas/employers/in_classoom_teaching_examinaite.JPG"
            tags={['Classroom', 'Live', 'Teaching']}
            imagePosition={8}
          />
          <NetflixCard
            title="Top 10 on Launch Day"
            subtitle="Apple App Store"
            description="The Examinaite app reached the top 10 of the Apple App Store education chart on its first day."
            imageUrl="/images/IMG_4074.jpg"
            tags={['App Store', 'Launch', 'Top 10']}
            imagePosition={8}
          />
          <NetflixCard
            title="The Platform"
            subtitle="AI-powered revision"
            description="Screenshot of the Examinaite platform — AI-powered revision built for the Irish curriculum."
            imageUrl="/images/personas/employers/examinaite1.png"
            tags={['Examinaite', 'AI', 'EdTech']}
            imagePosition={8}
          />
          <NetflixCard
            title="Student Dashboard"
            subtitle="Analytics & progress"
            description="The Examinaite dashboard — student analytics and progress."
            imageUrl="/images/personas/employers/examinaite2.png"
            tags={['Dashboard', 'Analytics', 'Progress']}
            imagePosition={8}
          />
          <NetflixCard
            title="Question Generation"
            subtitle="Exam-standard AI"
            description="AI-generated Leaving Cert questions aligned with official marking schemes."
            imageUrl="/images/personas/employers/examinaite3.png"
            tags={['Questions', 'AI', 'Leaving Cert']}
            imagePosition={8}
          />
          <NetflixCard
            title="Early Development"
            subtitle="Where it started"
            description="An early screenshot of Examinaite's development — built solo, from scratch."
            imageUrl="/images/projects/examinaite-hero.jpg"
            tags={['Early', 'Solo Build', 'Origin']}
            imagePosition={8}
          />
        </NavSection>

        <NavSection title="Project: GlórAI">
          <NetflixCard
            title="GlórAI"
            subtitle="Ireland's first Irish-language voicebot"
            description="GlórAI — Ireland's first Irish-language AI voice companion. Built with OpenAI Whisper, GPT-4 and the Web Speech API."
            imageUrl="/images/personas/employers/glorai1.png"
            tags={['GlórAI', 'Voice', 'Irish']}
            imagePosition={5}
          />
          <NetflixCard
            title="Conversation View"
            subtitle="Practice Irish with AI"
            description="GlórAI conversation interface — practice Irish with AI."
            imageUrl="/images/personas/employers/glorai2.png"
            tags={['Conversation', 'AI', 'Gaeilge']}
            imagePosition={5}
          />
          <NetflixCard
            title="Learning Mode"
            subtitle="Oral prep & daily chat"
            description="GlórAI learning mode — oral exam prep and daily chat."
            imageUrl="/images/personas/employers/glorai3.png"
            tags={['Learning', 'Oral', 'Chat']}
            imagePosition={5}
          />
        </NavSection>

        <NavSection title="Project: The Kneecapp">
          <NetflixCard
            title="The Kneecapp"
            subtitle="Learn Irish through music"
            description="Bilingual lyrics translator (Irish ↔ English). The complete Kneecap discography translated to help fans learn Irish through music."
            imageUrl="/images/personas/employers/thekneecap.png"
            tags={['Kneecap', 'Irish', 'Translation']}
            href="https://thekneecapp.ie"
            imagePosition={5}
          />
          <NetflixCard
            title="Lyrics View"
            subtitle="Side by side"
            description="Side-by-side Irish and English lyrics."
            imageUrl="/images/personas/employers/thekneecap2.png"
            tags={['Lyrics', 'Bilingual', 'Learning']}
            imagePosition={5}
          />
          <NetflixCard
            title="Song Selection"
            subtitle="Browse the discography"
            description="Browse the full Kneecap discography."
            imageUrl="/images/personas/employers/thekneecap3.png"
            tags={['Songs', 'Browse', 'Music']}
            imagePosition={5}
          />
          <NetflixCard
            title="Is Breá Liom Kneecapp"
            subtitle="I love Kneecap!"
            description="Is breá liom Kneecapp — I love Kneecap!"
            imageUrl="/images/personas/employers/thekneecap4.png"
            tags={['Gaeilge', 'Kneecap', 'Love']}
            imagePosition={5}
          />
        </NavSection>

        <NavSection title="Client Work">
          <NetflixCard
            title="Dronan Weddings"
            subtitle="Wedding videography"
            description="Complete redesign and rebuild of a wedding videography portfolio. 98 Lighthouse performance score; 40% increase in contact submissions."
            imageUrl="/images/personas/employers/dronan-weddings.png"
            tags={['Client', 'Weddings', '98 Score']}
            href="https://dronanweddings.ie"
            imagePosition={5}
          />
          <NetflixCard
            title="Byrony Gray Art"
            subtitle="Artist portfolio"
            description="Website for an English artist — paintings, photography and everything in between."
            imageUrl="/images/personas/employers/bart.png"
            tags={['Client', 'Artist', 'Portfolio']}
            imagePosition={5}
          />
          <NetflixCard
            title="Byrony Gray Gallery"
            subtitle="Artwork showcase"
            description="Gallery section showcasing the artist's diverse body of work."
            imageUrl="/images/personas/employers/bart2.png"
            tags={['Gallery', 'Artwork', 'Showcase']}
            imagePosition={5}
          />
          <NetflixCard
            title="Byrony Gray Portfolio"
            subtitle="Professional presentation"
            description="Professional portfolio presentation for the artist."
            imageUrl="/images/personas/employers/bart3.png"
            tags={['Professional', 'Presentation', 'Art']}
            imagePosition={5}
          />
        </NavSection>

        <NavSection title="Competitions & Pitches">
          <NetflixCard
            title="National AI Challenge"
            subtitle="Finalist — GlórAI"
            description="Presenting GlórAI at the National AI Challenge — Ireland's largest hackathon. We got to the final."
            imageUrl="/images/personas/employers/NAIC.JPG"
            tags={['NAIC', 'Finalist', 'GlórAI']}
            imagePosition={5}
          />
          <NetflixCard
            title="NAIC Team"
            subtitle="Avengers fr"
            description="The National AI Challenge team — Avengers fr."
            imageUrl="/images/personas/employers/NAIC-team.jpeg"
            tags={['Team', 'NAIC', 'Hackathon']}
            imagePosition={5}
          />
          <NetflixCard
            title="The Pitch UK Finalist"
            subtitle="Top 8 of 1,000+"
            description="Finalist at The Pitch UK — top 8 from over 1,000 applications."
            imageUrl="/images/ThePitchUKFinalist.jpeg"
            tags={['Pitch UK', 'Finalist', 'Top 8']}
            imagePosition={7}
          />
          <NetflixCard
            title="Pitching at Amazon HQ"
            subtitle="Professional yapper"
            description="Pitching Examinaite at Amazon HQ London for The Pitch UK."
            imageUrl="/images/Pitching_at_AmazonHQ_ThePitchUK.JPG"
            tags={['Amazon', 'Pitch', 'London']}
            imagePosition={6}
          />
          <NetflixCard
            title="Still Yapping"
            subtitle="Amazon HQ, continued"
            description="Still yapping — delivering the pitch to judges and investors."
            imageUrl="/images/Pitching_at_AmazonHQ_ThePitchUK2.JPG"
            tags={['Amazon', 'Presentation', 'Pitch']}
            imagePosition={6}
          />
          <NetflixCard
            title="National Startup Awards"
            subtitle="The teacher-tech duo"
            description="The teacher-tech duo revolutionising education — at the National Startup Awards with my co-founder Aidan."
            imageUrl="/images/NationalStartUpAwardswAidan.jpeg"
            tags={['Startup Awards', 'Co-founder', 'Education']}
            imagePosition={7}
          />
        </NavSection>

        <NavSection title="Speaking & Events">
          <NetflixCard
            title="The Future of Education: It's Weirder Than You Think!"
            subtitle="National Education Show keynote"
            description="Delivering my keynote to a packed room at the National Education Show — Empowering Education in Ireland."
            imageUrl="/images/NES2.jpg"
            tags={['Keynote', 'Speaking', 'Education']}
            imagePosition={5}
          />
          <NetflixCard
            title="On Stage at the NES"
            subtitle="Empowering Education in Ireland"
            description="Presenting Examinaite and the future of education at the National Education Show."
            imageUrl="/images/400A6955.jpg"
            tags={['NES', 'Stage', 'Examinaite']}
            imagePosition={6}
          />
          <NetflixCard
            title="FutureHack"
            subtitle="Presenting Examinaite"
            description="Presenting Examinaite at FutureHack."
            imageUrl="/images/FutureHack-119.jpg"
            tags={['FutureHack', 'Speaking', 'Demo']}
            imagePosition={6}
          />
          <NetflixCard
            title="FutureHack Q&A"
            subtitle="The CAO points calculator"
            description="Walking the FutureHack room through Examinaite's CAO points calculator."
            imageUrl="/images/FutureHack-127.jpg"
            tags={['FutureHack', 'Q&A', 'Product']}
            imagePosition={6}
          />
          <NetflixCard
            title="Cybersecurity Podcast"
            subtitle="First podcast invite"
            description="My first podcast invite — discussing cybersecurity and EdTech."
            imageUrl="/images/projects/podcast-cybersecurity.JPG"
            tags={['Podcast', 'Cybersecurity', 'EdTech']}
            imagePosition={5}
          />
          <NetflixCard
            title="DCU Open Day"
            subtitle="Back to the old stomping ground"
            description="Back to the old stomping ground for the DCU Open Day."
            imageUrl="/images/DCU_Nov_OpenDay.JPG"
            tags={['DCU', 'Open Day', 'Speaking']}
            imagePosition={5}
          />
          <NetflixCard
            title="GiveAGo Builder Weekend"
            subtitle="Community building"
            description="Community building at the GiveAGo builder weekend — make sure to check out give(a)go."
            imageUrl="/images/personas/employers/giveago-builder-weekend.jpeg"
            tags={['GiveAGo', 'Community', 'Builders']}
            imagePosition={5}
          />
        </NavSection>

        <NavSection title="Headshots & Portraits">
          <NetflixCard
            title="Executive Portrait"
            subtitle="Synergy photoshoot"
            description="Professional executive headshot from the Synergy photoshoot."
            imageUrl="/images/personas/investors/250828_Synergy-03457.jpg"
            tags={['Executive', 'Professional', 'Portrait']}
            imagePosition={7}
          />
          <NetflixCard
            title="Boardroom Ready"
            subtitle="Synergy photoshoot"
            description="Professional executive headshot from the Synergy photoshoot."
            imageUrl="/images/personas/investors/250828_Synergy-03467.jpg"
            tags={['Executive', 'Professional', 'Portrait']}
            imagePosition={7}
          />
          <NetflixCard
            title="Studio Portrait"
            subtitle="Black & white"
            description="Professional black and white studio headshot."
            imageUrl="/images/personas/employers/headshot-black-and-white-serious.jpg"
            tags={['Headshot', 'Studio', 'B&W']}
            imagePosition={7}
          />
          <NetflixCard
            title="Say Cheese"
            subtitle="Full smile"
            description="Professional colour headshot — full smile."
            imageUrl="/images/personas/employers/headshot-full-smile.jpg"
            tags={['Headshot', 'Colour', 'Smile']}
            imagePosition={7}
          />
          <NetflixCard
            title="Half Smile"
            subtitle="Black & white"
            description="Professional black and white headshot — half smile."
            imageUrl="/images/personas/employers/headshot-black-and-white-half-smile.jpg"
            tags={['Headshot', 'Studio', 'B&W']}
            imagePosition={7}
          />
        </NavSection>

        {/* Tech stack — condensed */}
        <div className="netflix-section">
          <h2 className="netflix-section-title">Tech Stack</h2>
          <div className="stack-strip">
            {FACTS.stack.map((t) => (
              <span key={t}>{t}</span>
            ))}
          </div>
          <p className="stack-note">
            Boring on purpose: proven tools over shiny ones. Vibe-code fast, then harden with
            proper TypeScript. 95+ Lighthouse scores across all projects.
          </p>
        </div>

        {/* Contact */}
        <div className="netflix-section">
          <h2 className="netflix-section-title">Let&apos;s Work Together</h2>
          <ContactModal contactOptions={contactOptions} />
        </div>
      </div>
    </NavigationProvider>
  );
}
