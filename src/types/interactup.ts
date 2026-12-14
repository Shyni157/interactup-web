export type NavView =
  | 'home'
  | 'lobby'
  | 'room'
  | 'speak-booth'
  | 'gallery'
  | 'immersion'
  | 'live-projects'
  | 'ecosystems'
  | 'partnerships';

export type MoodTag =
  | 'Just listening'
  | 'Practice interview'
  | 'Casual chat'
  | 'Impromptu practice';

export type IconKey =
  | 'mic'
  | 'heart'
  | 'users'
  | 'graduation'
  | 'briefcase'
  | 'rocket'
  | 'globe'
  | 'compass'
  | 'clipboard'
  | 'package'
  | 'bar-chart'
  | 'megaphone'
  | 'building'
  | 'sparkles'
  | 'award'
  | 'theater'
  | 'share'
  | 'layers'
  | 'book'
  | 'hand-heart'
  | 'trophy'
  | 'cpu'
  | 'map-pin';

export interface CompetitionItem {
  id: string;
  badge: string;
  title: string;
  summary: string;
  bullets: string[];
  schedule: string;
  spots: string;
  icon: IconKey;
  tone: 'sakura' | 'blue';
}

export interface PathwayItem {
  id: string;
  audience: string;
  headline: string;
  summary: string;
  bullets: string[];
  icon: IconKey;
  tone: 'sakura' | 'blue';
}

export interface ProjectTrack {
  id: string;
  title: string;
  tag: 'Past Live Project' | 'Pan-India Track';
  summary: string;
  deliverables: string[];
  cities: string;
  teamFormat: string;
  outcome: string;
  icon: IconKey;
  tone: 'sakura' | 'blue';
}

export type EcosystemCategory =
  | 'All Initiatives (13)'
  | 'Soft Skills & Stage'
  | 'Hard Skills & Careers'
  | 'Execution & Startups'
  | 'Wellness & Global';

export interface EcosystemInitiative {
  id: number;
  title: string;
  category: Exclude<EcosystemCategory, 'All Initiatives (13)'>;
  shortTag: string;
  description: string;
  cadence: string;
  icon: IconKey;
  tone: 'sakura' | 'blue';
}

export interface PartnershipBenefit {
  index: number;
  label: string;
  tag: string;
  title: string;
  summary: string;
  highlights: string[];
  icon: IconKey;
  tone: 'sakura' | 'blue';
}

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
}

export type GalleryCategory =
  | 'All Archive'
  | 'Leader Talks'
  | 'Debates & Battles'
  | 'Reels & Clips'
  | 'Workshops & Meetups';

export interface GalleryItem {
  id: string;
  title: string;
  category: Exclude<GalleryCategory, 'All Archive'>;
  duration: string;
  speaker: string;
  summary: string;
  takeaways: string[];
  imageUrl?: string;
}

export interface RoomParticipant {
  id: string;
  name: string;
  role: string;
  initials: string;
  mood: MoodTag;
  isSpeaking: boolean;
  avatarBg: string;
}

export interface ChatMessage {
  id: string;
  senderId: string;
  senderName: string;
  senderRole: string;
  text: string;
  timestamp: string;
  isOwn: boolean;
}

export interface ConversationRoom {
  id: string;
  title: string;
  topic: string;
  mood: MoodTag;
  category: 'Public Speaking' | 'Interview Prep' | 'Wellness Mixer' | 'Startup & Debate';
  participants: RoomParticipant[];
  icebreakers: string[];
  messages: ChatMessage[];
}

export interface ModalContext {
  type: 'register' | 'login' | 'reel' | 'impact' | null;
  title?: string;
  subtitle?: string;
  category?: string;
  galleryItem?: GalleryItem;
}
