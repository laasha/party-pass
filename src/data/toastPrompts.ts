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
  { id: 't-32', topic: 'სადღეგრძელო ფარულ სიმპათიებზე, რომლებიც ამ მაგიდასთან ზის 👀', category: 'SPICY', categoryNameName: 'სპაისი', hint: 'ცოტა ინტრიგით და ღიმილით' },
  { id: 't-33', topic: 'სადღეგრძელო ჩვენს მშობლებზე და იმათ მოთმინებაზე ❤️', category: 'ANCESTORS', categoryNameName: 'ოჯახი', hint: 'გულითადი მადლიერებით' },
  { id: 't-34', topic: 'სადღეგრძელო იმ მეგობრებზე, ვინც დღეს ვერ მოვიდა, მაგრამ ჩვენთან არიან 🍷', category: 'FRIENDSHIP', categoryNameName: 'მეგობრობა', hint: 'სითბოთი და მოკითხვით' },
  { id: 't-35', topic: 'სადღეგრძელო დილის ყავასა და მზიან დღეებზე ☕', category: 'PEACE', categoryNameName: 'სიმშვიდე', hint: 'მსუბუქი და პოზიტიური ტონით' },
  { id: 't-36', topic: 'სადღეგრძელო ყველა იმ პროექტსა და იდეაზე, რაც ჯერ მხოლოდ ჩანაწერებშია 💡', category: 'SURPRISE', categoryNameName: 'მიზნები', hint: 'რომ მალე რეალობად იქცეს' },
  { id: 't-37', topic: 'სადღეგრძელო ჩვენს და-ძმებზე და ოჯახის სიმტკიცეზე 🏠', category: 'ANCESTORS', categoryNameName: 'ოჯახი', hint: 'თბილი ოჯახური ისტორიით' },
  { id: 't-38', topic: 'სადღეგრძელო იმ მოულოდნელ ზარებზე, რომლებიც ღამეს სასწაულად აქცევს 📞', category: 'SURPRISE', categoryNameName: 'თავგადასავალი', hint: 'სპონტანურ შეკრებებზე' },
  { id: 't-39', topic: 'სადღეგრძელო მშვიდობიან ცასა და საქართველოს ხვალინდელ დღეზე 🕊️', category: 'PEACE', categoryNameName: 'მშვიდობა', hint: 'ამაღლებული და გულწრფელი ტონით' },
  { id: 't-40', topic: 'სადღეგრძელო იმ პატარა გამარჯვებებზე, რომლებსაც ხშირად ვერ ვამჩნევთ 🏆', category: 'SURPRISE', categoryNameName: 'წარმატება', hint: 'თვითშეფასების ასამაღლებლად' },
  { id: 't-41', topic: 'სადღეგრძელო პირველ კოცნასა და უხერხულ პაემნებზე 😘', category: 'SPICY', categoryNameName: 'სპაისი', hint: 'სახალისო მოგონებით' },
  { id: 't-42', topic: 'სადღეგრძელო ჩვენს მეზობლებზე, რომლებიც დღეს ხმაურს გვაპატიებენ 🔊', category: 'GEORGIAN_HUMOR', categoryNameName: 'იუმორი', hint: 'მადლობა მოთმინებისთვის!' },
  { id: 't-43', topic: 'სადღეგრძელო ქართულ სტუმართმოყვარეობასა და გაშლილ სუფრაზე 🍞', category: 'ANCESTORS', categoryNameName: 'ტრადიცია', hint: 'კარის მუდამ ღიაობაზე' },
  { id: 't-44', topic: 'სადღეგრძელო იმათზე, ვინც ახლა დიეტაზეა, მაგრამ მაინც ჭამს 🥟', category: 'GEORGIAN_HUMOR', categoryNameName: 'იუმორი', hint: 'ორშაბათიდან დაწყებულ დიეტებზე' },
  { id: 't-45', topic: 'სადღეგრძელო უსიტყვო გაგებაზე, როცა ერთი შეხედვაც საკმარისია 👀', category: 'FRIENDSHIP', categoryNameName: 'მეგობრობა', hint: 'ნამდვილ სიახლოვეზე' },
  { id: 't-46', topic: 'სადღეგრძელო მუსიკაზე, რომელიც ცხოვრებას რიტმს აძლევს 🎶', category: 'SURPRISE', categoryNameName: 'განწყობა', hint: 'საყვარელი სიმღერის ხსენებით' },
  { id: 't-47', topic: 'სადღეგრძელო იმაზე, რომ 10 წლის მერეც ასე ვიჯდეთ ერთად 🥂', category: 'FRIENDSHIP', categoryNameName: 'მომავალი', hint: 'მარადიულ სამეგობროზე' },
  { id: 't-48', topic: 'სადღეგრძელო იმ ადამიანზე, ვინც მაგიდასთან ყველაზე მეტს იცინის 😂', category: 'GEORGIAN_HUMOR', categoryNameName: 'იუმორი', hint: 'ოთახის მთავარ პოზიტივზე' },
  { id: 't-49', topic: 'სადღეგრძელო სითამამესა და რისკზე, რომლის გარეშეც არაფერი გამოდის 🔥', category: 'SURPRISE', categoryNameName: 'გაბედულება', hint: 'ახალი ნაბიჯების გადადგმაზე' },
  { id: 't-50', topic: 'სადღეგრძელო უპირობო სიყვარულზე, რომელიც დროს უძლებს 💖', category: 'LOVE', categoryNameName: 'სიყვარული', hint: 'სითბოთი და სიმშვიდით' },
  { id: 't-51', topic: 'სადღეგრძელო გემრიელ ღვინოსა და კარგ მოსავალზე 🍇', category: 'ANCESTORS', categoryNameName: 'ვაზი', hint: 'მევენახეებისა და კახეთის პატივსაცემად' },
  { id: 't-52', topic: 'სადღეგრძელო ყველაზე მოულოდნელ მოგზაურობებზე, რომლებიც წინ გველოდება ✈️', category: 'SURPRISE', categoryNameName: 'მოგზაურობა', hint: 'ახალ ბილეთებსა და თავგადასავლებზე' },
  { id: 't-53', topic: 'სადღეგრძელო გულახდილ საუბრებზე ღამის 3 საათზე 🌙', category: 'FRIENDSHIP', categoryNameName: 'სითბო', hint: 'როცა ყველა ნიღაბი იხსნება' },
  { id: 't-54', topic: 'სადღეგრძელო იმ ფულზე, რომელიც ხვალ მოვა და ისევ მეგობრებში დაიხარჯება 💸', category: 'GEORGIAN_HUMOR', categoryNameName: 'იუმორი', hint: 'ხელგაშლილობაზე' },
  { id: 't-55', topic: 'სადღეგრძელო ჩვენს ჯანმრთელობასა და ულევ ენერგიაზე 💪', category: 'PEACE', categoryNameName: 'ჯანმრთელობა', hint: 'მთავარ სიმდიდრეზე' },
  { id: 't-56', topic: 'სადღეგრძელო თბილ ზაფხულის ღამეებზე ბათუმსა და თბილისში 🌴', category: 'LOVE', categoryNameName: 'ზაფხული', hint: 'მონატრებულ საღამოებზე' },
  { id: 't-57', topic: 'სადღეგრძელო იმათზე, ვინც დღეს პირველადაა ამ სუფრაზე 🌟', category: 'FRIENDSHIP', categoryNameName: 'ახალი ნაცნობობა', hint: 'თბილი მიღებისთვის' },
  { id: 't-58', topic: 'სადღეგრძელო ბედნიერ შემთხვევითობებზე, რომლებმაც შეგვახვედრა ✨', category: 'LOVE', categoryNameName: 'ბედი', hint: 'რომ არაფერი ხდება ტყუილად' },
  { id: 't-59', topic: 'სადღეგრძელო ხვალინდელ სამსახურში გაძლებაზე 💼', category: 'GEORGIAN_HUMOR', categoryNameName: 'იუმორი', hint: 'ვინც ხვალ დილით ადრე დგება!' },
  { id: 't-60', topic: 'სუფრის დასკვნითი სადღეგრძელო: ჩვენი ერთობა არ დაიშალოს! 👑', category: 'PEACE', categoryNameName: 'ფინალი', hint: 'მთავარი და შემაჯამებელი სიტყვა' }
];
