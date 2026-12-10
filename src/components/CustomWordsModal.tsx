import React, { useState } from 'react';
import { X, Plus, Trash2, FolderPlus, Sparkles, Check, Bot, Loader2 } from 'lucide-react';
import { useSettingsStore } from '../store/useSettingsStore';
import { GameType } from '../types';
import { generateAIPack } from '../utils/aiPackGenerator';

interface CustomWordsModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const CustomWordsModal: React.FC<CustomWordsModalProps> = ({ isOpen, onClose }) => {
  const { customPacks, addCustomPack, removeCustomPack } = useSettingsStore();
  const [packTitle, setPackTitle] = useState('');
  const [selectedGameType, setSelectedGameType] = useState<GameType>('ALIAS');
  const [wordsInput, setWordsInput] = useState('');
  const [successMsg, setSuccessMsg] = useState(false);
  const [aiPrompt, setAiPrompt] = useState('');
  const [isGenerating, setIsGenerating] = useState(false);

  if (!isOpen) return null;

  const handleGenerateAI = async () => {
    if (!aiPrompt.trim()) return;
    setIsGenerating(true);

    try {
      const generated = await generateAIPack(aiPrompt);
      setPackTitle(generated.title);
      setWordsInput(generated.words.join('\n'));
    } catch {
      alert('AI გენერაციის შეცდომა');
    } finally {
      setIsGenerating(false);
    }
  };

