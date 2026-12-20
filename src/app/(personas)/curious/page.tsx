'use client';

import React from 'react';
import NetflixCard from '@/components/NetflixCard';
import Billboard from '@/components/Billboard';
import { HEROES } from '@/data/heroes';
import { NavigationProvider } from '@/components/NavigationProvider';
import NavSection from '@/components/NavSection';

export default function CuriousPage() {
  return (
    <NavigationProvider>
      <div className="netflix-page">
        {/* Hero Section */}
        <Billboard
          title="The Deep Dive"
          tagline="Everything you wanted to know"
          description="Welcome to the rabbit hole! This is where you'll find the real Gavin Doyle - the good, the bad, and the beautifully messy. From childhood memories to current obsessions, from embarrassing moments to proud achievements."
          imageUrl={HEROES.curious.image}
          focalDesktop={HEROES.curious.focalDesktop}
          focalMobile={HEROES.curious.focalMobile}
          match="100% Match"
          year="2026"
          parts="28 Seasons"
          badge="Trending Now"
          ratingFlag="Unfiltered"
          meta={["Everything", "Real Gavin", "Rabbit Hole"]}
          primaryCta={{ text: 'Play', href: '/about' }}
          secondaryCta={{ text: 'More Info', href: '/projects' }}
        />

        {/* Basketball Photoshoot */}
        <NavSection title="Basketball Photoshoot Day">
          <NetflixCard
            title="Just Wanna Ball"
            subtitle="Main photoshoot"
            description="Our basketball club had a photoshoot day to promote the club and we RAN with it. I just wanna ball with my bros."
            imageUrl="/images/personas/curious/basketball-photoshoot-main.JPG"
            tags={["Basketball", "Photoshoot", "Squad"]}
            imagePosition={10}
          />
          <NetflixCard
            title="Team Photo"
            subtitle="Squad fr"
            description="Squad fr - the whole team together for the official photo."
            imageUrl="/images/personas/curious/basketball-photoshoot-team.JPG"
            tags={["Team", "Squad", "Basketball"]}
            imagePosition={7}
          />
          <NetflixCard
            title="Holding It Down"
            subtitle="Strong boy hours"
            description="I'm lowkey kinda strong - this boy is like 110kg and I'm holding him up!"
            imageUrl="/images/personas/curious/basketball-photoshoot-holding.JPG"
            tags={["Strong", "110kg", "Basketball"]}
            imagePosition={8}
          />
          <NetflixCard
            title="Jump Shot"
            subtitle="Don't mess with us"
            description="Dont mess with us - we mean business on this court."
            imageUrl="/images/personas/curious/basketball-photoshoot-jump.JPG"
            tags={["Jump", "Basketball", "Action"]}
            imagePosition={8}
          />
          <NetflixCard
            title="Double Jump"
            subtitle="DONT MESS WITH US"
            description="DONT MESS WITH US - seriously, we're not playing around!"
            imageUrl="/images/personas/curious/basketball-photoshoot-jump2.JPG"
            tags={["Jump", "Intense", "Basketball"]}
            imagePosition={8}
          />
          <NetflixCard
            title="Kicking It"
            subtitle="Don't get fresh"
            description="Don't be getting fresh with me or this'll be you - martial arts crossover!"
            imageUrl="/images/personas/curious/basketball-photoshoot-kicking.JPG"
            tags={["Kick", "Fresh", "Fun"]}
            imagePosition={5}
          />
          <NetflixCard
            title="Laughing"
            subtitle="How cute"
            description="How cute - when the photoshoot gets too funny."
            imageUrl="/images/personas/curious/basketball-photoshoot-laughig.JPG"
            tags={["Laughing", "Cute", "Fun"]}
            imagePosition={8}
          />
          <NetflixCard
            title="Love on Court"
            subtitle="We love love"
            description="We love love - showing affection for the teammates."
            imageUrl="/images/personas/curious/basketball-photoshoot-love.JPG"
            tags={["Love", "Teammates", "Bond"]}
            imagePosition={8}
          />
          <NetflixCard
            title="Hugging It Out"
            subtitle="We love love"
            description="We love love - team bonding at its finest."
            imageUrl="/images/personas/curious/basketball-photoshoot-hugging.JPG"
            tags={["Hugs", "Team", "Love"]}
            imagePosition={7}
          />
          <NetflixCard
            title="Pregnant Pause"
            subtitle="This could be us"
            description="This could us but you playin' - messing around during the photoshoot."
            imageUrl="/images/personas/curious/basketball-photoshoot-pregnant.JPG"
            tags={["Funny", "Messing", "Basketball"]}
            imagePosition={5}
          />
          <NetflixCard
            title="Serious Mode"
            subtitle="Woof woof"
            description="Woof woof - putting on our serious faces for the camera."
            imageUrl="/images/personas/curious/basketball-photoshoot-serious.JPG"
            tags={["Serious", "Intense", "Basketball"]}
            imagePosition={9}
          />
          <NetflixCard
            title="Wheelbarrow"
            subtitle="Teamwork"
            description="Teamwork makes the dream work <3 - classic wheelbarrow pose."
            imageUrl="/images/personas/curious/basketball-photoshoot-wheelbarrow.JPG"
            tags={["Teamwork", "Fun", "Dreams"]}
            imagePosition={5}
          />
        </NavSection>

        {/* Basketball Achievements */}
        <NavSection title="Basketball Achievements">
          <NetflixCard
            title="Weatherproof Squad"
            subtitle="WEATHERPROOOOOOFFFFFF"
            description="WEATHERPROOOOOOFFFFFF - when rain can't stop the ballers."
            imageUrl="/images/personas/curious/baller-squad-weatherproof.jpg"
            tags={["Weatherproof", "Squad", "Dedication"]}
            imagePosition={5}
          />
          <NetflixCard
            title="Summer League 2022"
            subtitle="High fives for Mark"
            description="The highest of fives for my friend Mark (I blocked him fr) - summer league basketball moments."
            imageUrl="/images/personas/curious/basketball-SL-2022.jpg"
            tags={["Summer League", "Block", "Mark"]}
            imagePosition={8}
          />
          <NetflixCard
            title="Don't Jump Pass"
            subtitle="Basketball tip"
            description="Dont jump and pass!! - classic basketball mistake we all make."
            imageUrl="/images/personas/curious/basketball-SL.jpg"
            tags={["Basketball", "Tip", "Pass"]}
            imagePosition={5}
          />
          <NetflixCard
            title="Match Passing"
            subtitle="Game action"
            description="Dont jump and pass!!! - action from the game."
            imageUrl="/images/bballmatchpassing.jpg"
            tags={["Basketball", "Match", "Action"]}
            imagePosition={5}
          />
          <NetflixCard
            title="Scholarship Days"
            subtitle="How cute am I"
            description="How cute am I - back when I got the basketball scholarship."
            imageUrl="/images/personas/curious/bball-scholarship.JPG"
            tags={["Scholarship", "Young", "Basketball"]}
            imagePosition={5}
          />
          <NetflixCard
            title="Scholarship Photo"
            subtitle="Official"
            description="How cute am I - official scholarship photo."
            imageUrl="/images/bballscholarship.JPG"
            tags={["Scholarship", "Official", "Achievement"]}
            imagePosition={8}
          />
          <NetflixCard
            title="White Man Can Jump"
            subtitle="Favorite basketball photo"
            description="WHITE MAN CAN JUMP - one of my favorite basketball photos ever."
            imageUrl="/images/personas/curious/fav-basketball-photo.jpg"
            tags={["Jump", "Favorite", "Basketball"]}
            imagePosition={8}
          />
          <NetflixCard
            title="Stat Sheet Stuffer"
            subtitle="The Luka Doncic of Division 7"
            description="The Luka Doncic of Division 7 - when the stats speak for themselves."
            imageUrl="/images/personas/curious/graphic_of_me_player_of_the_game_basketball.JPG"
            tags={["Stats", "Luka", "Division 7"]}
            imagePosition={5}
          />
          <NetflixCard
            title="National Cup Winners"
            subtitle="Victory"
            description="Winner Winner Pints for Dinner - winning the national basketball cup."
            imageUrl="/images/personas/fans/winning-basketball-national-cup.JPG"
            tags={["Winner", "National Cup", "Champions"]}
            imagePosition={5}
          />
          <NetflixCard
            title="2004 Drip"
            subtitle="Bagging shorts era"
            description="Lowkey we we're dripping hard (bring back bagging shorts) - school team photo."
            imageUrl="/images/2004bballdrip.JPG"
            tags={["2004", "Drip", "School"]}
          />
          <NetflixCard
            title="Big Arms"
            subtitle="Looking strong"
            description="My arms look good here that is all - basketball physique."
            imageUrl="/images/bballbigarms.jpg"
            tags={["Arms", "Strong", "Basketball"]}
            imagePosition={8}
          />
        </NavSection>

        {/* School Basketball Success */}
        <NavSection title="Ardscoil Rís Basketball Legacy">
          <NetflixCard
            title="Hall of Fame"
            subtitle="Immortalised"
            description="We are immortalised forever on the Walls of Ardscoil Rís Sports Hall - our team photos hanging in glory."
            imageUrl="/images/personas/curious/schoolball.JPG"
            tags={["Ardscoil Rís", "Champions", "Legacy"]}
          />
          <NetflixCard
            title="Leinster Champions"
            subtitle="Hall of Fame 2"
            description="We are immortalised forever on the Walls of Ardscoil Rís Sports Hall - winning Leinster nearly every year."
            imageUrl="/images/personas/curious/schoolball2.JPG"
            tags={["Leinster", "Champions", "School"]}
          />
          <NetflixCard
            title="All Ireland"
            subtitle="Hall of Fame 3"
            description="We are immortalised forever on the Walls of Ardscoil Rís Sports Hall - some All Ireland success too."
            imageUrl="/images/personas/curious/schoolball3.JPG"
            tags={["All Ireland", "Success", "Pride"]}
          />
          <NetflixCard
            title="The Dynasty"
            subtitle="Hall of Fame 4"
            description="We are immortalised forever on the Walls of Ardscoil Rís Sports Hall - a very successful basketball team."
            imageUrl="/images/personas/curious/schoolball4.JPG"
            tags={["Dynasty", "Basketball", "Legacy"]}
          />
        </NavSection>

        {/* Oasis & Music */}
        <NavSection title="Oasis Obsession">
          <NetflixCard
            title="At the Gig"
            subtitle="Best night ever"
            description="Seeing Oasis irl was the best night of my life - top 0.01% worldwide listener for 4 years!"
            imageUrl="/images/personas/curious/at_oasis_gig.JPG"
            tags={["Oasis", "Concert", "Dream"]}
          />
          <NetflixCard
            title="Post-Gig Guinness"
            subtitle="Felt cool for once"
            description="Probably the first time I ever felt cool - drinking Guinness after Oasis at Croke Park 2025."
            imageUrl="/images/personas/curious/cool_drinking_guinness_at_oasis.JPG"
            tags={["Guinness", "Oasis", "Cool"]}
          />
          <NetflixCard
            title="Drinking Guinness Post-Oasis"
            subtitle="With David"
            description="Cool photo of me and my friend David drinking Guinness after going to see Oasis in Croke Park, 2025. One of the best nights of my life, a dream come true. Oasis are my favourite band."
            imageUrl="/images/personas/fans/drinking-guinness.jpg"
            tags={["Guinness", "David", "Oasis"]}
          />
          <NetflixCard
            title="I Love Oasis"
            subtitle="Unhealthy obsession"
            description="I love Oasis so much I am so unhealthily obsessed I've been in the top 0.01% of worldwide listeners for the past 4 years."
            imageUrl="/images/personas/suitors/me-at-oasis.JPG"
            tags={["Oasis", "Obsession", "Top 0.01%"]}
          />
          <NetflixCard
            title="Olympics Rugby"
            subtitle="COYBIG"
            description="Come on you girls in green - supporting Ireland at the Olympics rugby."
            imageUrl="/images/personas/curious/at-olympic-rugby-game-with-irish-ireland-flag.JPG"
            tags={["Olympics", "Rugby", "Ireland"]}
          />
        </NavSection>

        {/* Belfast Friends */}
        <NavSection title="Belfast Friends">
          <NetflixCard
            title="Kelly's Cellar"
            subtitle="Best Guinness in Ireland"
            description="Kellys is the best pint of Guinness in Ireland - yearly tradition with Matty and Goan."
            imageUrl="/images/personas/curious/boys-in-kellys.JPG"
            tags={["Kelly's", "Guinness", "Tradition"]}
          />
          <NetflixCard
            title="Ollie's Aftermath"
            subtitle="Bad day for the dancefloor"
            description="Bad day to be the dancefloor in Ollie's - when the night gets blurry."
            imageUrl="/images/personas/curious/boys-in-ollies.JPG"
            tags={["Ollie's", "Dancing", "Belfast"]}
          />
          <NetflixCard
            title="Matty's Kingdom"
            subtitle="King of Ollie's"
            description="Matty is the king of Ollie's - impeccable overalls game."
            imageUrl="/images/personas/curious/matty-in-ollies.JPG"
            tags={["Matty", "Overalls", "King"]}
          />
          <NetflixCard
            title="Belfast Roommates"
            subtitle="Fruit bowl destroyers"
            description="Fruit bowls HATE to see us coming - the Belfast roommate squad."
            imageUrl="/images/personas/curious/belfast-roommates.JPG"
            tags={["Roommates", "Belfast", "Fruit"]}
          />
          <NetflixCard
            title="Belfast Blur"
            subtitle="Blurry year"
            description="The whole year I lived in Belfast was a blur tbh - the nightlife was intense."
            imageUrl="/images/belfastblur.jpg"
            tags={["Belfast", "Blur", "Nightlife"]}
          />
          <NetflixCard
            title="Sad Boys"
            subtitle="The sad boys"
            description="The sad boys - sometimes you just need to embrace the melancholy."
            imageUrl="/images/personas/curious/sad-boys.jpg"
            tags={["Sad Boys", "Friends", "Mood"]}
            imagePosition={8}
          />
          <NetflixCard
            title="Sad Boys City Hall"
            subtitle="National Startup Awards"
            description="Best dressed boys at the National Start Up Awards - the sad boys clean up well."
            imageUrl="/images/SadBoysatCityHall.jpeg"
            tags={["Sad Boys", "Awards", "Dressed Up"]}
            imagePosition={7}
          />
        </NavSection>

        {/* Best Friends */}
        <NavSection title="Best Friends & Social">
          <NetflixCard
            title="Luke - Best Friend"
            subtitle="Half our lives"
            description="Best Friends for more than half of our lives. Here's to the rest of it."
            imageUrl="/images/personas/curious/fav-photo-of-me-and-luke.jpg"
            tags={["Luke", "Best Friend", "Forever"]}
            imagePosition={8}
          />
          <NetflixCard
            title="Before We Got Fat"
            subtitle="2018 throwback"
            description="Back before we got fat - me and Luke in 2018."
            imageUrl="/images/personas/curious/me-and-luke-2018.JPG"
            tags={["Luke", "2018", "Throwback"]}
            imagePosition={8}
          />
          <NetflixCard
            title="Third Wheeling"
            subtitle="Favourite pastime"
            description="One of my favourite past times is 3rd wheeling my best mate and his girlfriend."
            imageUrl="/images/personas/suitors/selfie-with-luke-and-may.jpg"
            tags={["Luke", "Third Wheel", "Friends"]}
          />
          <NetflixCard
            title="Mary & Tosh"
            subtitle="The inspiration"
            description="Me with my best friends parents, Mary and Tosh - Mary Byrne inspired me to become a teacher."
            imageUrl="/images/personas/curious/me-and-mary-and-tosh.jpg"
            tags={["Mary", "Tosh", "Teaching"]}
          />
          <NetflixCard
            title="Sinead & Adam"
            subtitle="Talented friends"
            description="My incredibly talented friends Sinead and Adam."
            imageUrl="/images/GavxSineadxAdam.JPG"
            tags={["Sinead", "Adam", "Talented"]}
            imagePosition={8}
          />
          <NetflixCard
            title="Sophie"
            subtitle="Gorgeous friend"
            description="MY GORGEOUS FRIEND SOPHIE - she's amazing."
            imageUrl="/images/bophiebort.JPG"
            tags={["Sophie", "Friend", "Gorgeous"]}
          />
          <NetflixCard
            title="Dogpatch Girlies"
            subtitle="My crew"
            description="My Dogpatch girlies - friends from the startup community."
            imageUrl="/images/DogpatchGirls.jpg"
            tags={["Dogpatch", "Girlies", "Startup"]}
            imagePosition={7}
          />
          <NetflixCard
            title="Hot Pot Squad"
            subtitle="Teaching Chinese about Chinese food"
            description="Teaching the Chinese about Chinese food - hot pot adventures."
            imageUrl="/images/HotPotSquad.jpeg"
            tags={["Hot Pot", "Chinese Food", "Squad"]}
            imagePosition={6}
          />
          <NetflixCard
            title="Bless Up"
            subtitle="Good vibes"
            description="BLESSUP - positive energy with friends."
            imageUrl="/images/blessup.JPG"
            tags={["Bless Up", "Vibes", "Friends"]}
          />
          <NetflixCard
            title="Patrick Squared"
            subtitle="Two Patricks"
            description="My two favourite Patricks - great friends."
            imageUrl="/images/PatrickSquared.JPG"
            tags={["Patrick", "Friends", "Duo"]}
          />
          <NetflixCard
            title="The Viscount Boys"
            subtitle="Regular spot"
            description="80% chance you'll find these boys in the Viscount."
            imageUrl="/images/TheViscountBoys.JPG"
            tags={["Viscount", "Boys", "Pub"]}
          />
          <NetflixCard
            title="Digital Camera Boys"
            subtitle="Taking it for a spin"
            description="Taking my digital camera for a spin with the boys."
            imageUrl="/images/TheBoysDigitalSelfie.JPG"
            tags={["Digital Camera", "Boys", "Photography"]}
          />
          <NetflixCard
            title="Sir Ralph"
            subtitle="Distinguished gentleman"
            description="Such a distinguished gentleman - Sir Ralph the legend."
            imageUrl="/images/SirRalph.jpeg"
            tags={["Ralph", "Distinguished", "Gentleman"]}
            imagePosition={7}
          />
          <NetflixCard
            title="ADK"
            subtitle="Baldoyle Bros"
            description="Myself and ADK - Baldoyle boys together."
            imageUrl="/images/BaldoyleBros.JPG"
            tags={["ADK", "Baldoyle", "Bros"]}
          />
          <NetflixCard
            title="Kate O'Connor"
            subtitle="Olympic friend"
            description="Glad to see one of my fans doing well for herself (Kate O'Connor, Olympian, World Silver medalist, Irish Sportsperson of the year)."
            imageUrl="/images/personas/fans/me-and-kateoconnor-at-a-ball.JPG"
            tags={["Kate O'Connor", "Olympian", "Friend"]}
            imagePosition={8}
          />
        </NavSection>

        {/* Coffee Culture */}
        <NavSection title="Coffee Culture">
          <NetflixCard
            title="Getting Coffee"
            subtitle="3fe vibes"
            description="Getting my daily coffee fix at my favourite spot."
            imageUrl="/images/personas/curious/getting_coffee.JPG"
            tags={["Coffee", "3fe", "Daily"]}
          />
          <NetflixCard
            title="With Eric the Wizard"
            subtitle="Favourite barista"
            description="Me, in my favourite coffee shop, 3fe, getting served coffee by my favourite barista and friend, Eric the Wizard."
            imageUrl="/images/personas/fans/]getting-coffee.JPG"
            tags={["3fe", "Eric", "Wizard"]}
          />
          <NetflixCard
            title="Eric of Wizards"
            subtitle="Don't mess"
            description="Dont mess with the Wizard - Eric the legend."
            imageUrl="/images/EricOfWizards.jpg"
            tags={["Eric", "Wizard", "Legend"]}
            imagePosition={8}
          />
          <NetflixCard
            title="Latte Art"
            subtitle="Not bad ay!"
            description="The boys in 3fe have been teaching me to do some latte art - not bad ay!!!"
            imageUrl="/images/personas/curious/latte-art.JPG"
            tags={["Latte Art", "3fe", "Learning"]}
          />
          <NetflixCard
            title="Getting Coffee 2"
            subtitle="Daily ritual"
            description="Hey man do you like coffee man - daily coffee shop visits."
            imageUrl="/images/personas/suitors/me-getting-coffee.JPG"
            tags={["Coffee", "Daily", "Ritual"]}
          />
        </NavSection>

        {/* Travel & Adventures */}
        <NavSection title="Travel & Adventures">
          <NetflixCard
            title="Vintage Paris"
            subtitle="Through vintage lens"
            description="Vintage lense of Paris - capturing the city of lights with a classic feel."
            imageUrl="/images/personas/curious/vintage-paris.JPG"
            tags={["Paris", "Vintage", "Travel"]}
          />
          <NetflixCard
            title="Paris Streets"
            subtitle="Vintage lens 2"
            description="Vintage lense of Paris - more beautiful streets."
            imageUrl="/images/personas/curious/vintage-paris2.JPG"
            tags={["Paris", "Streets", "Vintage"]}
          />
          <NetflixCard
            title="Paris Architecture"
            subtitle="Vintage lens 3"
            description="Vintage lense of Paris - the stunning architecture."
            imageUrl="/images/personas/curious/vintage-paris3.JPG"
            tags={["Paris", "Architecture", "Beauty"]}
          />
          <NetflixCard
            title="Paris Views"
            subtitle="Vintage lens 4"
            description="Vintage lense of Paris - iconic views."
            imageUrl="/images/personas/curious/vintage-paris4.JPG"
            tags={["Paris", "Views", "Iconic"]}
          />
          <NetflixCard
            title="Paris Final"
            subtitle="Vintage lens 5"
            description="Vintage lense of Paris - the final shot."
            imageUrl="/images/personas/curious/vintage-paris5.PNG"
            tags={["Paris", "Final", "Memories"]}
          />
          <NetflixCard
            title="Paris Squad"
            subtitle="D'Olympics"
            description="D'Olympics Squad! - Paris adventures with the crew."
            imageUrl="/images/bigparisgroup.JPG"
            tags={["Paris", "Olympics", "Squad"]}
          />
          <NetflixCard
            title="Scotland Mountains"
            subtitle="Hiking adventure"
            description="In the Scottish Mountains - exploring the highlands."
            imageUrl="/images/personas/suitors/gav-in-scottish-mountains.jpg"
            tags={["Scotland", "Mountains", "Hiking"]}
          />
          <NetflixCard
            title="Scotland Hike"
            subtitle="Trail time"
            description="On a hike in Scotland - breathtaking views."
            imageUrl="/images/personas/suitors/gav-on-hike-scotland.jpg"
            tags={["Scotland", "Hike", "Nature"]}
          />
          <NetflixCard
            title="Italy Drinks"
            subtitle="La dolce vita"
            description="In Italy out for drinkies - living the Italian dream."
            imageUrl="/images/personas/suitors/me-in-italy-out-for-drinks.JPG"
            tags={["Italy", "Drinks", "Travel"]}
          />
          <NetflixCard
            title="SF Pier"
            subtitle="With the seals"
            description="SF Pier ft. the seals - San Francisco vibes."
            imageUrl="/images/personas/suitors/me-on-sanfrancisco-pier.JPG"
            tags={["San Francisco", "Pier", "Seals"]}
          />
          <NetflixCard
            title="Powerscourt"
            subtitle="Waterfall vibes"
            description="HE LIVES UNDAAA A WAAATAA FALL - stunning Powerscourt waterfall."
            imageUrl="/images/personas/curious/powerscourt.JPG"
            tags={["Powerscourt", "Waterfall", "Ireland"]}
          />
          <NetflixCard
            title="Gone Fishing"
            subtitle="With Dad"
            description="Fishing + pints + dad = great time - quality father-son moments."
            imageUrl="/images/personas/curious/gone-fishing.JPG"
            tags={["Fishing", "Dad", "Pints"]}
          />
          <NetflixCard
            title="Parents in Belfast"
            subtitle="First visit"
            description="Mam and Dad's first time in Belfast! Showing them around my college city."
            imageUrl="/images/personas/curious/parents-first-trip-to-belfast.JPG"
            tags={["Parents", "Belfast", "Family"]}
          />
          <NetflixCard
            title="Boston Bound"
            subtitle="Matty Boston"
            description="Shipping off to Boston!! Matty Belfast + Boston = Matty Boston."
            imageUrl="/images/personas/curious/shipping-off-to-boston.JPG"
            tags={["Boston", "Matty", "Adventure"]}
          />
          <NetflixCard
            title="First Baseball Game"
            subtitle="American experience"
            description="Gavin's first baseball game x - experiencing American sports culture."
            imageUrl="/images/personas/curious/my-first-baseball-game.JPG"
            tags={["Baseball", "America", "First"]}
          />
          <NetflixCard
            title="Casement's Bar"
            subtitle="SF Visitors Book"
            description="A gorgeous passage from the Visitors book, Casement's Bar, Mission District, San Francisco."
            imageUrl="/images/personas/curious/passage-from-visitors-book-casements-sf.jpg"
            tags={["San Francisco", "Irish Bar", "Visitors"]}
          />
          <NetflixCard
            title="Olympics Support"
            subtitle="COYBIG"
            description="COYBIG - supporting Ireland at the Olympics!"
            imageUrl="/images/personas/fans/supporting-ireland-at-olympics.JPG"
            tags={["Olympics", "Ireland", "Support"]}
          />
          <NetflixCard
            title="Irish Flag Digital"
            subtitle="Ooh Ah"
            description="Ooh Ah - Irish pride captured on digital camera."
            imageUrl="/images/IrishFlagDigital.jpg"
            tags={["Ireland", "Flag", "Pride"]}
            imagePosition={8}
          />
        </NavSection>

        {/* Street Photography */}
        <NavSection title="Street Photography">
          <NetflixCard
            title="Cool Laneway"
            subtitle="Photo opportunity"
            description="Found a cool lane way once and decided it would be a great photo opp."
            imageUrl="/images/personas/curious/laneway.JPG"
            tags={["Laneway", "Photography", "Cool"]}
          />
          <NetflixCard
            title="Fashion Shoot"
            subtitle="Impromptu"
            description="Lil impromptu fashion shoot in the laneway."
            imageUrl="/images/personas/curious/laneway2.JPG"
            tags={["Fashion", "Impromptu", "Style"]}
          />
        </NavSection>

        {/* Lifestyle & Personality */}
        <NavSection title="Lifestyle & Personality">
          <NetflixCard
            title="Olympic Weightlifting"
            subtitle="Heavy things"
            description="I like lifting heavy things and putting them back down again."
            imageUrl="/images/personas/curious/olympic_weightlifting.JPG"
            tags={["Weightlifting", "Fitness", "Strong"]}
          />
          <NetflixCard
            title="Gym Legs"
            subtitle="Never skip"
            description="Arm day... just kidding, always leg day."
            imageUrl="/images/personas/suitors/gav-in-gym-legs.jpg"
            tags={["Gym", "Legs", "Fitness"]}
            imagePosition={8}
          />
          <NetflixCard
            title="Mirror Pic"
            subtitle="Love this mirror"
            description="Man I love this mirror - gym progress tracking."
            imageUrl="/images/personas/suitors/gav-mirror-pic.jpg"
            tags={["Mirror", "Gym", "Progress"]}
            imagePosition={8}
          />
          <NetflixCard
            title="Mirror Pic 2"
            subtitle="Still love it"
            description="Man I love this mirror x2 - keeping consistent."
            imageUrl="/images/personas/suitors/gav-mirror-pic2.jpg"
            tags={["Mirror", "Consistent", "Gym"]}
            imagePosition={8}
          />
          <NetflixCard
            title="Home Gym"
            subtitle="My setup"
            description="Home gym - built during COVID for dedicated training."
            imageUrl="/images/personas/suitors/my-home-gym.JPG"
            tags={["Home Gym", "COVID", "Dedication"]}
            imagePosition={7}
          />
          <NetflixCard
            title="Hyrox Barcelona"
            subtitle="First completion"
            description="Me and my best friend Ciaran after completing our first Hyrox together in Barcelona! It was brutal. I thought it would be easy so I didn't do any training as I thought I'd be fine. I'm not much of a runner so we didn't do as well as expected! But still fun."
            imageUrl="/images/personas/fans/completing-a-hyrox.jpg"
            tags={["Hyrox", "Barcelona", "Challenge"]}
            imagePosition={6}
          />
          <NetflixCard
            title="Pre Half Marathon"
            subtitle="Feeling ready"
            description="PreHalfMarathon - confident before the race."
            imageUrl="/images/PreHalfMarathon.jpeg"
            tags={["Half Marathon", "Pre-race", "Ready"]}
          />
          <NetflixCard
            title="Post Half Marathon"
            subtitle="Survived"
            description="PostHalfMarathon - exhausted but accomplished."
            imageUrl="/images/PostHalfMarathon.jpeg"
            tags={["Half Marathon", "Post-race", "Achievement"]}
          />
          <NetflixCard
            title="Coolest T-Shirt"
            subtitle="Biggest regret"
            description="My biggest regret in life was NOT buying this t shirt - still haunts me."
            imageUrl="/images/personas/curious/coolest-tshirt.jpg"
            tags={["Fashion", "Regret", "Cool"]}
          />
          <NetflixCard
            title="Movember"
            subtitle="First and last"
            description="My first and last Movember - the moustache experiment."
            imageUrl="/images/personas/curious/first-and-last-movember.jpg"
            tags={["Movember", "Moustache", "Charity"]}
          />
          <NetflixCard
            title="Modelling Debut"
            subtitle="First shoot"
            description="First Modeling shoot hehe - trying my hand at modelling."
            imageUrl="/images/personas/curious/first-modelling-shoot.JPG"
            tags={["Modelling", "First", "Shoot"]}
            imagePosition={9}
          />
          <NetflixCard
            title="Artsy Boy"
            subtitle="Creative side"
            description="I'm an artsy boy - embracing creativity."
            imageUrl="/images/artboy.JPG"
            tags={["Art", "Creative", "Personality"]}
          />
          <NetflixCard
            title="Artsy Boy 2"
            subtitle="More art"
            description="I'm an artsy boy - continuing the creative journey."
            imageUrl="/images/artboy2.JPG"
            tags={["Art", "Creative", "Journey"]}
          />
          <NetflixCard
            title="Artsy Boy 3"
            subtitle="Art life"
            description="I'm an artsy boy - living creatively."
            imageUrl="/images/artboy3.JPG"
            tags={["Art", "Creative", "Life"]}
          />
          <NetflixCard
            title="With Art"
            subtitle="Very fine"
            description="Very Fine Very Art - appreciating the creative things."
            imageUrl="/images/personas/suitors/gav-with-art.JPG"
            tags={["Art", "Creative", "Culture"]}
          />
          <NetflixCard
            title="Mug Collection"
            subtitle="My collection"
            description="This is my mug collection - I'm a collector of fine mugs."
            imageUrl="/images/personas/curious/mug-collection.JPG"
            tags={["Mugs", "Collection", "Home"]}
          />
          <NetflixCard
            title="Hella Fruit"
            subtitle="Fruit bowl terror"
            description="The fruit bowl that HATES to see me and my housemates coming."
            imageUrl="/images/personas/curious/hella-fruit.JPG"
            tags={["Fruit", "Healthy", "Housemates"]}
          />
          <NetflixCard
            title="Flower Arrangement"
            subtitle="First attempt"
            description="My first flower arrangement (Yeah I made them myself) - creative skills."
            imageUrl="/images/Myfirstflowers.jpeg"
            tags={["Flowers", "Creative", "Handmade"]}
          />
          <NetflixCard
            title="Miami Vice Audition"
            subtitle="Didn't get the part"
            description="Miami Vice Audition (didn't get the part) - but the vibes were immaculate."
            imageUrl="/images/personas/curious/miami-vice-audition.JPG"
            tags={["Miami Vice", "Audition", "Vibes"]}
            imagePosition={8}
          />
          <NetflixCard
            title="Mattress Mick!"
            subtitle="Wedding photo bomb"
            description="Posing getting a nice picture just so we could get a snap of MATTRESS MICK!"
            imageUrl="/images/personas/curious/mattress-mick-wedding.JPG"
            tags={["Mattress Mick", "Wedding", "Legend"]}
          />
          <NetflixCard
            title="He's a Shooter"
            subtitle="SHOOTAAAA"
            description="HE'S A SHOOTAAAA - basketball shooter mentality."
            imageUrl="/images/personas/curious/shoota.JPG"
            tags={["Shooter", "Basketball", "Mentality"]}
          />
          <NetflixCard
            title="Don't Smoke"
            subtitle="Just for aesthetics"
            description="I dont smoke but I feel cool af - aesthetic vibes only."
            imageUrl="/images/I_dont_smoke.JPG"
            tags={["Cool", "Aesthetic", "Vibes"]}
            imagePosition={8}
          />
          <NetflixCard
            title="Got That DAWG"
            subtitle="WOOF WOOF"
            description="WOOF WOOF - got that dawg in me."
            imageUrl="/images/GotThatDAWGinMe.jpg"
            tags={["DAWG", "Energy", "Personality"]}
          />
          <NetflixCard
            title="Tea Time"
            subtitle="Simple pleasures"
            description="Tea - sometimes the simple things in life are the best."
            imageUrl="/images/personas/curious/tea.jpg"
            tags={["Tea", "Simple", "Relax"]}
          />
          <NetflixCard
            title="Woodwork Project"
            subtitle="LC creation"
            description="Here's my LC woodwork project! - handmade craftsmanship."
            imageUrl="/images/personas/curious/woodwork-project.JPG"
            tags={["Woodwork", "LC", "Handmade"]}
          />
          <NetflixCard
            title="Oh Donuts Guy"
            subtitle="Random encounter"
            description="Hey man do you like oh! donuts man?? - memorable encounters."
            imageUrl="/images/personas/curious/oh!-donuts-guy.PNG"
            tags={["Donuts", "Random", "Encounter"]}
            imagePosition={8}
          />
          <NetflixCard
            title="Spaghetti Arms"
            subtitle="Final edition"
            description="The final Spaghetti Arms - workout aftermath."
            imageUrl="/images/personas/curious/last-spaghetti-arms.JPG"
            tags={["Workout", "Arms", "Gym"]}
          />
          <NetflixCard
            title="Driving Dad's Van"
            subtitle="Favourite thing"
            description="One of my favourite things to do in life is drive my dads van - simple joys."
            imageUrl="/images/personas/suitors/me-driving-a-van.JPG"
            tags={["Van", "Dad", "Driving"]}
            imagePosition={7}
          />
          <NetflixCard
            title="Goofy Scream"
            subtitle="Life's too short"
            description="Goofy ah scream - don't take life too seriously."
            imageUrl="/images/personas/suitors/me-funny-screaming.JPG"
            tags={["Goofy", "Fun", "Personality"]}
          />
          <NetflixCard
            title="The Homers"
            subtitle="Best gift"
            description="It's because of the Homers isn't it (Best gift I've ever recieved)."
            imageUrl="/images/TheHomers.jpeg"
            tags={["Homers", "Gift", "Fun"]}
          />
          <NetflixCard
            title="Brat Era"
            subtitle="In my brat era"
            description="In my BRAT era - embracing the energy."
            imageUrl="/images/brat.JPEG"
            tags={["Brat", "Era", "Energy"]}
          />
          <NetflixCard
            title="Bohs Maxxing"
            subtitle="Mon the Bohs"
            description="Mon the Bohs - supporting the local football team."
            imageUrl="/images/BohsMaxxing.jpg"
            tags={["Bohs", "Football", "Local"]}
            imagePosition={7}
          />
          <NetflixCard
            title="Darts"
            subtitle="New obsession"
            description="New Obsession - Darts. Completely hooked."
            imageUrl="/images/Darts.jpg"
            tags={["Darts", "Obsession", "Hobby"]}
            imagePosition={7}
          />
        </NavSection>

        {/* Childhood & Family */}
        <NavSection title="Childhood & Family">
          <NetflixCard
            title="Christmas 2010"
            subtitle="Nana's floor"
            description="Me and my cousins receiving our Christmas presents on our nana's floor, 2010."
            imageUrl="/images/personas/curious/12yo-gav.JPG"
            tags={["Christmas", "2010", "Family"]}
          />
          <NetflixCard
            title="Baby Gav"
            subtitle="Used to be cute"
            description="A cute baby photo of myself, I used to be cute!"
            imageUrl="/images/personas/curious/babyphoto.JPG"
            tags={["Baby", "Cute", "Childhood"]}
          />
          <NetflixCard
            title="Mam and Dad"
            subtitle="Adrienne and Tony"
            description="Adrienne and Tony - my wonderful parents."
            imageUrl="/images/personas/curious/mam-and-dad.JPG"
            tags={["Parents", "Family", "Love"]}
          />
        </NavSection>

        {/* Stay Connected */}
        <NavSection title="Stay Connected">
          <NetflixCard
            title="Email Me"
            subtitle="Direct questions welcome"
            description="Ask me anything - about the unfinished master's, teaching stories, startup journey, or Dublin's hidden gems."
            imageUrl="/images/personas/curious/me-and-mary-and-tosh.jpg"
            tags={["Email", "Questions", "Stories"]}
            href="mailto:doyle.d.gavin@gmail.com"
          />
          <NetflixCard
            title="Instagram"
            subtitle="@gavinthecraic"
            description="Follow for the real behind-the-scenes content, random Dublin discoveries, and the occasional deep thought."
            imageUrl="/images/personas/curious/getting_coffee.JPG"
            tags={["Instagram", "Behind Scenes", "Dublin"]}
            href="https://instagram.com/gavinthecraic"
          />
        </NavSection>
      </div>
    </NavigationProvider>
  );
}
