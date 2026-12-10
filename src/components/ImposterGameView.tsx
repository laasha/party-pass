import React, { useState, useEffect } from 'react';
import { ShieldAlert, Users, Play, Clock, HelpCircle, Check, MapPin, Search, Sparkles, MessageSquare } from 'lucide-react';
import { GameIcon } from './GameIcons';
import { useGameStore } from '../store/useGameStore';
import { PlayerManager } from './PlayerManager';
import { FastStartPresets } from './FastStartPresets';
import { GameRulesMicroCard } from './GameRulesMicroCard';
import { PassPhoneModal } from './PassPhoneModal';
import { RoleRevealCard } from './RoleRevealCard';
import { TimerControl } from './TimerControl';
import { triggerVictoryFireworks, triggerConfetti } from '../utils/confetti';
import { useSoundEffects } from '../hooks/useSoundEffects';

const SAMPLE_QUESTIONS = [
  'ხშირად დადიხარ ამ ადგილას?',
  'რა ჩაცმულობაა შესაფერისი აქ ყოფნისას?',
  'დღის რომელ მონაკვეთშია ყველაზე მეტი ხალხი?',
  'ფული გჭირდება ამ ადგილას ყოფნისას?',
  'სუნი როგორია ამ ადგილას?',
  'ბავშვებთან ერთად მიხვიდოდი?',
  'ბოლო როდის იყავი ამ ადგილას?',
  'მუსიკა ისმის ხოლმე აქ?',
  'მარტო ხშირად ხარ ხოლმე ამ ადგილას თუ სხვებთან ერთად?',
  'ღამით თუ შეიძლება აქ ყოფნა?',
  'საკვები ან სასმელი ყიდება ამ ადგილას?',
  'საშიში ხომ არ არის აქ ყოფნა?',
  'ტრანსპორტით მიდიხარ ხოლმე თუ ფეხით?',
  'სელფის გადაიღებდი ამ ადგილას?',
  'აქ ყოფნისას ხმაურიანი ატმოსფეროა თუ სიჩუმე?',
  'ზაფხულში უფრო ხშირად დადიან აქ თუ ზამთარში?',
  'საქართველოს რომელ ქალაქში შეგვხვდება ეს ადგილი?',
  'სპეციალური ბილეთი გჭირდება შესასვლელად?',
  'აქ ყოფნისას დაჯდომა შეიძლება თუ ფეხზე დგახარ?',
  'სხვას ურჩევდი ამ ადგილის ეწვევას?',
  'აქ რაიმე განსაკუთრებული ნივთი ხომ არ გჭირდება?',
  'აქ ყოფნისას ტელეფონს იყენებ ხოლმე?',
  'აქ მუშაობენ ადამიანები თუ მხოლოდ ისვენებენ?',
  'აქ ყოფნა ძვირი ჯდება თუ უფასოა?',
  'ცუდი ამინდი თუ უშლის ხელს ამ ადგილას ყოფნას?',
  'აქ ყოფნისას განსაკუთრებული სუნამო ან სუნი იგრძნობა?',
  'აქ უცხოელ ტურისტებს ხშირად შეხვდები?',
  'აქ ყოფნისას წყალი არის ახლოს?',
  'აქ რაიმე წესების დაცვა მოგიწევს?',
  'აქ ყოფნისას ფორმაში უნდა იყო თუ ყოველდღიურ ტანსაცმელში?',
  'აქ ყოფნა 1 საათზე მეტხანს გრძელდება?',
  'აქ შესასვლელად რიგში დგომა საჭიროა?',
  'აქ ყოფნისას რაიმე ნივთის ყიდვა შეიძლება?',
  'აქ ყოფნისას შუქი კაშკაშებს თუ დაბნელებულია?',
  'აქ ყოფნისას სიცილი და ყვირილი მოსულა?'
];

