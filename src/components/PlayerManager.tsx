import React, { useState, useRef } from 'react';
import { Users, UserPlus, Trash2, UserCheck, Sparkles, Plus, Edit2, Check, X, RotateCcw, Shuffle, Scroll } from 'lucide-react';
import { useGameStore } from '../store/useGameStore';
import { useI18nStore } from '../store/useI18nStore';
import { TeamManager } from './TeamManager';
import { HouseRulesModal } from './HouseRulesModal';

const POPULAR_SUGGESTIONS: string[] = [];

export const PlayerManager: React.FC = () => {
  const {
    players,
    addPlayer,
    addMultiplePlayers,
    removePlayer,
    clearAllPlayers,
    renamePlayer,
    shufflePlayers,
    config
  } = useGameStore();
  const { t } = useI18nStore();

  const [nameInput, setNameInput] = useState('');
  const [editingId, setEditingId] = useState<string | null>(null);
  const [editingName, setEditingName] = useState('');
  const [isRulesOpen, setIsRulesOpen] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);

  const minRequired = (config.gameType === 'IMPOSTER' || config.gameType === 'CHAMELEON') ? 3 : 2;

  const handleAdd = (e?: React.FormEvent) => {
    if (e) e.preventDefault();
    const trimmed = nameInput.trim();
    if (!trimmed) return;

    if (trimmed.includes(',')) {
      const splitNames = trimmed.split(',').map(s => s.trim()).filter(Boolean);
      addMultiplePlayers(splitNames);
    } else {
      addPlayer(trimmed);
    }

    setNameInput('');
    if (inputRef.current) {
      inputRef.current.focus();
    }
  };


  const handleStartEditing = (id: string, currentName: string) => {
    setEditingId(id);
    setEditingName(currentName);
  };

  const handleSaveRename = (id: string) => {
    if (editingName.trim()) {
      renamePlayer(id, editingName.trim());
    }
    setEditingId(null);
  };

  return (
    <div className="w-full max-w-lg mx-auto space-y-4">
      {/* Team Manager Component */}
      <TeamManager />

      {/* House Rules Config Button Trigger */}
      <div className="flex justify-end">
        <button
          type="button"
          onClick={() => setIsRulesOpen(true)}
          className="px-3.5 py-1.5 rounded-xl bg-amber-500/20 hover:bg-amber-500/30 text-amber-300 border border-amber-500/40 text-xs font-bold transition flex items-center gap-1.5 cursor-pointer shadow-sm"
        >
          <Scroll className="w-3.5 h-3.5 text-amber-400" />
          <span>{t.ui.houseRulesBtn}</span>
        </button>
      </div>

      <HouseRulesModal
        isOpen={isRulesOpen}
        onClose={() => setIsRulesOpen(false)}
      />

      <div className="bg-slate-900/95 border border-slate-800 rounded-3xl p-5 shadow-2xl text-white">
      
      {/* Header */}
      <div className="flex flex-wrap items-center justify-between gap-3 mb-4 pb-3 border-b border-slate-800">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 rounded-xl bg-purple-600/20 border border-purple-500/30 flex items-center justify-center text-purple-400">
            <Users className="w-4 h-4" />
          </div>
          <div>
            <h3 className="font-extrabold text-base flex items-center gap-2 text-white">
              <span>{t.ui.playersTitle} ({players.length})</span>
              {players.length >= minRequired ? (
                <span className="text-[10px] bg-emerald-500/20 text-emerald-300 border border-emerald-500/40 px-2 py-0.5 rounded-full font-bold">
                  {t.ui.readyBadge}
                </span>
              ) : (
                <span className="text-[10px] bg-amber-500/20 text-amber-300 border border-amber-500/40 px-2 py-0.5 rounded-full font-bold">
                  {t.ui.minRequiredBadge} {minRequired}
                </span>
              )}
            </h3>
            <p className="text-xs text-slate-400">{t.ui.addPlayersSub.replace('{min}', String(minRequired))}</p>
          </div>
        </div>

        {/* Shuffle, Clear All & Presets */}
        <div className="flex flex-wrap items-center gap-1.5">
          {players.length >= 2 && (
            <button
              id="header-shuffle-players-btn"
              type="button"
              onClick={shufflePlayers}
              className="px-2.5 py-1.5 rounded-xl bg-purple-600/20 hover:bg-purple-600/40 text-purple-300 border border-purple-500/30 hover:border-purple-500/60 transition text-xs font-bold flex items-center gap-1 active:scale-95 cursor-pointer"
              title={t.ui.shuffleBtn}
            >
              <Shuffle className="w-3.5 h-3.5 text-purple-400" />
              <span>{t.ui.shuffleBtn}</span>
            </button>
          )}

          {players.length > 0 && (
            <button
              id="clear-all-players-btn"
              type="button"
              onClick={clearAllPlayers}
              className="px-2.5 py-1.5 rounded-xl bg-red-500/10 hover:bg-red-500/20 text-red-400 border border-red-500/20 transition text-xs font-bold flex items-center gap-1 cursor-pointer"
              title={t.ui.clearBtn}
            >
              <RotateCcw className="w-3.5 h-3.5" />
              <span>{t.ui.clearBtn}</span>
            </button>
          )}
        </div>
      </div>

      {/* Input Form with multi-add support */}
      <form onSubmit={handleAdd} className="flex gap-2 mb-3">
        <div className="relative flex-1">
          <input
            ref={inputRef}
            id="add-player-input"
            name="playerName"
            aria-label="Add player name"
            type="text"
            value={nameInput}
            onChange={(e) => setNameInput(e.target.value)}
            placeholder="შეიყვანე სახელი (ან რამდენიმე, მძიმით გამოყოფილი)..."
            className="w-full bg-slate-950/80 border border-slate-700/80 rounded-2xl px-4 py-3 text-sm text-white placeholder-slate-500 focus:outline-none focus:border-purple-500 focus:ring-2 focus:ring-purple-500/30 transition"
          />
        </div>

        <button
          id="add-player-submit-btn"
          type="submit"
          disabled={!nameInput.trim()}
          className={`px-5 py-3 font-extrabold text-sm rounded-2xl flex items-center gap-2 shadow-lg transition active:scale-95 whitespace-nowrap ${
            nameInput.trim()
              ? 'bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-500 hover:to-pink-500 text-white shadow-purple-900/40 cursor-pointer'
              : 'bg-slate-800 text-slate-500 border border-slate-700/60 cursor-not-allowed'
          }`}
        >
          <UserPlus className="w-4 h-4" />
          <span>დამატება</span>
        </button>
      </form>

      {/* Players List */}
      {players.length === 0 ? (
        <div className="text-center py-8 px-4 border-2 border-dashed border-slate-800 rounded-2xl bg-slate-950/40">
          <div className="w-12 h-12 mx-auto rounded-2xl bg-purple-900/30 text-purple-400 flex items-center justify-center mb-2">
            <Users className="w-6 h-6" />
          </div>
          <p className="font-bold text-sm text-slate-300">მოთამაშეები ჯერ არ არის დამატებული</p>
          <p className="text-xs text-slate-500 mt-1 max-w-xs mx-auto">
            ჩაწერე სახელები ზემოთ ან დააჭირე სწრაფი დამატების ღილაკებს!
          </p>
        </div>
      ) : (
        <div>
          {players.length >= 2 && (
            <div className="flex items-center justify-between mb-2 px-1">
              <span className="text-[11px] text-slate-400 font-semibold flex items-center gap-1">
                <span>სვლების რიგითობა:</span>
              </span>
              <button
                id="shuffle-players-list-btn"
                type="button"
                onClick={shufflePlayers}
                className="px-2.5 py-1 rounded-xl bg-purple-600/20 hover:bg-purple-600/40 text-purple-300 border border-purple-500/30 hover:border-purple-500/60 transition text-xs font-bold flex items-center gap-1.5 cursor-pointer shadow-sm active:scale-95"
                title="რიგითობის შემთხვევით არევა"
              >
                <Shuffle className="w-3.5 h-3.5 text-purple-400" />
                <span>რიგითობის არევა 🔀</span>
              </button>
            </div>
          )}

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 max-h-60 overflow-y-auto pr-1 custom-scrollbar">
          {players.map((player, index) => (
            <div
              key={player.id}
              className="flex items-center justify-between bg-slate-950/80 border border-slate-800 hover:border-slate-700 rounded-2xl p-2.5 transition"
            >
              <div className="flex items-center gap-2.5 min-w-0 flex-1 mr-2">
                <div
                  className="w-8 h-8 rounded-xl flex items-center justify-center font-extrabold text-xs text-white shadow-md flex-shrink-0"
                  style={{ backgroundColor: player.avatarColor || '#8B5CF6' }}
                >
                  {index + 1}
                </div>

                {editingId === player.id ? (
                  <input
                    type="text"
                    value={editingName}
                    onChange={(e) => setEditingName(e.target.value)}
                    onKeyDown={(e) => {
                      if (e.key === 'Enter') handleSaveRename(player.id);
                      if (e.key === 'Escape') setEditingId(null);
                    }}
                    autoFocus
                    className="flex-1 bg-slate-800 border border-purple-500 rounded-lg px-2 py-1 text-xs text-white focus:outline-none"
                  />
                ) : (
                  <span
                    onClick={() => handleStartEditing(player.id, player.name)}
                    className="font-bold text-sm truncate text-slate-100 cursor-pointer hover:text-purple-300 transition"
                    title="დააჭირე რედაქტირებისთვის"
                  >
                    {player.name}
                  </span>
                )}
              </div>

              <div className="flex items-center gap-1 flex-shrink-0">
                {editingId === player.id ? (
                  <>
                    <button
                      type="button"
                      onClick={() => handleSaveRename(player.id)}
                      className="p-1.5 text-emerald-400 hover:bg-emerald-500/20 rounded-lg transition"
                    >
                      <Check className="w-4 h-4" />
                    </button>
                    <button
                      type="button"
                      onClick={() => setEditingId(null)}
                      className="p-1.5 text-slate-400 hover:bg-slate-700 rounded-lg transition"
                    >
                      <X className="w-4 h-4" />
                    </button>
                  </>
                ) : (
                  <>
                    <button
                      type="button"
                      onClick={() => handleStartEditing(player.id, player.name)}
                      className="p-1.5 text-slate-500 hover:text-purple-300 hover:bg-slate-800 rounded-xl transition"
                      title="სახელის შეცვლა"
                    >
                      <Edit2 className="w-3.5 h-3.5" />
                    </button>
                    <button
                      type="button"
                      id={`remove-player-${player.id}`}
                      onClick={() => removePlayer(player.id)}
                      className="p-1.5 text-slate-500 hover:text-red-400 hover:bg-red-500/10 rounded-xl transition"
                      title="წაშლა"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  </>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>
    )}

    {/* Footer Helper Status */}
    <div className="mt-4 pt-3 border-t border-slate-800/80 text-xs text-slate-400 flex items-center justify-between">
      <span className="flex items-center gap-1.5">
        <UserCheck className="w-4 h-4 text-purple-400" />
        <span>Pass & Play (1 ტელეფონით)</span>
      </span>

      <span className={`font-bold flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[11px] ${
        players.length >= minRequired
          ? 'bg-emerald-500/10 border border-emerald-500/30 text-emerald-400'
          : 'bg-amber-500/10 border border-amber-500/30 text-amber-400'
      }`}>
        <Sparkles className="w-3 h-3" />
        {players.length >= minRequired
          ? 'მზადაა დაწყებისთვის!'
          : `აკლია ${minRequired - players.length} მოთამაშე`}
      </span>
    </div>
    </div>
  </div>
  );
};
