import { create } from 'zustand';
import { Player, Team, GameConfig, GamePhase, ImposterLocation, ChameleonTopic, AliasWord, PartyPrompt } from '../types';
import { DEFAULT_LOCATIONS } from '../data/imposterLocations';
import { ALIAS_WORDS } from '../data/aliasWords';
import { CHAMELEON_TOPICS } from '../data/chameleonTopics';
import { TRUTH_OR_DARE_PROMPTS } from '../data/truthOrDarePrompts';
import { useSettingsStore } from './useSettingsStore';
import { sendSyncEvent } from '../utils/multiphoneSync';
import { peerRoom } from '../utils/peerSync';
import { buildSmartDeck, markDeckItemSeen } from '../utils/smartDeck';
import { useI18nStore } from './useI18nStore';
import {
  EN_IMPOSTER_LOCATIONS,
  EN_ALIAS_WORDS,
  EN_CHAMELEON_TOPICS,
  EN_TRUTH_OR_DARE_PROMPTS
} from '../data/englishDecks';

const AVATAR_COLORS = [
  '#EF4444', '#F97316', '#F59E0B', '#10B981', '#06B6D4',
  '#3B82F6', '#6366F1', '#8B5CF6', '#EC4899', '#F43F5E'
];

function shuffleArray<T>(arr: T[]): T[] {
  const array = [...arr];
  for (let i = array.length - 1; i > 0; i--) {
    let j = 0;
    if (typeof window !== 'undefined' && window.crypto && window.crypto.getRandomValues) {
      const randomBuffer = new Uint32Array(1);
      window.crypto.getRandomValues(randomBuffer);
      j = randomBuffer[0] % (i + 1);
    } else {
      j = Math.floor(Math.random() * (i + 1));
    }
    [array[i], array[j]] = [array[j], array[i]];
  }
  return array;
}

const DEFAULT_TEAMS: Team[] = [
  { id: 'team-red', name: '🔴 წითლები', color: 'from-red-600 to-rose-600', icon: '🔴', score: 0, playerIds: [] },
  { id: 'team-blue', name: '🔵 ლურჯები', color: 'from-blue-600 to-indigo-600', icon: '🔵', score: 0, playerIds: [] },
  { id: 'team-green', name: '🟢 მწვანეები', color: 'from-emerald-600 to-teal-600', icon: '🟢', score: 0, playerIds: [] },
  { id: 'team-yellow', name: '🟡 ყვითლები', color: 'from-amber-500 to-yellow-500', icon: '🟡', score: 0, playerIds: [] }
];

export interface LiveReaction {
  id: string;
  emoji: string;
  senderName: string;
  timestamp: number;
}

export interface PostGameAward {
  title: string;
  badge: string;
  winnerName: string;
  reason: string;
}

interface GameState {
  // Global Setup
  players: Player[];
  teams: Team[];
  isTeamMode: boolean;
  config: GameConfig;
  gamePhase: GamePhase;
  activePlayerIndex: number;

  // Jackbox & Retention Features
  isFinalRound: boolean;
  roundMultiplier: number;
  liveReactions: LiveReaction[];
  liveBroadcastPayload: any | null;
  roomCode: string;
  remoteVotes: Record<string, number>;
  receiveRemoteVote: (targetPlayerId: string) => void;
  clearRemoteVotes: () => void;
  submitRemoteVote: (targetPlayerId: string, voterName?: string) => void;
  syncLiveState: (payload: any) => void;
  addScore: (playerId: string, points: number) => void;
  sendLiveReaction: (emoji: string, senderName?: string) => void;
  clearLiveReactions: () => void;
  toggleFinalRoundMultiplier: () => void;
  getPostGameAwards: () => PostGameAward[];

  toggleTeamMode: () => void;
  addTeam: (name: string, color: string, icon: string) => void;
  removeTeam: (id: string) => void;
  setTeamForPlayer: (playerId: string, teamId: string) => void;
  distributePlayersToTeams: () => void;

