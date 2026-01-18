import type { Matter } from './matters';
import type { TrophyReview } from './trophies';
import type { WhyAreYouHereData } from '../components/WhyAreYouHerePage';

// User avatar placeholders (TODO: Replace with real user photos if needed)
const imgEllipse7 = "https://images.unsplash.com/photo-1672462478040-a5920e2c23d8?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=400";
const imgEllipse8 = "https://images.unsplash.com/photo-1655249493799-9cee4fe983bb?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=400";
const imgEllipse9 = "https://images.unsplash.com/photo-1695485121912-25c7ea05119c?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=400";
const imgEllipse10 = "https://images.unsplash.com/photo-1609043238951-9bb29775f27c?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=400";
const imgEllipse11 = "https://images.unsplash.com/photo-1677901766272-8c9d7b49f07c?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=400";
const imgEllipse12 = "https://images.unsplash.com/photo-1758611969900-70a467bac02d?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=400";
const imgEllipse13 = "https://images.unsplash.com/photo-1600366249664-acd65e33e5d2?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=400";

export type User = {
  id: string;
  name: string;
  age: number;
  gender: string;
  location: string;
  avatar: string;
  darkMatters: string[]; // Matter IDs
  lightMatters: string[]; // Matter IDs
  bio?: string;
  trophyReviews?: TrophyReview[];
  whyAreYouHere?: WhyAreYouHereData;
  joined?: string; // Date joined the platform
  bitcoinAddress?: string; // Bitcoin wallet address
  bitcoinQRCode?: string; // Bitcoin QR code image URL
};

