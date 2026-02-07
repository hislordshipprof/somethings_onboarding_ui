import { MentorProfile } from './types';
import AvatarSvg from '../assets/images/avatar.svg';

// ─── Screen 1: Matching Animation Text Cycle ─────────────
export const MATCHING_TEXTS: string[] = [
  'loves music & art',
  'values alone time',
  'dealing with family stuff',
  'a night owl',
  'enjoys deep friendships',
  'likes to be silly',
];

// ─── Screen 2: Mentor Profile Data ───────────────────────
export const MENTOR_PROFILE: MentorProfile = {
  name: 'Sam',
  subtitle: 'We think you\u2019ll really click.',
  avatarUri: AvatarSvg,
  audioUri: require('../assets/audio/audio_mentor.mp3'),
  audioDurationLabel: '0:43',

  sharedTraits: [
    { iconKey: 'moon', label: 'Are night owls' },
    { iconKey: 'nature', label: 'Value being in nature' },
    { iconKey: 'music', label: 'Find comfort in music and creativity' },
    { iconKey: 'family', label: 'Know what it feels like when family life is complicated' },
  ],

  workingOn:
    'Figuring out who I am, managing anxiety, and learning how to ask for help when I need it.',

  talkAboutTags: [
    'Photography',
    'Sports',
    'I love food / cooking',
    'Music',
  ],

  advice:
    'You don\u2019t have to look a certain way to be worthy. You already are.',

  listeningTo: {
    title: 'I Love You, I\u2019m Sorry',
    artist: 'Gracie Abrams',
    // TODO: swap to require() once real assets are added
    albumArtUri: require('../assets/images/spotify-album.png'),
  },
  
  upTo:
    'Currently in grad school, studying Psychology. Trying to be a grown-up but feel like a kid!',

  weekends: {
    text: 'There\u2019s a trail that I absolutely love near my home!',
    // TODO: swap to require() once real assets are added
    imageUri: require('../assets/images/weekend-trails.png'),
  },
};