  // History Tracking (Avoid repeats)
  usedImposterLocationIds: string[];
  usedChameleonTopicIds: string[];
  usedPromptIds: string[];

  // Imposter state
  currentLocation: ImposterLocation | null;
  imposterIds: string[];
  votedPlayerId: string | null;

  // Alias state
  aliasWordsQueue: AliasWord[];
  currentAliasWord: AliasWord | null;
  aliasRoundScore: number;
  aliasCorrectWords: string[];
  aliasSkippedWords: string[];

  // Chameleon state
  chameleonTopic: ChameleonTopic | null;
  chameleonWord: string | null;
  chameleonId: string | null;

  // Truth or Dare state
  currentPrompt: PartyPrompt | null;

  // Actions
  selectGameMode: (gameType: GameConfig['gameType']) => void;
  addPlayer: (name: string) => void;
  addMultiplePlayers: (names: string[]) => void;
  removePlayer: (id: string) => void;
  clearAllPlayers: () => void;
  renamePlayer: (id: string, newName: string) => void;
  reorderPlayers: (newPlayers: Player[]) => void;
  shufflePlayers: () => void;
  setGameConfig: (newConfig: Partial<GameConfig>) => void;
  
  // Game Flow Controls
  startGame: () => void;
  nextPassPhoneStep: () => void;
  finishRoleReveal: () => void;
  startDiscussion: () => void;
  startVoting: () => void;
  castVote: (targetPlayerId: string) => void;
  endGame: () => void;
  resetToCatalog: () => void;
  restartSameGame: () => void;

  // Alias Actions
  aliasAnswer: (correct: boolean) => void;
  
  // Multi-Phone Room State
  joinedRoomCode: string | null;
  joinRoom: (roomCode: string, playerName: string) => void;
  leaveRoom: () => void;

  // Truth or Dare Actions
  drawTruthOrDare: (type: 'TRUTH' | 'DARE') => void;
}

const STORAGE_KEY = 'party_games_saved_players';

const loadSavedPlayers = (): Player[] => {
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved) {
      const parsed = JSON.parse(saved);
      if (Array.isArray(parsed)) return parsed;
    }
  } catch (e) {
    console.error('Failed to load players from storage', e);
  }
  return [];
};

const savePlayersToStorage = (players: Player[]) => {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(players));
  } catch (e) {
    console.error('Failed to save players to storage', e);
  }
};

