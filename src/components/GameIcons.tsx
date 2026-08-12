import React from 'react';
import { GameType } from '../types';

interface GameIconProps {
  gameType: GameType;
  className?: string;
  size?: 'sm' | 'md' | 'lg' | 'xl';
}

export const GameIcon: React.FC<GameIconProps> = ({ gameType, className = '', size = 'md' }) => {
  const sizeClasses = {
    sm: 'w-8 h-8',
    md: 'w-12 h-12',
    lg: 'w-16 h-16',
    xl: 'w-24 h-24',
  }[size];

  switch (gameType) {
    case 'IMPOSTER':
      return (
        <div className={`relative flex items-center justify-center ${sizeClasses} ${className}`}>
          <svg viewBox="0 0 100 100" className="w-full h-full drop-shadow-[0_0_12px_rgba(239,68,68,0.6)]">
            <defs>
              <linearGradient id="imposterGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#ef4444" />
                <stop offset="50%" stopColor="#b91c1c" />
                <stop offset="100%" stopColor="#450a0a" />
              </linearGradient>
            </defs>
            <circle cx="50" cy="50" r="44" fill="url(#imposterGrad)" stroke="#fca5a5" strokeWidth="2" />
            <circle cx="50" cy="50" r="34" fill="none" stroke="rgba(255,255,255,0.2)" strokeDasharray="4 4" />
            {/* Target Crosshair */}
            <path d="M 50 16 L 50 28 M 50 72 L 50 84 M 16 50 L 28 50 M 72 50 L 84 50" stroke="#fca5a5" strokeWidth="3" strokeLinecap="round" />
            {/* Stealth Spy Visor */}
            <rect x="28" y="38" width="44" height="20" rx="10" fill="#0f172a" stroke="#ef4444" strokeWidth="2" />
            <ellipse cx="50" cy="48" rx="14" ry="6" fill="#38bdf8" opacity="0.9" />
            <circle cx="54" cy="46" r="3" fill="#ffffff" />
          </svg>
        </div>
      );

    case 'ALIAS':
      return (
        <div className={`relative flex items-center justify-center ${sizeClasses} ${className}`}>
          <svg viewBox="0 0 100 100" className="w-full h-full drop-shadow-[0_0_12px_rgba(245,158,11,0.6)]">
            <defs>
              <linearGradient id="aliasGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#fbbf24" />
                <stop offset="60%" stopColor="#f59e0b" />
                <stop offset="100%" stopColor="#d97706" />
              </linearGradient>
            </defs>
            <rect x="10" y="14" width="80" height="60" rx="18" fill="url(#aliasGrad)" stroke="#fef08a" strokeWidth="2" />
            <polygon points="30,74 45,74 35,90" fill="#f59e0b" />
            {/* Dynamic Lightning / Speech Cards */}
            <rect x="24" y="28" width="30" height="14" rx="4" fill="#ffffff" opacity="0.9" />
            <rect x="46" y="46" width="30" height="14" rx="4" fill="#0f172a" opacity="0.9" />
            <path d="M 40 32 L 60 52" stroke="#ef4444" strokeWidth="3" strokeLinecap="round" />
            <path d="M 52 24 L 46 44 L 56 44 L 48 64" fill="none" stroke="#ffffff" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </div>
      );

    case 'CHAMELEON':
      return (
        <div className={`relative flex items-center justify-center ${sizeClasses} ${className}`}>
          <svg viewBox="0 0 100 100" className="w-full h-full drop-shadow-[0_0_12px_rgba(16,185,129,0.6)]">
            <defs>
              <linearGradient id="chamGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#10b981" />
                <stop offset="50%" stopColor="#14b8a6" />
                <stop offset="100%" stopColor="#065f46" />
              </linearGradient>
            </defs>
            <circle cx="50" cy="50" r="44" fill="url(#chamGrad)" stroke="#6ee7b7" strokeWidth="2" />
            {/* 4x4 Grid Matrix */}
            <g fill="none" stroke="rgba(255,255,255,0.4)" strokeWidth="1.5">
              <rect x="26" y="26" width="48" height="48" rx="6" />
              <line x1="38" y1="26" x2="38" y2="74" />
              <line x1="50" y1="26" x2="50" y2="74" />
              <line x1="62" y1="26" x2="62" y2="74" />
              <line x1="26" y1="38" x2="74" y2="38" />
              <line x1="26" y1="50" x2="74" y2="50" />
              <line x1="26" y1="62" x2="74" y2="62" />
            </g>
            {/* Chameleon Eye Spot */}
            <circle cx="50" cy="50" r="10" fill="#fef08a" stroke="#0f172a" strokeWidth="2" />
            <circle cx="50" cy="50" r="4" fill="#0f172a" />
          </svg>
        </div>
      );

    case 'TRUTH_OR_DARE':
      return (
        <div className={`relative flex items-center justify-center ${sizeClasses} ${className}`}>
          <svg viewBox="0 0 100 100" className="w-full h-full drop-shadow-[0_0_12px_rgba(236,72,153,0.6)]">
            <defs>
              <linearGradient id="todGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#ec4899" />
                <stop offset="50%" stopColor="#e11d48" />
                <stop offset="100%" stopColor="#881337" />
              </linearGradient>
            </defs>
            <path d="M 50 6 L 90 26 L 90 74 L 50 94 L 10 74 L 10 26 Z" fill="url(#todGrad)" stroke="#f472b6" strokeWidth="2" />
            {/* Split Flame & Star */}
            <path d="M 46 25 C 46 25 30 40 30 55 C 30 65 38 72 46 72 C 42 66 44 58 48 52 C 48 52 50 60 54 62 C 58 56 56 46 46 25 Z" fill="#fef08a" />
            <polygon points="68,32 72,42 82,44 74,51 77,61 68,55 59,61 62,51 54,44 64,42" fill="#ffffff" />
          </svg>
        </div>
      );

    case 'NEVER_HAVE_I_EVER':
      return (
        <div className={`relative flex items-center justify-center ${sizeClasses} ${className}`}>
          <svg viewBox="0 0 100 100" className="w-full h-full drop-shadow-[0_0_12px_rgba(168,85,247,0.6)]">
            <defs>
              <linearGradient id="nhieGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#a855f7" />
                <stop offset="50%" stopColor="#7e22ce" />
                <stop offset="100%" stopColor="#3b0764" />
              </linearGradient>
            </defs>
            <circle cx="50" cy="50" r="44" fill="url(#nhieGrad)" stroke="#c084fc" strokeWidth="2" />
            {/* Party Cocktail Glass */}
            <path d="M 30 30 L 70 30 L 50 60 Z" fill="#f472b6" opacity="0.8" stroke="#ffffff" strokeWidth="2" />
            <line x1="50" y1="60" x2="50" y2="78" stroke="#ffffff" strokeWidth="3" />
            <line x1="38" y1="78" x2="62" y2="78" stroke="#ffffff" strokeWidth="3" strokeLinecap="round" />
            {/* Straw & Bubbles */}
            <line x1="56" y1="20" x2="44" y2="50" stroke="#fef08a" strokeWidth="2.5" strokeLinecap="round" />
            <circle cx="42" cy="40" r="2.5" fill="#ffffff" />
            <circle cx="54" cy="36" r="3.5" fill="#ffffff" />
          </svg>
        </div>
      );

    case 'MOST_LIKELY_TO':
      return (
        <div className={`relative flex items-center justify-center ${sizeClasses} ${className}`}>
          <svg viewBox="0 0 100 100" className="w-full h-full drop-shadow-[0_0_12px_rgba(249,115,22,0.6)]">
            <defs>
              <linearGradient id="mltGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#f97316" />
                <stop offset="50%" stopColor="#ea580c" />
                <stop offset="100%" stopColor="#7c2d12" />
              </linearGradient>
            </defs>
            <circle cx="50" cy="50" r="44" fill="url(#mltGrad)" stroke="#ffedd5" strokeWidth="2" />
            {/* Target Finger Point */}
            <circle cx="50" cy="50" r="30" fill="none" stroke="#fef08a" strokeWidth="3" strokeDasharray="6 4" />
            <circle cx="50" cy="50" r="14" fill="#ffffff" opacity="0.9" />
            <path d="M 50 20 L 50 36 M 50 64 L 50 80 M 20 50 L 36 50 M 64 50 L 80 50" stroke="#ffffff" strokeWidth="3" strokeLinecap="round" />
            <circle cx="50" cy="50" r="5" fill="#ea580c" />
          </svg>
        </div>
      );

    case 'BOMB':
      return (
        <div className={`relative flex items-center justify-center ${sizeClasses} ${className}`}>
          <svg viewBox="0 0 100 100" className="w-full h-full drop-shadow-[0_0_14px_rgba(220,38,38,0.8)]">
            <defs>
              <radialGradient id="bombGrad" cx="35%" cy="35%" r="65%">
                <stop offset="0%" stopColor="#475569" />
                <stop offset="40%" stopColor="#1e293b" />
                <stop offset="100%" stopColor="#020617" />
              </radialGradient>
              <radialGradient id="sparkGrad" cx="50%" cy="50%" r="50%">
                <stop offset="0%" stopColor="#fef08a" />
                <stop offset="50%" stopColor="#f97316" />
                <stop offset="100%" stopColor="#dc2626" />
              </radialGradient>
            </defs>
            <circle cx="50" cy="56" r="36" fill="url(#bombGrad)" stroke="#ef4444" strokeWidth="2.5" />
            {/* Fuse Cap & Fuse */}
            <rect x="42" y="16" width="16" height="8" rx="2" fill="#94a3b8" />
            <path d="M 50 16 C 50 8 68 12 70 4" fill="none" stroke="#d97706" strokeWidth="3" strokeLinecap="round" />
            {/* Spark Flame */}
            <circle cx="70" cy="4" r="8" fill="url(#sparkGrad)" className="animate-pulse" />
            {/* Bomb Reflection */}
            <ellipse cx="36" cy="42" rx="10" ry="5" fill="#ffffff" opacity="0.3" transform="rotate(-30 36 42)" />
            {/* Skull or Warning Symbol */}
            <path d="M 44 54 C 44 48 56 48 56 54 L 56 60 L 44 60 Z" fill="#ef4444" />
            <circle cx="46" cy="53" r="2" fill="#020617" />
            <circle cx="54" cy="53" r="2" fill="#020617" />
          </svg>
        </div>
      );

    case 'SECRET_MISSION':
      return (
        <div className={`relative flex items-center justify-center ${sizeClasses} ${className}`}>
          <svg viewBox="0 0 100 100" className="w-full h-full drop-shadow-[0_0_12px_rgba(99,102,241,0.6)]">
            <defs>
              <linearGradient id="secGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#6366f1" />
                <stop offset="50%" stopColor="#4338ca" />
                <stop offset="100%" stopColor="#1e1b4b" />
              </linearGradient>
            </defs>
            <rect x="12" y="20" width="76" height="60" rx="10" fill="url(#secGrad)" stroke="#a5b4fc" strokeWidth="2" />
            <path d="M 12 34 L 50 56 L 88 34" stroke="#ffffff" strokeWidth="2" fill="none" />
            {/* Lock Badge */}
            <circle cx="50" cy="62" r="14" fill="#0f172a" stroke="#818cf8" strokeWidth="2" />
            <rect x="44" y="60" width="12" height="10" rx="2" fill="#818cf8" />
            <path d="M 46 60 L 46 54 C 46 51 54 51 54 54 L 54 60" fill="none" stroke="#818cf8" strokeWidth="2" />
          </svg>
        </div>
      );

    case 'CHARADES':
      return (
        <div className={`relative flex items-center justify-center ${sizeClasses} ${className}`}>
          <svg viewBox="0 0 100 100" className="w-full h-full drop-shadow-[0_0_14px_rgba(245,158,11,0.7)]">
            <defs>
              <linearGradient id="charGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#f59e0b" />
                <stop offset="50%" stopColor="#d97706" />
                <stop offset="100%" stopColor="#78350f" />
              </linearGradient>
            </defs>
            <circle cx="50" cy="50" r="44" fill="url(#charGrad)" stroke="#fef08a" strokeWidth="2" />
            {/* Comedy Mask */}
            <path d="M 24 32 C 24 24 50 24 50 32 C 50 56 24 56 24 32 Z" fill="#ffffff" opacity="0.9" />
            <ellipse cx="32" cy="34" rx="3" ry="4" fill="#0f172a" />
            <ellipse cx="42" cy="34" rx="3" ry="4" fill="#0f172a" />
            <path d="M 31 44 C 34 49 40 49 43 44" stroke="#0f172a" strokeWidth="2.5" fill="none" strokeLinecap="round" />
            {/* Drama Mask */}
            <path d="M 50 44 C 50 36 76 36 76 44 C 76 68 50 68 50 44 Z" fill="#1e1b4b" opacity="0.9" />
            <ellipse cx="58" cy="46" rx="3" ry="4" fill="#ffffff" />
            <ellipse cx="68" cy="46" rx="3" ry="4" fill="#ffffff" />
            <path d="M 57 58 C 60 53 66 53 69 58" stroke="#ffffff" strokeWidth="2.5" fill="none" strokeLinecap="round" />
          </svg>
        </div>
      );

    case 'TOAST_MASTER':
      return (
        <div className={`relative flex items-center justify-center ${sizeClasses} ${className}`}>
          <svg viewBox="0 0 100 100" className="w-full h-full drop-shadow-[0_0_16px_rgba(251,191,36,0.8)]">
            <defs>
              <linearGradient id="toastGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#fbbf24" />
                <stop offset="50%" stopColor="#d97706" />
                <stop offset="100%" stopColor="#78350f" />
              </linearGradient>
            </defs>
            <circle cx="50" cy="50" r="44" fill="url(#toastGrad)" stroke="#fef08a" strokeWidth="2.5" />
            {/* Georgian Kantsi (ყანწი Horn) */}
            <path d="M 24 30 Q 30 75 72 70 Q 56 55 42 46 Q 30 36 24 30 Z" fill="#ffffff" stroke="#78350f" strokeWidth="2" />
            <ellipse cx="27" cy="32" rx="7" ry="5" fill="#eab308" stroke="#78350f" strokeWidth="1.5" />
            {/* Wine Drop */}
            <path d="M 72 70 C 72 70 78 78 78 82 C 78 85 75 88 72 88 C 69 88 66 85 66 82 C 66 78 72 70 72 70 Z" fill="#991b1b" />
            {/* Crown Accent */}
            <path d="M 38 18 L 44 26 L 50 16 L 56 26 L 62 18 L 60 30 L 40 30 Z" fill="#fef08a" stroke="#78350f" strokeWidth="1.5" />
          </svg>
        </div>
      );

    default:
      return null;
  }
};
