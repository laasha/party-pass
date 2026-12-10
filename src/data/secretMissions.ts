export interface SecretMission {
  id: string;
  missionText: string;
  difficulty: 'EASY' | 'MEDIUM' | 'SPICY';
}

export const SECRET_MISSIONS: SecretMission[] = [
  { id: 'sm-1', missionText: 'წვეულების განმავლობაში 3-ჯერ წარმოთქვი პათეტიკური სადღეგრძელო ისე, რომ არავინ ეჭვობდეს.', difficulty: 'EASY' },
  { id: 'sm-2', missionText: 'დაარწმუნე 2 მოთამაშე, რომ შენი ბავშვობის ოცნება იყო დელფინებთან ერთად ცურვა.', difficulty: 'EASY' },
  { id: 'sm-3', missionText: 'ყოველი 10 წუთის განმავლობაში 1-ხელ გააკეთე ხმამაღალი აპლოდისმენტები ვისიმე ნათქვამზე.', difficulty: 'MEDIUM' },
  { id: 'sm-4', missionText: 'დაითანხმე ვინმე, რომ შენთან ერთად გადაიღოს 3 სხვადასხვა სელფი.', difficulty: 'EASY' },
  { id: 'sm-5', missionText: 'შეუმჩნევლად ჩაუდე 1 ნივთი მარჯვნივ მჯდომი მოთამაშის ჯიბეში ან ჩანთაში.', difficulty: 'SPICY' },
  { id: 'sm-6', missionText: 'საუბარში გამოიყენე სიტყვა "პინგვინი" მინიმუმ 4-ჯერ სერიოზული კონტექსტით.', difficulty: 'MEDIUM' },
  { id: 'sm-7', missionText: 'დაარწმუნე ვინმე, რომ შენს ახლობელს ჰყავს შინაური ენოტი.', difficulty: 'MEDIUM' },
  { id: 'sm-8', missionText: 'გააკეთე კომპლიმენტი ყველა მოთამაშის ფეხსაცმელზე.', difficulty: 'EASY' },
  { id: 'sm-9', missionText: 'თქვი, რომ კერძში მარილი აკლია მინიმუმ 3 სხვადასხვა დროს.', difficulty: 'EASY' },
  { id: 'sm-10', missionText: 'მოაწყე ისე, რომ ვინმემ შენგან დამოუკიდებლად შემოგთავაზოს ჭიქის შევსება.', difficulty: 'MEDIUM' },
  { id: 'sm-11', missionText: 'ყოველ ჯერზე, როდესაც ვინმე გაიცინებს, შენც ოდნავ დრამატულად გაიცინე.', difficulty: 'MEDIUM' },
  { id: 'sm-12', missionText: 'შეაპარე საუბარში ფრაზა "როგორც ჩემი ბებია იტყოდა..." 3-ჯერ.', difficulty: 'EASY' },
  { id: 'sm-13', missionText: 'დაითანხმე მარცხნივ მჯდომი, რომ შენთან ერთად ჩაეხუტოს სხვა მოთამაშეს.', difficulty: 'SPICY' },
  { id: 'sm-14', missionText: 'ისე მოიქეცი, თითქოს შენი ტელეფონის ეკრანზე რაღაც ძალზე შოკისმომგვრელი ნახე.', difficulty: 'SPICY' },
  { id: 'sm-15', missionText: 'საუბრისას გამოიყენე ფრაზა "ჩემი ინტუიცია მეუბნება..." 4-ჯერ.', difficulty: 'EASY' },
  { id: 'sm-16', missionText: 'დაარწმუნე ვინმე, რომ გაქვს ზებუნებრივი უნარი: გამოიცნო ადამიანი დაბადების თვის მიხედვით.', difficulty: 'MEDIUM' },
  { id: 'sm-17', missionText: 'ყოველ 5 წუთში ერთხელ ღრმად ამოიოხრე და თქვი "эх, ცხოვრება..."', difficulty: 'EASY' },
  { id: 'sm-18', missionText: 'დაარწმუნე მინიმუმ 2 მოთამაშე, რომ ცნობილი ვარსკვლავის შორეული ნათესავი ხარ.', difficulty: 'MEDIUM' },
  { id: 'sm-19', missionText: 'გააკეთე ისე, რომ ვინმემ თავისი ნებით მოგაწოდოს წყალი ან სასმელი.', difficulty: 'EASY' },
  { id: 'sm-20', missionText: 'ყოველ ჯერზე, როდესაც ვინმე იტყვის სიტყვა "კი"-ს, თქვი "დარწმუნებული ხარ?"', difficulty: 'MEDIUM' },
  { id: 'sm-21', missionText: 'დაითანხმე ვინმე, რომ გაცვალოთ ტელეფონის ქეისები ან საათი 10 წუთით.', difficulty: 'SPICY' },
  { id: 'sm-22', missionText: 'გააპარე საუბარში 3 ტყუილი ისე, რომ არავინ ეჭვქვეშ არ დააყენოს.', difficulty: 'SPICY' },
  { id: 'sm-23', missionText: 'თქვი "ბრწყინვალე იდეაა!" მინიმუმ 3 სრულიად ჩვეულებრივ ფრაზაზე.', difficulty: 'EASY' },
  { id: 'sm-24', missionText: 'მოაწყე ისე, რომ მინიმუმ 3 მოთამაშემ ერთდროულად დალიოს სადღეგრძელო შენი ინიციატივით.', difficulty: 'MEDIUM' },
  { id: 'sm-25', missionText: 'დაარწმუნე {player}, რომ ხვალ დილით 6 საათზე სირბილზე ერთად უნდა წახვიდეთ.', difficulty: 'MEDIUM' },
  { id: 'sm-26', missionText: 'შეუმჩნევლად მიუჯექი {player}-ს გვერდით და გაიმეორე მისი მჯდომარე პოზა ზუსტად 1 წუთის განმავლობაში.', difficulty: 'SPICY' },
  { id: 'sm-27', missionText: 'უთხარი {player}-ს ისეთი კომპლიმენტი, რომლის მოსმენაზეც გაწითლდება ან გაიცინებს.', difficulty: 'EASY' },
  { id: 'sm-28', missionText: 'მოაწყე ისე, რომ {player}-მ თავად შემოგთავაზოს სელფის გადაღება.', difficulty: 'MEDIUM' },
  { id: 'sm-29', missionText: 'საუბარში შეაპარე 3 ქალაქის სახელი ერთ წინადადებაში ისე, რომ ბუნებრივად ჟღერდეს.', difficulty: 'MEDIUM' },
  { id: 'sm-30', missionText: 'დაითანხმე {player}, რომ მომდევნო 10 წუთი შენი "პირადი მრჩეველი" იყოს.', difficulty: 'EASY' },
  { id: 'sm-31', missionText: 'ყოველ ჯერზე, როცა {player} ჭიქას აიღებს, შენც აიღე და ჩუმად მიუჭახუნე.', difficulty: 'EASY' },
  { id: 'sm-32', missionText: 'გააკეთე ისე, რომ მაგიდაზე ვიღაცამ ხმამაღლა იკითხოს "რომელი საათია?".', difficulty: 'MEDIUM' },
  { id: 'sm-33', missionText: 'დაარწმუნე {player}, რომ ბავშვობაში საცირკო აკრობატიკაზე დადიოდი.', difficulty: 'MEDIUM' },
  { id: 'sm-34', missionText: 'საუბარში ისე ახსენე "ხინკალი", რომ მინიმუმ 2 ადამიანს მოშივდეს და აღნიშნოს.', difficulty: 'EASY' },
  { id: 'sm-35', missionText: 'გადაუღე {player}-ს ფარულად მხიარული ფოტო და ბოლოს აჩვენე ყველას.', difficulty: 'SPICY' },
  { id: 'sm-36', missionText: 'დაითანხმე {player} და {player2}, რომ ერთმანეთს ხელი ჩამოართვან სრულიად უმიზეზოდ.', difficulty: 'MEDIUM' },
  { id: 'sm-37', missionText: 'შეაპარე საუბარში ფრაზა "სხვათა შორის, მე ასე არ ვფიქრობ" მინიმუმ 3-ჯერ სხვადასხვა თემაზე.', difficulty: 'EASY' },
  { id: 'sm-38', missionText: 'დაარწმუნე {player}, რომ ცნობილ ქართულ სერიალში ეპიზოდური როლი გქონდა.', difficulty: 'MEDIUM' },
  { id: 'sm-39', missionText: 'მოაწყე ისე, რომ {player}-მ თავად გკითხოს "ხომ კარგად ხარ?".', difficulty: 'SPICY' },
  { id: 'sm-40', missionText: 'ყოველთვის, როცა {player} გაიცინებს, შეაქე მისი სიცილი სერიოზული სახით.', difficulty: 'MEDIUM' },
  { id: 'sm-41', missionText: 'დაითანხმე ვინმე, რომ შენთან ერთად 10 წამიანი თვალით კონტაქტის შეჯიბრი გამართოს.', difficulty: 'EASY' },
  { id: 'sm-42', missionText: 'აიღე სხვისი სანთებელა ან კალამი ისე, რომ ვერ შეამჩნიოს და 5 წუთში უკან დაუდე.', difficulty: 'SPICY' },
  { id: 'sm-43', missionText: 'საუბრისას 3-ჯერ ახსენე "ჩემი უბნელი" გამოგონილ ისტორიაში.', difficulty: 'EASY' },
  { id: 'sm-44', missionText: 'დაითანხმე {player}, რომ შემდეგ რაუნდში შენი სახელით უპასუხოს კითხვას.', difficulty: 'MEDIUM' },
  { id: 'sm-45', missionText: 'მიაწოდე ხელსახოცი ან წყალი {player}-ს ზუსტად მაშინ, როცა საერთოდ არ უთხოვია.', difficulty: 'EASY' }
];

