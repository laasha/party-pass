import { create } from 'zustand';
import { GameType } from '../types';

export type SupportedLanguage = 'ka' | 'en' | 'es' | 'de';

export interface GameTranslation {
  title: string;
  badge: string;
  players: string;
  description: string;
}

export interface Translations {
  catalogTitle: string;
  catalogSubtitle: string;
  heroBadge: string;
  heroPillOffline: string;
  heroPillPhone: string;
  heroPillSpicy: string;
  playBtn: string;
  playShortBtn: string;
  smartTVBtn: string;
  storyShareBtn: string;
  proUnlockBtn: string;
  rulesBtn: string;
  homeBtn: string;
  menuBtn: string;
  accountBtn: string;
  offlineReady: string;
  languageName: string;
  aiHostTitle: string;
  aiHostGreeting: string;
  aiHostRoastBtn: string;
  aiHostVoiceTestBtn: string;
  searchPlaceholder: string;
  allCategories: string;
  vibeAll: string;
  vibeSufra: string;
  vibeChill: string;
  vibeSpicy: string;
  partyRouletteBtn: string;
  penaltyRouletteBtn: string;
  featuredTitle: string;
  customWordsTitle: string;
  customWordsSubtitle: string;
  customWordsBtn: string;
  catMysteryTitle: string;
  catMysterySub: string;
  catSufraTitle: string;
  catSufraSub: string;
  catPartyTitle: string;
  catPartySub: string;
  popularBadge: string;
  newBadge: string;
  proBadge: string;
  freeBadge: string;
  roomJoinBtn: string;
  roomCreateBtn: string;
  ui: {
    howToPlayTitle: string;
    howToPlaySub: string;
    onePhoneTitle: string;
    onePhoneBadge: string;
    onePhoneDesc: string;
    multiPhoneTitle: string;
    multiPhoneBadge: string;
    multiPhoneDesc: string;
    proBannerText: string;
    proBannerBtn: string;
    resumeTitle: string;
    resumeQuestion: string;
    resumeBtn: string;
    playersTitle: string;
    readyBadge: string;
    minRequiredBadge: string;
    addPlayersSub: string;
    shuffleBtn: string;
    clearBtn: string;
    houseRulesBtn: string;
    passPhoneTitle: string;
    passPhoneReady: string;
    nextCard: string;
    startGame: string;
  };
  games: Record<GameType, GameTranslation>;
}

