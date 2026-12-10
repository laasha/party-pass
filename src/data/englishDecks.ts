import { ImposterLocation, AliasWord, ChameleonTopic, PartyPrompt } from '../types';
import { BombCategory } from './bombCategories';
import { CharadesPrompt } from './charadesPrompts';
import { MostLikelyToPrompt } from './mostLikelyToPrompts';
import { NeverHaveIEverPrompt } from './neverHaveIEverPrompts';
import { SecretMission } from './secretMissions';
import { ToastPrompt } from './toastPrompts';

export const EN_IMPOSTER_LOCATIONS: ImposterLocation[] = [
  { id: 'en-loc-1', location: 'International Airport ✈️', category: 'Travel', roles: ['Pilot', 'Flight Attendant', 'Customs Officer', 'Lost Tourist', 'Security Guard', 'Passenger', 'Duty-Free Cashier'] },
  { id: 'en-loc-2', location: 'Emergency Room 🏥', category: 'City', roles: ['Surgeon', 'Nurse', 'Patient', 'Paramedic', 'Pharmacist', 'Receptionist', 'Anesthesiologist'] },
  { id: 'en-loc-3', location: 'Rooftop Cocktail Bar 🍸', category: 'Nightlife', roles: ['Bartender', 'DJ', 'Bouncer', 'VIP Guest', 'Waiter', 'Birthday Host', 'Photographer'] },
  { id: 'en-loc-4', location: 'Hollywood Film Set 🎬', category: 'Entertainment', roles: ['Director', 'Lead Actor', 'Stunt Double', 'Cameraman', 'Makeup Artist', 'Producer', 'Extra'] },
  { id: 'en-loc-5', location: 'Luxury Cruise Ship 🚢', category: 'Travel', roles: ['Captain', 'Chef', 'Entertainer', 'Lifeguard', 'Tourist', 'Housekeeper', 'Bartender'] },
  { id: 'en-loc-6', location: 'Tech Startup Office 💻', category: 'Work', roles: ['CEO', 'Junior Dev', 'Product Manager', 'Designer', 'Intern', 'HR Manager', 'QA Tester'] },
  { id: 'en-loc-7', location: 'Casino Royale 🎰', category: 'Nightlife', roles: ['Dealer', 'High Roller', 'Security', 'Cocktail Server', 'Pit Boss', 'Card Counter', 'Cashier'] },
  { id: 'en-loc-8', location: 'Space Station 🚀', category: 'Sci-Fi', roles: ['Commander', 'Engineer', 'Scientist', 'Alien Visitor', 'Medic', 'Pilot', 'AI Technician'] },
  { id: 'en-loc-9', location: 'Wedding Reception 💍', category: 'Events', roles: ['Bride', 'Groom', 'Best Man', 'DJ', 'Photographer', 'Wedding Crasher', 'Caterer'] },
  { id: 'en-loc-10', location: 'Fitness Gym 🏋️', category: 'Everyday', roles: ['Personal Trainer', 'Bodybuilder', 'Newbie', 'Front Desk', 'Yoga Instructor', 'Spinning Coach', 'Cleaner'] },
  { id: 'en-loc-11', location: 'Ski Resort Chalet ⛷️', category: 'Travel', roles: ['Ski Instructor', 'Snowboarder', 'Lift Operator', 'Medic', 'Chef', 'Tourist', 'Lodge Owner'] },
  { id: 'en-loc-12', location: 'Supermarket 🛒', category: 'Everyday', roles: ['Cashier', 'Manager', 'Butcher', 'Shopper', 'Security Guard', 'Delivery Driver', 'Baker'] },
  { id: 'en-loc-13', location: 'Escape Room 🔐', category: 'Entertainment', roles: ['Game Master', 'Puzzle Genius', 'Panicked Friend', 'Timer Watcher', 'Clue Hunter', 'Leader'] },
  { id: 'en-loc-14', location: 'Music Festival 🎪', category: 'Nightlife', roles: ['Headliner DJ', 'Security', 'Camper', 'Sound Engineer', 'Food Truck Chef', 'Lost Friend', 'VIP'] },
  { id: 'en-loc-15', location: 'Subway Train 🚇', category: 'City', roles: ['Conductor', 'Commuter', 'Busker', 'Ticket Inspector', 'Sleeping Passenger', 'Tourist'] },
  { id: 'en-loc-16', location: 'Haunted Mansion 👻', category: 'Sci-Fi', roles: ['Ghost Hunter', 'Butler', 'Skeptic', 'Medium', 'Real Estate Agent', 'Scared Guest'] },
  { id: 'en-loc-17', location: 'Beach Club 🏖️', category: 'Travel', roles: ['Lifeguard', 'Bartender', 'DJ', 'Surfer', 'Sunbather', 'Waiter', 'Tourist'] },
  { id: 'en-loc-18', location: 'Art Museum 🖼️', category: 'City', roles: ['Curator', 'Art Critic', 'Security Guard', 'Tour Guide', 'Art Thief', 'Student'] }
];

