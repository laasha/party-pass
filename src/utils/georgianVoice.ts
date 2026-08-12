/**
 * Web Speech Synthesis utility for Georgian Voice Alerts & Truth/Dare Prompt Reading
 */

export const speakGeorgianText = (text: string) => {
  if (!('speechSynthesis' in window)) return;

  try {
    window.speechSynthesis.cancel(); // Stop active speech

    const utterance = new SpeechSynthesisUtterance(text);
    utterance.lang = 'ka-GE'; // Georgian locale
    utterance.rate = 0.95; // Natural speed
    utterance.pitch = 1.0;

    // Try finding Georgian voice, fallback to default
    const voices = window.speechSynthesis.getVoices();
    const kaVoice = voices.find(v => v.lang.includes('ka') || v.lang.includes('GE'));
    if (kaVoice) {
      utterance.voice = kaVoice;
    }

    window.speechSynthesis.speak(utterance);
  } catch (e) {
    console.warn('Speech synthesis fail', e);
  }
};

export const playGeorgianAudioAlert = (type: 'TURN_CHANGE' | 'IMPOSTER_FOUND' | 'TIME_UP' | 'GAME_START' | 'VICTORY') => {
  const phrases = {
    TURN_CHANGE: 'ახლა შენი სვლაა, გადაეცი ტელეფონი!',
    IMPOSTER_FOUND: 'იმპოსტერი მხილებულია!',
    TIME_UP: 'დრო ამოიწურა!',
    GAME_START: 'სუფრა იწყება, მოემზადეთ!',
    VICTORY: 'გამარჯვება! გილოცავთ!'
  };

  speakGeorgianText(phrases[type]);
};
