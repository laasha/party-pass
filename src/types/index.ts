export type GameType = 'IMPOSTER' | 'ALIAS' | 'CHAMELEON' | 'TRUTH_OR_DARE' | 'NEVER_HAVE_I_EVER' | 'MOST_LIKELY_TO' | 'BOMB' | 'SECRET_MISSION' | 'CHARADES' | 'TOAST_MASTER';

export type GamePhase = 
  | 'CATALOG'
  | 'SETUP'
  | 'PASS_PHONE'
  | 'REVEAL_ROLE'
  | 'PLAYING'
  | 'DISCUSSION'
  | 'VOTING'
  | 'GAME_OVER';

export interface Player {
  id: string;
  name: string;
  role?: string;         // e.g. "ექიმი" or "იმპოსტერი"
  isImposter?: boolean;
  isChameleon?: boolean;
  score: number;
  avatarColor?: string;
  teamId?: string;
}

export interface Team {
  id: string;
  name: string;
  color: string;
  icon: string;
  score: number;
  playerIds: string[];
}

export interface GameConfig {
  gameType: GameType;
  timerDuration: number; // in seconds
  imposterCount: number;
  category: string;      // e.g. "all", "georgian_culture", "movies", "18+", "kids"
  allowCustomWords: boolean;
  pointsToWin?: number;   // For Alias
  roundsCount?: number;
}

export interface ImposterLocation {
  id: string;
  location: string;      // e.g. "საავადმყოფო"
  roles: string[];       // e.g. ["ექიმი", "პაციენტი", "ექთანი", "ქირურგი", "სანიტარი"]
  category: string;      // e.g. "ქალაქი", "საქართველო", "ყოველდღიური", "ფანტასტიკა"
  icon?: string;
}

export type LocationItem = ImposterLocation;

export interface AliasWord {
  id: string;
  word: string;
  category: string;
  difficulty?: 'easy' | 'medium' | 'hard';
  description?: string; // Optional hint or English translation
  forbiddenWords?: string[]; // Taboo words that cannot be used during explanation
}

export interface ChameleonTopic {
  id: string;
  topicName: string;
  category: string;
  grid: string[]; // 16 words (4x4)
}

export interface PartyPrompt {
  id: string;
  type: 'TRUTH' | 'DARE';
  text: string;
  category: 'FAMILY' | 'PARTY_18' | 'FRIENDS' | 'NORMAL' | 'SPICY' | 'PARTY';
  intensity?: 'EASY' | 'MEDIUM' | 'SPICY';
}

export interface TruthOrDarePrompt {
  id: string;
  type: 'TRUTH' | 'DARE';
  text: string;
  category: 'NORMAL' | 'SPICY' | 'PARTY' | 'FAMILY' | 'PARTY_18' | 'FRIENDS';
  intensity?: 'EASY' | 'MEDIUM' | 'SPICY';
}

export interface CustomWordPack {
  id: string;
  title: string;
  gameType: GameType;
  words: string[];
  locations?: { name: string; roles: string[] }[];
  createdAt: number;
}