export const EN_ALIAS_WORDS: AliasWord[] = [
  { id: 'en-a-1', word: 'Hangover', category: 'party_18', difficulty: 'easy' },
  { id: 'en-a-2', word: 'Passport', category: 'general', difficulty: 'easy' },
  { id: 'en-a-3', word: 'Karaoke', category: 'party_18', difficulty: 'easy' },
  { id: 'en-a-4', word: 'Algorithm', category: 'general', difficulty: 'medium' },
  { id: 'en-a-5', word: 'Titanic', category: 'movies', difficulty: 'easy' },
  { id: 'en-a-6', word: 'Espresso', category: 'general', difficulty: 'easy' },
  { id: 'en-a-7', word: 'Plot Twist', category: 'movies', difficulty: 'medium' },
  { id: 'en-a-8', word: 'Screenshot', category: 'general', difficulty: 'easy' },
  { id: 'en-a-9', word: 'Ghosting', category: 'party_18', difficulty: 'medium' },
  { id: 'en-a-10', word: 'Afterparty', category: 'party_18', difficulty: 'easy' },
  { id: 'en-a-11', word: 'Influencer', category: 'general', difficulty: 'easy' },
  { id: 'en-a-12', word: 'Cliffhanger', category: 'movies', difficulty: 'medium' },
  { id: 'en-a-13', word: 'Bouncer', category: 'party_18', difficulty: 'easy' },
  { id: 'en-a-14', word: 'Tequila', category: 'party_18', difficulty: 'easy' },
  { id: 'en-a-15', word: 'Multiverse', category: 'movies', difficulty: 'medium' },
  { id: 'en-a-16', word: 'Jet Lag', category: 'general', difficulty: 'medium' },
  { id: 'en-a-17', word: 'Podcast', category: 'general', difficulty: 'easy' },
  { id: 'en-a-18', word: 'Deja Vu', category: 'general', difficulty: 'medium' },
  { id: 'en-a-19', word: 'Spoiler', category: 'movies', difficulty: 'easy' },
  { id: 'en-a-20', word: 'Poker Face', category: 'party_18', difficulty: 'easy' },
  { id: 'en-a-21', word: 'Rooftop', category: 'general', difficulty: 'easy' },
  { id: 'en-a-22', word: 'Cocktail', category: 'party_18', difficulty: 'easy' },
  { id: 'en-a-23', word: 'Soundtrack', category: 'movies', difficulty: 'easy' },
  { id: 'en-a-24', word: 'Wingman', category: 'party_18', difficulty: 'medium' },
  { id: 'en-a-25', word: 'Wi-Fi', category: 'general', difficulty: 'easy' },
  { id: 'en-a-26', word: 'Avatar', category: 'movies', difficulty: 'easy' },
  { id: 'en-a-27', word: 'Cryptocurrency', category: 'general', difficulty: 'hard' },
  { id: 'en-a-28', word: 'Brunch', category: 'general', difficulty: 'easy' },
  { id: 'en-a-29', word: 'Nostalgia', category: 'general', difficulty: 'medium' },
  { id: 'en-a-30', word: 'Red Carpet', category: 'movies', difficulty: 'easy' }
];

