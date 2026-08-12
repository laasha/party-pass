import React, { useState } from 'react';
import { HelpCircle, ChevronDown, ChevronUp, Sparkles } from 'lucide-react';
import { GameType } from '../types';

interface GameRulesMicroCardProps {
  gameType: GameType;
}

const RULES_DATA: Record<GameType, { title: string; bullets: string[] }> = {
  IMPOSTER: {
    title: 'როგორ ითამაშება იმპოსტერი? 🕵️',
    bullets: [
      'ყველა მოთამაშე ხედავს საიდუმლო ლოკაციას, გარდა იმპოსტერისა!',
      'დასვით კითხვები რიგრიგობით ისე, რომ იმპოსტერს ლოკაცია არ მიახვედროთ.',
      'რაუნდის ბოლოს ხმა მიეცით და ამხილეთ იმპოსტერი!'
    ]
  },
  ALIAS: {
    title: 'როგორ ითამაშება ალიასი? 🗣️',
    bullets: [
      'ახსენით სიტყვა სინონიმებით, ფრაზებითა და მინიშნებებით.',
      'აკრძალულია იგივეძირიანი სიტყვის თქმა!',
      'გამოიცანით რაც შეიძლება მეტი სიტყვა ტაიმერის ამოწურვამდე.'
    ]
  },
  CHAMELEON: {
    title: 'როგორ ითამაშება ქამელეონი? 🦎',
    bullets: [
      'ცხრილში მოცემულია 16 სიტყვა. ქამელეონმა არ იცის საიდუმლო სიტყვა!',
      'თითოეულმა თქვით 1 მინიშნება სიტყვაზე.',
      'ამხილეთ ქამელეონი ხმის მიცემით!'
    ]
  },
  TRUTH_OR_DARE: {
    title: 'როგორ ითამაშება სიმართლე თუ დავალება? 🍷',
    bullets: [
      'აირჩიეთ "სიმართლე" ან "დავალება".',
      'უპასუხეთ გულწრფელად ან შეასრულეთ მხიარული დავალება.',
      'უარის თქმის შემთხვევაში შეასრულეთ სუფრის ჯარიმა!'
    ]
  },
  NEVER_HAVE_I_EVER: {
    title: 'როგორ ითამაშება მე არასოდეს...? 🙈',
    bullets: [
      'წაიკითხეთ ფრაზა ეკრანზე.',
      'ვისაც ეს მოქმედება ჩადენილი აქვს, სვამს ან იღებს ქულას!',
      'გაუზიარეთ მეგობრებს მხიარული ისტორიები.'
    ]
  },
  MOST_LIKELY_TO: {
    title: 'როგორ ითამაშება ვინ უფრო...? 🤔',
    bullets: [
      'წაიკითხეთ შეკითხვა ეკრანზე.',
      '3-ზე ყველამ თითი გაიშვირეთ იმ მოთამაშისკენ, ვისაც ეს ყველაზე მეტად შეესაბამება!',
      'ყველაზე მეტი ხმის მიმღები იღებს ქულას ან სვამს.'
    ]
  },
  BOMB: {
    title: 'როგორ ითამაშება ბომბი? 💣',
    bullets: [
      'დაასახელეთ სიტყვა მოცემულ თემაზე და გადაეცით ტელეფონი შემდგომს!',
      'ტაიმერი წიკწიკებს და ნებისმიერ წამს შეიძლება აფეთქდეს.',
      'ვის ხელშიც აფეთქდება ბომბი, ის აგებს!'
    ]
  },
  SECRET_MISSION: {
    title: 'როგორ ითამაშება საიდუმლო მისია? 🕵️‍♀️',
    bullets: [
      'თითოეული მოთამაშე ფარულად იღებს საიდუმლო დავალებას.',
      'შესრულეთ მისია თამაშის დროს ისე, რომ სხვებმა ვერ შეგამჩნიონ!',
      'თამაშის ბოლოს გამოავლინეთ წარმატებული აგენტები.'
    ]
  },
  CHARADES: {
    title: 'როგორ ითამაშება პანტომიმა? 🎭',
    bullets: [
      'აჩვენეთ ეკრანზე მოცემული სიტყვა მხოლოდ ჟესტებითა და მიმიკით.',
      'ხმის ამოღება და ლაპარაკი მკაცრად აკრძალულია!',
      'გუნდმა უნდა გამოიცნოს სიტყვა დროის ამოწურვამდე.'
    ]
  },
  TOAST_MASTER: {
    title: 'როგორ ითამაშება AI თამადა? 🍷',
    bullets: [
      'AI თამადა აცხადებს სადღეგრძელოს თემასა და რიგით თამადას.',
      'თქვით ორიგინალური, მხიარული სადღეგრძელო!',
      'სუფრა აფასებს სადღეგრძელოს აპლოდისმენტებით.'
    ]
  }
};

export const GameRulesMicroCard: React.FC<GameRulesMicroCardProps> = ({ gameType }) => {
  const [isOpen, setIsOpen] = useState(false);
  const data = RULES_DATA[gameType] || RULES_DATA.IMPOSTER;

  return (
    <div className="bg-slate-900/90 border border-slate-800 rounded-2xl p-3.5 mb-4 shadow-md">
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="w-full flex items-center justify-between text-left cursor-pointer"
      >
        <div className="flex items-center gap-2">
          <Sparkles className="w-4 h-4 text-amber-400 animate-pulse" />
          <h4 className="text-xs font-black text-white uppercase tracking-wider">{data.title}</h4>
        </div>
        {isOpen ? (
          <ChevronUp className="w-4 h-4 text-slate-400" />
        ) : (
          <ChevronDown className="w-4 h-4 text-slate-400" />
        )}
      </button>

      {isOpen && (
        <ul className="mt-3 space-y-1.5 border-t border-slate-800/80 pt-2.5">
          {data.bullets.map((b, idx) => (
            <li key={idx} className="text-xs text-slate-300 font-medium flex items-start gap-2">
              <span className="text-amber-400 font-black">•</span>
              <span>{b}</span>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
};
