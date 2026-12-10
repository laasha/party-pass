import React, { useState } from 'react';
import { ShieldCheck, Mail, CreditCard, Users, CheckCircle2, XCircle, Key, RefreshCw, X } from 'lucide-react';
import { useAuthStore } from '../store/useAuthStore';

interface AdminDashboardModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const AdminDashboardModal: React.FC<AdminDashboardModalProps> = ({ isOpen, onClose }) => {
  const { allUsers, grantProStatus, revokeProStatus } = useAuthStore();
  const [adminPass, setAdminPass] = useState('');
  const [isAuthenticated, setIsAuthenticated] = useState(false);

  if (!isOpen) return null;

  const handleAdminAuth = (e: React.FormEvent) => {
    e.preventDefault();
    const clean = adminPass.trim().toUpperCase();
    if (clean === 'ADMIN123' || clean === 'PARTY2026' || adminPass.trim() === 'party2026') {
      setIsAuthenticated(true);
    }
  };

  const totalPro = allUsers.filter((u) => u.isPro).length;
  const totalRevenue = totalPro * 4.99;

  return (
    <div className="fixed inset-0 z-50 bg-slate-950/80 backdrop-blur-md flex items-center justify-center p-4">
      <div className="w-full max-w-2xl bg-slate-900 border border-slate-800 rounded-3xl p-6 text-white relative shadow-2xl overflow-hidden max-h-[90vh] flex flex-col">
        
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 p-2 text-slate-400 hover:text-white rounded-xl bg-slate-800/80"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Header */}
        <div className="flex items-center gap-3 mb-6">
          <div className="w-12 h-12 rounded-2xl bg-gradient-to-tr from-purple-600 to-indigo-600 flex items-center justify-center text-xl shadow-lg">
            👑
          </div>
          <div>
            <h2 className="text-xl font-black text-white">Party Pass Admin Dashboard</h2>
            <p className="text-xs text-slate-400">მომხმარებელთა ექაუნთები და Flitt გადახდების მართვა</p>
          </div>
        </div>

        {!isAuthenticated ? (
          <form onSubmit={handleAdminAuth} className="space-y-4 my-auto max-w-sm mx-auto text-center w-full">
            <div className="w-12 h-12 rounded-full bg-slate-800 flex items-center justify-center mx-auto mb-2 text-amber-400 border border-slate-700">
              <Key className="w-6 h-6" />
            </div>
            <h3 className="text-base font-bold text-white">შეიყვანეთ ადმინის პაროლი</h3>
            <input
              id="admin-password-input"
              name="adminPassword"
              aria-label="Admin password"
              type="password"
              placeholder="ადმინის პაროლი (მაგ: ADMIN123)"
              value={adminPass}
              onChange={(e) => setAdminPass(e.target.value)}
              className="w-full px-4 py-3 bg-slate-950 border border-slate-700 rounded-2xl text-sm text-white focus:outline-none focus:border-purple-500 text-center"
            />
            <button
              type="submit"
              className="w-full py-3 bg-purple-600 hover:bg-purple-500 text-white font-extrabold rounded-2xl text-xs shadow-lg transition cursor-pointer"
            >
              ადმინ პანელში შესვლა
            </button>
          </form>
        ) : (
          <div className="space-y-5 overflow-y-auto pr-1">
            
            {/* Stats Grid */}
            <div className="grid grid-cols-3 gap-3">
              <div className="bg-slate-950/80 p-3.5 rounded-2xl border border-slate-800 text-center">
                <Users className="w-4 h-4 text-purple-400 mx-auto mb-1" />
                <span className="text-[10px] text-slate-400 font-bold uppercase block">სულ მომხმარებელი</span>
                <span className="text-xl font-black text-white">{allUsers.length}</span>
              </div>
              <div className="bg-slate-950/80 p-3.5 rounded-2xl border border-slate-800 text-center">
                <ShieldCheck className="w-4 h-4 text-amber-400 mx-auto mb-1" />
                <span className="text-[10px] text-slate-400 font-bold uppercase block">PRO მყიდველები</span>
                <span className="text-xl font-black text-amber-300">{totalPro}</span>
              </div>
              <div className="bg-slate-950/80 p-3.5 rounded-2xl border border-slate-800 text-center">
                <CreditCard className="w-4 h-4 text-emerald-400 mx-auto mb-1" />
                <span className="text-[10px] text-slate-400 font-bold uppercase block">შემოსავალი</span>
                <span className="text-xl font-black text-emerald-400">{totalRevenue.toFixed(2)} ₾</span>
              </div>
            </div>

            {/* Users Table */}
            <div>
              <h3 className="text-xs font-black uppercase text-slate-400 tracking-wider mb-3 flex items-center justify-between">
                <span>📋 მომხმარებლები & Flitt გადახდები ({allUsers.length})</span>
              </h3>

              <div className="space-y-2">
                {allUsers.map((usr) => (
                  <div
                    key={usr.id}
                    className="p-3.5 rounded-2xl bg-slate-950/60 border border-slate-800 flex items-center justify-between gap-3 text-xs"
                  >
                    <div className="space-y-0.5 min-w-0 flex-1">
                      <div className="flex items-center gap-2">
                        <span className="font-extrabold text-white truncate">{usr.name}</span>
                        {usr.isPro && (
                          <span className="px-2 py-0.5 rounded-md bg-amber-400/20 text-amber-300 text-[9px] font-black border border-amber-500/40">
                            PRO VIP
                          </span>
                        )}
                      </div>
                      <div className="text-slate-400 text-[11px] flex items-center gap-1.5">
                        <Mail className="w-3 h-3 text-slate-500" />
                        <span className="truncate">{usr.email}</span>
                      </div>
                      {usr.flittTxId && (
                        <div className="text-[10px] text-emerald-400 font-mono">
                          Flitt Tx: {usr.flittTxId} ({usr.purchaseDate})
                        </div>
                      )}
                    </div>

                    <div className="shrink-0">
                      {usr.isPro ? (
                        <button
                          onClick={() => revokeProStatus(usr.id)}
                          className="px-3 py-1.5 bg-red-950/50 hover:bg-red-900 text-red-300 border border-red-500/30 font-bold rounded-xl text-[10px] transition cursor-pointer"
                        >
                          PRO-ს გაუქმება
                        </button>
                      ) : (
                        <button
                          onClick={() => grantProStatus(usr.id)}
                          className="px-3 py-1.5 bg-amber-500 hover:bg-amber-400 text-slate-950 font-black rounded-xl text-[10px] shadow-md transition cursor-pointer"
                        >
                          PRO-ს ჩუქება 🎁
                        </button>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </div>

          </div>
        )}

      </div>
    </div>
  );
};
