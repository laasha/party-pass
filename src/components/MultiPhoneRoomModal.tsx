import React, { useState } from 'react';
import { Smartphone, Users, QrCode, ArrowRight, Check, Copy, Wifi, Sparkles, X, Trash2, Edit2, Play } from 'lucide-react';
import { useGameStore } from '../store/useGameStore';
import { peerRoom } from '../utils/peerSync';
import { QrScannerModal } from './QrScannerModal';
import { QrCodeImage } from './QrCodeImage';

interface MultiPhoneRoomModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const MultiPhoneRoomModal: React.FC<MultiPhoneRoomModalProps> = ({ isOpen, onClose }) => {
  const {
    players,
    addPlayer,
    removePlayer,
    renamePlayer,
    joinRoom,
    startGame,
    isTeamMode,
    toggleTeamMode,
    distributePlayersToTeams,
    teams,
    config,
    roomCode
  } = useGameStore();

  const [copied, setCopied] = useState(false);
  const [activeTab, setActiveTab] = useState<'HOST' | 'JOIN'>('HOST');
  const [joinCodeInput, setJoinCodeInput] = useState('');
  const [playerNameInput, setPlayerNameInput] = useState('');
  const [isScannerOpen, setIsScannerOpen] = useState(false);
  const [editingPlayerId, setEditingPlayerId] = useState<string | null>(null);
  const [editingNameInput, setEditingNameInput] = useState('');

  React.useEffect(() => {
    if (isOpen) {
      const params = new URLSearchParams(window.location.search);
      const code = params.get('join') || params.get('room');
      if (code) {
        setActiveTab('JOIN');
        setJoinCodeInput(code.toUpperCase());
      } else if (activeTab === 'HOST') {
        peerRoom.initHost(
          roomCode,
          (joinedName) => {
            addPlayer(joinedName);
          },
          (msg) => {
            if (msg.type === 'VOTE_CAST' && msg.payload?.targetPlayerId) {
              useGameStore.getState().receiveRemoteVote(msg.payload.targetPlayerId);
            } else if (msg.type === 'LIVE_REACTION' && msg.payload?.emoji) {
              useGameStore.getState().sendLiveReaction(msg.payload.emoji, msg.playerName);
            }
          }
        );
      }
    }
  }, [isOpen, roomCode, activeTab, addPlayer]);

  if (!isOpen) return null;

  const baseUrl = typeof window !== 'undefined' ? window.location.origin : 'https://sufra.fun';
  const roomUrl = `${baseUrl}/?join=${roomCode}`;