export const TRANSLATIONS: Record<SupportedLanguage, Translations> = {
  ka: {
    catalogTitle: 'SUFRA — სასუფრო & წვეულების თამაშები',
    catalogSubtitle: 'ითამაშეთ იმპოსტერი, ალიასი, ქამელეონი, სიმართლე თუ მოქმედება და ბომბი მეგობრებთან ერთად — მარტივად და მხიარულად!',
    heroBadge: 'SUFRA (სუფრა) — #1 წვეულების აპლიკაცია საქართველოში 🍷🥳',
    heroPillPhone: '1 ტელეფონი ჯგუფისთვის',
    heroPillOffline: '100% ოფლაინ რეჟიმი',
    heroPillSpicy: '18+ Spicy რეჟიმები',
    playBtn: 'თამაშის დაწყება',
    playShortBtn: 'თამაში',
    smartTVBtn: 'TV Host',
    storyShareBtn: 'Story-ის ბარათი 📸',
    proUnlockBtn: 'PRO პაკეტი ✨',
    rulesBtn: 'წესები',
    homeBtn: 'მთავარი',
    menuBtn: 'მენიუ',
    accountBtn: 'ექაუნთი',
    offlineReady: '📵 100% ოფლაინ მზადაა • 1 ტელეფონი',
    languageName: 'ქართული 🇬🇪',
    aiHostTitle: 'AI PARTY MASTER 🎤',
    aiHostGreeting: 'მოგესალმებით! მე ვარ თქვენი AI Party Master 🎤',
    aiHostRoastBtn: 'AI Roast! 🔥',
    aiHostVoiceTestBtn: 'ხმის ტესტი 🔊',
    searchPlaceholder: 'მოძებნე თამაში...',
    allCategories: 'ყველა თამაში',
    vibeAll: 'ყველა',
    vibeSufra: 'სუფრა 🍷',
    vibeChill: 'Chill ⚡',
    vibeSpicy: '18+ 🔥',
    partyRouletteBtn: 'წვეულების რულეტკა',
    penaltyRouletteBtn: 'ჯარიმების რულეტკა',
    featuredTitle: 'TOP-2 FEATURED (ყველაზე პოპულარული ჰიტები) 👑',
    customWordsTitle: 'გინდა შენი საკუთარი სიტყვებით თამაში? ✍️',
    customWordsSubtitle: 'შეიყვანე შენი სამეგობროს შიდა ხუმრობები ან სპეციალური სიტყვები.',
    customWordsBtn: 'ჩემი სიტყვები',
    catMysteryTitle: 'ლოგიკა, დეტექტივი & ეჭვი 🕵️‍♂️',
    catMysterySub: 'იპოვეთ შპიონი, გამოავლინეთ ფარული აგენტი ან გამოიცანით საიდუმლო სიტყვა',
    catSufraTitle: 'ქართული სუფრა & ტრადიციები 🍷',
    catSufraSub: 'სადღეგრძელოები, ყანწები, ჟესტები და ნამდვილი ქართული წვეულების განწყობა',
    catPartyTitle: 'სწრაფი რაუნდები & წვეულების დინამიკა ⚡',
    catPartySub: 'ბომბის ტიკტიკი, მხიარული კითხვები და დროის ამოწურვამდე სიტყვების ახსნა',
    popularBadge: 'პოპულარული 🔥',
    newBadge: 'ახალი ⚡',
    proBadge: 'PRO 👑',
    freeBadge: 'უფასო 🎁',
    roomJoinBtn: 'ოთახში შესვლა 🚪',
    roomCreateBtn: 'ოთახის შექმნა ➕',
    ui: {
      howToPlayTitle: 'როგორ გსურთ თამაში? 🎲',
      howToPlaySub: 'აირჩიეთ წვეულებისთვის მოსახერხებელი რეჟიმი:',
      onePhoneTitle: '📱 1 ტელეფონით (Pass the Phone)',
      onePhoneBadge: 'კლასიკური',
      onePhoneDesc: 'ტელეფონი გადადის ხელიდან ხელში. იდეალურია 2-6 კაციანი სუფრისთვის!',
      multiPhoneTitle: '📲 ყველა თავისი ტელეფონით (QR)',
      multiPhoneBadge: 'ონლაინ/QR',
      multiPhoneDesc: 'დაასკანერეთ QR კოდი. თითოეული მეგობარი თავის ეკრანს უყურებს!',
      proBannerText: 'გახსენი ყველა 18+ პაკეტი, AI თამადა, Smart TV Host და 0 რეკლამა! 🍷✨',
      proBannerBtn: 'გათიშე PRO-თი 💎',
      resumeTitle: 'შეწყვეტილი თამაში:',
      resumeQuestion: 'გსურთ გაგრძელება?',
      resumeBtn: 'გაგრძელება',
      playersTitle: 'მოთამაშეები',
      readyBadge: 'მზად ხართ! ✨',
      minRequiredBadge: 'საჭიროა მინიმუმ',
      addPlayersSub: 'დაამატეთ {min}-იდან 30-მდე მეგობარი ერთად სათამაშოდ',
      shuffleBtn: 'აურიე',
      clearBtn: 'გასუფთავება',
      houseRulesBtn: 'სახლის წესები (House Rules)',
      passPhoneTitle: 'გადაეცი ტელეფონი',
      passPhoneReady: 'მზად ვარ, მაჩვენე როლი 👁️',
      nextCard: 'შემდეგი ბარათი',
      startGame: 'თამაშის დაწყება'
    },
    games: {
      IMPOSTER: {
        title: 'იმპოსტერი',
        badge: '🔥 #1 ჰიტი',
        players: '3-12 მოთამაშე',
        description: 'ერთ-ერთმა თქვენგანმა არ იცის საიდუმლო ლოკაცია! დასვით კითხვები და იპოვეთ შპიონი.'
      },
      ALIAS: {
        title: 'ალიასი',
        badge: '⚡ სწრაფი ჰიტი',
        players: '2-12 მოთამაშე',
        description: 'აუხსენით სიტყვები გუნდს იგივე ძირის გამოყენების გარეშე დროის ამოწურვამდე!'
      },
      CHAMELEON: {
        title: 'ქამელეონი',
        badge: 'ლოგიკა & ეჭვი 🦎',
        players: '3-12 მოთამაშე',
        description: '16 სიტყვიდან ქამელეონმა არ იცის კონკრეტული სიტყვა! დაასახელეთ მინიშნებები.'
      },
      SECRET_MISSION: {
        title: 'საიდუმლო მისია',
        badge: 'ფარული აგენტი 🕵️',
        players: '2-12 მოთამაშე',
        description: 'იღებთ ფარულ დავალებას მთელი საღამოსთვის! შეასრულეთ შეუმჩნევლად.'
      },
      TOAST_MASTER: {
        title: 'სუფრის თამადა 👑',
        badge: 'ქართული სუფრა 🍷',
        players: '2-30 მოთამაშე',
        description: 'აიღეთ ყანწი/ჭიქა და თქვით საუკეთესო სადღეგრძელო მოცემულ თემაზე 45 წამში!'
      },
      CHARADES: {
        title: 'პანტომიმა / ჟესტები',
        badge: 'ჟესტების რეჟიმი 🎭',
        players: '2-30 მოთამაშე',
        description: 'აჩვენეთ სიტყვები მხოლოდ მოძრაობით და მიმიკებით — ხმის ამოღება აკრძალულია!'
      },
      BOMB: {
        title: 'ბომბი',
        badge: 'ადრენალინი 💣',
        players: '2-15 მოთამაშე',
        description: 'დაასახელე სიტყვა და გადაეცი ტელეფონი სანამ ბომბი აფეთქდება!'
      },
      TRUTH_OR_DARE: {
        title: 'სიმართლე თუ მოქმედება',
        badge: 'კლასიკა 🌶️',
        players: '2-20 მოთამაშე',
        description: 'დაატრიალეთ ბოთლი და აირჩიეთ სიმართლე ან გაბედული მოქმედება.'
      },
      NEVER_HAVE_I_EVER: {
        title: 'მე არასოდეს...',
        badge: '18+ / აღიარება 🍷',
        players: '2-20 მოთამაშე',
        description: 'ვისაც გაუკეთებია — სვამს ან ითვლის ქულას! საუკეთესო საიდუმლოებები.'
      },
      MOST_LIKELY_TO: {
        title: 'ყველაზე მეტად ვინ...?',
        badge: 'ხმის მიცემა 👉',
        players: '3-20 მოთამაშე',
        description: '3-2-1-ზე ყველა მიუთითებს ერთ ადამიანზე ან აძლევს ხმას!'
      }
    }
  },
  en: {
    catalogTitle: 'SUFRA — Party & Feast Games',
    catalogSubtitle: 'Play Imposter, Alias, Chameleon, Truth or Dare, and Pass the Bomb with friends — effortless and hilarious!',
    heroBadge: 'SUFRA — #1 Party Games App 🍷🥳',
    heroPillPhone: '1 Phone for the Group',
    heroPillOffline: '100% Offline Ready',
    heroPillSpicy: '18+ Spicy Modes',
    playBtn: 'Start Playing',
    playShortBtn: 'Play',
    smartTVBtn: 'TV Host',
    storyShareBtn: 'Story Card 📸',
    proUnlockBtn: 'Unlock PRO ✨',
    rulesBtn: 'Rules',
    homeBtn: 'Home',
    menuBtn: 'Menu',
    accountBtn: 'Account',
    offlineReady: '📵 100% Offline Ready • Pass & Play',
    languageName: 'English 🇺🇸',
    aiHostTitle: 'AI PARTY MASTER 🎤',
    aiHostGreeting: 'Welcome! I am your AI Party Master 🎤',
    aiHostRoastBtn: 'AI Roast! 🔥',
    aiHostVoiceTestBtn: 'Voice Test 🔊',
    searchPlaceholder: 'Search game...',
    allCategories: 'All Games',
    vibeAll: 'All',
    vibeSufra: 'Feast 🍷',
    vibeChill: 'Chill ⚡',
    vibeSpicy: '18+ 🔥',
    partyRouletteBtn: 'Party Roulette',
    penaltyRouletteBtn: 'Penalty Wheel',
    featuredTitle: 'TOP-2 FEATURED (Most Popular Hits) 👑',
    customWordsTitle: 'Want to play with your own custom words? ✍️',
    customWordsSubtitle: 'Add inside jokes or custom word packs for your friend group.',
    customWordsBtn: 'My Words',
    catMysteryTitle: 'Logic, Detective & Suspicion 🕵️‍♂️',
    catMysterySub: 'Find the spy, catch the undercover agent, or deduce the secret word',
    catSufraTitle: 'Feast & Traditions 🍷',
    catSufraSub: 'Toasts, horns, charades, and authentic table party vibes',
    catPartyTitle: 'Fast Rounds & Party Dynamics ⚡',
    catPartySub: 'Ticking bombs, spicy questions, and rapid word guessing',
    popularBadge: 'Popular 🔥',
    newBadge: 'New ⚡',
    proBadge: 'PRO 👑',
    freeBadge: 'Free 🎁',
    roomJoinBtn: 'Join Room 🚪',
    roomCreateBtn: 'Create Room ➕',
    ui: {
      howToPlayTitle: 'How do you want to play? 🎲',
      howToPlaySub: 'Choose the best mode for your party:',
      onePhoneTitle: '📱 1 Phone (Pass the Phone)',
      onePhoneBadge: 'Classic',
      onePhoneDesc: 'Pass one phone around the table. Ideal for 2–6 players!',
      multiPhoneTitle: '📲 Everyone on Own Phone (QR)',
      multiPhoneBadge: 'Online/QR',
      multiPhoneDesc: 'Scan the QR code. Each friend plays from their own screen!',
      proBannerText: 'Unlock all 18+ packs, AI Host, Smart TV Mode & 0 Ads! 🍷✨',
      proBannerBtn: 'Go PRO 💎',
      resumeTitle: 'Paused game:',
      resumeQuestion: 'Resume?',
      resumeBtn: 'Resume',
      playersTitle: 'Players',
      readyBadge: 'Ready! ✨',
      minRequiredBadge: 'Need at least',
      addPlayersSub: 'Add {min} to 30 friends to play together',
      shuffleBtn: 'Shuffle',
      clearBtn: 'Clear',
      houseRulesBtn: 'House Rules',
      passPhoneTitle: 'Pass the phone to',
      passPhoneReady: 'I am ready, show role 👁️',
      nextCard: 'Next Card',
      startGame: 'Start Game'
    },
    games: {
      IMPOSTER: {
        title: 'Imposter',
        badge: '🔥 #1 Hit',
        players: '3-12 Players',
        description: 'One of you does not know the secret location! Ask questions and expose the spy.'
      },
      ALIAS: {
        title: 'Alias',
        badge: '⚡ Fast Hit',
        players: '2-12 Players',
        description: 'Explain words to your team without using the root word before time runs out!'
      },
      CHAMELEON: {
        title: 'Chameleon',
        badge: 'Logic & Bluff 🦎',
        players: '3-12 Players',
        description: 'Out of 16 words, the Chameleon does not know the secret one! Give clever 1-word clues.'
      },
      SECRET_MISSION: {
        title: 'Secret Mission',
        badge: 'Secret Agent 🕵️',
        players: '2-12 Players',
        description: 'Receive a covert mission for the whole night! Complete it without getting caught.'
      },
      TOAST_MASTER: {
        title: 'Toast Master 👑',
        badge: 'Feast Culture 🍷',
        players: '2-30 Players',
        description: 'Raise your glass and deliver the best toast on the given theme in 45 seconds!'
      },
      CHARADES: {
        title: 'Charades',
        badge: 'Act It Out 🎭',
        players: '2-30 Players',
        description: 'Act out words using only gestures and expressions — no talking allowed!'
      },
      BOMB: {
        title: 'Pass The Bomb',
        badge: 'Adrenaline 💣',
        players: '2-15 Players',
        description: 'Name a word matching the category and pass the phone before the bomb explodes!'
      },
      TRUTH_OR_DARE: {
        title: 'Truth or Dare',
        badge: 'Classic 🌶️',
        players: '2-20 Players',
        description: 'Spin the bottle and choose an honest truth or a daring challenge.'
      },
      NEVER_HAVE_I_EVER: {
        title: 'Never Have I Ever',
        badge: '18+ / Confessions 🍷',
        players: '2-20 Players',
        description: 'Whoever has done it drinks or scores! Uncover the best party secrets.'
      },
      MOST_LIKELY_TO: {
        title: 'Most Likely To...',
        badge: 'Group Vote 👉',
        players: '3-20 Players',
        description: 'On 3-2-1 everyone points or votes on who fits the prompt best!'
      }
    }
  },
  es: {
    catalogTitle: 'SUFRA — Juegos de Fiesta y Mesa',
    catalogSubtitle: '¡Juega Impostor, Alias, Camaleón, Verdad o Reto y La Bomba con amigos de forma rápida y divertida!',
    heroBadge: 'SUFRA — App #1 de Juegos de Fiesta 🍷🥳',
    heroPillPhone: '1 Teléfono para el Grupo',
    heroPillOffline: '100% Modo Offline',
    heroPillSpicy: 'Modos 18+ Picantes',
    playBtn: 'Empezar a Jugar',
    playShortBtn: 'Jugar',
    smartTVBtn: 'TV Host',
    storyShareBtn: 'Tarjeta Story 📸',
    proUnlockBtn: 'Desbloquear PRO ✨',
    rulesBtn: 'Reglas',
    homeBtn: 'Inicio',
    menuBtn: 'Menú',
    accountBtn: 'Cuenta',
    offlineReady: '📵 100% Offline • 1 Teléfono',
    languageName: 'Español 🇪🇸',
    aiHostTitle: 'AI PARTY MASTER 🎤',
    aiHostGreeting: '¡Bienvenidos! Soy tu AI Party Master 🎤',
    aiHostRoastBtn: '¡AI Roast! 🔥',
    aiHostVoiceTestBtn: 'Prueba de Voz 🔊',
    searchPlaceholder: 'Buscar juego...',
    allCategories: 'Todos los Juegos',
    vibeAll: 'Todos',
    vibeSufra: 'Mesa 🍷',
    vibeChill: 'Chill ⚡',
    vibeSpicy: '18+ 🔥',
    partyRouletteBtn: 'Ruleta de Fiesta',
    penaltyRouletteBtn: 'Ruleta de Castigos',
    featuredTitle: 'TOP-2 DESTACADOS (Los Más Populares) 👑',
    customWordsTitle: '¿Quieres jugar con tus propias palabras? ✍️',
    customWordsSubtitle: 'Añade bromas internas o paquetes personalizados para tu grupo.',
    customWordsBtn: 'Mis Palabras',
    catMysteryTitle: 'Lógica, Detective y Sospecha 🕵️‍♂️',
    catMysterySub: 'Encuentra al espía, descubre al agente secreto o deduce la palabra oculta',
    catSufraTitle: 'Mesa y Tradiciones 🍷',
    catSufraSub: 'Brindis, mímica y el mejor ambiente de celebración',
    catPartyTitle: 'Rondas Rápidas y Dinámica ⚡',
    catPartySub: 'Bomba de tiempo, preguntas picantes y agilidad mental',
    popularBadge: 'Popular 🔥',
    newBadge: 'Nuevo ⚡',
    proBadge: 'PRO 👑',
    freeBadge: 'Gratis 🎁',
    roomJoinBtn: 'Unirse a Sala 🚪',
    roomCreateBtn: 'Crear Sala ➕',
    ui: {
      howToPlayTitle: '¿Cómo quieren jugar? 🎲',
      howToPlaySub: 'Elige el mejor modo para tu fiesta:',
      onePhoneTitle: '📱 1 Teléfono (Pass the Phone)',
      onePhoneBadge: 'Clásico',
      onePhoneDesc: 'Pasa un teléfono por la mesa. ¡Ideal para 2–6 jugadores!',
      multiPhoneTitle: '📲 Cada uno en su teléfono (QR)',
      multiPhoneBadge: 'Online/QR',
      multiPhoneDesc: 'Escanea el código QR. ¡Cada amigo juega desde su pantalla!',
      proBannerText: '¡Desbloquea todos los packs 18+, AI Host, TV Mode y 0 Anuncios! 🍷✨',
      proBannerBtn: 'Activar PRO 💎',
      resumeTitle: 'Juego pausado:',
      resumeQuestion: '¿Continuar?',
      resumeBtn: 'Continuar',
      playersTitle: 'Jugadores',
      readyBadge: '¡Listos! ✨',
      minRequiredBadge: 'Mínimo',
      addPlayersSub: 'Añade de {min} a 30 amigos para jugar',
      shuffleBtn: 'Mezclar',
      clearBtn: 'Limpiar',
      houseRulesBtn: 'Reglas de la Casa',
      passPhoneTitle: 'Pasa el teléfono a',
      passPhoneReady: 'Listo, ver mi rol 👁️',
      nextCard: 'Siguiente Tarjeta',
      startGame: 'Empezar Juego'
    },
    games: {
      IMPOSTER: {
        title: 'Impostor',
        badge: '🔥 #1 Éxito',
        players: '3-12 Jugadores',
        description: '¡Uno de ustedes no conoce la ubicación secreta! Haz preguntas y descubre al espía.'
      },
      ALIAS: {
        title: 'Alias',
        badge: '⚡ Éxito Rápido',
        players: '2-12 Jugadores',
        description: '¡Explica palabras a tu equipo sin usar la misma raíz antes de que acabe el tiempo!'
      },
      CHAMELEON: {
        title: 'Camaleón',
        badge: 'Lógica y Farol 🦎',
        players: '3-12 Jugadores',
        description: 'De 16 palabras, ¡el Camaleón no sabe cuál es la secreta! Da pistas ingeniosas.'
      },
      SECRET_MISSION: {
        title: 'Misión Secreta',
        badge: 'Agente Oculto 🕵️',
        players: '2-12 Jugadores',
        description: '¡Recibe una misión secreta para toda la noche y cúmplela sin ser descubierto!'
      },
      TOAST_MASTER: {
        title: 'Maestro de Brindis 👑',
        badge: 'Cultura de Mesa 🍷',
        players: '2-30 Jugadores',
        description: '¡Levanta tu copa y da el mejor brindis sobre el tema en 45 segundos!'
      },
      CHARADES: {
        title: 'Mímica / Charadas',
        badge: 'Modo Gestos 🎭',
        players: '2-30 Jugadores',
        description: '¡Actúa las palabras solo con gestos y expresiones — prohibido hablar!'
      },
      BOMB: {
        title: 'La Bomba',
        badge: 'Adrenalina 💣',
        players: '2-15 Jugadores',
        description: '¡Di una palabra y pasa el teléfono antes de que explote la bomba!'
      },
      TRUTH_OR_DARE: {
        title: 'Verdad o Reto',
        badge: 'Clásico 🌶️',
        players: '2-20 Jugadores',
        description: 'Gira la botella y elige entre una verdad honesta o un reto atrevido.'
      },
      NEVER_HAVE_I_EVER: {
        title: 'Yo Nunca...',
        badge: '18+ / Confesiones 🍷',
        players: '2-20 Jugadores',
        description: '¡Quien lo haya hecho bebe o suma puntos! Descubre los mejores secretos.'
      },
      MOST_LIKELY_TO: {
        title: '¿Quién es más probable...?',
        badge: 'Votación 👉',
        players: '3-20 Jugadores',
        description: '¡A la de 3-2-1 todos señalan o votan por quien encaja mejor!'
      }
    }
  },
  de: {
    catalogTitle: 'SUFRA — Party- & Tafelspiele',
    catalogSubtitle: 'Spiele Imposter, Alias, Chamäleon, Wahrheit oder Pflicht und Bombe mit Freunden — einfach und lustig!',
    heroBadge: 'SUFRA — #1 Party-Spiele App 🍷🥳',
    heroPillPhone: '1 Handy für die Gruppe',
    heroPillOffline: '100% Offline-Modus',
    heroPillSpicy: '18+ Spicy Modi',
    playBtn: 'Spiel Starten',
    playShortBtn: 'Spielen',
    smartTVBtn: 'TV Host',
    storyShareBtn: 'Story-Karte 📸',
    proUnlockBtn: 'PRO Freischalten ✨',
    rulesBtn: 'Regeln',
    homeBtn: 'Start',
    menuBtn: 'Menü',
    accountBtn: 'Konto',
    offlineReady: '📵 100% Offline Bereit • 1 Handy',
    languageName: 'Deutsch 🇩🇪',
    aiHostTitle: 'AI PARTY MASTER 🎤',
    aiHostGreeting: 'Willkommen! Ich bin euer AI Party Master 🎤',
    aiHostRoastBtn: 'AI Roast! 🔥',
    aiHostVoiceTestBtn: 'Stimmen-Test 🔊',
    searchPlaceholder: 'Spiel suchen...',
    allCategories: 'Alle Spiele',
    vibeAll: 'Alle',
    vibeSufra: 'Tafel 🍷',
    vibeChill: 'Chill ⚡',
    vibeSpicy: '18+ 🔥',
    partyRouletteBtn: 'Party-Roulette',
    penaltyRouletteBtn: 'Strafen-Rad',
    featuredTitle: 'TOP-2 HIGHLIGHTS (Beliebteste Hits) 👑',
    customWordsTitle: 'Mit eigenen Wörtern spielen? ✍️',
    customWordsSubtitle: 'Füge Insider-Witze oder eigene Wortpakete für deine Freunde hinzu.',
    customWordsBtn: 'Meine Wörter',
    catMysteryTitle: 'Logik, Detektiv & Verdacht 🕵️‍♂️',
    catMysterySub: 'Finde den Spion, entlarve den Agenten oder errate das geheime Wort',
    catSufraTitle: 'Tafel & Traditionen 🍷',
    catSufraSub: 'Trinksprüche, Pantomime und echte Party-Stimmung',
    catPartyTitle: 'Schnelle Runden & Party-Dynamik ⚡',
    catPartySub: 'Tickende Bombe, gewagte Fragen und schnelles Erklären',
    popularBadge: 'Beliebt 🔥',
    newBadge: 'Neu ⚡',
    proBadge: 'PRO 👑',
    freeBadge: 'Kostenlos 🎁',
    roomJoinBtn: 'Raum Beitreten 🚪',
    roomCreateBtn: 'Raum Erstellen ➕',
    ui: {
      howToPlayTitle: 'Wie wollt ihr spielen? 🎲',
      howToPlaySub: 'Wählt den passenden Modus für eure Runde:',
      onePhoneTitle: '📱 1 Handy (Pass the Phone)',
      onePhoneBadge: 'Klassik',
      onePhoneDesc: 'Reicht ein Handy herum. Ideal für 2–6 Spieler!',
      multiPhoneTitle: '📲 Jeder am eigenen Handy (QR)',
      multiPhoneBadge: 'Online/QR',
      multiPhoneDesc: 'QR-Code scannen. Jeder spielt auf dem eigenen Bildschirm!',
      proBannerText: 'Alle 18+ Packs, AI Host, TV-Modus & 0 Werbung freischalten! 🍷✨',
      proBannerBtn: 'PRO holen 💎',
      resumeTitle: 'Pausiertes Spiel:',
      resumeQuestion: 'Fortsetzen?',
      resumeBtn: 'Fortsetzen',
      playersTitle: 'Spieler',
      readyBadge: 'Bereit! ✨',
      minRequiredBadge: 'Mindestens',
      addPlayersSub: 'Fügt {min} bis 30 Freunde hinzu',
      shuffleBtn: 'Mischen',
      clearBtn: 'Leeren',
      houseRulesBtn: 'Hausregeln',
      passPhoneTitle: 'Handy weitergeben an',
      passPhoneReady: 'Bereit, Rolle zeigen 👁️',
      nextCard: 'Nächste Karte',
      startGame: 'Spiel starten'
    },
    games: {
      IMPOSTER: {
        title: 'Imposter',
        badge: '🔥 #1 Hit',
        players: '3-12 Spieler',
        description: 'Einer von euch kennt den geheimen Ort nicht! Stellt Fragen und entlarvt den Spion.'
      },
      ALIAS: {
        title: 'Alias',
        badge: '⚡ Schneller Hit',
        players: '2-12 Spieler',
        description: 'Erkläre deinem Team Wörter ohne den Wortstamm, bevor die Zeit abläuft!'
      },
      CHAMELEON: {
        title: 'Chamäleon',
        badge: 'Logik & Bluff 🦎',
        players: '3-12 Spieler',
        description: 'Von 16 Wörtern kennt das Chamäleon das geheime Wort nicht! Gebt clevere Hinweise.'
      },
      SECRET_MISSION: {
        title: 'Geheime Mission',
        badge: 'Geheimagent 🕵️',
        players: '2-12 Spieler',
        description: 'Erhalte eine geheime Mission für den ganzen Abend und erfülle sie unbemerkt!'
      },
      TOAST_MASTER: {
        title: 'Toastmaster 👑',
        badge: 'Tafelkultur 🍷',
        players: '2-30 Spieler',
        description: 'Hebt das Glas und haltet in 45 Sekunden den besten Trinkspruch zum Thema!'
      },
      CHARADES: {
        title: 'Pantomime',
        badge: 'Gesten-Modus 🎭',
        players: '2-30 Spieler',
        description: 'Stelle Begriffe nur mit Gestik und Mimik dar — sprechen verboten!'
      },
      BOMB: {
        title: 'Zeitbombe',
        badge: 'Adrenalin 💣',
        players: '2-15 Spieler',
        description: 'Nenne ein passendes Wort und gib das Handy weiter, bevor die Bombe explodiert!'
      },
      TRUTH_OR_DARE: {
        title: 'Wahrheit oder Pflicht',
        badge: 'Klassiker 🌶️',
        players: '2-20 Spieler',
        description: 'Dreht die Flasche und wählt eine ehrliche Wahrheit oder eine mutige Aufgabe.'
      },
      NEVER_HAVE_I_EVER: {
        title: 'Ich hab noch nie...',
        badge: '18+ / Geständnisse 🍷',
        players: '2-20 Spieler',
        description: 'Wer es getan hat, trinkt oder punktet! Entdeckt die besten Geheimnisse.'
      },
      MOST_LIKELY_TO: {
        title: 'Wer würde am ehesten...?',
        badge: 'Abstimmung 👉',
        players: '3-20 Spieler',
        description: 'Bei 3-2-1 zeigen alle auf die Person oder stimmen ab!'
      }
    }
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
