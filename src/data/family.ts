/**
 * My Mam page entries. Same shape as friends.ts: add one object to add a
 * photo. No family names are used on the page itself.
 */

export interface FamilyEntry {
  image: string;
  title: string;
  caption: string;
  group: string;
  date?: string;
}

export const FAMILY_GROUPS: Record<string, string> = {
  album: 'Straight Off the Fridge Door',
  baby: 'Exhibit A: The Baby Photos',
};

export const FAMILY: FamilyEntry[] = [
  // The album
  { group: 'album', image: '/images/personas/fans/mam-and-dad.JPG', title: 'The Management', caption: 'The two that started it all.' },
  { group: 'album', image: '/images/DigitalMam.jpg', title: 'Mam, Digital Edition', caption: 'My mam through my digital camera. She made me delete the first three takes.' },
  { group: 'album', image: '/images/DigitalDad.jpg', title: 'Dad, Digital Edition', caption: 'My dad through my digital camera.' },
  { group: 'album', image: '/images/personas/fans/parents-first-trip-to-belfast.JPG', title: 'Belfast Inspection', caption: "Mam and Dad's first time up to check I was eating properly. I was not." },
  { group: 'album', image: '/images/personas/fans/gone-fishing.JPG', title: 'Gone Fishing', caption: 'Fishing + pints + Dad = great time.' },
  { group: 'album', image: '/images/MeandNanawithIrishTimes.jpeg', title: 'Nana & The Irish Times', caption: 'Tired, but making Nana proud.' },
  { group: 'album', image: '/images/breakfast-with-the-GOAT.jpeg', title: 'Breakfast With the GOAT', caption: 'Breakfast with the GOAT herself.' },
  { group: 'album', image: '/images/gavin-and-jack-baby.JPG', title: 'The Baby Bro', caption: 'Me and the baby bro. She raised two of us, somehow.' },
  { group: 'album', image: '/images/ALFIE.jpg', title: 'Cousin Alfie', caption: 'This is my crazy cousin Alfie.' },
  { group: 'album', image: '/images/ALFIE2.jpg', title: 'Alfie, Again', caption: 'Still crazy.' },
  { group: 'album', image: '/images/AllIwantforchristmasisyou.PNG', title: 'Christmas Classic', caption: 'I am so bloody funny. (This is my teen cousin. She hates me.)' },
  { group: 'album', image: '/images/personas/fans/12yo-gav.JPG', title: 'Christmas 2010', caption: "Christmas presents on Nana's floor, 2010.", date: '2010' },

  // Baby photos
  { group: 'baby', image: '/images/personas/fans/babyphoto.JPG', title: 'The Original', caption: 'I used to be cute. Her words, framed.' },
  { group: 'baby', image: '/images/cute-baby-gav.JPG', title: 'How Cute Was I', caption: 'How cute was I. Peak performance, never matched since.' },
  { group: 'baby', image: '/images/baby-gav-hairstyle.JPG', title: 'The Hairstyle', caption: 'They wanted a girl. They got this haircut instead.' },
];

/** "Look what she raised" — achievements framed as her doing. */
export const RAISED_TIMELINE = [
  {
    image: '/images/AIAwards2026-stage.jpeg',
    title: 'Raised a 3x AI Award Winner',
    caption: "Three national AI awards in one night, November 2026. She takes full credit, and she's right to.",
  },
  {
    image: '/images/personas/fans/winning-basketball-national-cup.JPG',
    title: 'Fuelled a National Cup Winner',
    caption: 'Six years of semi-professional basketball, a National League and a National Cup — powered entirely by her dinners.',
  },
  {
    image: '/images/NES2.jpg',
    title: 'Produced a Keynote Speaker',
    caption: "That's her son on the big stage at the National Education Show. She told everyone in the row.",
  },
  {
    image: '/images/TheIrishTimesArticle.jpg',
    title: 'Got the Fridge a Clipping',
    caption: 'The Irish Times, then the Irish Independent. The fridge door is running out of room.',
  },
  {
    image: '/images/Me_and_the_Examinaite_team.JPG',
    title: 'Packed Lunches, Built a Founder',
    caption: 'Examinaite now helps thousands of students across 90% of Irish secondary schools. All those packed lunches paid off.',
  },
];