  const handleCopyLink = () => {
    navigator.clipboard.writeText(roomUrl);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleHostStartGameForAll = () => {
    if (players.length < 2) {
      alert('გთხოვთ დაამატოთ მინიმუმ 2 მოთამაშე თამაშის დასაწყებად!');
      return;
    }

    startGame();
    const currentState = useGameStore.getState();

    // Broadcast GAME_STARTED signal to all connected phones via PeerJS
    peerRoom.broadcastToPlayers({
      type: 'GAME_STARTED',
      gameType: config.gameType,
      payload: {
        gamePhase: 'REVEAL_ROLE',
        currentLocation: currentState.currentLocation,
        imposterIds: currentState.imposterIds,
        chameleonTopic: currentState.chameleonTopic,
        chameleonWord: currentState.chameleonWord,
        chameleonId: currentState.chameleonId,
        players: currentState.players,
        teams: currentState.teams,
        isTeamMode: currentState.isTeamMode
      }
    });

    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 bg-slate-950/85 backdrop-blur-md flex items-center justify-center p-4">
      <div className="w-full max-w-md bg-slate-900 border border-purple-500/40 rounded-3xl p-6 text-white relative shadow-2xl overflow-hidden max-h-[90vh] overflow-y-auto">
        
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 p-2 text-slate-400 hover:text-white rounded-xl bg-slate-800"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Title */}
        <div className="flex items-center gap-3 mb-4">
          <div className="w-10 h-10 rounded-2xl bg-gradient-to-tr from-purple-600 via-pink-500 to-amber-400 flex items-center justify-center text-white shadow-md">
            <Smartphone className="w-5 h-5" />
          </div>
          <div>
            <h3 className="text-lg font-black tracking-wide text-white">თამაში საკუთარი ტელეფონებით 📱</h3>
            <p className="text-xs text-slate-400">თითოეული მეგობარი თავისი ტელეფონით</p>
          </div>
        </div>

        {/* Tabs */}
        <div className="flex bg-slate-950 p-1 rounded-2xl mb-5 border border-slate-800">
          <button
            onClick={() => setActiveTab('HOST')}
            className={`flex-1 py-2 rounded-xl text-xs font-black transition cursor-pointer ${
              activeTab === 'HOST' ? 'bg-purple-600 text-white shadow-md' : 'text-slate-400 hover:text-white'
            }`}
          >
            🏠 ოთახის შექმნა (Host)
          </button>
          <button
            onClick={() => setActiveTab('JOIN')}
            className={`flex-1 py-2 rounded-xl text-xs font-black transition cursor-pointer ${
              activeTab === 'JOIN' ? 'bg-purple-600 text-white shadow-md' : 'text-slate-400 hover:text-white'
            }`}
          >
            🔗 შეერთება (Join)
          </button>
        </div>

        {activeTab === 'HOST' ? (
          <div className="space-y-4 text-center">
            <div className="p-4 rounded-2xl bg-purple-950/40 border border-purple-500/30">
              <span className="text-[10px] font-bold uppercase tracking-widest text-purple-300 block mb-1">
                შენი ოთახის კოდი:
              </span>
              <div className="text-3xl font-black text-amber-400 tracking-wider my-1">
                {roomCode}
              </div>

              {/* Instant Offline Camera QR Code */}
              <div className="my-3 flex flex-col items-center justify-center">
                <div className="p-2.5 bg-white rounded-2xl shadow-lg border border-purple-300 inline-block">
                  <QrCodeImage value={roomUrl} size={160} className="w-36 h-36 rounded-xl" />
                </div>
                <span className="text-[10px] font-bold text-amber-300 mt-1.5 flex items-center gap-1">
                  📷 დაანახე კამერა მეგობრებს დასასკანერებლად!
                </span>
              </div>
              <p className="text-[11px] text-slate-400">
                სთხოვეთ მეგობრებს გახსნან საიტი და შეიყვანონ ეს კოდი
              </p>
            </div>

            <button
              onClick={handleCopyLink}
              className="w-full py-3 bg-slate-800 hover:bg-slate-700 border border-slate-700 text-slate-200 text-xs font-bold rounded-2xl flex items-center justify-center gap-2 transition active:scale-95 cursor-pointer"
            >
              {copied ? <Check className="w-4 h-4 text-emerald-400" /> : <Copy className="w-4 h-4" />}
              <span>{copied ? 'ბმული დაკოპირდა!' : 'ოთახის ბმულის დაკოპირება'}</span>
            </button>

            {/* CONNECTED PLAYERS LIST WITH DELETE & EDIT ACTION BUTTONS */}
            <div className="p-3 bg-slate-950 rounded-2xl border border-slate-800 text-left text-xs space-y-2">
              <div className="flex items-center justify-between">
                <span className="font-bold text-amber-400 flex items-center gap-1">
                  <Sparkles className="w-3.5 h-3.5" />
                  შეერთებული მოთამაშეები:
                </span>
                <span className="text-[10px] font-black bg-purple-600/40 text-purple-300 px-2 py-0.5 rounded-full border border-purple-500/30">
                  {players.length || 1} მოთამაშე
                </span>
              </div>
              
              <div className="flex flex-wrap gap-2 pt-1">
                {(players.length ? players : [{ id: 'p1', name: 'მასპინძელი (შენ)' }]).map((p) => (
                  <div
                    key={p.id}
                    className="text-[11px] font-bold bg-slate-900 text-slate-200 border border-slate-700/80 px-2.5 py-1.5 rounded-xl flex items-center gap-2 shadow-sm"
                  >
                    <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse"></span>
                    
                    {editingPlayerId === p.id ? (
                      <input
                        type="text"
                        value={editingNameInput}
                        onChange={(e) => setEditingNameInput(e.target.value)}
                        onBlur={() => {
                          if (editingNameInput.trim()) renamePlayer(p.id, editingNameInput.trim());
                          setEditingPlayerId(null);
                        }}
                        onKeyDown={(e) => {
                          if (e.key === 'Enter') {
                            if (editingNameInput.trim()) renamePlayer(p.id, editingNameInput.trim());
                            setEditingPlayerId(null);
                          }
                        }}
                        autoFocus
                        className="bg-slate-950 border border-amber-400 rounded px-1 text-xs text-amber-300 w-20 focus:outline-none"
                      />
                    ) : (
                      <span>{p.name}</span>
                    )}

                    <div className="flex items-center gap-1 border-l border-slate-800 pl-1.5">
                      <button
                        onClick={() => {
                          setEditingPlayerId(p.id);
                          setEditingNameInput(p.name);
                        }}
                        className="text-slate-400 hover:text-amber-300 transition"
                        title="სახელის შეცვლა"
                      >
                        <Edit2 className="w-3 h-3" />
                      </button>
                      
                      {players.length > 1 && (
                        <button
                          onClick={() => removePlayer(p.id)}
                          className="text-slate-400 hover:text-rose-400 transition"
                          title="მოთამაშის წაშლა"
                        >
                          <Trash2 className="w-3 h-3" />
                        </button>
                      )}
                    </div>
                  </div>
                ))}
              </div>

              {/* TEAM MODE SPLITTER */}
              <div className="pt-3 border-t border-slate-800 space-y-2">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-bold text-slate-300 flex items-center gap-1">
                    <Users className="w-3.5 h-3.5 text-purple-400" />
                    <span>გუნდური დაყოფა (Team Mode):</span>
                  </span>
                  <button
                    onClick={toggleTeamMode}
                    className={`px-2.5 py-1 rounded-xl text-[10px] font-black transition ${
                      isTeamMode ? 'bg-emerald-500 text-slate-950' : 'bg-slate-800 text-slate-400'
                    }`}
                  >
                    {isTeamMode ? 'ჩართულია 🟢' : 'გამორთულია ⚪'}
                  </button>
                </div>

                {isTeamMode && (
                  <div className="space-y-1.5">
                    <button
                      onClick={distributePlayersToTeams}
                      className="w-full py-1.5 bg-purple-900/60 hover:bg-purple-800 text-amber-300 border border-purple-500/30 text-[11px] font-bold rounded-xl transition"
                    >
                      🎲 გუნდების ავტომატური ბალანსირება
                    </button>
                    <div className="grid grid-cols-2 gap-2 text-[10px]">
                      <div className="p-2 bg-red-950/40 border border-red-500/30 rounded-xl">
                        <span className="font-black text-red-400 block mb-1">🔴 წითლები ({teams[0]?.playerIds?.length || 0})</span>
                        {teams[0]?.playerIds?.map(id => players.find(p => p.id === id)?.name).join(', ')}
                      </div>
                      <div className="p-2 bg-blue-950/40 border border-blue-500/30 rounded-xl">
                        <span className="font-black text-blue-400 block mb-1">🔵 ლურჯები ({teams[1]?.playerIds?.length || 0})</span>
                        {teams[1]?.playerIds?.map(id => players.find(p => p.id === id)?.name).join(', ')}
                      </div>
                    </div>
                  </div>
                )}
              </div>
            </div>

            {/* HOST PROMINENT GAME START BUTTON */}
            <button
              onClick={handleHostStartGameForAll}
              className="w-full py-4 bg-gradient-to-r from-amber-400 via-orange-500 to-rose-600 hover:from-amber-300 hover:to-rose-500 text-slate-950 font-black text-base rounded-2xl shadow-xl shadow-amber-900/50 flex items-center justify-center gap-2 transition active:scale-95 cursor-pointer"
            >
              <Play className="w-5 h-5 fill-slate-950" />
              <span>▶️ თამაშის დაწყება ყველასთვის!</span>
            </button>
          </div>
        ) : (
          <div className="space-y-4">
            <div className="bg-slate-950 p-4 rounded-2xl border border-slate-800 text-center space-y-3">
              <div>
                <label htmlFor="join-player-name-input" className="text-xs font-bold text-slate-300 block mb-1">
                  1. შეიყვანე შენი სახელი:
                </label>
                <input
                  id="join-player-name-input"
                  name="joinPlayerName"
                  type="text"
                  value={playerNameInput}
                  onChange={(e) => setPlayerNameInput(e.target.value)}
                  placeholder="მაგ: სანდრო, ნინო..."
                  className="w-full text-center bg-slate-900 border border-slate-700 rounded-2xl px-4 py-2.5 text-sm font-bold text-white placeholder-slate-500 focus:outline-none focus:border-purple-500"
                />
              </div>

              <div>
                <label htmlFor="join-room-code-input" className="text-xs font-bold text-slate-300 block mb-1">
                  2. ოთახის კოდი:
                </label>
                <div className="space-y-2">
                  <input
                    id="join-room-code-input"
                    name="joinRoomCode"
                    type="text"
                    value={joinCodeInput}
                    onChange={(e) => setJoinCodeInput(e.target.value.toUpperCase())}
                    placeholder="მაგ: SUFRA-88"
                    className="w-full text-center bg-slate-900 border border-purple-500/50 rounded-2xl px-4 py-3 text-lg font-black text-amber-300 uppercase placeholder-slate-600 focus:outline-none focus:ring-2 focus:ring-purple-500/30"
                  />

                  <button
                    type="button"
                    onClick={() => setIsScannerOpen(true)}
                    className="w-full py-2 bg-slate-800 hover:bg-slate-700 text-amber-300 border border-slate-700 rounded-xl text-xs font-bold flex items-center justify-center gap-1.5 transition active:scale-95 cursor-pointer"
                  >
                    <QrCode className="w-4 h-4 text-amber-400" />
                    <span>📷 QR კოდის დასკანერება კამერით</span>
                  </button>
                </div>
              </div>
            </div>

            <button
              onClick={() => {
                const pName = playerNameInput.trim();
                const code = joinCodeInput.trim();
                if (!pName) {
                  alert('გთხოვთ შეიყვანოთ თქვენი სახელი!');
                  return;
                }
                if (!code) {
                  alert('გთხოვთ შეიყვანოთ ოთახის კოდი!');
                  return;
                }
                
                joinRoom(code, pName);
                peerRoom.joinHostRoom(
                  code,
                  pName,
                  (msg) => {
                    const store = useGameStore.getState();
                    if (msg.type === 'GAME_STARTED' && msg.payload) {
                      const myIdx = msg.payload.players ? msg.payload.players.findIndex((p: any) => p.name.toLowerCase() === pName.toLowerCase()) : 0;
                      useGameStore.setState({
                        ...msg.payload,
                        activePlayerIndex: myIdx !== -1 ? myIdx : 0,
                        gamePhase: 'REVEAL_ROLE',
                        config: { ...store.config, gameType: (msg.gameType as any) || 'IMPOSTER' }
                      });
                    } else if (msg.type === 'STATE_SYNC' && msg.payload) {
                      if (msg.payload.phase === 'VOTING') {
                        useGameStore.setState({ gamePhase: 'VOTING' });
                      } else if (msg.payload.phase === 'DISCUSSION') {
                        useGameStore.setState({ gamePhase: 'DISCUSSION' });
                      } else if (msg.payload.phase === 'GAME_OVER') {
                        useGameStore.setState({
                          gamePhase: 'GAME_OVER',
                          votedPlayerId: msg.payload.votedPlayerId || store.votedPlayerId
                        });
                      }
                    }
                  },
                  () => {
                    alert(`🎉 გამარჯობა ${pName}! შენ წარმატებით შეუერთდი ოთახს ${code}. ტელეფონები სინქრონიზებულია!`);
                  }
                );
                onClose();
              }}
              className="w-full py-3.5 bg-gradient-to-r from-purple-600 via-indigo-600 to-amber-500 hover:from-purple-500 hover:to-amber-400 text-slate-950 font-black text-sm rounded-2xl shadow-lg transition active:scale-95 flex items-center justify-center gap-2 cursor-pointer"
            >
              <span>სუფრაზე დაჯდომა</span>
              <ArrowRight className="w-4 h-4 text-slate-950" />
            </button>
          </div>
        )}

      </div>

      <QrScannerModal
        isOpen={isScannerOpen}
        onClose={() => setIsScannerOpen(false)}
        onScan={(scannedCode) => {
          setJoinCodeInput(scannedCode);
        }}
      />
    </div>
  );
};
