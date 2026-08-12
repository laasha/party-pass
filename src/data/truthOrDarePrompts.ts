import { PartyPrompt } from '../types';
import { EXTRA_TRUTH_OR_DARE_PROMPTS } from './extraTruthOrDarePrompts';

const BASE_PROMPTS: PartyPrompt[] = [
  // ==================== TRUTHS (სიმართლე) ====================
  // EASY / FRIENDS & FAMILY
  { id: 't-1', type: 'TRUTH', text: 'რა არის ყველაზე სასაცილო ან უცნაური ტყუილი, რომელიც ოდესმე გითქვამს?', category: 'FRIENDS', intensity: 'EASY' },
  { id: 't-2', type: 'TRUTH', text: 'ოთახში მყოფთაგან ვის ენდობი ყველაზე მეტად რთულ სიტუაციაში?', category: 'FRIENDS', intensity: 'EASY' },
  { id: 't-3', type: 'TRUTH', text: 'რომელია შენი ყველაზე უხერხული მოგონება სკოლის ან უნივერსიტეტის პერიოდიდან?', category: 'FRIENDS', intensity: 'EASY' },
  { id: 't-4', type: 'TRUTH', text: 'ვინ იყო შენი პირველი სელებრითი "ქრაში" (Crush)?', category: 'FAMILY', intensity: 'EASY' },
  { id: 't-5', type: 'TRUTH', text: 'რა არის შენი ყველაზე უცნაური ჩვევა, როცა სახლში მარტო ხარ?', category: 'FRIENDS', intensity: 'EASY' },
  { id: 't-6', type: 'TRUTH', text: 'რა არის შენი ყველაზე უცნაური შიში ან ფობია?', category: 'FAMILY', intensity: 'EASY' },
  { id: 't-7', type: 'TRUTH', text: 'რომელი სიმღერა გიყვარს ფარულად, რომლის მოსმენაც სხვებთან გრცხვენია?', category: 'FRIENDS', intensity: 'EASY' },
  { id: 't-8', type: 'TRUTH', text: 'რა არის ყველაზე უგემური საჭმელი, რომელიც ოდესმე უნებლიეთ გიჭამია, მაგრამ თქვი რომ გემრიელი იყო?', category: 'FRIENDS', intensity: 'EASY' },
  { id: 't-9', type: 'TRUTH', text: 'ოდესმე ჩაგძინებია გაკვეთილზე, ლექციაზე ან სამუშაო შეხვედრაზე?', category: 'FRIENDS', intensity: 'EASY' },
  { id: 't-10', type: 'TRUTH', text: 'რომელ ცნობილ ადამიანს შეადარებდი მარჯვნივ მჯდომ მოთამაშეს?', category: 'FRIENDS', intensity: 'EASY' },
  { id: 't-11', type: 'TRUTH', text: 'რა არის ყველაზე ბავშვური რამ, რასაც დღემდე აკეთებ?', category: 'FAMILY', intensity: 'EASY' },
  { id: 't-12', type: 'TRUTH', text: 'ოდესმე გაგიტეხია რამე სახლში და სხვას დააბრალე?', category: 'FAMILY', intensity: 'EASY' },

  // MEDIUM / FRIENDS & PARTY
  { id: 't-13', type: 'TRUTH', text: 'ოდესმე მოგიტყუებია იმისთვის, რომ წვეულებაზე ან შეხვედრაზე არ წასულიყავი?', category: 'PARTY_18', intensity: 'MEDIUM' },
  { id: 't-14', type: 'TRUTH', text: 'ოდესმე მიგეთვისებია სხვისი ნივთი ან ტანსაცმელი და არავისთვის გითქვამს?', category: 'FRIENDS', intensity: 'MEDIUM' },
  { id: 't-15', type: 'TRUTH', text: 'რა არის ყველაზე უხერხული SMS ან შეტყობინება, რომელიც შეცდომით სხვას გაუგზავნე?', category: 'FRIENDS', intensity: 'MEDIUM' },
  { id: 't-16', type: 'TRUTH', text: 'ოთახში მყოფთაგან ვის აქვს ყველაზე კარგი ჩაცმის სტილი?', category: 'FRIENDS', intensity: 'MEDIUM' },
  { id: 't-17', type: 'TRUTH', text: 'რა არის ყველაზე უცნაური სიზმარი, რომელიც ოდესმე გინახავს და დღემდე გახსოვს?', category: 'FRIENDS', intensity: 'MEDIUM' },
  { id: 't-18', type: 'TRUTH', text: 'ოდესმე გიეჭვიანია მეგობარზე ან მის წარმატებაზე?', category: 'FRIENDS', intensity: 'MEDIUM' },
  { id: 't-19', type: 'TRUTH', text: 'რა არის ყველაზე დიდი თანხა, რომელიც სულელურ რამეში დაგიხარჯავს?', category: 'FRIENDS', intensity: 'MEDIUM' },
  { id: 't-20', type: 'TRUTH', text: 'ოდესმე გქონია სიტუაცია, როცა ვინმეს სახელი დაგავიწყდა საუბრისას?', category: 'FRIENDS', intensity: 'MEDIUM' },
  { id: 't-21', type: 'TRUTH', text: 'რა არის შენი ყველაზე დიდი სინანული გასული წლის განმავლობაში?', category: 'FRIENDS', intensity: 'MEDIUM' },
  { id: 't-22', type: 'TRUTH', text: 'ოთახში მყოფთაგან ვისთან ერთად წახვიდოდი უკაცრიელ კუნძულზე?', category: 'FRIENDS', intensity: 'MEDIUM' },

  // SPICY / PARTY_18 & COUPLES
  { id: 't-23', type: 'TRUTH', text: 'რა არის ისეთი რამ, რაც ინტერნეტის ისტორიაში მოძებნე და ახლა გრცხვენია?', category: 'PARTY_18', intensity: 'SPICY' },
  { id: 't-24', type: 'TRUTH', text: 'რა არის ყველაზე გიჟური ან რისკიანი რამ, რაც სიმთვრალეში გაგიკეთებია?', category: 'PARTY_18', intensity: 'SPICY' },
  { id: 't-25', type: 'TRUTH', text: 'ოდესმე გყვარებია შენი მეგობრის ყოფილი ან მოწონებული ადამიანი?', category: 'PARTY_18', intensity: 'SPICY' },
  { id: 't-26', type: 'TRUTH', text: 'როგორი იყო შენი ყველაზე ცუდი პაემანი ცხოვრებაში?', category: 'PARTY_18', intensity: 'SPICY' },
  { id: 't-27', type: 'TRUTH', text: 'ოდესმე გითქვამს "მიყვარხარ" ისე, რომ სერიოზულად არ გიგრძვნია?', category: 'PARTY_18', intensity: 'SPICY' },
  { id: 't-28', type: 'TRUTH', text: 'ოთახში მყოფთაგან ვინ არის შენი ფარული სიმპათია (თუნდაც პლატონური)?', category: 'PARTY_18', intensity: 'SPICY' },
  { id: 't-29', type: 'TRUTH', text: 'ოდესმე დაგიდევნებია (Stalk) ყოფილი ინსტაგრამზე ყალბი ანგარიშით?', category: 'PARTY_18', intensity: 'SPICY' },
  { id: 't-30', type: 'TRUTH', text: 'რა არის შენი ყველაზე დიდი საიდუმლო, რომელიც არცერთმა დამსწრემ არ იცის?', category: 'PARTY_18', intensity: 'SPICY' },


  // ==================== DARES (მოქმედება) ====================
  // EASY / FRIENDS & FAMILY
  { id: 'd-1', type: 'DARE', text: 'გააკეთე 10 აზიდვა ან ჩაჯდომა ოთახის შუაგულში.', category: 'FRIENDS', intensity: 'EASY' },
  { id: 'd-2', type: 'DARE', text: 'შეასრულე ქართული ხალხური ცეკვის (მაგ: ხორუმი) 15-წამიანი მოძრაობა მუსიკის გარეშე.', category: 'FRIENDS', intensity: 'EASY' },
  { id: 'd-3', type: 'DARE', text: 'მთელი მომდევნო 2 რაუნდის განმავლობაში ისაუბრე უცხოური აქცენტით ან რობოტის ხმით.', category: 'FRIENDS', intensity: 'EASY' },
  { id: 'd-4', type: 'DARE', text: 'თქვი პათეტიკური სადღეგრძელო მარჯვნივ მჯდომი მოთამაშის პატივსაცემად.', category: 'FRIENDS', intensity: 'EASY' },
  { id: 'd-5', type: 'DARE', text: 'გამოაჩინე შენი ტელეფონის ბოლო გადაღებული ფოტო ოთახში მყოფ ყველას.', category: 'FRIENDS', intensity: 'EASY' },
  { id: 'd-6', type: 'DARE', text: 'იმღერე შენი საყვარელი სიმღერის მისამღერი ხმამაღლა.', category: 'FAMILY', intensity: 'EASY' },
  { id: 'd-7', type: 'DARE', text: 'გააკეთე რომელიმე ცხოველის (მაგ. მამლის ან კატის) იმიტაცია 20 წამის განმავლობაში.', category: 'FAMILY', intensity: 'EASY' },
  { id: 'd-8', type: 'DARE', text: 'თქვი 3 გულწრფელი კომპლიმენტი მარცხნივ მჯდომი მოთამაშის მისამართით.', category: 'FRIENDS', intensity: 'EASY' },
  { id: 'd-9', type: 'DARE', text: 'დაიჭირე თვალის კონტაქტი მოპირდაპირე მოთამაშესთან 30 წამი გაღიმების გარეშე.', category: 'FRIENDS', intensity: 'EASY' },
  { id: 'd-10', type: 'DARE', text: 'დახატე მარჯვენა მოთამაშის პორტრეტი ფურცელზე ან ტელეფონში 30 წამში.', category: 'FRIENDS', intensity: 'EASY' },

  // MEDIUM / FRIENDS & PARTY
  { id: 'd-11', type: 'DARE', text: 'დარეკე შემთხვევით ნომერზე ან მეგობართან და სთხოვე ხინკლის რეცეპტი სერიოზული ტონით.', category: 'FRIENDS', intensity: 'MEDIUM' },
  { id: 'd-12', type: 'DARE', text: 'დალიე ერთი ჭიქა წყალი ან სასმელი ხელების გამოყენების გარეშე.', category: 'PARTY_18', intensity: 'MEDIUM' },
  { id: 'd-13', type: 'DARE', text: 'მიეცი უფლება მარჯვნივ მჯდომ მოთამაშეს, რომ შენს თმებზე ან ვარცხნილობაზე იზრუნოს 2 წუთით.', category: 'FRIENDS', intensity: 'MEDIUM' },
  { id: 'd-14', type: 'DARE', text: 'გააგზავნე ხმოვანი შეტყობინება მეგობართან: "სასწრაფოდ დამირეკე, პინგვინი ვიპოვე!".', category: 'FRIENDS', intensity: 'MEDIUM' },
  { id: 'd-15', type: 'DARE', text: 'იცეკვე პანტომიმით იმის იმიტაცია, რასაც მარცხნივ მჯდომი მოთამაშე გეტყვის.', category: 'FRIENDS', intensity: 'MEDIUM' },
  { id: 'd-16', type: 'DARE', text: 'დაჯექი იატაკზე და წაიკითხე ლექცია თემაზე "რატომ არის შოთის პური სამყაროს ცენტრი".', category: 'FRIENDS', intensity: 'MEDIUM' },
  { id: 'd-17', type: 'DARE', text: 'მიეცი უფლება სხვებს, შეამოწმონ შენი ბოლო 3 ძებნა იუთუბზე ან გუგლში.', category: 'PARTY_18', intensity: 'MEDIUM' },
  { id: 'd-18', type: 'DARE', text: 'ხელებით შეეხე ფეხის თითებს და იარე ოთახში 15 წამი.', category: 'FRIENDS', intensity: 'MEDIUM' },

  // SPICY / PARTY_18 & COUPLES
  { id: 'd-19', type: 'DARE', text: 'მიეცი უფლება მარცხნივ მჯდომ მოთამაშეს, რომ შენს ინსტაგრამ/ფეისბუქ სთორიში დაპოსტოს ტექსტი ან სურათი.', category: 'PARTY_18', intensity: 'SPICY' },
  { id: 'd-20', type: 'DARE', text: 'გააკეთე 30-წამიანი ვნებიანი/მხიარული ცეკვა ოთახის ცენტრში.', category: 'PARTY_18', intensity: 'SPICY' },
  { id: 'd-21', type: 'DARE', text: 'დალიე შოტი ან სასმელი მარჯვნივ მჯდომ მოთამაშესთან ერთად "ბრუდერშაფტზე".', category: 'PARTY_18', intensity: 'SPICY' },
  { id: 'd-22', type: 'DARE', text: 'ჩაეხუტე ოთახში მყოფ ყველა მოთამაშეს 5 წამის განმავლობაში.', category: 'PARTY_18', intensity: 'SPICY' },
  { id: 'd-23', type: 'DARE', text: 'დაურეკე შენს ქრაშს ან ყოფილს და უთხარი მხოლოდ: "უბრალოდ მინდოდა დამერეკა" და გაუთიშე.', category: 'PARTY_18', intensity: 'SPICY' },
  { id: 'd-24', type: 'DARE', text: 'მიეცი უფლება მოპირდაპირე მოთამაშეს, ჩაგიწეროს 10-წამიანი ვიდეო შენს ტელეფონში.', category: 'PARTY_18', intensity: 'SPICY' }

];

import { SPICY_TRUTHS, SPICY_DARES } from './spicyPacks';

export const TRUTH_OR_DARE_PROMPTS: PartyPrompt[] = [...BASE_PROMPTS, ...EXTRA_TRUTH_OR_DARE_PROMPTS, ...SPICY_TRUTHS, ...SPICY_DARES];
