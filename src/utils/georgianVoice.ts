import { aiHostEngine } from './aiHostEngine';

/**
 * Georgian Voice Alerts & Prompt Reading (delegates to AIHostEngine natural voice picker)
 */
export const speakGeorgianText = (text: string) => {
  void aiHostEngine.speak(text, 'ka');
};

export const playGeorgianAudioAlert = (
  type: 'TURN_CHANGE' | 'IMPOSTER_FOUND' | 'TIME_UP' | 'GAME_START' | 'VICTORY'
) => {
  const phrases = {
    TURN_CHANGE: 'ახლა შენი სვლაა, გადაეცი ტელეფონი!',
    IMPOSTER_FOUND: 'იმპოსტერი გამოაშკარავდა!',
    TIME_UP: 'დრო ამოიწურა!',
    GAME_START: 'სუფრა იწყება, მოემზადეთ!',
    VICTORY: 'გილოცავთ გამარჯვებას!'
  };

  speakGeorgianText(phrases[type]);
};