  const handleSavePack = (e: React.FormEvent) => {
    e.preventDefault();
    if (!packTitle.trim()) return;

    const parsedWords = wordsInput
      .split('\n')
      .map((w) => w.trim())
      .filter((w) => w.length > 0);

    if (parsedWords.length === 0) {
      alert('გთხოვთ შეიყვანოთ მინიმუმ 1 სიტყვა!');
      return;
    }

    addCustomPack({
      title: packTitle,
      gameType: selectedGameType,
      words: parsedWords
    });

    setPackTitle('');
    setWordsInput('');
    setSuccessMsg(true);
    setTimeout(() => setSuccessMsg(false), 2000);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-md">
      <div className="w-full max-w-lg bg-slate-900 border border-slate-800 rounded-3xl p-6 text-white shadow-2xl relative max-h-[90vh] overflow-y-auto custom-scrollbar">
        
        {/* Header */}
        <div className="flex items-center justify-between pb-4 border-b border-slate-800 mb-5">
          <div className="flex items-center gap-2">
            <div className="p-2 bg-purple-600/20 text-purple-400 border border-purple-500/30 rounded-xl">
              <FolderPlus className="w-5 h-5" />
            </div>
            <div>
              <h3 className="font-extrabold text-lg">ჩვენი სამეგობრო შიდა ხუმრობები 🤫</h3>
              <p className="text-xs text-slate-400">დაამატეთ თქვენი სამეგობროს შიდა სიტყვები ან შექმენით AI-ით</p>
            </div>
          </div>

          <button
            id="close-custom-words-modal"
            onClick={onClose}
            className="p-2 text-slate-400 hover:text-white bg-slate-800 rounded-xl transition cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* AI Generator Box */}
        <div className="bg-gradient-to-r from-purple-950/80 via-slate-900 to-indigo-950/80 border border-purple-500/40 p-4 rounded-2xl mb-5 shadow-lg">
          <h4 className="text-xs font-black text-amber-400 uppercase tracking-wider mb-2 flex items-center gap-1.5">
            <Bot className="w-4 h-4 text-amber-400" />
            <span>AI Custom Pack Generator 🤖</span>
          </h4>
          <p className="text-xs text-slate-300 mb-3">
            ჩაწერეთ ნებისმიერი თემა (მაგ: "Harry Potter", "90-იანები", "IT ოფისი") და AI წამებში შექმნის პაკეტს!
          </p>
          <div className="flex gap-2">
            <input
              id="ai-pack-theme-input"
              name="aiTheme"
              aria-label="AI pack theme"
              type="text"
              placeholder="მაგ: Harry Potter..."
              value={aiPrompt}
              onChange={(e) => setAiPrompt(e.target.value)}
              className="flex-1 bg-slate-900 border border-purple-500/30 rounded-xl px-3.5 py-2 text-xs text-white placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-purple-500"
            />
            <button
              type="button"
              onClick={handleGenerateAI}
              disabled={isGenerating}
              className="px-3.5 py-2 bg-gradient-to-r from-amber-500 to-orange-500 hover:from-amber-400 hover:to-orange-400 text-slate-950 font-black text-xs rounded-xl shadow-md transition active:scale-95 flex items-center gap-1.5 cursor-pointer disabled:opacity-50"
            >
              {isGenerating ? <Loader2 className="w-4 h-4 animate-spin" /> : <Sparkles className="w-4 h-4" />}
              <span>AI გენერაცია</span>
            </button>
          </div>
        </div>

        {/* Create Form */}
        <form onSubmit={handleSavePack} className="bg-slate-950/60 border border-slate-800 p-4 rounded-2xl mb-6">
          <h4 className="text-sm font-bold text-purple-300 mb-3 flex items-center gap-1.5">
            <Sparkles className="w-4 h-4" />
            ახალი ნაკრების შექმნა
          </h4>

          <div className="space-y-3 mb-4">
            <div>
              <label htmlFor="custom-pack-title" className="text-xs text-slate-400 font-semibold block mb-1">
                ნაკრების დასახელება
              </label>
              <input
                id="custom-pack-title"
                name="packTitle"
                type="text"
                placeholder="მაგ: ჩვენი სამეგობროს შინაგანი ხუმრობები..."
                value={packTitle}
                onChange={(e) => setPackTitle(e.target.value)}
                className="w-full bg-slate-900 border border-slate-700 rounded-xl px-3.5 py-2 text-sm text-white placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-purple-500"
              />
            </div>

            <div>
              <label className="text-xs text-slate-400 font-semibold block mb-1">
                თამაშის ტიპი
              </label>
              <select
                id="custom-pack-game-type"
                value={selectedGameType}
                onChange={(e) => setSelectedGameType(e.target.value as GameType)}
                className="w-full bg-slate-900 border border-slate-700 rounded-xl px-3.5 py-2 text-sm text-white focus:outline-none focus:ring-2 focus:ring-purple-500"
              >
                <option value="ALIAS">ALIAS (ალიასი)</option>
                <option value="IMPOSTER">IMPOSTER (იმპოსტერი)</option>
                <option value="CHAMELEON">CHAMELEON (ქამელეონი)</option>
              </select>
            </div>

            <div>
              <label className="text-xs text-slate-400 font-semibold block mb-1">
                სიტყვების სია (თითო სიტყვა ცალკე ხაზზე)
              </label>
              <textarea
                id="custom-pack-words"
                rows={4}
                placeholder={"ხინკალი\nთამადა\nშოთის პური\nჩურჩხელა"}
                value={wordsInput}
                onChange={(e) => setWordsInput(e.target.value)}
                className="w-full bg-slate-900 border border-slate-700 rounded-xl p-3 text-sm text-white placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-purple-500 custom-scrollbar"
              />
            </div>
          </div>

          <button
            id="save-custom-pack-btn"
            type="submit"
            className="w-full py-3 bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-500 hover:to-pink-500 text-white font-extrabold text-sm rounded-xl shadow-lg transition active:scale-95 flex items-center justify-center gap-2 cursor-pointer"
          >
            {successMsg ? <Check className="w-5 h-5 text-emerald-400" /> : <Plus className="w-5 h-5" />}
            <span>{successMsg ? 'შენახულია!' : 'ნაკრების შენახვა'}</span>
          </button>
        </form>

        {/* Existing Custom Packs */}
        <div>
          <h4 className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-3">
            შენახული შიდა ნაკრებები ({customPacks.length})
          </h4>

          {customPacks.length === 0 ? (
            <p className="text-xs text-slate-500 italic text-center py-4">
              ჯერ არ გაქვთ შექმნილი პერსონალური ნაკრებები
            </p>
          ) : (
            <div className="space-y-2">
              {customPacks.map((pack) => (
                <div
                  key={pack.id}
                  className="bg-slate-950 border border-slate-800 p-3 rounded-xl flex items-center justify-between"
                >
                  <div>
                    <h5 className="font-bold text-sm text-purple-300">{pack.title}</h5>
                    <span className="text-[10px] text-slate-400">
                      {pack.gameType} • {pack.words.length} სიტყვა
                    </span>
                  </div>

                  <button
                    onClick={() => removeCustomPack(pack.id)}
                    className="p-1.5 text-slate-500 hover:text-red-400 hover:bg-red-500/10 rounded-lg transition cursor-pointer"
                    title="წაშლა"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
