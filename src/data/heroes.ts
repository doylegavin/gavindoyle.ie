/**
 * One hero photo setting per page. Pick photos at /dev/photos (local only),
 * then change `image` here. `focalDesktop` / `focalMobile` are CSS
 * object-position values (where the crop centres), `textSide` is where the
 * desktop text block sits so it never covers the subject.
 */

export interface HeroConfig {
  image: string;
  focalDesktop: string;
  focalMobile: string;
  textSide: 'left' | 'right';
}

export const HEROES: Record<string, HeroConfig> = {
  // home: the picker page has no hero photo yet; entry reserved.
  professionals: {
    image: '/images/NES1.jpg',
    focalDesktop: 'center 40%',
    focalMobile: 'center 30%',
    textSide: 'right',
  },
  fans: {
    image: '/images/Dunk.jpg',
    focalDesktop: 'center 12%',
    focalMobile: 'center 20%',
    textSide: 'left',
  },
  friends: {
    image: '/images/bigparisgroup.JPG',
    focalDesktop: 'center 35%',
    focalMobile: 'center 35%',
    textSide: 'left',
  },
  'my-mam': {
    image: '/images/MeandNanawithIrishTimes.jpeg',
    focalDesktop: 'center 30%',
    focalMobile: 'center 30%',
    textSide: 'right',
  },
  curious: {
    image: '/images/ProfilePic.jpg',
    focalDesktop: 'center 35%',
    focalMobile: 'center 30%',
    textSide: 'left',
  },
};
