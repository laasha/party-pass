import React from 'react';
import { ShieldCheck, FileText, X } from 'lucide-react';

interface LegalTermsModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const LegalTermsModal: React.FC<LegalTermsModalProps> = ({ isOpen, onClose }) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 bg-slate-950/80 backdrop-blur-md flex items-center justify-center p-4">
      <div className="w-full max-w-lg bg-slate-900 border border-slate-800 rounded-3xl p-6 text-white relative shadow-2xl overflow-hidden max-h-[85vh] flex flex-col">
        
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 p-2 text-slate-400 hover:text-white rounded-xl bg-slate-800/80"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Title */}
        <div className="flex items-center gap-3 mb-4">
          <div className="w-10 h-10 rounded-2xl bg-purple-900/60 border border-purple-500/40 flex items-center justify-center text-purple-300">
            <FileText className="w-5 h-5" />
          </div>
          <div>
            <h2 className="text-lg font-black text-white">წესები & კონფიდენციალურობა</h2>
            <p className="text-xs text-slate-400">Party Pass მოხმარების პირობები</p>
          </div>
        </div>

        {/* Content */}
        <div className="space-y-4 overflow-y-auto pr-1 text-xs text-slate-300 leading-relaxed my-2">
          
          <section>
            <h3 className="font-extrabold text-white text-sm mb-1">1. პასუხისმგებლობის უარყოფა (Disclaimer)</h3>
            <p className="text-slate-400">
              Party Pass არის გასართობი აპლიკაცია მეგობრებისთვის. ალკოჰოლური ან 18+ რეჟიმის თამაშისას გთხოვთ ითამაშოთ პასუხისმგებლობით. აპლიკაციის ავტორები არ არიან პასუხისმგებელი მოთამაშეთა მიერ მიღებულ გადაწყვეტილებებზე.
            </p>
          </section>

          <section>
            <h3 className="font-extrabold text-white text-sm mb-1">2. კონფიდენციალურობის პოლიტიკა (Privacy)</h3>
            <p className="text-slate-400">
              აპლიკაცია მუშაობს 100% ლოკალურად თქვენს მოწყობილობაზე (PWA). თქვენი მოთამაშეების სახელები და თამაშის პროგრესი ინახება მხოლოდ თქვენს ბრაუზერში (`localStorage`).
            </p>
          </section>

          <section>
            <h3 className="font-extrabold text-white text-sm mb-1">3. საავტორო უფლებები & PRO წვდომა</h3>
            <p className="text-slate-400">
              PRO პაკეტით შეძენილი უვადო წვდომა ეკუთვნის მომხმარებელს უვადოდ და აძლევს წვდომას ყველა ექსკლუზიურ შინაარსზე.
            </p>
          </section>

        </div>

        <button
          onClick={onClose}
          className="w-full mt-4 py-3 bg-purple-600 hover:bg-purple-500 text-white font-extrabold rounded-2xl text-xs shadow-lg transition cursor-pointer"
        >
          გავიგე (დახურვა)
        </button>

      </div>
    </div>
  );
};