export const EN_CHAMELEON_TOPICS: ChameleonTopic[] = [
  {
    id: 'en-cham-1',
    topicName: 'Movies & Series 🎬',
    category: 'Entertainment',
    grid: ['Titanic', 'Avatar', 'Inception', 'Matrix', 'Joker', 'Interstellar', 'Harry Potter', 'Friends', 'Breaking Bad', 'Stranger Things', 'Gladiator', 'Shrek', 'Batman', 'Spider-Man', 'Frozen', 'Dune']
  },
  {
    id: 'en-cham-2',
    topicName: 'Cocktails & Drinks 🍹',
    category: 'Party',
    grid: ['Mojito', 'Margarita', 'Aperol', 'Gin Tonic', 'Espresso', 'Matcha', 'Tequila', 'Whiskey', 'Champagne', 'Red Wine', 'Beer', 'Vodka', 'Negroni', 'Martini', 'Sangria', 'Lemonade']
  },
  {
    id: 'en-cham-3',
    topicName: 'World Cities 🌍',
    category: 'Travel',
    grid: ['London', 'Paris', 'Rome', 'Tokyo', 'New York', 'Berlin', 'Barcelona', 'Amsterdam', 'Tbilisi', 'Dubai', 'Prague', 'Vienna', 'Lisbon', 'Seoul', 'Miami', 'Athens']
  },
  {
    id: 'en-cham-4',
    topicName: 'Tech & Apps 📱',
    category: 'Modern',
    grid: ['Instagram', 'TikTok', 'Spotify', 'YouTube', 'WhatsApp', 'Telegram', 'Netflix', 'Uber', 'ChatGPT', 'Apple', 'Google', 'Tesla', 'Airbnb', 'Amazon', 'Discord', 'Zoom']
  },
  {
    id: 'en-cham-5',
    topicName: 'Food & Snacks 🍕',
    category: 'Food',
    grid: ['Pizza', 'Sushi', 'Burger', 'Tacos', 'Pasta', 'Steak', 'Ramen', 'Croissant', 'Ice Cream', 'Chocolate', 'Pancakes', 'Salad', 'Fries', 'Donut', 'Cheese', 'Avocado']
  }
];

export const EN_TRUTH_OR_DARE_PROMPTS: PartyPrompt[] = [
  { id: 'en-tod-1', type: 'TRUTH', text: 'What is the most spontaneous thing you have ever done?', category: 'FRIENDS' },
  { id: 'en-tod-2', type: 'TRUTH', text: 'Who in this room would survive longest in a zombie apocalypse?', category: 'FRIENDS' },
  { id: 'en-tod-3', type: 'TRUTH', text: 'What is the last lie you told to get out of plans?', category: 'FRIENDS' },
  { id: 'en-tod-4', type: 'TRUTH', text: 'Who was the last person you stalked on Instagram?', category: 'PARTY_18' },
  { id: 'en-tod-5', type: 'TRUTH', text: 'What is your most embarrassing drunk story?', category: 'PARTY_18' },
  { id: 'en-tod-6', type: 'TRUTH', text: 'Have you ever sent a screenshot to the person it was about?', category: 'PARTY_18' },
  { id: 'en-tod-7', type: 'DARE', text: 'Show everyone the 5th most recent photo in your camera roll!', category: 'PARTY_18' },
  { id: 'en-tod-8', type: 'DARE', text: 'Speak in a dramatic movie-trailer voice for the next 2 rounds!', category: 'FRIENDS' },
  { id: 'en-tod-9', type: 'DARE', text: 'Let the person on your right send a harmless emoji to anyone in your contacts.', category: 'PARTY_18' },
  { id: 'en-tod-10', type: 'DARE', text: 'Stand up and give a 20-second Oscar acceptance speech for surviving this week!', category: 'FRIENDS' },
  { id: 'en-tod-11', type: 'DARE', text: 'Do your best impression of someone at this table until the group guesses who!', category: 'FRIENDS' },
  { id: 'en-tod-12', type: 'DARE', text: 'Take a group selfie with the person across from you making your funniest face!', category: 'FRIENDS' }
];