export const MOCK_USERS: User[] = [
  {
    id: 'user-1',
    name: 'Sarah Mitchell',
    age: 32,
    gender: 'Female',
    location: 'Seattle, WA',
    avatar: imgEllipse7,
    darkMatters: ['dm-anxiety', 'dm-burnout', 'dm-grief'],
    lightMatters: ['lm-yoga', 'lm-writing', 'lm-nature', 'lm-meditation'],
    bio: 'Finding peace in the chaos, one breath at a time.',
    joined: '2026-01-05',
    bitcoinAddress: 'bc1qxy2kgdygjrsqtzq2n0yrf2493p83kkfjhx0wlh',
    whyAreYouHere: {
      response: "I'm here because I spent years feeling like I had to have it all together. After experiencing loss and burnout, I realized that connection comes from vulnerability, not perfection. I want to build relationships with people who understand that it's okay to not be okay sometimes.",
      rankings: ['safeSpace', 'friends', 'networking', 'dating'],
    },
    trophyReviews: [
      {
        id: 'tr-1',
        trophyType: 'wise-owl',
        fromUserId: 'user-5',
        fromUserName: 'Michael Chen',
        message: 'Your advice about managing anxiety helped me so much. Thank you for being so thoughtful.',
        timestamp: new Date('2026-01-10'),
        isLocked: true,
      },
      {
        id: 'tr-2',
        trophyType: 'heart-of-gold',
        fromUserId: 'user-3',
        fromUserName: 'Emma Rodriguez',
        message: 'You always know exactly what to say when I\'m struggling. Your kindness means everything.',
        timestamp: new Date('2026-01-08'),
        isLocked: true,
      },
    ],
  },
  {
    id: 'user-2',
    name: 'James Parker',
    age: 28,
    gender: 'Male',
    location: 'Austin, TX',
    avatar: imgEllipse8,
    darkMatters: ['dm-adhd', 'dm-career-crisis', 'dm-self-esteem'],
    lightMatters: ['lm-music', 'lm-gaming', 'lm-tech', 'lm-learning'],
    bio: 'Tech enthusiast learning to embrace my neurodivergence.',
    joined: '2026-01-08',
    bitcoinAddress: 'bc1qar0srrr7xfkvy5l643lydnw9re59gtzzwf5mdq',
    whyAreYouHere: {
      response: "I'm looking for people who get what it's like to have a brain that works differently. I want to make genuine connections, find my tribe, and maybe even collaborate on cool projects. Let's build something together!",
      rankings: ['friends', 'networking', 'safeSpace', 'dating'],
    },
    trophyReviews: [
      {
        id: 'tr-jp-1',
        trophyType: 'spark-of-joy',
        fromUserId: 'user-1',
        fromUserName: 'Sarah Mitchell',
        message: 'Your enthusiasm for tech is infectious! You helped me understand coding in a way that actually made sense.',
        timestamp: new Date('2026-01-12'),
        isLocked: true,
      },
      {
        id: 'tr-jp-2',
        trophyType: 'truth-teller',
        fromUserId: 'user-5',
        fromUserName: 'Michael Chen',
        message: 'Thank you for being honest about the struggles of ADHD. Your openness helps others feel less alone.',
        timestamp: new Date('2026-01-09'),
        isLocked: true,
      },
      {
        id: 'tr-jp-3',
        trophyType: 'spark-of-joy',
        fromUserId: 'user-7',
        fromUserName: 'Alex Rivera',
        message: 'You always make me laugh even on tough days. Your positivity is a gift!',
        timestamp: new Date('2026-01-05'),
        isLocked: true,
      },
    ],
  },
  {
    id: 'user-3',
    name: 'Emma Rodriguez',
    age: 35,
    gender: 'Female',
    location: 'Miami, FL',
    avatar: imgEllipse9,
    darkMatters: ['dm-divorce', 'dm-depression', 'dm-financial-stress'],
    lightMatters: ['lm-dance', 'lm-cooking', 'lm-family', 'lm-community'],
    bio: 'Rebuilding my life, stronger than before.',
    trophyReviews: [
      {
        id: 'tr-er-1',
        trophyType: 'rising-phoenix',
        fromUserId: 'user-1',
        fromUserName: 'Sarah Mitchell',
        message: 'Watching your transformation has been incredible. You inspire me every single day.',
        timestamp: new Date('2026-01-11'),
        isLocked: true,
      },
      {
        id: 'tr-er-2',
        trophyType: 'heart-of-gold',
        fromUserId: 'user-6',
        fromUserName: 'Lisa Thompson',
        message: 'Your compassion and warmth make everyone feel welcome. Thank you for being you.',
        timestamp: new Date('2026-01-07'),
        isLocked: true,
      },
    ],
  },
  {
    id: 'user-4',
    name: 'David Kim',
    age: 41,
    gender: 'Male',
    location: 'San Francisco, CA',
    avatar: imgEllipse10,
    darkMatters: ['dm-addiction', 'dm-recovery', 'dm-family-conflict'],
    lightMatters: ['lm-running', 'lm-meditation', 'lm-volunteering', 'lm-mentoring'],
    bio: '5 years sober. Here to help others on their journey.',
    bitcoinAddress: '3J98t1WpEZ73CNmYviecrnyiWrnqRhWNLy',
    whyAreYouHere: {
      response: "Recovery saved my life, and now I want to give back. I'm here to connect with others who are on their own healing journey, share what I've learned, and remind people that transformation is possible. Community is everything in recovery.",
      rankings: ['safeSpace', 'networking', 'friends', 'dating'],
    },
    trophyReviews: [
      {
        id: 'tr-dk-1',
        trophyType: 'beacon-of-hope',
        fromUserId: 'user-8',
        fromUserName: 'Rachel Green',
        message: 'Your story gave me hope when I had none left. Thank you for sharing your journey.',
        timestamp: new Date('2026-01-13'),
        isLocked: true,
      },
      {
        id: 'tr-dk-2',
        trophyType: 'wise-owl',
        fromUserId: 'user-5',
        fromUserName: 'Michael Chen',
        message: 'Your wisdom about recovery has helped me more than you know. You are making a difference.',
        timestamp: new Date('2026-01-10'),
        isLocked: true,
      },
      {
        id: 'tr-dk-3',
        trophyType: 'gentle-giant',
        fromUserId: 'user-3',
        fromUserName: 'Emma Rodriguez',
        message: 'You have such strength but also such kindness. Thank you for your mentorship.',
        timestamp: new Date('2026-01-06'),
        isLocked: true,
      },
    ],
  },
  {
    id: 'user-5',
    name: 'Michael Chen',
    age: 29,
    gender: 'Male',
    location: 'Portland, OR',
    avatar: imgEllipse11,
    darkMatters: ['dm-anxiety', 'dm-loneliness', 'dm-identity-crisis'],
    lightMatters: ['lm-photography', 'lm-hiking', 'lm-reading', 'lm-travel'],
    bio: 'Finding myself through the lens.',
  },
  {
    id: 'user-6',
    name: 'Lisa Thompson',
    age: 38,
    gender: 'Female',
    location: 'Chicago, IL',
    avatar: imgEllipse12,
    darkMatters: ['dm-burnout', 'dm-chronic-pain', 'dm-grief'],
    lightMatters: ['lm-yoga', 'lm-gardening', 'lm-animals', 'lm-nature'],
    bio: 'Nurse learning to heal myself.',
  },
  {
    id: 'user-7',
    name: 'Alex Rivera',
    age: 26,
    gender: 'Non-binary',
    location: 'New York, NY',
    avatar: imgEllipse13,
    darkMatters: ['dm-identity-crisis', 'dm-family-conflict', 'dm-anxiety'],
    lightMatters: ['lm-music', 'lm-theater', 'lm-writing', 'lm-community'],
    bio: 'Artist, activist, and authentic self.',
  },
  {
    id: 'user-8',
    name: 'Rachel Green',
    age: 33,
    gender: 'Female',
    location: 'Denver, CO',
    avatar: imgEllipse7,
    darkMatters: ['dm-ptsd', 'dm-abuse', 'dm-self-esteem'],
    lightMatters: ['lm-painting', 'lm-hiking', 'lm-spirituality', 'lm-animals'],
    bio: 'Survivor. Thriver. Still learning to love myself.',
  },
];

// Function to calculate match percentage based on shared matters
export function calculateMatchScore(
  userDarkMatters: string[],
  userLightMatters: string[],
  targetDarkMatters: string[],
  targetLightMatters: string[]
): number {
  const sharedDark = userDarkMatters.filter(id => targetDarkMatters.includes(id)).length;
  const sharedLight = userLightMatters.filter(id => targetLightMatters.includes(id)).length;
  
  const totalShared = sharedDark + sharedLight;
  const totalMatters = userDarkMatters.length + userLightMatters.length;
  
  return Math.round((totalShared / totalMatters) * 100);
}

// Function to get shared matters between users
export function getSharedMatters(
  userDarkMatters: string[],
  userLightMatters: string[],
  targetDarkMatters: string[],
  targetLightMatters: string[]
): { sharedDark: string[]; sharedLight: string[] } {
  const sharedDark = userDarkMatters.filter(id => targetDarkMatters.includes(id));
  const sharedLight = userLightMatters.filter(id => targetLightMatters.includes(id));
  
  return { sharedDark, sharedLight };
}