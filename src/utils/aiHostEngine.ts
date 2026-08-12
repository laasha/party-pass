/**
 * AI Virtual Party Host ("AI Party Master") Voice & Commentary Engine.
 * Provides live Web Speech API Text-to-Speech announcements, proper Georgian voice synthesis, and party roasts.
 */

export interface AIHostCommentary {
  id: string;
  text: string;
  mood: 'ROAST' | 'HYPE' | 'RULES' | 'VICTORY';
}

const GEORGIAN_PARTY_ROASTS = [
  'ლაშა, ალიასში მესამედ წააგე — დროა 1 შოტი დალიო! 🍻',
  'ყურადღება! შენს მარჯვნივ მჯდომი მოთამაშე ძალიან საეჭვოდ იყურება... 🕵️',
  'სადღეგრძელო იყო თუ ლექცია? თამადის ტემპს აშკარად აკლია დინამიკა! 🍷',
  'ბომბი წიკწიკებს, ნუ ყოყმანობ — გადაეცი ტელეფონი! 💣',
  'ქამელეონმა თავი გაყიდა, დააკვირდით ვინ არ იღიმის! 🦎',
  'ვინც ბოლო ადგილი დაიკავა, შემდეგ რაუნდში შოთებს ასხამს! 🥂',
  'გიორგი, იმპოსტერობა არ არის შენი ძლიერი მხარე, თავი პირველივე წამს გაყიდე! 🕵️‍♂️',
  'ნუ ნერვიულობთ, წაგებაც თამაშის ნაწილია... განსაკუთრებით შენთვის! 🍷',
  'ტემპი ავწიოთ! სუფრაზე სიჩუმე კანონით ისჯება! 🎶',
  'ვინც ახლა ტელეფონში იყურება, ჯარიმას სვამს! 📱'
];

const GEORGIAN_HYPE_MESSAGES = [
  'წვეულება პიკს აღწევს! მოემზადეთ შემდეგი რაუნდისთვის! 🚀',
  'ეს იყო ნამდვილი ოსტატობა! ტაშს ნუ დაიშურებთ! 👏',
  'სუფრა გახურდა! დროა ახალი თამაში ჩავრთოთ! 🍷'
];

class AIHostEngine {
  private isMuted: boolean = false;

  public toggleMute(): boolean {
    this.isMuted = !this.isMuted;
    if (this.isMuted && typeof window !== 'undefined' && 'speechSynthesis' in window) {
      window.speechSynthesis.cancel();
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

  public speak(text: string, lang: string = 'ka'): void {
    if (this.isMuted) return;

    if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
      window.speechSynthesis.cancel(); // Stop any active speech

      // Clean emojis for speech synthesis clarity
      const cleanText = text.replace(/[\u{1F600}-\u{1F64F}\u{1F300}-\u{1F5FF}\u{1F680}-\u{1F6FF}\u{1F700}-\u{1F77F}\u{1F780}-\u{1F7FF}\u{1F800}-\u{1F8FF}\u{1F900}-\u{1F9FF}\u{1FA00}-\u{1FA6F}\u{1FA70}-\u{1FAFF}\u{2600}-\u{26FF}\u{2700}-\u{27BF}]/gu, '').trim();

      const utterance = new SpeechSynthesisUtterance(cleanText);
      utterance.rate = 0.95;
      utterance.pitch = 1.05;

      const voices = window.speechSynthesis.getVoices();
      
      if (lang === 'ka') {
        // Try finding Georgian voice or fallback to best natural voice
        const kaVoice = voices.find(v => v.lang.toLowerCase().includes('ka') || v.lang.toLowerCase().includes('ge'));
        if (kaVoice) {
          utterance.voice = kaVoice;
          utterance.lang = kaVoice.lang;
        } else {
          utterance.lang = 'ka-GE';
        }
      } else {
        const langVoice = voices.find(v => v.lang.toLowerCase().startsWith(lang));
        if (langVoice) {
          utterance.voice = langVoice;
          utterance.lang = langVoice.lang;
        }
      }

      window.speechSynthesis.speak(utterance);
    }
  }
}

export const aiHostEngine = new AIHostEngine();

