import React, { useState, useEffect } from 'react';
import { Tv, QrCode, Users, Trophy, Play, Pause, RefreshCw, Volume2, Sparkles, X, ArrowLeft, Cast, MonitorUp } from 'lucide-react';
import { useGameStore } from '../store/useGameStore';
import { GameIcon } from './GameIcons';
import { QrCodeImage } from './QrCodeImage';

interface SmartTVHostViewProps {
  onClose: () => void;
}

export const SmartTVHostView: React.FC<SmartTVHostViewProps> = ({ onClose }) => {
  const { config, players, activePlayerIndex, liveBroadcastPayload, roomCode } = useGameStore();
  const [tvTimer, setTvTimer] = useState(60);
  const [isTimerRunning, setIsTimerRunning] = useState(false);
  const [isCasting, setIsCasting] = useState(false);

  const handleCastToTV = async () => {
    try {
      const presentationUrl = `${window.location.origin}/?tv=true#tv`;
      if ('PresentationRequest' in window) {
        const request = new (window as any).PresentationRequest([presentationUrl]);
        request.addEventListener('connectionavailable', () => {
          setIsCasting(true);
        });
        await request.start();
        setIsCasting(true);
      } else if (navigator.mediaDevices && 'getDisplayMedia' in navigator.mediaDevices) {
        await navigator.mediaDevices.getDisplayMedia({ video: true });
        setIsCasting(true);
      } else {
        window.open(presentationUrl, '_blank');
      }
    } catch (err) {
      console.log('[Chromecast] Cast request cancelled or handled:', err);
    }
  };

  useEffect(() => {
    let interval: any = null;
    if (isTimerRunning && tvTimer > 0) {
      interval = setInterval(() => setTvTimer((prev) => prev - 1), 1000);
    } else if (tvTimer === 0) {
      setIsTimerRunning(false);
    }
    return () => clearInterval(interval);
  }, [isTimerRunning, tvTimer]);

  const currentPlayer = players.length > 0 ? players[(activePlayerIndex || 0) % players.length] : null;
  const sortedPlayers = [...players].sort((a, b) => b.score - a.score);

  return (
    <div className="fixed inset-0 z-50 bg-slate-950 text-white flex flex-col justify-between p-8 overflow-hidden select-none">
      
      {/* Top Header Bar */}
      <div className="flex items-center justify-between border-b border-slate-800/80 pb-6">
        <div className="flex items-center gap-4">
          <div className="w-16 h-16 rounded-2xl bg-gradient-to-tr from-purple-600 via-pink-600 to-amber-500 p-0.5 shadow-xl shadow-purple-900/40">
            <div className="w-full h-full bg-slate-950 rounded-[14px] flex items-center justify-center">
              <Tv className="w-8 h-8 text-amber-400" />
            </div>
          </div>
          <div>
            <h1 className="text-3xl font-black tracking-wider bg-gradient-to-r from-amber-300 via-rose-300 to-purple-300 bg-clip-text text-transparent uppercase">
              SMART TV HOST MODE 📺
            </h1>
            <p className="text-sm font-semibold text-slate-400 mt-0.5">
              დიდი ეკრანის რეჟიმი • {config.gameType || 'წვეულების თამაში'}
            </p>
          </div>
        </div>

        {/* Room Join QR Code Info Box */}
        <div className="flex items-center gap-6 bg-slate-900/90 border border-slate-800 px-6 py-3 rounded-2xl shadow-xl">
          <div className="w-16 h-16 bg-white rounded-xl p-1 flex items-center justify-center shadow-md shrink-0">
            <QrCodeImage
              value={`${typeof window !== 'undefined' ? window.location.origin : 'https://sufra.fun'}/?join=${roomCode}`}
              size={120}
              className="w-14 h-14 rounded-lg"
            />
          </div>
          <div>
            <span className="text-xs font-bold text-amber-400 uppercase tracking-widest block">
              შემოუერთდით ტელეფონით 📱
            </span>
            <span className="text-2xl font-black tracking-widest text-white font-mono">
              SUFRA.FUN
            </span>
            <span className="text-xs font-mono text-purple-400 font-bold block">
              ოთახის კოდი: {roomCode}
            </span>
          </div>

          {/* Chromecast / Screen Share Button */}
          <button
            onClick={handleCastToTV}
            className={`px-4 py-3 rounded-2xl font-black text-xs flex items-center gap-2 border transition active:scale-95 cursor-pointer shadow-lg ${
              isCasting
                ? 'bg-emerald-600 text-white border-emerald-400'
                : 'bg-gradient-to-r from-purple-600 via-indigo-600 to-amber-500 hover:from-purple-500 hover:to-amber-400 text-slate-950 border-amber-400'
            }`}
            title="Chromecast / AirPlay / TV-ზე გაზიარება"
          >
            <Cast className="w-5 h-5 animate-pulse" />
            <span>{isCasting ? '🟢 TV-ზე გადაიცემა' : '📡 Chromecast / TV გაზიარება'}</span>
          </button>

          <button
            onClick={onClose}
            className="ml-2 p-3 bg-slate-800 hover:bg-slate-700 rounded-xl text-slate-400 hover:text-white transition cursor-pointer"
            title="TV რეჟიმის დახურვა"
          >
            <X className="w-6 h-6" />
          </button>
        </div>
      </div>

      {/* Main Center TV Arena */}
      <div className="my-auto grid grid-cols-12 gap-8 items-center py-6">
        
        {/* Left 7 Cols: Active Turn & Main Giant Timer */}
        <div className="col-span-7 bg-gradient-to-b from-slate-900/90 to-slate-950 border border-slate-800 rounded-3xl p-8 shadow-2xl flex flex-col items-center justify-center text-center relative overflow-hidden min-h-[440px]">
          
          {/* Active Game Icon & Name */}
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-purple-950/80 border border-purple-800 text-purple-300 text-xs font-black tracking-widest uppercase mb-4">
            <GameIcon gameType={config.gameType || 'ALIAS'} size="sm" />
            <span>{config.gameType || 'PARTY PASS'}</span>
            {liveBroadcastPayload?.phase && (
              <span className="px-2 py-0.5 rounded-md bg-amber-500/20 text-amber-300 text-[10px]">
                {liveBroadcastPayload.phase}
              </span>
            )}
          </div>

          {liveBroadcastPayload && (liveBroadcastPayload.topic || liveBroadcastPayload.category || liveBroadcastPayload.speaker || liveBroadcastPayload.actor) && (
            <div className="mb-4 px-4 py-2 rounded-2xl bg-slate-950/80 border border-amber-500/30 text-amber-200 text-sm font-bold max-w-md">
              {liveBroadcastPayload.topic && <div>🎯 {liveBroadcastPayload.topic}</div>}
              {liveBroadcastPayload.category && <div>💣 {liveBroadcastPayload.category}</div>}
              {(liveBroadcastPayload.speaker || liveBroadcastPayload.actor) && (
                <div className="text-xs text-purple-300 mt-0.5">
                  🎤 {liveBroadcastPayload.speaker || liveBroadcastPayload.actor}
                </div>
              )}
            </div>
          )}

          {/* Current Player Banner */}
          {currentPlayer ? (
            <div className="space-y-2 mb-6">
              <span className="text-xs font-extrabold text-amber-400 uppercase tracking-widest">
                ამჟამინდელი სვლა 🎯
              </span>
              <h2 className="text-5xl font-black text-white tracking-tight drop-shadow-md">
                {currentPlayer.name}
              </h2>
            </div>
          ) : (
            <div className="space-y-2 mb-6">
              <h2 className="text-3xl font-black text-slate-300">
                დაასკანერეთ QR კოდი ტელეფონით 📱
              </h2>
            </div>
          )}

          {/* Massive TV Timer Ring */}
          <div className="relative w-48 h-48 flex items-center justify-center my-2">
            <svg className="w-full h-full -rotate-90 transform" viewBox="0 0 100 100">
              <circle
                cx="50"
                cy="50"
                r="42"
                className="stroke-slate-800"
                strokeWidth="8"
                fill="none"
              />
              <circle
                cx="50"
                cy="50"
                r="42"
                className="stroke-amber-400 transition-all duration-1000 ease-linear"
                strokeWidth="8"
                strokeDasharray="264"
                strokeDashoffset={264 - (264 * tvTimer) / 60}
                strokeLinecap="round"
                fill="none"
              />
            </svg>
            <div className="absolute flex flex-col items-center justify-center">
              <span className="text-6xl font-black font-mono text-white tracking-tighter">
                {tvTimer}s
              </span>
              <span className="text-[10px] font-extrabold text-slate-400 uppercase tracking-widest">
                წამი დარჩა
              </span>
            </div>
          </div>

          {/* TV Timer Controls */}
          <div className="flex items-center gap-3 mt-6">
            <button
              onClick={() => setIsTimerRunning(!isTimerRunning)}
              className="py-3 px-6 rounded-2xl bg-gradient-to-r from-amber-500 to-orange-500 hover:from-amber-400 hover:to-orange-400 text-slate-950 font-black text-sm shadow-lg flex items-center gap-2 transition active:scale-95 cursor-pointer"
            >
              {isTimerRunning ? <Pause className="w-5 h-5" /> : <Play className="w-5 h-5" />}
              <span>{isTimerRunning ? 'პაუზა' : 'ტაიმერის დაწყება'}</span>
            </button>

            <button
              onClick={() => setTvTimer(60)}
              className="p-3 rounded-2xl bg-slate-800 hover:bg-slate-700 text-slate-300 transition active:scale-95 cursor-pointer"
              title="ტაიმერის განახლება"
            >
              <RefreshCw className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Right 5 Cols: Live Score Leaderboard */}
        <div className="col-span-5 bg-slate-900/80 border border-slate-800 rounded-3xl p-6 shadow-2xl flex flex-col justify-between min-h-[440px]">
          <div>
            <div className="flex items-center justify-between pb-4 border-b border-slate-800">
              <h3 className="font-black text-lg text-white flex items-center gap-2">
                <Trophy className="w-5 h-5 text-amber-400" />
                <span>ქულების ლიდერბორდი</span>
              </h3>
              <span className="text-xs font-bold text-slate-400 flex items-center gap-1">
                <Users className="w-4 h-4 text-purple-400" />
                <span>{players.length} მოთამაშე</span>
              </span>
            </div>

            <div className="space-y-3 mt-4 max-h-[300px] overflow-y-auto pr-1">
              {sortedPlayers.length > 0 ? (
                sortedPlayers.map((p, idx) => (
                  <div
                    key={p.id}
                    className={`flex items-center justify-between p-3.5 rounded-2xl border transition ${
                      idx === 0
                        ? 'bg-gradient-to-r from-amber-500/20 via-amber-500/10 to-transparent border-amber-500/50 text-amber-200'
                        : 'bg-slate-950/60 border-slate-800/80 text-slate-200'
                    }`}
                  >
                    <div className="flex items-center gap-3">
                      <span className={`w-8 h-8 rounded-xl font-black text-sm flex items-center justify-center ${
                        idx === 0 ? 'bg-amber-400 text-slate-950 shadow-md' : 'bg-slate-800 text-slate-400'
                      }`}>
                        {idx + 1}
                      </span>
                      <span className="font-bold text-base">{p.name}</span>
                    </div>

                    <span className="font-mono font-black text-lg text-amber-400">
                      {p.score} ქ
                    </span>
                  </div>
                ))
              ) : (
                <div className="text-center py-10 text-slate-500">
                  <p className="text-sm font-semibold">მოთამაშეები ჯერ არ არიან დამატებული.</p>
                </div>
              )}
            </div>
          </div>

          <div className="pt-4 border-t border-slate-800 text-center">
            <span className="text-xs text-slate-500 font-medium">
              Sufra.fun • Smart TV Host Controller Mode
            </span>
          </div>
        </div>
      </div>

      {/* Bottom Footer Bar */}
      <div className="flex items-center justify-between border-t border-slate-800/80 pt-4 text-xs font-semibold text-slate-500">
        <div className="flex items-center gap-2">
          <span className="w-2.5 h-2.5 rounded-full bg-emerald-400 animate-ping" />
          <span className="text-slate-400 font-bold">LIVE ONLINE SYNC READY</span>
        </div>

        <div>
          <span>დააჭირეთ F11-ს Smart TV-ზე სრულ ეკრანზე გადასასვლელად</span>
        </div>
      </div>
    </div>
  );
};