export const EN_NEVER_HAVE_I_EVER_PROMPTS: NeverHaveIEverPrompt[] = [
  { id: 'en-nh-1', text: 'Never have I ever fallen asleep in a taxi or Uber.', category: 'MILD' },
  { id: 'en-nh-2', text: 'Never have I ever texted "on my way" while still in bed.', category: 'PARTY' },
  { id: 'en-nh-3', text: 'Never have I ever forgotten someone’s name 10 seconds after meeting them.', category: 'MILD' },
  { id: 'en-nh-4', text: 'Never have I ever left a party without saying goodbye to anyone.', category: 'PARTY' },
  { id: 'en-nh-5', text: 'Never have I ever liked an old photo while stalking someone’s profile.', category: 'SPICY' },
  { id: 'en-nh-6', text: 'Never have I ever ghosted someone mid-conversation.', category: 'SPICY' },
  { id: 'en-nh-7', text: 'Never have I ever had a crush on someone in this room.', category: 'SPICY' },
  { id: 'en-nh-8', text: 'Never have I ever sung karaoke completely off-key at full volume.', category: 'PARTY' },
  { id: 'en-nh-9', text: 'Never have I ever pretended to be on a phone call to avoid someone.', category: 'MILD' },
  { id: 'en-nh-10', text: 'Never have I ever eaten cold pizza for breakfast.', category: 'MILD' },
  { id: 'en-nh-11', text: 'Never have I ever sent a message to the wrong group chat.', category: 'PARTY' },
  { id: 'en-nh-12', text: 'Never have I ever made an impulse online purchase at 2 AM.', category: 'PARTY' },
  { id: 'en-nh-13', text: 'Never have I ever re-gifted a present someone gave me.', category: 'MILD' },
  { id: 'en-nh-14', text: 'Never have I ever blamed my pet for something I broke.', category: 'MILD' },
  { id: 'en-nh-15', text: 'Never have I ever texted my ex after midnight.', category: 'SPICY' },
  { id: 'en-nh-16', text: 'Never have I ever pretended to like a gift I hated.', category: 'MILD' },
  { id: 'en-nh-17', text: 'Never have I ever slept through my alarm and missed a flight or exam.', category: 'PARTY' },
  { id: 'en-nh-18', text: 'Never have I ever danced on a table or chair at a party.', category: 'PARTY' },
  { id: 'en-nh-19', text: 'Never have I ever had a fake excuse ready to leave a bad date early.', category: 'SPICY' },
  { id: 'en-nh-20', text: 'Never have I ever read someone else’s texts over their shoulder.', category: 'SPICY' }
];

export const EN_MOST_LIKELY_TO_PROMPTS: MostLikelyToPrompt[] = [
  { id: 'en-ml-1', text: 'Who is most likely to become a millionaire from a weird idea?', category: 'FUNNY' },
  { id: 'en-ml-2', text: 'Who is most likely to fall asleep at their own wedding?', category: 'FUNNY' },
  { id: 'en-ml-3', text: 'Who is most likely to lose their phone on vacation?', category: 'PARTY' },
  { id: 'en-ml-4', text: 'Who is most likely to say "just one drink" and stay out until 6 AM?', category: 'PARTY' },
  { id: 'en-ml-5', text: 'Who is most likely to go viral on TikTok by accident?', category: 'FUNNY' },
  { id: 'en-ml-6', text: 'Who is most likely to book a flight 5 minutes before departure?', category: 'WILD' },
  { id: 'en-ml-7', text: 'Who is most likely to get a spontaneous midnight tattoo?', category: 'WILD' },
  { id: 'en-ml-8', text: 'Who is most likely to have 5,000+ unread messages?', category: 'FUNNY' },
  { id: 'en-ml-9', text: 'Who is most likely to start dancing first at any party?', category: 'PARTY' },
  { id: 'en-ml-10', text: 'Who is most likely to eat someone else’s food from the fridge?', category: 'FUNNY' },
  { id: 'en-ml-11', text: 'Who is most likely to adopt a stray cat in a foreign country?', category: 'FUNNY' },
  { id: 'en-ml-12', text: 'Who is most likely to hog the karaoke mic all night?', category: 'PARTY' },
  { id: 'en-ml-13', text: 'Who is most likely to be late to their own birthday party?', category: 'FUNNY' },
  { id: 'en-ml-14', text: 'Who is most likely to spend their last $20 on late-night street food?', category: 'FUNNY' },
  { id: 'en-ml-15', text: 'Who is most likely to sneak into a VIP afterparty?', category: 'WILD' },
  { id: 'en-ml-16', text: 'Who is most likely to accidentally reply-all to a company email?', category: 'FUNNY' },
  { id: 'en-ml-17', text: 'Who is most likely to start a random argument in Instagram comments at 3 AM?', category: 'FUNNY' },
  { id: 'en-ml-18', text: 'Who is most likely to wake up in a different city with no explanation?', category: 'WILD' },
  { id: 'en-ml-19', text: 'Who is most likely to become the group’s unofficial therapist?', category: 'PARTY' },
  { id: 'en-ml-20', text: 'Who is most likely to say "I’m leaving" and talk by the door for 2 hours?', category: 'FUNNY' }
];

