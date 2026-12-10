export type ToastCategory = 'PEACE' | 'FRIENDSHIP' | 'LOVE' | 'ANCESTORS' | 'GEORGIAN_HUMOR' | 'SPICY' | 'SURPRISE';

export interface ToastPrompt {
  id: string;
  topic: string;
  category: ToastCategory;
  categoryNameName: string;
  hint: string;
}

export const TOAST_CATEGORIES: { id: ToastCategory; label: string; icon: string }[] = [
  { id: 'PEACE', label: 'მშვიდობის 🕊️', icon: '🕊️' },
  { id: 'FRIENDSHIP', label: 'მეგობრობის 🤝', icon: '🤝' },
  { id: 'LOVE', label: 'სიყვარულის 💖', icon: '💖' },
  { id: 'ANCESTORS', label: 'წინაპრების & ფესვების 🍷', icon: '🍷' },
  { id: 'GEORGIAN_HUMOR', label: 'ქართული იუმორი 🥟', icon: '🥟' },
  { id: 'SPICY', label: 'სპაისი & 18+ 🔞', icon: '🔞' },
  { id: 'SURPRISE', label: 'სიურპრიზის ✨', icon: '✨' },
];

export const TOAST_PROMPTS: ToastPrompt[] = [
  // PEACE
  { id: 't-1', topic: 'სადღეგრძელო მშვიდობაზე, სიყვარულსა და მშვიდობიან ცაზე 🕊️', category: 'PEACE', categoryNameName: 'მშვიდობის', hint: 'თქვი გულწრფელი სადღეგრძელო მსოფლიოსა და ჩვენს ოჯახებში მშვიდობაზე' },
  { id: 't-2', topic: 'სადღეგრძელო შინაგან სიმშვიდესა და სულის ჰარმონიაზე 🧘‍♂️', category: 'PEACE', categoryNameName: 'მშვიდობის', hint: 'დალოცე ყველა, ვისაც მშვიდი გონება სჭირდება' },

  // FRIENDSHIP
  { id: 't-3', topic: 'სადღეგრძელო ჭირსა და ლხინში გამოცდილ ნამდვილ ძმობასა და მეგობრობაზე 🤝', category: 'FRIENDSHIP', categoryNameName: 'მეგობრობის', hint: 'შეაფასე შენი გვერდით მჯდომი მეგობრის ერთგულება' },
  { id: 't-4', topic: 'სადღეგრძელო იმ მეგობარზე, რომელიც დილის 3 საათზეც გიპასუხებს 📞', category: 'FRIENDSHIP', categoryNameName: 'მეგობრობის', hint: 'თქვი სადღეგრძელო იმ ადამიანებზე, ვისაც ენდობი' },
  { id: 't-5', topic: 'სადღეგრძელო ჩვენს ბავშვობის მოგონებებსა და უცვლელ მეგობრობაზე 🎒', category: 'FRIENDSHIP', categoryNameName: 'მეგობრობის', hint: 'გაიხსენე ერთი მხიარული ისტორია' },

  // LOVE
  { id: 't-6', topic: 'სადღეგრძელო ნამდვილ სიყვარულსა და ერთგულებაზე 💖', category: 'LOVE', categoryNameName: 'სიყვარულის', hint: 'თქვი სადღეგრძელო სიყვარულის ძალაზე' },
  { id: 't-7', topic: 'სადღეგრძელო პირველ სიყვარულსა და ტკბილ-მწარე მოგონებებზე 💘', category: 'LOVE', categoryNameName: 'სიყვარულის', hint: 'ოდნავ პათეტიკური და ემოციური ტონით' },
  { id: 't-8', topic: 'სადღეგრძელო იმ ადამიანზე, ვის გამოც გული უფრო სწრაფად ცემს 💓', category: 'LOVE', categoryNameName: 'სიყვარულის', hint: 'თქვი სადღეგრძელო შენს რჩეულზე ან მომავალ სიყვარულზე' },

  // ANCESTORS
  { id: 't-9', topic: 'სადღეგრძელო ჩვენს ფესვებსა და წინაპრებზე, ვისი სისხლიც ჩვენში ჩქეფს 🍷', category: 'ANCESTORS', categoryNameName: 'წინაპრების', hint: 'პატივი მიაგე ტრადიციასა და ოჯახურ ფესვებს' },
  { id: 't-10', topic: 'სადღეგრძელო იმ ადამიანებზე, ვინც გზა გაგვიკაფა 🌟', category: 'ANCESTORS', categoryNameName: 'წინაპრების', hint: 'დალოცე უფროსი თაობა' },

  // GEORGIAN_HUMOR
  { id: 't-11', topic: 'სადღეგრძელო 24/7 შაურმის გამყიდველზე 🥙', category: 'GEORGIAN_HUMOR', categoryNameName: 'ქართული იუმორი', hint: 'ღამის გადამრჩენელთა პატივსაცემად' },
  { id: 't-12', topic: 'სადღეგრძელო იმ მეგობარზე, რომელიც სულ 15 წუთით აგვიანებს ⏰', category: 'GEORGIAN_HUMOR', categoryNameName: 'ქართული იუმორი', hint: 'ქართული დროის აღქმის ოსტატებზე' },
  { id: 't-13', topic: 'სადღეგრძელო ტაქსის მძღოლებზე და მათი გეოპოლიტიკურ ანალიზზე 🚕', category: 'GEORGIAN_HUMOR', categoryNameName: 'ქართული იუმორი', hint: 'ყველაფრის მცოდნე ხალხზე' },
  { id: 't-14', topic: 'სადღეგრძელო იმ ხინკალზე, რომელსაც წვენი არ გადმოეღვარა 🥟', category: 'GEORGIAN_HUMOR', categoryNameName: 'ქართული იუმორი', hint: 'სუფრულ ოსტატობაზე' },
  { id: 't-15', topic: 'სადღეგრძელო მეზობლის დილის 8 საათის დრელზე 🔨', category: 'GEORGIAN_HUMOR', categoryNameName: 'ქართული იუმორი', hint: 'გამძლეობაზე' },

  // SPICY
  { id: 't-16', topic: 'სადღეგრძელო ყოფილ სიყვარულებზე: მადლობა გამოცდილებისთვის! 💔', category: 'SPICY', categoryNameName: 'სპაისი', hint: 'ოდნავ ცინიკური და მხიარული ტონით' },
  { id: 't-17', topic: 'სადღეგრძელო იმ საიდუმლოებებზე, რომლებიც ამ ოთახიდან არ გავა 🤫', category: 'SPICY', categoryNameName: 'სპაისი', hint: 'წვეულების ფარულ დეტალებზე' },

  // SURPRISE
  { id: 't-18', topic: 'სადღეგრძელო ჩვენს მომავალ მილიონერობასა და წარმატებაზე 💰', category: 'SURPRISE', categoryNameName: 'სიურპრიზი', hint: 'დიდ ფინანსურ წინსვლაზე' },
  { id: 't-19', topic: 'სადღეგრძელო ოთახში მყოფ ყველაზე ენერგიულ ადამიანზე 🤪', category: 'SURPRISE', categoryNameName: 'სიურპრიზი', hint: 'შეაფასე წვეულების სული და გული' },
  { id: 't-20', topic: 'სადღეგრძელო იმ დღეზე, როდესაც ყველა ჩვენი ოცნება ასრულდება 🌈', category: 'SURPRISE', categoryNameName: 'სიურპრიზი', hint: 'დიდ სურვილებსა და მიზნებზე' },
  { id: 't-21', topic: 'სადღეგრძელო ჩვენი სამეგობროს ყველაზე ერთგულ მძღოლზე 🚗', category: 'GEORGIAN_HUMOR', categoryNameName: 'იუმორი', hint: 'ვინც სულ ფხიზელია და სახლში გვარიგებს' },
  { id: 't-22', topic: 'სადღეგრძელო იმ მოგონებებზე, რასაც მხოლოდ ჩვენ ვხვდებით 🤫', category: 'FRIENDSHIP', categoryNameName: 'მეგობრობა', hint: 'შიდა ხუმრობებსა და საერთო ისტორიებზე' },
  { id: 't-23', topic: 'სადღეგრძელო სტუმრების მასპინძელზე და ამ თბილ სახლზე 🏡', category: 'PEACE', categoryNameName: 'მასპინძელი', hint: 'მადლიერებითა და პატივისცემით' },
  { id: 't-24', topic: 'სადღეგრძელო ბავშვობის უდარდელ ზაფხულებზე ☀️', category: 'ANCESTORS', categoryNameName: 'ფესვები', hint: 'სოფელზე, ეზოზე და ძველ დროზე' },
  { id: 't-25', topic: 'სადღეგრძელო იმ ადამიანზე, ვინც ყოველთვის "5 წუთში" მოდის ⏰', category: 'GEORGIAN_HUMOR', categoryNameName: 'იუმორი', hint: 'მარადიულ დაგვიანებებზე ღიმილით' },
  { id: 't-26', topic: 'სადღეგრძელო ქართული სუფრის მთავარ გმირზე: ცხელ ხინკალზე! 🥟', category: 'GEORGIAN_HUMOR', categoryNameName: 'იუმორი', hint: 'კულინარიული შედევრის სადიდებლად' },
  { id: 't-27', topic: 'სადღეგრძელო თავისუფლებაზე და ახალ თავგადასავლებზე ✈️', category: 'SURPRISE', categoryNameName: 'სიურპრიზი', hint: 'მომავალი მოგზაურობების სურვილით' },
  { id: 't-28', topic: 'სადღეგრძელო იმ სიყვარულზე, რომელიც გვაძლიერებს ❤️', category: 'LOVE', categoryNameName: 'სიყვარული', hint: 'გულწრფელი და თბილი სიტყვებით' },
  { id: 't-29', topic: 'სადღეგრძელო ხვალინდელ მშვიდ დილაზე (და უმტკივნეულო პახმელიაზე) 🥤', category: 'GEORGIAN_HUMOR', categoryNameName: 'იუმორი', hint: 'ბორჯომის იმედით' },
  { id: 't-30', topic: 'სადღეგრძელო ჩვენს საქმეში წარმატებასა და შრომის დაფასებაზე 🚀', category: 'SURPRISE', categoryNameName: 'სიურპრიზი', hint: 'ახალი მიზნების მიღწევაზე' },
  { id: 't-31', topic: 'სადღეგრძელო წასულებისა და იმ ადამიანების ხსოვნაზე, ვინც გვაკლია 🕯️', category: 'ANCESTORS', categoryNameName: 'ხსოვნა', hint: 'ღრმა პატივისცემითა და სიმშვიდით' },
  { id: 't-32', topic: 'სადღეგრძელო ფარულ სიმპათიებზე, რომლებიც ამ მაგიდასთან ზის 👀', category: 'SPICY', categoryNameName: 'სპაისი', hint: 'ცოტა ინტრიგით და ღიმილით' }
];
