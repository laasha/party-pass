import { GoogleGenAI } from '@google/genai';

// Initialize Gemini SDK with API Key or fallback
const getGenAIClient = () => {
  const apiKey = import.meta.env.VITE_GEMINI_API_KEY || process.env.GEMINI_API_KEY || '';
  if (!apiKey) return null;
  return new GoogleGenAI({ apiKey });
};

export interface AIGeneratedLocation {
  locationName: string;
  roles: string[];
}

export const generateAILocation = async (topic: string): Promise<AIGeneratedLocation | null> => {
  try {
    const ai = getGenAIClient();
    if (!ai) return null;

    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: `შექმენი 1 საინტერესო ქართული ლოკაცია იმპოსტერის (Spyfall) თამაშისთვის თემაზე: "${topic}".
მოგვეცი პასუხი მხოლობით JSON ფორმატში:
{
  "locationName": "ლოკაციის სახელი ქართულად ემოჯით",
  "roles": ["როლი 1", "როლი 2", "როლი 3", "როლი 4", "როლი 5", "როლი 6", "როლი 7", "როლი 8"]
}`
    });

    const text = response.text || '';
    const jsonMatch = text.match(/\{[\s\S]*\}/);
    if (jsonMatch) {
      const parsed = JSON.parse(jsonMatch[0]);
      if (parsed.locationName && Array.isArray(parsed.roles)) {
        return parsed;
      }
    }
  } catch (error) {
    console.error('AI Generation Error:', error);
  }
  return null;
};

export const generateAIWords = async (topic: string): Promise<string[] | null> => {
  try {
    const ai = getGenAIClient();
    if (!ai) return null;

    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: `შექმენი 16 საინტერესო ქართული სიტყვა ალიასის/ქამელეონის თამაშისთვის თემაზე: "${topic}".
მოგვეცი პასუხი JSON მასივის ფორმატში:
["სიტყვა 1", "სიტყვა 2", ... "სიტყვა 16"]`
    });

    const text = response.text || '';
    const jsonMatch = text.match(/\[[\s\S]*\]/);
    if (jsonMatch) {
      const parsed = JSON.parse(jsonMatch[0]);
      if (Array.isArray(parsed) && parsed.length >= 5) {
        return parsed.map(s => String(s).trim());
      }
    }
  } catch (error) {
    console.error('AI Generation Error:', error);
  }
  return null;
};
