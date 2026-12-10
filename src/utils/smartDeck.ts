// Smart Deck & Adaptive Content Engine for SUFRA
// Prevents predictable ordering across reloads, remembers seen cards in localStorage,
// adapts to group preferences, and injects live player names into prompts.

const SEEN_PREFIX = 'sufra_seen_v1_';
const PREF_PREFIX = 'sufra_pref_v1_';

export function shuffleFisherYates<T>(items: readonly T[]): T[] {
  const copy = [...items];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

function readJsonArray(key: string): string[] {
  if (typeof window === 'undefined') return [];
  try {
    const raw = localStorage.getItem(key);
    const parsed = raw ? JSON.parse(raw) : [];
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

function writeJson(key: string, value: unknown): void {
  if (typeof window === 'undefined') return;
  try {
    localStorage.setItem(key, JSON.stringify(value));
  } catch {
    // Ignore storage quota errors
  }
}

export function markDeckItemSeen(gameKey: string, id: string): void {
  const key = `${SEEN_PREFIX}${gameKey}`;
  const seen = readJsonArray(key);
  if (!seen.includes(id)) {
    seen.push(id);
    writeJson(key, seen);
  }
}

export function recordCategorySignal(gameKey: string, category: string, delta: number): void {
  if (typeof window === 'undefined' || !category) return;
  const key = `${PREF_PREFIX}${gameKey}`;
  try {
    const raw = localStorage.getItem(key);
    const prefs: Record<string, number> = raw ? JSON.parse(raw) : {};
    prefs[category] = (prefs[category] || 0) + delta;
    localStorage.setItem(key, JSON.stringify(prefs));
  } catch {
    // Ignore
  }
}

function getTopPreferredCategories(gameKey: string): string[] {
  if (typeof window === 'undefined') return [];
  try {
    const raw = localStorage.getItem(`${PREF_PREFIX}${gameKey}`);
    if (!raw) return [];
    const prefs: Record<string, number> = JSON.parse(raw);
    return Object.entries(prefs)
      .filter(([, score]) => score > 0)
      .sort((a, b) => b[1] - a[1])
      .map(([cat]) => cat);
  } catch {
    return [];
  }
}

/**
 * Builds an unpredictable, reload-resistant deck:
 * 1. Unseen items come first (shuffled with Fisher-Yates).
 * 2. Group-preferred categories get a soft boost among unseen items.
 * 3. Once all items are seen, history resets automatically so it never goes stale.
 */
export function buildSmartDeck<T>(
  gameKey: string,
  items: readonly T[],
  getId: (item: T) => string,
  getCategory?: (item: T) => string
): T[] {
  if (items.length === 0) return [];
  const seenSet = new Set(readJsonArray(`${SEEN_PREFIX}${gameKey}`));
  let unseen = items.filter((item) => !seenSet.has(getId(item)));
  let seen = items.filter((item) => seenSet.has(getId(item)));

  // If all items were played in previous sessions, reset seen memory cleanly
  if (unseen.length === 0) {
    writeJson(`${SEEN_PREFIX}${gameKey}`, []);
    unseen = [...items];
    seen = [];
  }

  let shuffledUnseen = shuffleFisherYates(unseen);

  if (getCategory) {
    const preferred = getTopPreferredCategories(gameKey);
    if (preferred.length > 0) {
      const topCat = preferred[0];
      const boosted = shuffledUnseen.filter((i) => getCategory(i) === topCat);
      const rest = shuffledUnseen.filter((i) => getCategory(i) !== topCat);
      // Interleave boosted items (70% chance earlier) while keeping randomness
      shuffledUnseen = [...boosted.slice(0, 3), ...shuffleFisherYates([...boosted.slice(3), ...rest])];
    }
  }

  return [...shuffledUnseen, ...shuffleFisherYates(seen)];
}

/**
 * Dynamically injects real table player names into prompt templates.
 * Supports `{player}`, `{player2}`, `{active}` placeholders.
 */
export function personalizePrompt(
  text: string,
  players: readonly { name: string }[],
  activePlayerName?: string
): string {
  if (!text) return text;
  const pool = players.map((p) => p.name).filter(Boolean);
  if (pool.length === 0) {
    return text
      .replace(/\{active\}/g, 'მოთამაშე')
      .replace(/\{player\}/g, 'მეგობარს')
      .replace(/\{player2\}/g, 'მეორე მეგობარს');
  }

  const active = activePlayerName || pool[0];
  const others = pool.filter((n) => n !== active);
  const pick1 = others.length > 0 ? others[Math.floor(Math.random() * others.length)] : pool[0];
  const remaining = others.filter((n) => n !== pick1);
  const pick2 = remaining.length > 0 ? remaining[Math.floor(Math.random() * remaining.length)] : pick1;

  return text
    .replace(/\{active\}/g, active)
    .replace(/\{player\}/g, pick1)
    .replace(/\{player2\}/g, pick2);
}
