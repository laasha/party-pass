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
  { id: 'c-22', word: 'მიხეილ ცაგარელი (ასტროლოგი) 🔮', category: 'CELEBRITIES', hint: 'ზოდიაქოს პროგნოზი' }
];
