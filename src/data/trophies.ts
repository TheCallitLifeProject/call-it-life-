// Trophy image placeholders (TODO: Replace with actual trophy designs before App Store)
import imgHeartOfGold from "figma:asset/02ad6b5f64adfd32a080fc60032c93f64deec9c3.png";
import imgLimitBreaker from "figma:asset/eafa66efb99316dd3a5af3294dc34e39fdd1a47d.png";
import imgIdeaMachine from "figma:asset/9f2917ef8333c69953303599b75b3c8f0afc1a98.png";
import imgLaughterLegend from "figma:asset/e450832c5727c809d45f207857a6e77a0fb8c2a6.png";
import imgRisingPhoenix from "figma:asset/5b5a7bbb5043fe37a7fc37d88a6ab2fa702d475d.png";
import imgUnsungHero from "figma:asset/aab33ffe4f11b4903b3fdecf68e765be16c6ace2.png";
import imgWiseOwl from "figma:asset/f0a2b12683fb13d7d2f8af906be53f6a547708e6.png";
import imgHypeMaster from "figma:asset/ed018fccbae9c5f6fb3a41a8b3a4794b1f931ec6.png";

export type TrophyType = 
  | 'wise-owl'
  | 'unsung-hero'
  | 'rising-phoenix'
  | 'hype-master'
  | 'heart-of-gold'
  | 'idea-machine'
  | 'laughter-legend'
  | 'limit-breaker';

export type Trophy = {
  id: TrophyType;
  name: string;
  description: string;
  tagline?: string; // Optional inspirational quote
  icon: string;
  iconImage?: string | any; // Image import or path to the gradient icon image
  color: {
    primary: string;
    secondary: string;
  };
};

export const TROPHIES = {
  'wise-owl': {
    id: 'wise-owl',
    name: 'Wise Owl',
    description: 'For the person who consistently offers thoughtful, insightful advice or perspectives',
    tagline: 'Your wisdom lights the way',
    icon: 'owl',
    iconImage: imgWiseOwl,
    color: {
      primary: '#C391F3',
      secondary: '#277FA7',
    },
  },
  'unsung-hero': {
    id: 'unsung-hero',
    name: 'Unsung Hero',
    description: 'For the person who quietly does amazing work without seeking recognition',
    tagline: 'You\'re incredible, even if you don\'t realize it yet!',
    icon: 'hero',
    iconImage: imgUnsungHero,
    color: {
      primary: '#C391F3',
      secondary: '#277FA7',
    },
  },
  'rising-phoenix': {
    id: 'rising-phoenix',
    name: 'Rising Phoenix',
    description: 'For someone who has overcome challenges and emerged stronger',
    tagline: 'From ashes to greatness—your resilience inspires us all!',
    icon: 'flame',
    iconImage: imgRisingPhoenix,
    color: {
      primary: '#C391F3',
      secondary: '#277FA7',
    },
  },
  'hype-master': {
    id: 'hype-master',
    name: 'Hype Master',
    description: 'For the person who always cheers others on and boosts morale',
    tagline: 'You\'re the energy we all need—keep hyping!',
    icon: 'sparkles',
    iconImage: imgHypeMaster,
    color: {
      primary: '#C391F3',
      secondary: '#277FA7',
    },
  },
  'heart-of-gold': {
    id: 'heart-of-gold',
    name: 'Heart of Gold',
    description: 'For the person who goes above and beyond to help others',
    tagline: 'Your kindness makes the world a better place!',
    icon: 'heart',
    iconImage: imgHeartOfGold,
    color: {
      primary: '#C391F3',
      secondary: '#277FA7',
    },
  },
  'idea-machine': {
    id: 'idea-machine',
    name: 'Idea Machine',
    description: 'For the person who constantly comes up with innovative and creative ideas',
    tagline: 'Your brain is a treasure trove of brilliance!',
    icon: 'lightbulb',
    iconImage: imgIdeaMachine,
    color: {
      primary: '#C391F3',
      secondary: '#277FA7',
    },
  },
  'laughter-legend': {
    id: 'laughter-legend',
    name: 'Laughter Legend',
    description: 'For the person who brings joy and laughter to the group',
    tagline: 'You\'re the life of the party—keep the laughs coming!',
    icon: 'smile',
    iconImage: imgLaughterLegend,
    color: {
      primary: '#C391F3',
      secondary: '#277FA7',
    },
  },
  'limit-breaker': {
    id: 'limit-breaker',
    name: 'Limit Breaker',
    description: 'For someone who consistently pushes boundaries and exceeds expectations',
    tagline: 'You don\'t just break limits—you redefine them!',
    icon: 'rocket',
    iconImage: imgLimitBreaker,
    color: {
      primary: '#C391F3',
      secondary: '#277FA7',
    },
  },
} as const;

export type TrophyReview = {
  id: string;
  trophyType: TrophyType;
  fromUserId: string;
  fromUserName: string;
  message: string;
  timestamp: Date;
  isLocked: boolean;
};