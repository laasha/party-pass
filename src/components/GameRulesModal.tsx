import React from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { BookOpen, X, CheckCircle2, ShieldAlert, Sparkles, Flame, Users, Target } from 'lucide-react';
import { GameType } from '../types';

interface GameRulesModalProps {
  isOpen: boolean;
  gameType: GameType | null;
  onClose: () => void;
}

export const GameRulesModal: React.FC<GameRulesModalProps> = ({ isOpen, gameType, onClose }) => {
  if (!isOpen || !gameType) return null;

  const rulesData: Record<GameType, {
    title: string;
    icon: string;
    badge: string;
    color: string;
    steps: { number: number; title: string; desc: string }[];
    tips: string[];
  }> = {
    IMPOSTER: {
      title: 'იმპოსტერი 🕵️',
      icon: '🕵️',
      badge: 'შპიონის პოვნის თამაში',
      color: 'from-red-600 to-rose-600',
      steps: [
        { number: 1, title: 'ტელეფონის გადაცემა', desc: 'რიგრიგობით გადაეცით ტელეფონი ერთმანეთს. თითოეულმა დააჭირეთ ბარათს და ჩუმად ნახეთ თქვენი როლი.' },
        { number: 2, title: 'ლოკაცია vs იმპოსტერი', desc: 'ყველა მოთამაშე ხედავს საიდუმლო ლოკაციას (მაგ: საავადმყოფო), გარდა 1 იმპოსტერისა (მას წერია: შენ ხარ იმპოსტერი!).' },
        { number: 3, title: 'კითხვების დასმა', desc: 'დაიწყეთ დისკუსია. დასვით ირიბი კითხვები (მაგ: "აქ ბევრი ხალხია?", "ხშირად დადიხარ აბა?").' },
        { number: 4, title: 'ხმის მიცემა & გამოცნობა', desc: 'ტაიმერის ამოწურვისას მიეცით ხმა ეჭვმიტანილს. იმპოსტერი იგებს, თუ ვერ იპოვნით ან თუ მან გამოიცნო ლოკაცია!' }
      ],
      tips: [
        '💡 რჩევა მშვიდობიანებისთვის: ნუ დასვამთ ძალიან პირდაპირ კითხვას, თორემ იმპოსტერი ლოკაციას მიხვდება!',
        '💡 რჩევა იმპოსტერისთვის: მოუსმინეთ სხვების პასუხებს და ეცადეთ თავი არ გაიცეთ!'
      ]
    },
    ALIAS: {
      title: 'ალიასი 🗣️',
      icon: '🗣️',
      badge: 'სიტყვების ახსნა',
      color: 'from-amber-500 to-orange-500',
      steps: [
        { number: 1, title: 'სიტყვის ახსნა', desc: 'მოთამაშე იღებს ტელეფონს და თავის გუნდს უხსნის ეკრანზე გამოჩენილ სიტყვას.' },
        { number: 2, title: 'აკრძალული წესი', desc: 'არ შეიძლება იგივე ძირის სიტყვის, თარგმანის ან ჟესტების გამოყენება!' },
        { number: 3, title: 'ქულების დაგროვება', desc: 'სწორი პასუხი = +1 ქულა. გამოტოვებული სიტყვა = -1 ქულა.' },
        { number: 4, title: 'გამარჯვებული', desc: 'იგებს ის მოთამაშე ან გუნდი, რომელიც პირველი დააგროვებს სამიზნე ქულებს!' }
      ],
      tips: [
        '💡 გამოიყენეთ ასოციაციები, ანტონიმები და სინონიმები!',
        '💡 თუ სიტყვა რთულია, ჯობია გამოტოვოთ, რომ დრო არ დაკარგოთ.'
      ]
    },
    CHAMELEON: {
      title: 'ქამელეონი 🦎',
      icon: '🦎',
      badge: 'ბადე & მინიშნებები',
      color: 'from-emerald-500 to-teal-500',
      steps: [
        { number: 1, title: '16 სიტყვის ბადე', desc: 'ეკრანზე ჩანს 4x4 სიტყვების ბადე (მაგ: ცხოველები).' },
        { number: 2, title: 'საიდუმლო კოორდინატი', desc: 'ყველა მოთამაშე ხედავს კოორდინატს (მაგ: B3 — ლომი), გარდა ქამელეონისა!' },
        { number: 3, title: '1-სიტყვიანი მინიშნება', desc: 'თითოეული მოთამაშე ამბობს მხოლოდ 1 მინიშნება სიტყვას (მაგ: "მეფე").' },
        { number: 4, title: 'მხელა', desc: 'ყველანი მსჯელობენ და ირჩევენ ვინ არის ქამელეონი. ქამელეონს შეუძლია გადარჩეს, თუ ბადეზე გამოიცნობს სწორ სიტყვას!' }
      ],
      tips: [
        '💡 მინიშნება არ უნდა იყოს არც ძალიან აშკარა და არც ძალიან ბუნდოვანი.'
      ]
    },
    TRUTH_OR_DARE: {
      title: 'სიმართლე თუ მოქმედება 🌶️',
      icon: '🌶️',
      badge: 'გულახდილობა & მხიარულება',
      color: 'from-pink-600 to-purple-600',
      steps: [
        { number: 1, title: 'მოთამაშის არჩევა', desc: 'აპლიკაცია შემთხვევით ირჩევს მოთამაშეს, რომლის ჯერიც არის.' },
        { number: 2, title: 'არჩევანი', desc: 'მოთამაშე ირჩევს "სიმართლეს" (გულახდილი პასუხი) ან "მოქმედებას" (დავალების შესრულება).' },
        { number: 3, title: 'შესრულება', desc: 'უპასუხეთ გულწრფელად ან შეასრულეთ მხიარული დავალება!' }
      ],
      tips: [
        '💡 თუ მოთამაშე უარს იტყვის შესრულებაზე — იღებს მხიარულ ჯარიმას (მაგ: 1 ყლუპი სასმელი).'
      ]
    },
    NEVER_HAVE_I_EVER: {
      title: 'მე არასოდეს... 🍻',
      icon: '🍻',
      badge: 'წვეულების ჰიტი',
      color: 'from-pink-500 to-amber-500',
      steps: [
        { number: 1, title: 'ბარათის წაკითხვა', desc: 'ერთ-ერთი მოთამაშე ხმამაღლა კითხულობს ეკრანზე გამოჩენილ ფრაზას (მაგ: "მე არასოდეს ჩამძინებია ტაქსიში").' },
        { number: 2, title: 'ჯარიმა', desc: 'ყველა მოთამაშე, ვისაც ეს ქმედება ოდესმე გაუკეთებია — სვამს 1 ყლუპს ან იღებს 1 ჯარიმას!' },
        { number: 3, title: 'შემდეგი ბარათი', desc: 'გადაფურცლეთ შემდეგ ბარათზე და გაიგეთ მეგობრების საიდუმლოებები.' }
      ],
      tips: [
        '💡 იყავით გულწრფელები — თამაში ბევრად მხიარულია!'
      ]
    },
    MOST_LIKELY_TO: {
      title: 'ყველაზე მეტად ვინ...? 👉',
      icon: '👉',
      badge: 'თითის გაშვერა',
      color: 'from-amber-500 to-red-500',
      steps: [
        { number: 1, title: 'კითხვის წაკითხვა', desc: 'ხმამაღლა წაიკითხეთ კითხვა (მაგ: "ყველაზე მეტად ვინ მოხვდება ციხეში?").' },
        { number: 2, title: '3-2-1 ათვლა', desc: 'დააჭირეთ 3-2-1 ათვლის ღილაკს.' },
        { number: 3, title: 'თითის გაშვერა', desc: 'სიგნალზე ყველანი ერთდროულად იშვერენ თითს იმ მოთამაშეზე, ვისაც ეს კითხვა ყველაზე მეტად შეესაბამება!' }
      ],
      tips: [
        '💡 ვისზეც ყველაზე მეტი თითია გაშვიერილი — ის იღებს ჯარიმას!'
      ]
    },
    BOMB: {
      title: 'ბომბი 💣',
      icon: '💣',
      badge: 'წამზომი & გადაცემა',
      color: 'from-red-600 to-amber-600',
      steps: [
        { number: 1, title: 'კატეგორია & სიტყვა', desc: 'აპლიკაცია გაძლევთ კატეგორიას (მაგ: "ქართული კერძები"). თქვით შესაბამისი სიტყვა (მაგ: "ხინკალი").' },
        { number: 2, title: 'ტელეფონის გადაცემა', desc: 'სიტყვის თქმისთანავე სასწრაფოდ გადაეცით ტელეფონი მარჯვნივ მჯდომ მეგობარს!' },
        { number: 3, title: 'აფეთქება', desc: 'ბომბი ფეთქდება შემთხვევით დროს (15-60 წამში). ვის ხელშიც აფეთქდება ტაიმერი — ის აგებს!' }
      ],
      tips: [
        '💡 არ გაიმეოროთ უკვე ნათქვამი სიტყვები! იმოქმედეთ სწრაფად!'
      ]
    },
    SECRET_MISSION: {
      title: 'საიდუმლო მისია 🕵️‍♂️',
      icon: '🕵️‍♂️',
      badge: 'ფარული დავალებები',
      color: 'from-purple-600 to-blue-600',
      steps: [
        { number: 1, title: 'მისიის მიღება', desc: 'თითოეული მოთამაშე ფარულად კითხულობს თავის საიდუმლო დავალებას (მაგ: "დაარწმუნე ვინმე, რომ ხვალ წვიმა იქნება").' },
        { number: 2, title: 'შესრულება საღამოს განმავლობაში', desc: 'შეასრულეთ მისია ისე, რომ არავინ ეჭვი არ აიღოს!' },
        { number: 3, title: 'ქულის მიღება', desc: 'საღამოს ბოლოს გამოავლინეთ ვის რა მისია ჰქონდა!' }
      ],
      tips: [
        '💡 იყავით ბუნებრივები, რომ ეჭვი არავინ აიღოს!'
      ]
    },
    CHARADES: {
      title: 'პანტომიმა / ჟესტები 🎭',
      icon: '🎭',
      badge: '0 სიტყვა • მხოლოდ ჟესტებით',
      color: 'from-amber-500 to-rose-600',
      steps: [
        { number: 1, title: 'ჟესტით ახსნა', desc: 'მოთამაშემ 0 სიტყვით (მხოლოდ სხეულის მოძრაობითა და მიმიკებით!) უნდა აუხსნას გუნდს ეკრანზე გამოსული სიტყვა.' },
        { number: 2, title: 'აკრძალული წესი', desc: 'არ შეიძლება ხმის ამოღება, ბგერის გამოსცემა ან ტუჩების ამოძრავება!' },
        { number: 3, title: '60 წამი', desc: 'გამოიცანით რაც შეიძლება მეტი სიტყვა 60 წამის განმავლობაში!' }
      ],
      tips: [
        '💡 დაიწყეთ კატეგორიის ჩვენებით (მაგ: ფილმი, ცეკვა, სპორტი)!'
      ]
    },
    TOAST_MASTER: {
      title: 'სუფრის თამადა 👑',
      icon: '👑',
      badge: 'ქართული სუფრის ოსტატი',
      color: 'from-amber-400 to-orange-600',
      steps: [
        { number: 1, title: 'თემის მიღება', desc: 'მოთამაშე იღებს მხიარულ სადღეგრძელოს თემას (მაგ: "სადღეგრძელო შაურმის გამყიდველზე").' },
        { number: 2, title: '45-წამიანი სადღეგრძელო', desc: 'აიღეთ ყანწი ან ჭიქა და 45 წამში წარმოთქვით საუკეთესო, ყველაზე ემოციური და სასაცილო სადღეგრძელო!' },
        { number: 3, title: 'სუფრის შეფასება', desc: 'სუფრა აფასებს თამადის ოსტატობას ტაშის დაკვრით ან შესმით!' }
      ],
      tips: [
        '💡 იყავით პათეტიკურები და ემოციურები, როგორც ნამდვილი ქართველი თამადა!'
      ]
    }
  };

  const currentRules = rulesData[gameType];

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-md">
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0, scale: 0.95 }}
          className="w-full max-w-lg bg-slate-900 border border-slate-800 rounded-3xl p-6 text-white shadow-2xl relative max-h-[90vh] overflow-y-auto"
        >
          {/* Close button */}
          <button
            onClick={onClose}
            className="absolute top-4 right-4 w-9 h-9 rounded-full bg-slate-800 text-slate-400 hover:text-white flex items-center justify-center border border-slate-700 transition cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>

          {/* Header */}
          <div className="flex items-center gap-3 mb-6 pb-4 border-b border-slate-800">
            <div className={`w-12 h-12 rounded-2xl bg-gradient-to-tr ${currentRules.color} flex items-center justify-center text-2xl shadow-lg shrink-0`}>
              {currentRules.icon}
            </div>
            <div>
              <span className="text-[10px] font-black uppercase tracking-wider px-2.5 py-0.5 rounded-md bg-purple-900/40 text-purple-300 border border-purple-500/30">
                {currentRules.badge}
              </span>
              <h2 className="text-2xl font-black text-white mt-0.5">
                {currentRules.title} — ინსტრუქცია
              </h2>
            </div>
          </div>

          {/* Steps */}
          <div className="space-y-4 mb-6">
            {currentRules.steps.map((step) => (
              <div key={step.number} className="flex gap-3 bg-slate-950/60 p-4 rounded-2xl border border-slate-800">
                <div className="w-7 h-7 rounded-xl bg-purple-600 text-white font-black text-xs flex items-center justify-center shrink-0 shadow-md">
                  {step.number}
                </div>
                <div>
                  <h4 className="font-extrabold text-sm text-purple-200 mb-0.5">
                    {step.title}
                  </h4>
                  <p className="text-xs text-slate-300 leading-relaxed">
                    {step.desc}
                  </p>
                </div>
              </div>
            ))}
          </div>

          {/* Tips */}
          {currentRules.tips.length > 0 && (
            <div className="space-y-2 mb-6 bg-amber-950/30 border border-amber-500/30 p-3.5 rounded-2xl text-xs text-amber-200 font-medium">
              {currentRules.tips.map((tip, idx) => (
                <p key={idx}>{tip}</p>
              ))}
            </div>
          )}

          <button
            onClick={onClose}
            className="w-full py-3.5 bg-purple-600 hover:bg-purple-500 text-white font-extrabold text-xs rounded-2xl shadow-lg transition active:scale-95 cursor-pointer"
          >
            გასაგებია, ვითამაშოთ! 🚀
          </button>
        </motion.div>
      </div>
    </AnimatePresence>
  );
};
