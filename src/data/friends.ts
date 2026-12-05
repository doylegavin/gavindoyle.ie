/**
 * Friends page entries. Add a new friend by adding one object: the page
 * renders a row per group, in the order groups first appear here.
 * Captions come from the photo context master where one existed.
 */

export interface FriendEntry {
  image: string;
  title: string;
  caption: string;
  group: string;
  date?: string;
}

export const FRIEND_GROUPS: Record<string, string> = {
  'best-friends': 'The Best Friends',
  belfast: 'The Belfast Era',
  squads: 'The Squads',
};

export const FRIENDS: FriendEntry[] = [
  // Best friends
  { group: 'best-friends', image: '/images/personas/fans/fav-photo-of-me-and-luke.jpg', title: 'Luke', caption: "Best friends for more than half of our lives. Here's to the rest of it." },
  { group: 'best-friends', image: '/images/personas/fans/me-and-luke-2018.JPG', title: '2018 Throwback', caption: 'Back before we got fat.', date: '2018' },
  { group: 'best-friends', image: '/images/personas/suitors/selfie-with-luke-and-may.jpg', title: 'Third Wheeling', caption: 'One of my favourite pastimes is third-wheeling my best mate and his girlfriend.' },
  { group: 'best-friends', image: '/images/personas/fans/me-and-mary-and-tosh.jpg', title: 'Mary & Tosh', caption: 'My best friend\'s parents — Mary is the reason I became a teacher in the first place.' },
  { group: 'best-friends', image: '/images/bophiebort.JPG', title: 'Sophie', caption: 'MY GORGEOUS FRIEND SOPHIE.' },
  { group: 'best-friends', image: '/images/GavxSineadxAdam.JPG', title: 'Sinead & Adam', caption: 'My incredibly talented friends Sinead and Adam.' },
  { group: 'best-friends', image: '/images/PatrickSquared.JPG', title: 'Patrick Squared', caption: 'My two favourite Patricks.' },
  { group: 'best-friends', image: '/images/TheViscountBoys.JPG', title: 'The Viscount Boys', caption: "80% chance you'll find these boys in the Viscount." },
  { group: 'best-friends', image: '/images/TheHomers.jpeg', title: 'The Homers', caption: "It's because of the Homers, isn't it. Best gift I've ever received." },
  { group: 'best-friends', image: '/images/BaldoyleBros.JPG', title: 'ADK', caption: 'Myself and ADK.' },
  { group: 'best-friends', image: '/images/personas/fans/me-and-kateoconnor-at-a-ball.JPG', title: "Kate O'Connor", caption: 'Glad to see one of my fans doing well for herself (Olympian, world silver medallist, Irish sportsperson of the year).' },

  // Belfast
  { group: 'belfast', image: '/images/personas/fans/boys-in-kellys.JPG', title: "Kelly's Cellar", caption: "Kelly's is the best pint of Guinness in Ireland. Not up for debate." },
  { group: 'belfast', image: '/images/personas/fans/boys-in-ollies.JPG', title: "Ollie's Aftermath", caption: "Bad day to be the dancefloor in Ollie's." },
  { group: 'belfast', image: '/images/personas/fans/matty-in-ollies.JPG', title: "Matty's Kingdom", caption: "Matty is the king of Ollie's." },
  { group: 'belfast', image: '/images/personas/fans/belfast-roommates.JPG', title: 'The Roommates', caption: 'Fruit bowls HATE to see us coming.' },
  { group: 'belfast', image: '/images/personas/fans/sad-boys.jpg', title: 'The Sad Boys', caption: 'The sad boys.' },
  { group: 'belfast', image: '/images/belfastblur.jpg', title: 'The Blur', caption: 'The whole year I lived in Belfast was a blur, to be honest.' },

  // Squads & occasions
  { group: 'squads', image: '/images/bigparisgroup.JPG', title: 'The Paris Olympics Crew', caption: "D'Olympics squad!", date: '2024' },
  { group: 'squads', image: '/images/DogpatchGirls.jpg', title: 'Dogpatch Girlies', caption: 'My Dogpatch girlies.' },
  { group: 'squads', image: '/images/HotPotSquad.jpeg', title: 'Hot Pot Squad', caption: 'Teaching the Chinese about Chinese food.' },
  { group: 'squads', image: '/images/blessup.JPG', title: 'Bless Up', caption: 'BLESSUP.' },
  { group: 'squads', image: '/images/TheBoysDigitalSelfie.JPG', title: 'Digital Camera Boys', caption: 'Taking my digital camera for a spin.' },
  { group: 'squads', image: '/images/SadBoysatCityHall.jpeg', title: 'City Hall', caption: 'Best dressed boys at the National Startup Awards.' },
];