export const ImposterGameView: React.FC = () => {
  const {
    gamePhase,
    players,
    config,
    setGameConfig,
    startGame,
    activePlayerIndex,
    nextPassPhoneStep,
    finishRoleReveal,
    currentLocation,
    imposterIds,
    votedPlayerId,
    castVote,
    addScore,
    syncLiveState,
    remoteVotes,
    clearRemoteVotes,
    submitRemoteVote,
    joinedRoomCode,
    resetToCatalog,
    restartSameGame
  } = useGameStore();

  const { playWin, playAlert, playCorrect, playWrong } = useSoundEffects();
  const [imposterGuess, setImposterGuess] = useState('');
  const [guessResult, setGuessResult] = useState<'CORRECT' | 'WRONG' | null>(null);
  const [suggestedQuestion, setSuggestedQuestion] = useState<string | null>(null);
  const [ballotMode, setBallotMode] = useState<'GROUP' | 'INDIVIDUAL'>('GROUP');
  const [voterIdx, setVoterIdx] = useState(0);
  const [voteTally, setVoteTally] = useState<Record<string, number>>({});

  const activePlayer = players[activePlayerIndex];

  useEffect(() => {
    if (gamePhase === 'DISCUSSION') {
      setVoteTally({});
      setVoterIdx(0);
      setGuessResult(null);
      setImposterGuess('');
      syncLiveState({ phase: 'DISCUSSION', timerDuration: config.timerDuration });
    } else if (gamePhase === 'VOTING') {
      setVoteTally({});
      setVoterIdx(0);
      clearRemoteVotes();
      syncLiveState({ phase: 'VOTING' });
    } else if (gamePhase === 'GAME_OVER') {
      const votedPlayer = players.find((p) => p.id === votedPlayerId);
      syncLiveState({ phase: 'GAME_OVER', votedPlayerId, location: currentLocation?.location });
      if (votedPlayer?.isImposter) {
        triggerVictoryFireworks();
        playWin();
      } else {
        playAlert();
      }
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [gamePhase, votedPlayerId]);

  // Category filter options
  const categories = [
    { id: 'all', label: 'ყველა კატეგორია 🌟' },
    { id: 'ქართული კულტურა', label: 'ქართული კულტურა 🍷' },
    { id: 'ყოველდღიური', label: 'ყოველდღიური 🏥' },
    { id: 'საქართველო', label: 'საქართველო 🏔️' },
    { id: 'ფანტასტიკა', label: 'ფანტასტიკა 🚀' }
  ];

  const handleVoteSelect = (playerId: string) => {
    if (joinedRoomCode) {
      submitRemoteVote(playerId);
      playCorrect();
      return;
    }
    if (ballotMode === 'GROUP') {
      castVote(playerId);
      return;
    }
    const nextTally = { ...voteTally, [playerId]: (voteTally[playerId] || 0) + 1 };
    setVoteTally(nextTally);
    playCorrect();
    if (voterIdx + 1 < players.length) {
      setVoterIdx(voterIdx + 1);
    } else {
      // Find player with most votes
      let topId = playerId;
      let topVotes = -1;
      Object.entries(nextTally).forEach(([pid, count]) => {
        if (count > topVotes) {
          topVotes = count;
          topId = pid;
        }
      });
      castVote(topId);
    }
  };

  const handleLocationGuessSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!currentLocation || !imposterGuess.trim()) return;
    const isMatch = currentLocation.location.toLowerCase().includes(imposterGuess.trim().toLowerCase());
    setGuessResult(isMatch ? 'CORRECT' : 'WRONG');
    if (isMatch) {
      playCorrect();
      triggerConfetti();
      if (imposterIds[0]) {
        addScore(imposterIds[0], 2);
      }
    } else {
      playWrong();
    }
  };

  const handleGetRandomQuestion = () => {
    const nextQ = SAMPLE_QUESTIONS[Math.floor(Math.random() * SAMPLE_QUESTIONS.length)];
    setSuggestedQuestion(nextQ);
  };

  // Render Setup Screen
  if (gamePhase === 'SETUP') {
    return (
      <div className="w-full max-w-2xl mx-auto p-4 text-white">
        
        {/* Game Title Header */}
        <div className="text-center mb-6">
          <div className="w-20 h-20 mx-auto rounded-3xl bg-slate-950/90 border border-red-500/40 flex items-center justify-center shadow-xl shadow-red-900/50 mb-3">
            <GameIcon gameType="IMPOSTER" size="lg" />
          </div>
          <h2 className="text-3xl font-black bg-gradient-to-r from-red-400 via-rose-300 to-amber-200 bg-clip-text text-transparent">
            იმპოსტერი (IMPOSTER) 🕵️
          </h2>
          <p className="text-xs text-slate-400 mt-1 max-w-md mx-auto">
            ერთ-ერთი თქვენგანი არის იმპოსტერი, რომელმაც არ იცის საიდუმლო ლოკაცია! დასვით კითხვები და იპოვეთ შპიონი.
          </p>
        </div>

        {/* Micro Rules Card & Fast Start Presets */}
        <GameRulesMicroCard gameType="IMPOSTER" />
        <FastStartPresets />

        {/* Player Setup Section */}
        <div className="mb-6">
          <PlayerManager />
        </div>

        {/* Settings Box */}
        <div className="bg-slate-900 border border-slate-800 rounded-2xl p-5 mb-6 shadow-xl space-y-4">
          <h3 className="font-bold text-sm text-slate-300 flex items-center gap-1.5">
            <Clock className="w-4 h-4 text-purple-400" />
            თამაშის პარამეტრები
          </h3>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            
            {/* Imposters Count */}
            <div>
              <label className="text-xs text-slate-400 font-semibold block mb-1.5">
                იმპოსტერების რაოდენობა
              </label>
              <div className="flex gap-2">
                {[1, 2].map((num) => (
                  <button
                    key={num}
                    id={`config-imposter-count-${num}`}
                    type="button"
                    onClick={() => setGameConfig({ imposterCount: num })}
                    className={`flex-1 py-2 rounded-xl text-xs font-bold border transition ${
                      config.imposterCount === num
                        ? 'bg-red-600/30 text-red-300 border-red-500/50'
                        : 'bg-slate-800 text-slate-400 border-slate-700'
                    }`}
                  >
                    {num} იმპოსტერი
                  </button>
                ))}
              </div>
            </div>

            {/* Discussion Timer */}
            <div>
              <label className="text-xs text-slate-400 font-semibold block mb-1.5">
                განხილვის ტაიმერი (წამებში)
              </label>
              <select
                id="config-timer-duration"
                value={config.timerDuration}
                onChange={(e) => setGameConfig({ timerDuration: Number(e.target.value) })}
                className="w-full bg-slate-800 border border-slate-700 rounded-xl px-3.5 py-2 text-xs font-semibold text-white focus:outline-none focus:ring-2 focus:ring-purple-500"
              >
                <option value={60}>60 წამი (1 წუთი)</option>
                <option value={120}>120 წამი (2 წუთი)</option>
                <option value={180}>180 წამი (3 წუთი)</option>
                <option value={300}>300 წამი (5 წუთი)</option>
              </select>
            </div>

          </div>

          {/* Category Selector */}
          <div>
            <label className="text-xs text-slate-400 font-semibold block mb-1.5">
              ლოკაციების კატეგორია
            </label>
            <div className="flex flex-wrap gap-1.5">
              {categories.map((cat) => (
                <button
                  key={cat.id}
                  id={`cat-btn-${cat.id}`}
                  type="button"
                  onClick={() => setGameConfig({ category: cat.id })}
                  className={`px-3 py-1.5 rounded-xl text-xs font-semibold border transition ${
                    config.category === cat.id
                      ? 'bg-purple-600/30 text-purple-300 border-purple-500/50'
                      : 'bg-slate-800 text-slate-400 border-slate-700'
                  }`}
                >
                  {cat.label}
                </button>
              ))}
            </div>
          </div>

        </div>

        {/* Start Game Button */}
        <button
          id="start-imposter-game-btn"
          onClick={startGame}
          disabled={players.length < 3}
          className={`w-full py-4 font-black rounded-2xl shadow-lg flex items-center justify-center gap-2 text-base transition active:scale-95 ${
            players.length >= 3
              ? 'bg-gradient-to-r from-red-600 via-rose-600 to-amber-500 hover:from-red-500 hover:to-amber-400 text-white shadow-red-900/40 cursor-pointer'
              : 'bg-slate-800 text-slate-500 border border-slate-700 cursor-not-allowed'
          }`}
        >
          <Play className="w-5 h-5 fill-current" />
          <span>თამაშის დაწყება</span>
        </button>
      </div>
    );
  }

  // Pass Phone Overlay
  if (gamePhase === 'PASS_PHONE' && activePlayer) {
    return <PassPhoneModal player={activePlayer} onReady={nextPassPhoneStep} />;
  }

  // Role Reveal Screen
  if (gamePhase === 'REVEAL_ROLE' && activePlayer) {
    return (
      <RoleRevealCard
        player={activePlayer}
        gameType="IMPOSTER"
        location={currentLocation}
        onDone={finishRoleReveal}
      />
    );
  }

  // Discussion Phase
  if (gamePhase === 'DISCUSSION') {
    return (
      <div className="w-full max-w-xl mx-auto p-4 text-white text-center">
        
        <div className="mb-4">
          <span className="text-xs font-bold uppercase tracking-wider text-purple-400 block mb-1">
            ეტაპი 2 • განხილვა
          </span>
          <h2 className="text-2xl font-extrabold">ყველამ ნახა თავისი როლი! 🗣️</h2>
          <p className="text-xs text-slate-400 mt-1">
            დასვით კითხვები მორიგეობით. ეცადეთ არ გასცეთ ლოკაცია, მაგრამ იპოვოთ ის, ვისაც წარმოდგენა არ აქვს!
          </p>
        </div>

        {/* Timer */}
        <div className="mb-6">
          <TimerControl key={`imposter-timer-${currentLocation?.id || 'default'}`} durationSeconds={config.timerDuration} />
        </div>

        {/* Question Helper Box */}
        <div className="bg-slate-900/90 border border-slate-800 p-4 rounded-2xl mb-4 text-left text-xs space-y-3 text-slate-300">
          <div className="flex items-center justify-between">
            <h4 className="font-bold text-amber-300 flex items-center gap-1.5">
              <MessageSquare className="w-4 h-4 text-amber-400" />
              კითხვის ასისტენტი 💡
            </h4>
            <button
              id="get-random-imposter-q-btn"
              onClick={handleGetRandomQuestion}
              className="px-2.5 py-1 bg-amber-500/20 hover:bg-amber-500/30 text-amber-300 border border-amber-500/40 rounded-lg text-[11px] font-bold transition flex items-center gap-1"
            >
              <Sparkles className="w-3 h-3" />
              <span>კითხვის გენერირება</span>
            </button>
          </div>

          {suggestedQuestion ? (
            <div className="bg-slate-950 p-3 rounded-xl border border-amber-500/30 text-amber-200 font-semibold text-sm">
              "{suggestedQuestion}"
            </div>
          ) : (
            <p className="text-slate-400 text-[11px]">
              დააჭირეთ ღილაკს, თუ არ იცით რა კითხვა დასვათ ისე, რომ ლოკაცია არ გასცეთ.
            </p>
          )}
        </div>

        {/* Instructions box */}
        <div className="bg-slate-900/90 border border-slate-800 p-4 rounded-2xl mb-6 text-left text-xs space-y-2 text-slate-300">
          <h4 className="font-bold text-purple-300 flex items-center gap-1">
            <HelpCircle className="w-4 h-4 text-purple-400" />
            როგორ ვითამაშოთ?
          </h4>
          <ul className="list-disc list-inside space-y-1 text-slate-400">
            <li>ნებისმიერ მოทამაშეს შეუძლია დაუსვას კითხვა სხვას (მაგ: "ხშირად დადიხარ ამ ადგილას?").</li>
            <li>იმპოსტერმა უნდა მოიტყუოს ისე, რომ ეჭვი არ მიიტანონ!</li>
            <li>როცა ტაიმერი ამოიწურება, გადადით ხმის მიცემაზე!</li>
          </ul>
        </div>

        <button
          id="start-imposter-voting-btn"
          onClick={() => useGameStore.getState().startVoting()}
          className="w-full py-4 bg-gradient-to-r from-red-600 to-rose-600 hover:from-red-500 hover:to-rose-500 text-white font-extrabold rounded-2xl shadow-lg shadow-red-900/30 flex items-center justify-center gap-2 text-base transition active:scale-95 cursor-pointer"
        >
          <Users className="w-5 h-5" />
          <span>ხმის მიცემაზე გადასვლა 🗳️</span>
        </button>

      </div>
    );
  }

  // Voting Phase
  if (gamePhase === 'VOTING') {
    return (
      <div className="w-full max-w-xl mx-auto p-4 text-white text-center">
        
        <div className="mb-6">
          <span className="text-xs font-bold uppercase tracking-wider text-red-400 block mb-1">
            ეტაპი 3 • ხმის მიცემა
          </span>
          <h2 className="text-2xl font-black">ვისზე მიგაქვთ ეჭვი? 🗳️</h2>
          <p className="text-xs text-slate-400 mt-1">
            {ballotMode === 'GROUP'
              ? 'აირჩიეთ მოთამაშე, რომელსაც ჯგუფი თვლის იმპოსტერად!'
              : `ფარული ხმა: ${players[voterIdx]?.name}-ის ჯერია (${voterIdx + 1}/${players.length})`}
          </p>

          {/* Ballot Mode Toggle */}
          <div className="inline-flex mt-3 p-1 bg-slate-900 border border-slate-800 rounded-xl gap-1">
            <button
              type="button"
              onClick={() => { setBallotMode('GROUP'); setVoteTally({}); setVoterIdx(0); }}
              className={`px-3 py-1 rounded-lg text-[11px] font-bold transition cursor-pointer ${
                ballotMode === 'GROUP' ? 'bg-red-600 text-white' : 'text-slate-400 hover:text-white'
              }`}
            >
              ჯგუფური არჩევა
            </button>
            <button
              type="button"
              onClick={() => { setBallotMode('INDIVIDUAL'); setVoteTally({}); setVoterIdx(0); }}
              className={`px-3 py-1 rounded-lg text-[11px] font-bold transition cursor-pointer ${
                ballotMode === 'INDIVIDUAL' ? 'bg-red-600 text-white' : 'text-slate-400 hover:text-white'
              }`}
            >
              ფარული ხმები (1-by-1)
            </button>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-6">
          {players.map((p) => (
            <button
              key={p.id}
              id={`vote-player-btn-${p.id}`}
              onClick={() => handleVoteSelect(p.id)}
              className="bg-slate-900 hover:bg-red-950/40 border border-slate-800 hover:border-red-500/60 p-4 rounded-2xl transition flex items-center justify-between text-left group"
            >
              <div className="flex items-center gap-3">
                <div 
                  className="w-9 h-9 rounded-xl flex items-center justify-center font-bold text-white shadow-sm"
                  style={{ backgroundColor: p.avatarColor || '#8B5CF6' }}
                >
                  {p.name.charAt(0)}
                </div>
                <span className="font-extrabold text-white group-hover:text-red-300 text-base">
                  {p.name}
                </span>
              </div>
              <div className="flex items-center gap-2">
                {(remoteVotes[p.id] || 0) > 0 && (
                  <span className="px-2 py-0.5 rounded-full bg-red-600/30 border border-red-500/50 text-red-200 text-xs font-black">
                    +{remoteVotes[p.id]}
                  </span>
                )}
                <Check className="w-5 h-5 text-slate-600 group-hover:text-red-400" />
              </div>
            </button>
          ))}
        </div>

      </div>
    );
  }

  // Game Over / Reveal Phase
  if (gamePhase === 'GAME_OVER') {
    const votedPlayer = players.find((p) => p.id === votedPlayerId);
    const wasVotedImposter = votedPlayer?.isImposter;
    const actualImposters = players.filter((p) => p.isImposter);

    return (
      <div className="w-full max-w-xl mx-auto p-4 text-white text-center">
        
        {/* Outcome Banner */}
        <div className="mb-6">
          <div className={`w-20 h-20 mx-auto rounded-3xl flex items-center justify-center shadow-xl mb-3 ${
            wasVotedImposter ? 'bg-emerald-600 text-white shadow-emerald-900/40' : 'bg-red-600 text-white shadow-red-900/40'
          }`}>
            <ShieldAlert className="w-10 h-10" />
          </div>

          <h2 className="text-3xl font-black mb-1">
            {wasVotedImposter ? 'ჯგუფმა გაიმარჯვა! 🎉' : 'იმპოსტერმა მოგატყუათ! 🕵️'}
          </h2>
          <p className="text-xs text-slate-300">
            ხმა მიეცით: <strong className="text-amber-300">{votedPlayer?.name || 'არავის'}</strong>-ს
          </p>
        </div>

        {/* Revealed Secret Location & Imposters */}
        <div className="bg-slate-900 border border-slate-800 rounded-3xl p-5 mb-6 text-left space-y-4">
          
          <div className="flex items-center gap-3 bg-slate-950/80 p-3.5 rounded-2xl border border-slate-800">
            <MapPin className="w-6 h-6 text-purple-400 flex-shrink-0" />
            <div>
              <span className="text-[10px] text-slate-400 font-bold uppercase tracking-widest block">
                საიდუმლო ლოკაცია იყო
              </span>
              <h3 className="text-xl font-black text-amber-300">{currentLocation?.location}</h3>
            </div>
          </div>

          <div className="bg-slate-950/80 p-3.5 rounded-2xl border border-slate-800">
            <span className="text-[10px] text-slate-400 font-bold uppercase tracking-widest block mb-2">
              ნამდვილი იმპოსტერი იყო
            </span>
            <div className="flex flex-wrap gap-2">
              {actualImposters.map((imp) => (
                <span key={imp.id} className="bg-red-950/80 border border-red-800 text-red-300 px-3 py-1 rounded-xl text-sm font-bold flex items-center gap-1.5">
                  🕵️ {imp.name}
                </span>
              ))}
            </div>
          </div>

          {/* Optional: Imposter Location Guess Challenge */}
          <div className="border-t border-slate-800 pt-4">
            <h4 className="text-xs font-bold text-slate-300 mb-2 flex items-center gap-1.5">
              <Search className="w-4 h-4 text-indigo-400" />
              იმპოსტერის გამოცნობის შანსი:
            </h4>

            <form onSubmit={handleLocationGuessSubmit} className="flex gap-2">
              <input
                id="imposter-location-guess-input"
                type="text"
                placeholder="რომელი ლოკაცია იყო?..."
                value={imposterGuess}
                onChange={(e) => setImposterGuess(e.target.value)}
                className="flex-1 bg-slate-950 border border-slate-800 rounded-xl px-3.5 py-2 text-xs text-white placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-purple-500"
              />
              <button
                id="imposter-location-guess-btn"
                type="submit"
                className="px-4 py-2 bg-indigo-600 hover:bg-indigo-500 text-xs font-bold rounded-xl"
              >
                შემოწმება
              </button>
            </form>

            {guessResult && (
              <div className={`mt-2 p-2.5 rounded-xl text-xs font-bold ${
                guessResult === 'CORRECT' ? 'bg-emerald-950 border border-emerald-800 text-emerald-300' : 'bg-red-950 border border-red-800 text-red-300'
              }`}>
                {guessResult === 'CORRECT' ? 'სწორია! იმპოსტერმა გამოიცნო ლოკაცია! 🎯' : 'არასწორია! ❌'}
              </div>
            )}
          </div>

        </div>

        {/* Action Buttons */}
        <div className="flex flex-col sm:flex-row gap-3">
          <button
            id="play-again-imposter-btn"
            onClick={restartSameGame}
            className="flex-1 py-3.5 bg-gradient-to-r from-red-600 to-rose-600 hover:from-red-500 hover:to-rose-500 text-white font-black rounded-2xl shadow-lg transition active:scale-95 cursor-pointer"
          >
            ხელახლა თამაში
          </button>
          <button
            id="imposter-catalog-btn"
            onClick={resetToCatalog}
            className="py-3.5 px-6 bg-slate-800 hover:bg-slate-700 font-bold rounded-2xl border border-slate-700 transition cursor-pointer"
          >
            მთავარზე
          </button>
        </div>

      </div>
    );
  }

  // Fallback default setup rendering if phase is not explicitly matching
  return (
    <div className="w-full max-w-2xl mx-auto p-4 text-white">
      <div className="text-center mb-6">
        <div className="w-16 h-16 mx-auto rounded-2xl bg-gradient-to-tr from-red-600 via-rose-500 to-orange-400 flex items-center justify-center shadow-lg shadow-red-900/40 mb-3">
          <ShieldAlert className="w-8 h-8 text-white" />
        </div>
        <h2 className="text-3xl font-black bg-gradient-to-r from-red-400 via-rose-300 to-amber-200 bg-clip-text text-transparent">
          იმპოსტერი (IMPOSTER) 🕵️
        </h2>
        <p className="text-xs text-slate-400 mt-1 max-w-md mx-auto">
          ერთ-ერთი თქვენგანი არის იმპოსტერი, რომელმაც არ იცის საიდუმლო ლოკაცია! დასვით კითხვები და იპოვეთ შპიონი.
        </p>
      </div>

      <div className="mb-6">
        <PlayerManager />
      </div>

      <button
        id="start-imposter-game-fallback-btn"
        onClick={startGame}
        disabled={players.length < 3}
        className={`w-full py-4 font-black rounded-2xl shadow-lg flex items-center justify-center gap-2 text-base transition active:scale-95 ${
          players.length >= 3
            ? 'bg-gradient-to-r from-red-600 via-rose-600 to-amber-500 hover:from-red-500 hover:to-amber-400 text-white shadow-red-900/40 cursor-pointer'
            : 'bg-slate-800 text-slate-500 border border-slate-700 cursor-not-allowed'
        }`}
      >
        <Play className="w-5 h-5 fill-current" />
        <span>თამაშის დაწყება</span>
      </button>
    </div>
  );
};

