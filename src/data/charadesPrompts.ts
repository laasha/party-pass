export interface CharadesPrompt {
  id: string;
  word: string;
  category: 'MOVIES' | 'GEORGIAN_CULTURE' | 'ACTIONS' | 'CELEBRITIES';
  hint: string;
}

export const CHARADES_PROMPTS: CharadesPrompt[] = [
  // MOVIES & FILMS
  { id: 'c-1', word: 'მიმინო 🚁', category: 'MOVIES', hint: 'ფილმი / ვერტმფრენი' },
  { id: 'c-2', word: 'სიყვარული ყველას უნდა 🍇', category: 'MOVIES', hint: 'ქართული ფილმი' },
  { id: 'c-3', word: 'შერეკილები ✈️', category: 'MOVIES', hint: 'მფრინავი მატარებელი' },
  { id: 'c-4', word: 'ნატვრის ხე 🌳', category: 'MOVIES', hint: 'გიორგი ლეონიძე / ფილმი' },
  { id: 'c-5', word: 'ტიტანიკი 🚢', category: 'MOVIES', hint: 'ჩაძირული გემი' },
  { id: 'c-6', word: 'ჰარი პოტერი 🧙‍♂️', category: 'MOVIES', hint: 'ჯადოსნური ჯოხი' },
  { id: 'c-7', word: 'ადამიანი ობობა 🕷️', category: 'MOVIES', hint: 'ქსელის ტყორცნა' },
  { id: 'c-8', word: 'ჯოკერი 🤡', category: 'MOVIES', hint: 'სიცილი / მაკიაჟი' },

  // GEORGIAN CULTURE & TRADITIONS
  { id: 'c-9', word: 'ხინკლის ჭამა ხელებით 🥟', category: 'GEORGIAN_CULTURE', hint: 'სუფრის წესი' },
  { id: 'c-10', word: 'ქართული ხორუმი ⚔️', category: 'GEORGIAN_CULTURE', hint: 'საბრძოლო ცეკვა' },
  { id: 'c-11', word: 'ყანწით სადღეგრძელო 🍷', category: 'GEORGIAN_CULTURE', hint: 'თამადობა' },
  { id: 'c-12', word: 'რთველში ყურძნის დაწურვა 🍇', category: 'GEORGIAN_CULTURE', hint: 'კახური ტრადიცია' },
  { id: 'c-13', word: 'მწარე აჭარული ხაჭაპური 🍳', category: 'GEORGIAN_CULTURE', hint: 'ცომი / კვერცხი' },
  { id: 'c-14', word: 'ჩოხაში გამოწყობილი მეფე 👑', category: 'GEORGIAN_CULTURE', hint: 'ისტორია' },
  { id: 'c-15', word: 'ფანდურზე დაკვრა 🪕', category: 'GEORGIAN_CULTURE', hint: 'ხალხური ინსტრუმენტი' },

  // FUNNY ACTIONS & CELEBRITIES
  { id: 'c-16', word: 'პინგვინის სიარული 🐧', category: 'ACTIONS', hint: 'ცხოველის იმიტაცია' },
  { id: 'c-17', word: 'სელფის გადაღება 📱', category: 'ACTIONS', hint: 'სოციალური ქსელი' },
  { id: 'c-18', word: 'ძილში ხვრინვა 😴', category: 'ACTIONS', hint: 'ღამის ხმაური' },
  { id: 'c-19', word: 'ცხელ წვნიანზე სულის შებერვა 🍲', category: 'ACTIONS', hint: 'სადილობა' },
  { id: 'c-20', word: 'კრიშტიანუ რონალდუს აღნიშვნა "SUI" ⚽', category: 'CELEBRITIES', hint: 'საფეხბურთო ჟესტი' },
  { id: 'c-21', word: 'ხვიჩა კვარაცხელია ⚽', category: 'CELEBRITIES', hint: 'დრიბლინგი / ნაპოლი' },
  { id: 'c-22', word: 'მიხეილ ცაგარელი (ასტროლოგი) 🔮', category: 'CELEBRITIES', hint: 'ზოდიაქოს პროგნოზი' },
  { id: 'c-23', word: 'ქუჩაში მარშრუტკის გაჩერება 🚐', category: 'GEORGIAN_CULTURE', hint: 'ხელის აწევა / ტრანსპორტი' },
  { id: 'c-24', word: 'სუფრაზე მეორე დღეს პახმელია 🤕', category: 'GEORGIAN_CULTURE', hint: 'ბორჯომი / თავის ტკივილი' },
  { id: 'c-25', word: 'შაურმის გახვევა და ჩაკბეჩა 🌯', category: 'GEORGIAN_CULTURE', hint: 'ღამის კვება' },
  { id: 'c-26', word: 'გიორგი მამარდაშვილი (მეკარე) 🧤', category: 'CELEBRITIES', hint: 'პენალტის მოგერიება' },
  { id: 'c-27', word: 'ილია თოფურია (UFC ნოკაუტი) 🥊', category: 'CELEBRITIES', hint: 'რინგი / ჩემპიონი' },
  { id: 'c-28', word: 'მატრიცა (ტყვიების აცილება) 🕶️', category: 'MOVIES', hint: 'ნელა უკან გადახრა' },
  { id: 'c-29', word: 'ცისფერი მთები (გაიტანეთ გრელანდია!) 🖼️', category: 'MOVIES', hint: 'ქართული კლასიკა' },
  { id: 'c-30', word: 'ბეტმენი 🦇', category: 'MOVIES', hint: 'მოსასხამი / ღამე' },
  { id: 'c-31', word: 'კბილის ექიმთან ჯდომა 🦷', category: 'ACTIONS', hint: 'შიში / პირი ღია' },
  { id: 'c-32', word: 'სიბნელეში ფეხის თითის მირტყმა 🦶', category: 'ACTIONS', hint: 'ჩუმი ტკივილი' },
  { id: 'c-33', word: 'მზისგან დამწვარ ზურგზე მაწვნის წასმა 🥛', category: 'ACTIONS', hint: 'ზღვა / ბათუმი' },
  { id: 'c-34', word: 'ჭიდაობა ქართულ სტილში 🤼', category: 'GEORGIAN_CULTURE', hint: 'ჩოხა / გდება' },
  { id: 'c-35', word: 'საქორწინო თაიგულის დაჭერა 💐', category: 'ACTIONS', hint: 'ქორწილი / ნახტომი' },
  { id: 'c-36', word: 'DJ წვეულებაზე 🎧', category: 'ACTIONS', hint: 'ყურსასმენი / მიქშერი' },
  { id: 'c-37', word: 'მეთევზე დიდი თევზის დაჭერისას 🎣', category: 'ACTIONS', hint: 'ანკესი / სიგრძე' },
  { id: 'c-38', word: 'ლიმონის უმი სახით შეჭმა 🍋', category: 'ACTIONS', hint: 'მჟავე მიმიკა' },
  { id: 'c-39', word: 'ბოულინგში სტრაიკის გატანა 🎳', category: 'ACTIONS', hint: 'ბურთი / კეგლი' },
  { id: 'c-40', word: 'ფოტოგრაფი მოდელის გადაღებისას 📸', category: 'ACTIONS', hint: 'პოზები / ფლეში' },
  { id: 'c-41', word: 'მწვადის შეწვა შამფურზე 🔥', category: 'GEORGIAN_CULTURE', hint: 'მაყალი / ბოლი' },
  { id: 'c-42', word: 'სუფრაზე მიკროფონის გარეშე სიმღერა 🎶', category: 'GEORGIAN_CULTURE', hint: 'მრავალჟამიერი' },
  { id: 'c-43', word: 'ზღვაში ცივ წყალში შესვლა 🌊', category: 'ACTIONS', hint: 'კანკალი / სიცივე' },
  { id: 'c-44', word: 'მეკარე პენალტების სერიის დროს 🥅', category: 'ACTIONS', hint: 'ნახტომი / ბურთი' },
  { id: 'c-45', word: 'ცოცხალი ბუზის დაჭერა ოთახში 🪰', category: 'ACTIONS', hint: 'ტაში / დევნა' },
  { id: 'c-46', word: 'კედელზე ლურსმნის მიჭედება და თითზე დარტყმა 🔨', category: 'ACTIONS', hint: 'ჩაქუჩი / ტკივილი' },
  { id: 'c-47', word: 'ჯეკ ბეღურას სიარული 🏴‍☠️', category: 'MOVIES', hint: 'მეკობრე / კომპასი' },
  { id: 'c-48', word: 'ტაქსის მძღოლი საცობში 🚕', category: 'GEORGIAN_CULTURE', hint: 'სიგნალი / საჭე' },
  { id: 'c-49', word: 'სუპერმარკეტში დატვირთული ურიკით სიარული 🛒', category: 'ACTIONS', hint: 'ბორბალი / სალარო' },
  { id: 'c-50', word: 'მთაში საბაგიროთი ასვლა 🚠', category: 'ACTIONS', hint: 'სიმაღლე / ხედი' }
];