export const useGameStore = create<GameState>((set, get) => ({
  players: loadSavedPlayers(),
  teams: DEFAULT_TEAMS,
  isTeamMode: false,
  gamePhase: 'CATALOG' as GamePhase,
  activePlayerIndex: 0,
  config: {
    gameType: 'IMPOSTER',
    timerDuration: 60,
    imposterCount: 1,
    category: 'all',
    allowCustomWords: true,
    pointsToWin: 30,
    roundsCount: 3
  },
  isFinalRound: false,
  roundMultiplier: 1,
  liveReactions: [],
  liveBroadcastPayload: null,
  roomCode: `SUFRA-${Math.floor(100 + Math.random() * 900)}`,
  remoteVotes: {},

  receiveRemoteVote: (targetPlayerId: string) => {
    set((state) => ({
      remoteVotes: {
        ...state.remoteVotes,
        [targetPlayerId]: (state.remoteVotes[targetPlayerId] || 0) + 1
      }
    }));
  },

  clearRemoteVotes: () => {
    set({ remoteVotes: {} });
  },

  submitRemoteVote: (targetPlayerId: string, voterName?: string) => {
    peerRoom.sendToHost({
      type: 'VOTE_CAST',
      playerName: voterName,
      payload: { targetPlayerId }
    });
  },

  syncLiveState: (payload: any) => {
    const { config } = get();
    set({ liveBroadcastPayload: { gameType: config.gameType, ...payload, updatedAt: Date.now() } });
    peerRoom.broadcastToPlayers({
      type: 'STATE_SYNC',
      gameType: config.gameType,
      payload
    });
  },

  addScore: (playerId: string, points: number) => {
    set((state) => ({
      players: state.players.map((p) =>
        p.id === playerId ? { ...p, score: Math.max(0, (p.score || 0) + points) } : p
      )
    }));
  },

  sendLiveReaction: (emoji: string, senderName?: string) => {
    const reaction: LiveReaction = {
      id: Math.random().toString(36).substring(2, 9),
      emoji,
      senderName: senderName || 'მოთამაშე',
      timestamp: Date.now()
    };
    set((state) => ({
      liveReactions: [...state.liveReactions.slice(-15), reaction]
    }));

    // Broadcast live reaction over PeerJS
    const roomCode = get().joinedRoomCode;
    if (roomCode) {
      peerRoom.broadcastToPlayers({ type: 'LIVE_REACTION', payload: reaction });
    }
  },

  clearLiveReactions: () => set({ liveReactions: [] }),

  toggleFinalRoundMultiplier: () => set((state) => ({
    isFinalRound: !state.isFinalRound,
    roundMultiplier: state.isFinalRound ? 1 : 2
  })),

  getPostGameAwards: () => {
    const { players } = get();
    if (players.length === 0) return [];
    
    const sorted = [...players].sort((a, b) => b.score - a.score);
    const awards: PostGameAward[] = [
      {
        title: 'წლის თამადა (MVP)',
        badge: '👑',
        winnerName: sorted[0]?.name || 'მოთამაშე',
        reason: `${sorted[0]?.score || 0} ქულით პირველ ადგილზე გავიდა!`
      }
    ];

    if (sorted.length > 1) {
      awards.push({
        title: 'უბადლო ბლეფერი (Bluff Master)',
        badge: '🕵️‍♂️',
        winnerName: sorted[1]?.name || 'მოთამაშე',
        reason: 'ყველაზე მეტი ეჭვი აირიდა და მოწინააღმდეგეები დააბნია!'
      });
    }

    if (sorted.length > 2) {
      awards.push({
        title: 'ყველაზე ქაოსური (Chaos Engine)',
        badge: '🔥',
        winnerName: sorted[sorted.length - 1]?.name || 'მოთამაშე',
        reason: 'სუფრის მთავარი ენერგეტიკული ცენტრი!'
      });
    }

    return awards;
  },
  joinedRoomCode: null,
  joinRoom: (roomCode: string, playerName: string) => {
    const { players, addPlayer } = get();
    const existing = players.find(p => p.name.toLowerCase() === playerName.toLowerCase());
    if (!existing) {
      addPlayer(playerName);
    }
    set({ joinedRoomCode: roomCode });
    sendSyncEvent({ type: 'PLAYER_JOINED', roomCode, playerName });
  },
  leaveRoom: () => set({ joinedRoomCode: null }),

  toggleTeamMode: () => set((state) => ({ isTeamMode: !state.isTeamMode })),

  addTeam: (name, color, icon) =>
    set((state) => ({
      teams: [
        ...state.teams,
        {
          id: `team-${Date.now()}`,
          name,
          color,
          icon,
          score: 0,
          playerIds: []
        }
      ]
    })),

  removeTeam: (id) =>
    set((state) => ({
      teams: state.teams.filter((t) => t.id !== id)
    })),

  setTeamForPlayer: (playerId, teamId) =>
    set((state) => ({
      teams: state.teams.map((t) => ({
        ...t,
        playerIds: t.id === teamId
          ? [...new Set([...t.playerIds, playerId])]
          : t.playerIds.filter((id) => id !== playerId)
      }))
    })),

  distributePlayersToTeams: () =>
    set((state) => {
      const shuffled = [...state.players].sort(() => Math.random() - 0.5);
      const activeTeams = state.teams.slice(0, Math.min(state.teams.length, 4));
      const newTeams = activeTeams.map((t) => ({ ...t, playerIds: [] as string[] }));
      shuffled.forEach((player, idx) => {
        newTeams[idx % newTeams.length].playerIds.push(player.id);
      });
      // keep any extra inactive teams unchanged
      const unchanged = state.teams.slice(activeTeams.length);
      return { teams: [...newTeams, ...unchanged] };
    }),

  usedImposterLocationIds: (() => {
    try { return JSON.parse(localStorage.getItem('sufra_seen_imposter_v1') || '[]'); } catch { return []; }
  })(),
  usedChameleonTopicIds: (() => {
    try { return JSON.parse(localStorage.getItem('sufra_seen_chameleon_v1') || '[]'); } catch { return []; }
  })(),
  usedPromptIds: (() => {
    try { return JSON.parse(localStorage.getItem('sufra_seen_tod_v1') || '[]'); } catch { return []; }
  })(),

  currentLocation: null,
  imposterIds: [],
  votedPlayerId: null,

  aliasWordsQueue: [],
  currentAliasWord: null,
  aliasRoundScore: 0,
  aliasCorrectWords: [],
  aliasSkippedWords: [],

  chameleonTopic: null,
  chameleonWord: null,
  chameleonId: null,

  currentPrompt: null,

  selectGameMode: (gameType) =>
    set((state) => ({
      config: { ...state.config, gameType },
      activePlayerIndex: 0,
      gamePhase: 'SETUP'
    })),

  addPlayer: (name) => {
    const trimmed = name.trim();
    if (!trimmed) return;
    set((state) => {
      const color = AVATAR_COLORS[state.players.length % AVATAR_COLORS.length];
      const updated = [...state.players, { id: `p-${Date.now()}-${Math.random()}`, name: trimmed, score: 0, avatarColor: color }];
      savePlayersToStorage(updated);
      return { players: updated };
    });
  },

  addMultiplePlayers: (names) => {
    set((state) => {
      let currentPlayers = [...state.players];
      names.forEach((n) => {
        const trimmed = n.trim();
        if (trimmed && !currentPlayers.some(p => p.name.toLowerCase() === trimmed.toLowerCase())) {
          const color = AVATAR_COLORS[currentPlayers.length % AVATAR_COLORS.length];
          currentPlayers.push({ id: `p-${Date.now()}-${Math.random()}`, name: trimmed, score: 0, avatarColor: color });
        }
      });
      savePlayersToStorage(currentPlayers);
      return { players: currentPlayers };
    });
  },

  removePlayer: (id) =>
    set((state) => {
      const updated = state.players.filter((p) => p.id !== id);
      savePlayersToStorage(updated);
      return { players: updated };
    }),

  clearAllPlayers: () => {
    savePlayersToStorage([]);
    set({ players: [] });
  },

  renamePlayer: (id, newName) => {
    const trimmed = newName.trim();
    if (!trimmed) return;
    set((state) => {
      const updated = state.players.map((p) => p.id === id ? { ...p, name: trimmed } : p);
      savePlayersToStorage(updated);
      return { players: updated };
    });
  },

  reorderPlayers: (newPlayers) => {
    savePlayersToStorage(newPlayers);
    set({ players: newPlayers });
  },

  shufflePlayers: () => {
    set((state) => {
      if (state.players.length <= 1) return state;
      const shuffled = [...state.players];
      for (let i = shuffled.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
      }
      savePlayersToStorage(shuffled);
      return { players: shuffled };
    });
  },

  setGameConfig: (newConfig) =>
    set((state) => ({ config: { ...state.config, ...newConfig } })),

  startGame: () => {
    const { players, config, usedImposterLocationIds, usedChameleonTopicIds } = get();
    if (players.length < 3 && (config.gameType === 'IMPOSTER' || config.gameType === 'CHAMELEON')) {
      alert('ამ თამაშისთვის საჭიროა მინიმუმ 3 მოთამაშე!');
      return;
    }
    if (players.length < 2) {
      alert('საჭიროა მინიმუმ 2 მოთამაშე!');
      return;
    }

    // Get custom packs if enabled
    const customPacks = useSettingsStore.getState().customPacks || [];
    const isEnglish = useI18nStore.getState().lang !== 'ka';

    // Initialize Game Logic based on type
    if (config.gameType === 'IMPOSTER') {
      // Build location list with default + custom pack locations
      let allLocations = isEnglish ? [...EN_IMPOSTER_LOCATIONS] : [...DEFAULT_LOCATIONS];
      
      customPacks
        .filter(p => p.gameType === 'IMPOSTER' && p.locations)
        .forEach(p => {
          p.locations?.forEach((loc, idx) => {
            allLocations.push({
              id: `custom-loc-${p.id}-${idx}`,
              location: loc.name,
              category: 'საკუთარი',
              roles: loc.roles && loc.roles.length >= 3 ? loc.roles : ['მოთამაშე', 'სტუმარი', 'დამკვირვებელი']
            });
          });
        });

      // Filter by category if needed
      let categoryFiltered = config.category === 'all'
        ? allLocations
        : allLocations.filter(l => l.category === config.category);
      if (categoryFiltered.length === 0) categoryFiltered = allLocations;

      // Filter out recently played locations to avoid repetition
      let availableLocations = categoryFiltered.filter(l => !usedImposterLocationIds.includes(l.id));
      let newUsedHistory = [...usedImposterLocationIds];

      if (availableLocations.length === 0) {
        // Reset history if all have been played
        availableLocations = categoryFiltered;
        newUsedHistory = [];
      }

      const location = availableLocations[Math.floor(Math.random() * availableLocations.length)] || DEFAULT_LOCATIONS[0];
      newUsedHistory.push(location.id);
      try { localStorage.setItem('sufra_seen_imposter_v1', JSON.stringify(newUsedHistory)); } catch {}

      // Shuffle players and select Imposters, avoiding picking the same Imposter twice in a row if possible
      let availableIndices = players.map((_, i) => i);
      const lastImposterId = (get() as any).lastImposterId;
      
      if (lastImposterId && players.length >= 3) {
        const lastIdx = players.findIndex(p => p.id === lastImposterId);
        if (lastIdx !== -1) {
          // Give higher probability to non-recent imposters
          availableIndices = availableIndices.sort((a, b) => {
            if (a === lastIdx) return 1;
            if (b === lastIdx) return -1;
            return Math.random() - 0.5;
          });
        } else {
          availableIndices.sort(() => Math.random() - 0.5);
        }
      } else {
        availableIndices.sort(() => Math.random() - 0.5);
      }

      const imposterCount = Math.min(config.imposterCount, players.length - 1);
      const imposterIndices = availableIndices.slice(0, imposterCount);
      const imposterIds = imposterIndices.map(idx => players[idx].id);

      // Assign Roles
      const shuffledRoles = [...location.roles].sort(() => Math.random() - 0.5);
      let roleIdx = 0;

      const updatedPlayers = players.map((p, idx) => {
        const isImp = imposterIndices.includes(idx);
        return {
          ...p,
          isImposter: isImp,
          role: isImp ? 'იმპოსტერი 🕵️' : shuffledRoles[roleIdx++ % shuffledRoles.length]
        };
      });

      const newState = {
        players: updatedPlayers,
        currentLocation: location,
        imposterIds,
        lastImposterId: imposterIds[0] || null,
        usedImposterLocationIds: newUsedHistory,
        activePlayerIndex: 0,
        gamePhase: 'PASS_PHONE'
      };
      set(newState as any);
      peerRoom.broadcastToPlayers({ type: 'GAME_STARTED', gameType: 'IMPOSTER', payload: newState });
    } else if (config.gameType === 'ALIAS') {
      // Build word list with default + custom packs
      let allWords = isEnglish ? [...EN_ALIAS_WORDS] : [...ALIAS_WORDS];

      customPacks
        .filter(p => p.gameType === 'ALIAS')
        .forEach(p => {
          p.words.forEach((w, idx) => {
            allWords.push({
              id: `custom-word-${p.id}-${idx}`,
              word: w,
              category: 'general',
              difficulty: 'easy'
            });
          });
        });

      const filteredWords = config.category === 'all'
        ? allWords
        : allWords.filter(w => w.category === config.category);
      const wordPool = filteredWords.length > 0 ? filteredWords : allWords;
      const shuffledWords = buildSmartDeck('alias', wordPool, (w) => w.id, (w) => w.category);
      if (shuffledWords[0]) {
        markDeckItemSeen('alias', shuffledWords[0].id);
      }

      set({
        aliasWordsQueue: shuffledWords.slice(1),
        currentAliasWord: shuffledWords[0] || ALIAS_WORDS[0],
        aliasRoundScore: 0,
        aliasCorrectWords: [],
        aliasSkippedWords: [],
        gamePhase: 'PLAYING'
      });
    } else if (config.gameType === 'CHAMELEON') {
      // Combine topics with custom packs
      let allTopics = isEnglish ? [...EN_CHAMELEON_TOPICS] : [...CHAMELEON_TOPICS];

      customPacks
        .filter(p => p.gameType === 'CHAMELEON' && p.words.length >= 16)
        .forEach(p => {
          allTopics.push({
            id: `custom-topic-${p.id}`,
            topicName: p.title,
            category: 'საკუთარი',
            grid: p.words.slice(0, 16)
          });
        });

      let availableTopics = allTopics.filter(t => !usedChameleonTopicIds.includes(t.id));
      let newUsedHistory = [...usedChameleonTopicIds];

      if (availableTopics.length === 0) {
        availableTopics = allTopics;
        newUsedHistory = [];
      }

      const topic = availableTopics[Math.floor(Math.random() * availableTopics.length)] || (isEnglish ? EN_CHAMELEON_TOPICS[0] : CHAMELEON_TOPICS[0]);
      newUsedHistory.push(topic.id);
      try { localStorage.setItem('sufra_seen_chameleon_v1', JSON.stringify(newUsedHistory)); } catch {}

      const targetWord = topic.grid[Math.floor(Math.random() * topic.grid.length)];
      const chameleonIdx = Math.floor(Math.random() * players.length);
      const chameleonId = players[chameleonIdx].id;

      const updatedPlayers = players.map((p, idx) => ({
        ...p,
        isChameleon: idx === chameleonIdx,
        role: idx === chameleonIdx ? 'ქამელეონი 🦎' : targetWord
      }));

      set({
        players: updatedPlayers,
        chameleonTopic: topic,
        chameleonWord: targetWord,
        chameleonId,
        usedChameleonTopicIds: newUsedHistory,
        activePlayerIndex: 0,
        gamePhase: 'PASS_PHONE'
      });
    } else if (config.gameType === 'TRUTH_OR_DARE') {
      set({
        activePlayerIndex: 0,
        currentPrompt: null,
        gamePhase: 'PLAYING'
      });
    }
  },

  nextPassPhoneStep: () => {
    set({ gamePhase: 'REVEAL_ROLE' });
  },

  finishRoleReveal: () => {
    const { activePlayerIndex, players } = get();
    const nextIdx = activePlayerIndex + 1;

    if (nextIdx >= players.length) {
      // All players viewed their roles!
      set({ activePlayerIndex: 0, gamePhase: 'DISCUSSION' });
    } else {
      set({ activePlayerIndex: nextIdx, gamePhase: 'PASS_PHONE' });
    }
  },

  startDiscussion: () => {
    set({ gamePhase: 'DISCUSSION' });
  },

  startVoting: () => {
    set({ gamePhase: 'VOTING' });
  },

  castVote: (targetPlayerId) => {
    set({ votedPlayerId: targetPlayerId, gamePhase: 'GAME_OVER' });
  },

  aliasAnswer: (correct) => {
    const { aliasWordsQueue, currentAliasWord, aliasRoundScore, aliasCorrectWords, aliasSkippedWords } = get();
    if (!currentAliasWord) return;

    let remainingQueue = aliasWordsQueue;
    // Replenish queue if low
    if (remainingQueue.length === 0) {
      remainingQueue = [...ALIAS_WORDS].sort(() => Math.random() - 0.5);
    }

    const nextWord = remainingQueue[0] || null;
    const nextQueue = remainingQueue.slice(1);

    if (correct) {
      set({
        aliasRoundScore: aliasRoundScore + 1,
        aliasCorrectWords: [...aliasCorrectWords, currentAliasWord.word],
        currentAliasWord: nextWord,
        aliasWordsQueue: nextQueue
      });
    } else {
      set({
        aliasRoundScore: Math.max(0, aliasRoundScore - 1),
        aliasSkippedWords: [...aliasSkippedWords, currentAliasWord.word],
        currentAliasWord: nextWord,
        aliasWordsQueue: nextQueue
      });
    }
  },

  drawTruthOrDare: (type) => {
    const { usedPromptIds } = get();
    const customPacks = useSettingsStore.getState().customPacks || [];

    const isEnglish = useI18nStore.getState().lang !== 'ka';
    let allPrompts = isEnglish ? [...EN_TRUTH_OR_DARE_PROMPTS] : [...TRUTH_OR_DARE_PROMPTS];

    // Add custom prompts if available
    customPacks
      .filter(p => p.gameType === 'TRUTH_OR_DARE')
      .forEach(p => {
        p.words.forEach((txt, idx) => {
          allPrompts.push({
            id: `custom-prompt-${p.id}-${idx}`,
            type: type,
            text: txt,
            category: 'FRIENDS',
            intensity: 'MEDIUM'
          });
        });
      });

    const typedPrompts = allPrompts.filter((p) => p.type === type);
    let unusedPrompts = typedPrompts.filter((p) => !usedPromptIds.includes(p.id));
    let newUsedHistory = [...usedPromptIds];

    if (unusedPrompts.length === 0) {
      unusedPrompts = typedPrompts;
      // clear history for this type
      newUsedHistory = newUsedHistory.filter(id => !typedPrompts.some(tp => tp.id === id));
    }

    const randomPrompt = unusedPrompts[Math.floor(Math.random() * unusedPrompts.length)] || typedPrompts[0];
    if (randomPrompt) {
      newUsedHistory.push(randomPrompt.id);
      try { localStorage.setItem('sufra_seen_tod_v1', JSON.stringify(newUsedHistory)); } catch {}
    }

    set({
      currentPrompt: randomPrompt,
      usedPromptIds: newUsedHistory
    });
  },

  endGame: () => {
    const state = get();
    if (state.config.gameType === 'ALIAS' && state.players[state.activePlayerIndex]) {
      const activePlayer = state.players[state.activePlayerIndex];
      const points = state.aliasRoundScore;

      const updatedPlayers = state.players.map((p, idx) =>
        idx === state.activePlayerIndex ? { ...p, score: p.score + points } : p
      );

      const updatedTeams = state.teams.map((t) =>
        t.playerIds.includes(activePlayer.id) ? { ...t, score: t.score + points } : t
      );

      set({
        players: updatedPlayers,
        teams: updatedTeams,
        gamePhase: 'GAME_OVER'
      });
      return;
    }
    set({ gamePhase: 'GAME_OVER' });
  },

  restartSameGame: () => {
    const { startGame, players, activePlayerIndex } = get();
    if (players.length > 0) {
      set({ activePlayerIndex: (activePlayerIndex + 1) % players.length });
    }
    startGame();
  },

  resetToCatalog: () => {
    set({
      gamePhase: 'CATALOG',
      activePlayerIndex: 0,
      votedPlayerId: null,
      currentLocation: null,
      chameleonTopic: null,
      currentAliasWord: null
    });
  }
}));