export const EN_BOMB_CATEGORIES: BombCategory[] = [
  { id: 'en-b-1', name: 'European Capitals 🏰', ruleHint: 'Name any European capital city', examples: ['London', 'Paris', 'Rome', 'Berlin'], icon: '🏰' },
  { id: 'en-b-2', name: 'Cocktails & Drinks 🍹', ruleHint: 'Name a drink or cocktail', examples: ['Mojito', 'Gin Tonic', 'Espresso'], icon: '🍹' },
  { id: 'en-b-3', name: 'Car Brands 🏎️', ruleHint: 'Name any car manufacturer', examples: ['BMW', 'Porsche', 'Toyota'], icon: '🏎️' },
  { id: 'en-b-4', name: 'Movies & Series 🎬', ruleHint: 'Name a famous movie or show', examples: ['Titanic', 'Friends', 'Matrix'], icon: '🎬' },
  { id: 'en-b-5', name: 'Mobile Apps 📱', ruleHint: 'Name any app on your phone', examples: ['TikTok', 'Spotify', 'Uber'], icon: '📱' },
  { id: 'en-b-6', name: 'Words starting with S 🔤', ruleHint: 'Any English word starting with S', examples: ['Sun', 'Secret', 'Sushi'], icon: '🔤' },
  { id: 'en-b-7', name: 'Things in a Suitcase ✈️', ruleHint: 'Items you pack for a trip', examples: ['Passport', 'Charger', 'Sunglasses'], icon: '✈️' },
  { id: 'en-b-8', name: 'Animals 🦁', ruleHint: 'Any wild or domestic animal', examples: ['Lion', 'Penguin', 'Dolphin'], icon: '🦁' },
  { id: 'en-b-9', name: 'Pizza Toppings 🍕', ruleHint: 'Ingredients on a pizza', examples: ['Pepperoni', 'Mushrooms', 'Olives'], icon: '🍕' },
  { id: 'en-b-10', name: 'Superheroes 🦸', ruleHint: 'Marvel, DC, or movie heroes', examples: ['Batman', 'Spider-Man', 'Iron Man'], icon: '🦸' },
  { id: 'en-b-11', name: 'Video Games 🎮', ruleHint: 'Console or PC games', examples: ['GTA', 'FIFA', 'Minecraft'], icon: '🎮' },
  { id: 'en-b-12', name: 'Things in a Fridge 🧊', ruleHint: 'Food or drinks in the fridge', examples: ['Milk', 'Eggs', 'Cheese'], icon: '🧊' },
  { id: 'en-b-13', name: 'Music Artists 🎤', ruleHint: 'Singers or bands', examples: ['Coldplay', 'Drake', 'Rihanna'], icon: '🎤' },
  { id: 'en-b-14', name: 'Countries 🌍', ruleHint: 'Any country in the world', examples: ['Georgia', 'Italy', 'Japan'], icon: '🌍' },
  { id: 'en-b-15', name: 'Sports ⚽', ruleHint: 'Any Olympic or popular sport', examples: ['Football', 'Tennis', 'Boxing'], icon: '⚽' },
  { id: 'en-b-16', name: 'Professions 👨‍⚕️', ruleHint: 'Any job or career', examples: ['Doctor', 'Pilot', 'Developer'], icon: '👨‍⚕️' }
];

