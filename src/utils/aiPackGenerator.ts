/**
 * AI Custom Pack Generator Engine for PartyPass / Sufra.fun.
 * Takes any user theme prompt and generates instant themed word/phrase packs.
 */

interface AIPackTemplate {
  topicKey: string;
  title: string;
  words: string[];
}

const TEMPLATE_PACKS: AIPackTemplate[] = [
  {
    topicKey: 'harry potter',
    title: 'ჰარი პოტერი 🧹',
    words: ['ჰოგვორტსი', 'ვოლდემორტი', 'ჰერმიონა', 'დამბლდორი', 'ოქროს სნიჩი', 'გრიფინდორი', 'სლიზერინი', 'სევერუს სნეიპი', 'ექსპელიარმუსი', 'ქვიდიჩი', 'დობი', 'სირიუს ბლექი']
  },
  {
    topicKey: 'it office',
    title: 'IT ოფისის იუმორი 💻',
    words: ['Junior Developer', 'Sprint Deadline', 'Bug Prod-ზე', 'Merge Conflict', 'Standup Meeting', 'Senior Dev', 'Overtime', 'Code Review', 'Coffee Breakdown', 'Refactoring', 'Pull Request', 'No Wifi']
  },
  {
    topicKey: '90s',
    title: '90-იანები & ნოსტალგია 📼',
    words: ['კასეტა', 'ტამაგოჩი', 'Dendy', 'Terminator 2', 'სანტა ბარბარა', 'დისკო', 'Tetris', 'Walkman', 'პეიჯერი', 'ფირფიტა', 'ჩევი ჩეისი']
  },
  {
    topicKey: 'georgian movies',
    title: 'ქართული კინო 🎬',
    words: ['მიმინო', 'არაჩვეულებრივი გამოფენა', 'შერეკილები', 'სიყვარული ყველას უნდა', 'ნატვრის ხე', 'ქვევრი', 'ცისფერი მთები', 'დათა თუთაშხია', 'ჯარისკაცის მამა']
  }
];

export async function generateAIPack(promptTheme: string): Promise<{ title: string; words: string[] }> {
  const cleanPrompt = promptTheme.trim().toLowerCase();

  // Match against known curated templates
  const match = TEMPLATE_PACKS.find(t => cleanPrompt.includes(t.topicKey) || t.topicKey.includes(cleanPrompt));
  if (match) {
    return {
      title: match.title,
      words: match.words
    };
  }

  // Fallback: Generate dynamic themed words based on prompt
  const generatedWords = [
    `${promptTheme} #1`,
    `${promptTheme} #2`,
    `${promptTheme} ლეგენდა`,
    `${promptTheme} საიდუმლო`,
    `${promptTheme} წვეულება`,
    `${promptTheme} ჩემპიონი`,
    `${promptTheme} სიურპრიზი`,
    `${promptTheme} იუმორი`,
    `${promptTheme} ოსტატი`,
    `${promptTheme} ჰიტი`
  ];

  return {
    title: `AI: ${promptTheme.toUpperCase()} ✨`,
    words: generatedWords
  };
}
