import { GoogleGenAI } from '@google/genai';
import { shuffleFisherYates } from './smartDeck';

/**
 * AI Custom Pack Generator Engine for PartyPass / Sufra.fun.
 * Uses Gemini when VITE_GEMINI_API_KEY is available, with a rich procedural fallback.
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
    words: ['კასეტა', 'ტამაგოჩი', 'Dendy', 'Terminator 2', 'სანტა ბარბარა', 'დისკო', 'Tetris', 'Walkman', 'პეიჯერი', 'ფირფიტა', 'ჩევი ჩეისი', 'ვაუჩერი']
  },
  {
    topicKey: 'georgian movies',
    title: 'ქართული კინო 🎬',
    words: ['მიმინო', 'არაჩვეულებრივი გამოფენა', 'შერეკილები', 'სიყვარული ყველას უნდა', 'ნატვრის ხე', 'ქვევრი', 'ცისფერი მთები', 'დათა თუთაშხია', 'ჯარისკაცის მამა', 'ფეოლა', 'ვერის უბნის მელოდიები', 'კუკარაჩა']
  },
  {
    topicKey: 'tbilisi',
    title: 'თბილისური ვაიბი 🍷',
    words: ['ფაბრიკა', 'მშრალი ხიდი', 'სოლოლაკი', 'მთაწმინდა', 'რიყის პარკი', 'ბარნოვი', 'შარდენი', 'კუს ტბა', 'ლისი', 'ნარიყალა', 'მეტრო რუსთაველი', 'ვარაზისხევი']
  },
  {
    topicKey: 'football',
    title: 'ფეხბურთი & ნაკრები ⚽',
    words: ['კვარაცხელია', 'მამარდაშვილი', 'მიქაუტაძე', 'ჩაკვეტაძე', 'დინამო არენა', 'პენალტი', 'VAR', 'ოფსაიდი', 'ჩემპიონთა ლიგა', 'ჰეთ-თრიკი', 'ბარათი', 'დამატებითი დრო']
  }
];

const PROCEDURAL_ANGLES = [
  'საიდუმლო', 'სკანდალი', 'ჩემპიონი', 'ღამის ისტორია', 'მემე',
  'ლეგენდა', 'შეხვედრა', 'სიურპრიზი', 'ტრენდი', 'დრამა',
  'იუმორი', 'ფინალი', 'თავგადასავალი', 'ექსკლუზივი', 'ჯარიმა', 'თამადა'
];

export async function generateAIPack(promptTheme: string): Promise<{ title: string; words: string[] }> {
  const cleanPrompt = promptTheme.trim().toLowerCase();

  // 1. Try secure serverless Gemini endpoint (/api/generate-pack)
  if (cleanPrompt.length > 1) {
    try {
      const res = await fetch('/api/generate-pack', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ theme: promptTheme.trim() })
      });
      if (res.status === 200) {
        const data = await res.json();
        if (Array.isArray(data?.words) && data.words.length >= 4) {
          return { title: data.title || `AI: ${promptTheme.trim()} ✨`, words: data.words };
        }
      }
    } catch {
      // Fall through to client key / templates
    }
  }

  // 2. Fallback to client VITE_GEMINI_API_KEY if configured
  const apiKey = import.meta.env.VITE_GEMINI_API_KEY as string | undefined;
  if (apiKey && cleanPrompt.length > 1) {
    try {
      const ai = new GoogleGenAI({ apiKey });
      const response = await ai.models.generateContent({
        model: 'gemini-2.5-flash',
        contents: `Generate 16 fun, creative, party-game words or short phrases in Georgian (or matching the prompt language) for the theme: "${promptTheme}". Return ONLY a valid JSON array of 16 strings, no markdown or extra text.`
      });
      const rawText = response.text?.trim() || '';
      const jsonMatch = rawText.match(/\[[\s\S]*\]/);
      if (jsonMatch) {
        const parsed = JSON.parse(jsonMatch[0]);
        if (Array.isArray(parsed) && parsed.length >= 6) {
          return {
            title: `AI: ${promptTheme} ✨`,
            words: parsed.map((item) => String(item).trim()).filter(Boolean).slice(0, 16)
          };
        }
      }
    } catch (err) {
      console.warn('[AI Pack Generator] Gemini fallback triggered:', err);
    }
  }

  // 2. Match against curated templates
  const match = TEMPLATE_PACKS.find((t) => cleanPrompt.includes(t.topicKey) || t.topicKey.includes(cleanPrompt));
  if (match) {
    return {
      title: match.title,
      words: shuffleFisherYates(match.words)
    };
  }

  // 3. Rich procedural fallback (randomized angles, never "#1 / #2")
  const angles = shuffleFisherYates(PROCEDURAL_ANGLES).slice(0, 12);
  const generatedWords = angles.map((angle) => `${promptTheme.trim()}: ${angle}`);

  return {
    title: `AI: ${promptTheme.trim()} ✨`,
    words: generatedWords
  };
}
