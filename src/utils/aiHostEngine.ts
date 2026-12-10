/**
 * AI Virtual Party Host ("AI Party Master") Voice & Commentary Engine.
 * Uses natural/neural browser voices when available (with optional ElevenLabs support)
 * and falls back to a warm acoustic chime instead of a robotic non-Georgian voice.
 */

export interface AIHostCommentary {
  id: string;
  text: string;
  mood: 'ROAST' | 'HYPE' | 'RULES' | 'VICTORY';
}

const GEORGIAN_PARTY_ROASTS = [
  'ლაშა, ალიასში მესამედ წააგე, დროა ერთი შოტი დალიო! 🍻',
  'ყურადღება! შენს მარჯვნივ მჯდომი ძალიან საეჭვოდ იყურება... 🕵️',
  'სადღეგრძელო იყო თუ ლექცია? თამადის ტემპს აშკარად აკლია დინამიკა! 🍷',
  'ბომბი წიკწიკებს, ნუ ყოყმანობ, გადაეცი ტელეფონი! 💣',
  'ქამელეონმა თავი გაყიდა, დააკვირდით ვინ არ იღიმის! 🦎',
  'ვინც ბოლო ადგილზეა, შემდეგ რაუნდში ჭიქებს ასხამს! 🥂',
  'გიორგი, იმპოსტერობა აშკარად არ არის შენი საქმე, პირველივე წამზე გაიყიდე! 🕵️‍♂️',
  'ნუ ნერვიულობ, წაგებაც თამაშის ნაწილია, განსაკუთრებით შენთვის! 🍷',
  'ტემპი ავწიოთ! სუფრაზე სიჩუმე არ მოსულა! 🎶',
  'ვინც ახლა ტელეფონს ჩაშტერებია, ჯარიმას სვამს! 📱'
];

const GEORGIAN_HYPE_MESSAGES = [
  'წვეულება პიკს აღწევს! მოემზადეთ შემდეგი რაუნდისთვის! 🚀',
  'ეს იყო ნამდვილი ოსტატობა! ტაშს ნუ დაიშურებთ! 👏',
  'სუფრა გახურდა! დროა ახალი თამაში ჩავრთოთ! 🍷'
];

function stripEmojis(text: string): string {
  return text
    .replace(
      /[\u{1F600}-\u{1F64F}\u{1F300}-\u{1F5FF}\u{1F680}-\u{1F6FF}\u{1F700}-\u{1F77F}\u{1F780}-\u{1F7FF}\u{1F800}-\u{1F8FF}\u{1F900}-\u{1F9FF}\u{1FA00}-\u{1FA6F}\u{1FA70}-\u{1FAFF}\u{2600}-\u{26FF}\u{2700}-\u{27BF}]/gu,
      ''
    )
    .trim();
}

function playWarmHostChime(): void {
  if (typeof window === 'undefined') return;
  try {
    const AudioCtx = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
    if (!AudioCtx) return;
    const ctx = new AudioCtx();
    const now = ctx.currentTime;
    const notes = [440, 554.37, 659.25];
    notes.forEach((freq, idx) => {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(freq, now + idx * 0.07);
      gain.gain.setValueAtTime(0.08, now + idx * 0.07);
      gain.gain.exponentialRampToValueAtTime(0.001, now + idx * 0.07 + 0.25);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(now + idx * 0.07);
      osc.stop(now + idx * 0.07 + 0.25);
    });
  } catch {
    // Ignore audio context restrictions
  }
}

function scoreVoiceQuality(v: SpeechSynthesisVoice): number {
  const name = v.name.toLowerCase();
  let score = 0;
  if (name.includes('natural') || name.includes('neural')) score += 50;
  if (name.includes('google')) score += 40;
  if (name.includes('online')) score += 30;
  if (!v.localService) score += 20;
  if (name.includes('espeak') || name.includes('robot')) score -= 100;
  return score;
}