export const EN_CHARADES_PROMPTS: CharadesPrompt[] = [
  { id: 'en-c-1', word: 'Spider-Man 🕷️', category: 'MOVIES', hint: 'Shooting webs' },
  { id: 'en-c-2', word: 'Titanic 🚢', category: 'MOVIES', hint: 'Sinking ship' },
  { id: 'en-c-3', word: 'Taking a Selfie 📱', category: 'ACTIONS', hint: 'Posing for camera' },
  { id: 'en-c-4', word: 'DJ at a Party 🎧', category: 'ACTIONS', hint: 'Headphones / Mixing' },
  { id: 'en-c-5', word: 'Penguin Walking 🐧', category: 'ACTIONS', hint: 'Animal imitation' },
  { id: 'en-c-6', word: 'Eating Hot Soup 🍲', category: 'ACTIONS', hint: 'Blowing on spoon' },
  { id: 'en-c-7', word: 'Ronaldo "SUI" ⚽', category: 'CELEBRITIES', hint: 'Football celebration' },
  { id: 'en-c-8', word: 'The Matrix Dodge 🕶️', category: 'MOVIES', hint: 'Slow motion lean back' },
  { id: 'en-c-9', word: 'Dentist Visit 🦷', category: 'ACTIONS', hint: 'Wide open mouth' },
  { id: 'en-c-10', word: 'Bowling a Strike 🎳', category: 'ACTIONS', hint: 'Rolling the ball' }
];

export const EN_SECRET_MISSIONS: SecretMission[] = [
  { id: 'en-sm-1', missionText: 'Convince {player} that your childhood dream was swimming with dolphins.', difficulty: 'EASY' },
  { id: 'en-sm-2', missionText: 'Use the word "pineapple" 3 times naturally in conversation without anyone noticing.', difficulty: 'MEDIUM' },
  { id: 'en-sm-3', missionText: 'Get {player} to offer you a drink or water without asking for it directly.', difficulty: 'MEDIUM' },
  { id: 'en-sm-4', missionText: 'Take 3 sneaky selfies with {player} in the background.', difficulty: 'EASY' },
  { id: 'en-sm-5', missionText: 'Whenever {player} laughs, give a slow, dramatic nod.', difficulty: 'MEDIUM' },
  { id: 'en-sm-6', missionText: 'Get {player} and {player2} to high-five each other for no reason.', difficulty: 'MEDIUM' },
  { id: 'en-sm-7', missionText: 'Compliment everyone’s shoes at the table before the night ends.', difficulty: 'EASY' },
  { id: 'en-sm-8', missionText: 'Pretend you saw something shocking on your phone without explaining what it is.', difficulty: 'SPICY' }
];

export const EN_TOAST_PROMPTS: ToastPrompt[] = [
  { id: 'en-t-1', topic: 'To the friendships that make every bad week worth it! 🥂', category: 'FRIENDSHIP', categoryNameName: 'Friendship', hint: 'Share a quick favorite memory' },
  { id: 'en-t-2', topic: 'To our designated driver or whoever gets everyone home safe! 🚗', category: 'GEORGIAN_HUMOR', categoryNameName: 'Humor', hint: 'Give them the applause they deserve' },
  { id: 'en-t-3', topic: 'To spontaneous plans that turn into the best nights! 🔥', category: 'SURPRISE', categoryNameName: 'Spontaneous', hint: 'Keep it short and high-energy' },
  { id: 'en-t-4', topic: 'To peace, health, and good energy at this table! 🕊️', category: 'PEACE', categoryNameName: 'Peace', hint: 'Classic warm toast' },
  { id: 'en-t-5', topic: 'To secret crushes sitting at this table right now! 👀', category: 'SPICY', categoryNameName: 'Spicy', hint: 'Say it with a mischievous smile' },
  { id: 'en-t-6', topic: 'To tomorrow morning — may the hangover be gentle! 🥤', category: 'GEORGIAN_HUMOR', categoryNameName: 'Humor', hint: 'Short and funny' }
];
