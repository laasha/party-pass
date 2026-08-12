import { create } from 'zustand';

export type SupportedLanguage = 'ka' | 'en' | 'es' | 'de';

export interface Translations {
  catalogTitle: string;
  catalogSubtitle: string;
  playBtn: string;
  smartTVBtn: string;
  storyShareBtn: string;
  proUnlockBtn: string;
  rulesBtn: string;
  languageName: string;
  aiHostTitle: string;
  aiHostGreeting: string;
  aiHostRoastBtn: string;
  aiHostVoiceTestBtn: string;
  searchPlaceholder: string;
  allCategories: string;
  popularBadge: string;
  newBadge: string;
  proBadge: string;
  freeBadge: string;
  roomJoinBtn: string;
  roomCreateBtn: string;
}

export const TRANSLATIONS: Record<SupportedLanguage, Translations> = {
  ka: {
    catalogTitle: 'წვეულების თამაშები 🍷',
    catalogSubtitle: 'ითამაშეთ მეგობრებთან ერთად უფასოდ ბრაუზერში!',
    playBtn: 'თამაშის დაწყება 🚀',
    smartTVBtn: 'TV Host ეკრანი 📺',
    storyShareBtn: 'Story-ში გაზიარება 📸',
    proUnlockBtn: 'PRO პაკეტი ✨',
    rulesBtn: 'წესები 📖',
    languageName: 'ქართული 🇬🇪',
    aiHostTitle: 'AI PARTY MASTER 🎤',
    aiHostGreeting: 'მოგესალმებით! მე ვარ თქვენი AI Party Master 🎤',
    aiHostRoastBtn: 'AI Roast! 🔥',
    aiHostVoiceTestBtn: 'ხმის ტესტი 🔊',
    searchPlaceholder: 'მოძებნე თამაში...',
    allCategories: 'ყველა თამაში',
    popularBadge: 'პოპულარული 🔥',
    newBadge: 'ახალი ⚡',
    proBadge: 'PRO 👑',
    freeBadge: 'უფასო 🎁',
    roomJoinBtn: 'ოთახში შესვლა 🚪',
    roomCreateBtn: 'ოთახის შექმნა ➕'
  },
  en: {
    catalogTitle: 'Party Games Hub 🍷',
    catalogSubtitle: 'Play with friends for free directly in your browser!',
    playBtn: 'Start Playing 🚀',
    smartTVBtn: 'Smart TV Host 📺',
    storyShareBtn: 'Share to Story 📸',
    proUnlockBtn: 'Unlock PRO ✨',
    rulesBtn: 'Rules 📖',
    languageName: 'English 🇺🇸',
    aiHostTitle: 'AI PARTY MASTER 🎤',
    aiHostGreeting: 'Welcome! I am your AI Party Master 🎤',
    aiHostRoastBtn: 'AI Roast! 🔥',
    aiHostVoiceTestBtn: 'Voice Test 🔊',
    searchPlaceholder: 'Search game...',
    allCategories: 'All Games',
    popularBadge: 'Popular 🔥',
    newBadge: 'New ⚡',
    proBadge: 'PRO 👑',
    freeBadge: 'Free 🎁',
    roomJoinBtn: 'Join Room 🚪',
    roomCreateBtn: 'Create Room ➕'
  },
  es: {
    catalogTitle: 'Juegos de Fiesta 🍷',
    catalogSubtitle: '¡Juega gratis con amigos directamente en tu navegador!',
    playBtn: 'Empezar a Jugar 🚀',
    smartTVBtn: 'Pantalla Smart TV 📺',
    storyShareBtn: 'Compartir en Story 📸',
    proUnlockBtn: 'Desbloquear PRO ✨',
    rulesBtn: 'Reglas 📖',
    languageName: 'Español 🇪🇸',
    aiHostTitle: 'AI PARTY MASTER 🎤',
    aiHostGreeting: '¡Bienvenidos! Soy tu AI Party Master 🎤',
    aiHostRoastBtn: '¡AI Roast! 🔥',
    aiHostVoiceTestBtn: 'Prueba de Voz 🔊',
    searchPlaceholder: 'Buscar juego...',
    allCategories: 'Todos los Juegos',
    popularBadge: 'Popular 🔥',
    newBadge: 'Nuevo ⚡',
    proBadge: 'PRO 👑',
    freeBadge: 'Gratis 🎁',
    roomJoinBtn: 'Unirse a la Sala 🚪',
    roomCreateBtn: 'Crear Sala ➕'
  },
  de: {
    catalogTitle: 'Party Spiele Hub 🍷',
    catalogSubtitle: 'Spiele kostenlos mit Freunden direkt im Browser!',
    playBtn: 'Spiel Starten 🚀',
    smartTVBtn: 'Smart TV Host 📺',
    storyShareBtn: 'In Story Teilen 📸',
    proUnlockBtn: 'PRO Freischalten ✨',
    rulesBtn: 'Regeln 📖',
    languageName: 'Deutsch 🇩🇪',
    aiHostTitle: 'AI PARTY MASTER 🎤',
    aiHostGreeting: 'Willkommen! Ich bin euer AI Party Master 🎤',
    aiHostRoastBtn: 'AI Roast! 🔥',
    aiHostVoiceTestBtn: 'Stimmen-Test 🔊',
    searchPlaceholder: 'Spiel suchen...',
    allCategories: 'Alle Spiele',
    popularBadge: 'Beliebt 🔥',
    newBadge: 'Neu ⚡',
    proBadge: 'PRO 👑',
    freeBadge: 'Kostenlos 🎁',
    roomJoinBtn: 'Raum Beitreten 🚪',
    roomCreateBtn: 'Raum Erstellen ➕'
  }
};

interface I18nState {
  lang: SupportedLanguage;
  setLanguage: (lang: SupportedLanguage) => void;
  t: Translations;
}

export const useI18nStore = create<I18nState>((set) => ({
  lang: 'ka',
  setLanguage: (lang) => set({ lang, t: TRANSLATIONS[lang] }),
  t: TRANSLATIONS['ka']
}));

