import React from 'react';
import { Plus, Trash2, Swords, Shuffle } from 'lucide-react';
import { useGameStore } from '../store/useGameStore';

export const TeamManager: React.FC = () => {
  const {
    teams,
    isTeamMode,
    toggleTeamMode,
    addTeam,
    removeTeam,
    players,
    distributePlayersToTeams
  } = useGameStore();

  // Look up player names from playerIds stored in each team
  const getTeamPlayers = (playerIds: string[]) =>
    players.filter((p) => playerIds.includes(p.id));

  return (
    <div className="bg-slate-900/90 border border-slate-800 rounded-3xl p-5 text-white mb-6 shadow-xl">
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center gap-2.5">
          <div className="w-10 h-10 rounded-2xl bg-gradient-to-tr from-red-500 to-blue-600 flex items-center justify-center text-lg shadow-md">
            <Swords className="w-5 h-5 text-white" />
          </div>
          <div>
            <h3 className="text-base font-extrabold text-white">გუნდური შეჯიბრი (Team vs Team)</h3>
            <p className="text-xs text-slate-400">დაყავით წვეულება 2 ან 3 გუნდად</p>
          </div>
        </div>

        {/* Toggle Switch */}
        <button
          onClick={toggleTeamMode}
          className={`px-3.5 py-2 rounded-2xl text-xs font-black transition cursor-pointer flex items-center gap-1.5 whitespace-nowrap shrink-0 ${
            isTeamMode
              ? 'bg-gradient-to-r from-red-500 to-blue-600 text-white shadow-lg'
              : 'bg-slate-800 text-slate-400 hover:text-white'
          }`}
        >
          <span>{isTeamMode ? 'ჩართულია ⚔️' : 'გამორთულია'}</span>
        </button>
      </div>

      {isTeamMode && (
        <div className="space-y-3 pt-2">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {teams.map((t) => {
              const teamPlayers = getTeamPlayers(t.playerIds);
              return (
                <div
                  key={t.id}
                  className="p-4 rounded-2xl bg-slate-950/80 border border-slate-800 flex flex-col gap-2"
                >
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <div className={`w-8 h-8 rounded-xl bg-gradient-to-tr ${t.color} flex items-center justify-center font-black text-sm text-white shadow-md`}>
                        {t.icon}
                      </div>
                      <div>
                        <h4 className="text-xs font-black text-white">{t.name}</h4>
                        <span className="text-[10px] text-slate-400 font-bold">
                          {teamPlayers.length > 0 ? `${teamPlayers.length} მოთამაშე` : 'ქულა: ' + t.score}
                        </span>
                      </div>
                    </div>

                    {teams.length > 2 && (
                      <button
                        onClick={() => removeTeam(t.id)}
                        className="p-1.5 text-slate-500 hover:text-red-400 rounded-lg transition"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    )}
                  </div>

                  {/* Team player name badges */}
                  {teamPlayers.length > 0 && (
                    <div className="flex flex-wrap gap-1 mt-1">
                      {teamPlayers.map((p) => (
                        <span
                          key={p.id}
                          className="text-[10px] px-2 py-0.5 rounded-full font-bold text-white"
                          style={{ backgroundColor: p.avatarColor || '#8B5CF6' }}
                        >
                          {p.name}
                        </span>
                      ))}
                    </div>
                  )}
                </div>
              );
            })}
          </div>

          {/* Auto-distribute + Add Team buttons */}
          <div className="flex gap-2 pt-1">
            {players.length >= 2 && (
              <button
                onClick={distributePlayersToTeams}
                className="flex-1 py-2.5 bg-gradient-to-r from-purple-600/40 to-indigo-600/40 hover:from-purple-600/60 hover:to-indigo-600/60 text-purple-200 font-bold text-xs rounded-2xl border border-purple-500/30 flex items-center justify-center gap-2 transition cursor-pointer"
              >
                <Shuffle className="w-4 h-4 text-purple-400" />
                <span>🔀 ავტომატური გადანაწილება</span>
              </button>
            )}

            {teams.length < 4 && (
              <button
                onClick={() => addTeam(`გუნდი #${teams.length + 1}`, 'from-purple-500 to-pink-500', '🟣')}
                className="flex-1 py-2.5 bg-slate-800/80 hover:bg-slate-800 text-slate-300 font-bold text-xs rounded-2xl border border-dashed border-slate-700 flex items-center justify-center gap-2 transition cursor-pointer"
              >
                <Plus className="w-4 h-4" />
                <span>ახალი გუნდი</span>
              </button>
            )}
          </div>
        </div>
      )}
    </div>
  );
};