function pickBestVoice(voices: SpeechSynthesisVoice[], lang: string): SpeechSynthesisVoice | null {
  const target = lang.toLowerCase();
  const matching = voices.filter((v) => {
    const vl = v.lang.toLowerCase();
    if (target === 'ka') return vl.startsWith('ka') || vl.includes('ka-ge') || vl.includes('georgian');
    return vl.startsWith(target);
  });

  if (matching.length === 0) return null;
  return [...matching].sort((a, b) => scoreVoiceQuality(b) - scoreVoiceQuality(a))[0];
}

class AIHostEngine {
  private isMuted: boolean = false;
  private cachedVoices: SpeechSynthesisVoice[] = [];
  private activeAudio: HTMLAudioElement | null = null;

  constructor() {
    if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
      const loadVoices = () => {
        this.cachedVoices = window.speechSynthesis.getVoices();
      };
      loadVoices();
      window.speechSynthesis.addEventListener?.('voiceschanged', loadVoices);
    }
  }

  public toggleMute(): boolean {
    this.isMuted = !this.isMuted;
    if (this.isMuted) {
      if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
        window.speechSynthesis.cancel();
      }
      if (this.activeAudio) {
        this.activeAudio.pause();
        this.activeAudio = null;
      }
    }
    return this.isMuted;
  }

  public getMuteState(): boolean {
    return this.isMuted;
  }

  public getRandomRoast(): string {
    const randomIndex = Math.floor(Math.random() * GEORGIAN_PARTY_ROASTS.length);
    return GEORGIAN_PARTY_ROASTS[randomIndex];
  }

  public getRandomHype(): string {
    const randomIndex = Math.floor(Math.random() * GEORGIAN_HYPE_MESSAGES.length);
    return GEORGIAN_HYPE_MESSAGES[randomIndex];
  }

  public async speak(text: string, lang: string = 'ka'): Promise<void> {
    if (this.isMuted || typeof window === 'undefined') return;
    const cleanText = stripEmojis(text);
    if (!cleanText) return;

    // 1. Optional ElevenLabs Neural TTS if configured
    const elevenKey = import.meta.env.VITE_ELEVENLABS_API_KEY as string | undefined;
    if (elevenKey) {
      try {
        const voiceId = (import.meta.env.VITE_ELEVENLABS_VOICE_ID as string) || 'EXAVITQu4vr4xnSDxMaL';
        const res = await fetch(`https://api.elevenlabs.io/v1/text-to-speech/${voiceId}`, {
          method: 'POST',
          headers: {
            'xi-api-key': elevenKey,
            'Content-Type': 'application/json'
          },
          body: JSON.stringify({
            text: cleanText,
            model_id: 'eleven_multilingual_v2',
            voice_settings: { stability: 0.45, similarity_boost: 0.75 }
          })
        });
        if (res.ok) {
          const blob = await res.blob();
          const url = URL.createObjectURL(blob);
          if (this.activeAudio) this.activeAudio.pause();
          const audio = new Audio(url);
          this.activeAudio = audio;
          await audio.play();
          return;
        }
      } catch {
        // Fall through to browser neural voices / chime
      }
    }

    // 2. Browser Neural / Natural Voice (only speak if a real matching voice exists)
    if ('speechSynthesis' in window) {
      window.speechSynthesis.cancel();
      const voices = this.cachedVoices.length > 0 ? this.cachedVoices : window.speechSynthesis.getVoices();
      const bestVoice = pickBestVoice(voices, lang);

      // If no Georgian voice is installed on the device, play a warm chime instead of a robotic fallback
      if (!bestVoice) {
        playWarmHostChime();
        return;
      }

      const utterance = new SpeechSynthesisUtterance(cleanText);
      utterance.voice = bestVoice;
      utterance.lang = bestVoice.lang;
      utterance.rate = 1.0;
      utterance.pitch = 1.0;
      window.speechSynthesis.speak(utterance);
    } else {
      playWarmHostChime();
    }
  }
}

export const aiHostEngine = new AIHostEngine();
