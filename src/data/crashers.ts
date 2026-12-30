export interface MemberTheme {
  id: string;
  label: string;
  primary: string;
  secondary: string;
  accent: string;
  glow: string;
  gradient: string;
  bgRadial: string;
  textAccent: string;
}

export interface CrasherMember {
  id: string;
  index: string;
  name: string;
  initials: string;
  tagline: string;
  archetype: string;
  message: string;
  roast: string;
  resolution2027: string;
  photoUrl: string | null;
  emoji: string;
  theme: MemberTheme;
  accentWords: string[];
}

export interface DarkHumourEntry {
  id: string;
  headline: string;
  subline: string;
  subreddit: string;
  upvotes: string;
  accent: string;
}

export type PhotoCategory = 'all' | 'chaos' | 'girls' | 'boys' | 'candid';

export interface GroupPhoto {
  id: string;
  src: string;
  alt: string;
  title: string;
  caption: string;
  subreddit: string;
  category: Exclude<PhotoCategory, 'all'>;
  exhibit: string;
  rotateDeg?: number;
}

export interface ChaosOutcome {
  id: string;
  title: string;
  body: string;
  subtext: string;
  emoji: string;
  effect:
    | 'confetti_storm'
    | 'gravity_flip'
    | 'disco_party'
    | 'screen_shake'
    | 'matrix_2027'
    | 'emoji_avalanche'
    | 'giant_zoom'
    | 'spotlight_roast'
    | 'firework_barrage'
    | 'error_parody';
  color: string;
}

export const HERO_BACKDROP = '/src/assets/images/hero_party_backdrop_1798580675806.jpg';
export const COKE_IMAGE = '/src/assets/images/drink_coke_pour_1798580676390.jpg';
export const CONFETTI_BACKDROP = '/src/assets/images/chaos_confetti_burst_1798580676854.jpg';
export const FULL_SQUAD_PHOTO = '/assets/aistudio/7a30f760-7182-4bda-9058-c765481a5850_cd4b1c03.jpeg';

export const GROUP_PHOTOS: GroupPhoto[] = [
  {
    id: 'gp-1',
    src: '/assets/aistudio/7a30f760-7182-4bda-9058-c765481a5850_cd4b1c03.jpeg',
    alt: 'Full Crashers group taking a sunlit outdoor lawn selfie together',
    title: 'Exhibit A: Before Anyone Sent a Risky Text',
    caption: 'Rare daylight proof that we actually leave the house before midnight. Zero survivors in the group chat 6 hours later.',
    subreddit: 'r/BeforeTheDisaster',
    category: 'chaos',
    exhibit: 'EX-01',
  },
  {
    id: 'gp-2',
    src: '/assets/aistudio/slide_14_e4478c21.jpeg',
    alt: 'Two guys sitting on a leather couch chugging cans simultaneously',
    title: 'Cardio? No. Synchronized Coping.',
    caption: 'Two grown men drinking their problems away on a leather couch like it is an Olympic event. Gold medal in avoiding therapy.',
    subreddit: 'r/HydrationOrDelusion',
    category: 'boys',
    exhibit: 'EX-02',
  },
  {
    id: 'gp-3',
    src: '/assets/aistudio/0a2d5896-ec00-4aaa-8175-b0a2bcfd2dd6_50b2718f.jpeg',
    alt: 'Three guys outdoors at night forming a chaotic heart pose',
    title: 'Three Braincells Forming a Committee',
    caption: 'Peak male friendship: standing in the dark building a geometry project while the guy in the middle summons dark energy.',
    subreddit: 'r/GuysBeingDelusional',
    category: 'boys',
    exhibit: 'EX-03',
  },
  {
    id: 'gp-4',
    src: '/assets/aistudio/IMG_4769_02b8c138.jpeg',
    alt: 'Sitting on steps eating fried chicken strips with dipping sauce in socks and slides',
    title: 'Fine Dining at Rock Bottom',
    caption: 'Socks, Nike slides, fried chicken strips on concrete steps, and zero dignity remaining. Honestly the most relatable photo of 2026.',
    subreddit: 'r/CulinaryTrauma',
    category: 'candid',
    exhibit: 'EX-04',
    rotateDeg: 90,
  },
  {
    id: 'gp-5',
    src: '/assets/aistudio/IMG_4593_1f5163bf.jpeg',
    alt: 'Four girls laughing hard in front of the red SNAPIFY photobooth',
    title: 'The Exact Moment Someone Said “I’m Over Him”',
    caption: 'All four laughing in different octaves while actively plotting the next terrible decision. Not a single honest promise in this frame.',
    subreddit: 'r/GroupChatCourtroom',
    category: 'girls',
    exhibit: 'EX-05',
  },
  {
    id: 'gp-6',
    src: '/assets/aistudio/slide_11_78cdbdf3.jpeg',
    alt: 'Four hands cheering white cans together under neon bowling lights',
    title: 'Cheers to Lowering the Bar Again',
    caption: 'May our standards stay lower than the bowling scores we posted 20 minutes after this photo.',
    subreddit: 'r/BadDecisionsOnly',
    category: 'chaos',
    exhibit: 'EX-06',
  },
  {
    id: 'gp-7',
    src: '/assets/aistudio/c26ba95a-5b6c-4420-b5fb-f8c312cf864a_c2f604d5.jpeg',
    alt: 'Two friends posing together at a neon-lit bowling alley',
    title: '“We’re Definitely Keeping It Casual Tonight”',
    caption: 'One eye on the camera, the other eye wondering how we ended up losing to the bumpers again.',
    subreddit: 'r/BowlingAlleyLore',
    category: 'candid',
    exhibit: 'EX-07',
  },
  {
    id: 'gp-8',
    src: '/assets/aistudio/3a60cd8d-6ff4-46ed-9df8-426e052238cd_cc7649d6.jpeg',
    alt: 'Closer shot of two friends smiling and side-eyeing at the bowling alley',
    title: 'Same Frame, 200% More Suspicion',
    caption: 'That quiet expression right before someone whispers “don’t look now, turn around slowly.”',
    subreddit: 'r/SideEyeChronicles',
    category: 'candid',
    exhibit: 'EX-08',
  },
  {
    id: 'gp-9',
    src: '/assets/aistudio/IMG_4627_b826c927.jpeg',
    alt: 'Seated portrait on a leather booth beside a pizza menu under neon blue light',
    title: 'Hostage Situation With a Pizza Menu',
    caption: 'Smiling peacefully while deciding between ordering garlic bread or starting drama over who eats the last slice.',
    subreddit: 'r/MainCharacterSyndrome',
    category: 'candid',
    exhibit: 'EX-09',
  },
  {
    id: 'gp-10',
    src: '/assets/aistudio/slide_8_b5b3d224.jpeg',
    alt: 'Four girls standing by the photobooth with one making a hilarious cringed expression',
    title: 'Live Reaction to Reading Old Texts',
    caption: 'Left side just remembered what was typed at 2:41 AM in July. Recovery estimated sometime in 2029.',
    subreddit: 'r/EmotionalDamage',
    category: 'girls',
    exhibit: 'EX-10',
  },
  {
    id: 'gp-11',
    src: '/assets/aistudio/slide_13_908e611b.jpeg',
    alt: 'Girl pinching her nose dramatically next to guy in grey knit sweater',
    title: 'When Someone Says “Hear Me Out”',
    caption: 'Pinching the nose to physically block out the worst take spoken inside a bowling alley this decade.',
    subreddit: 'r/UnwantedOpinions',
    category: 'chaos',
    exhibit: 'EX-11',
  },
  {
    id: 'gp-12',
    src: '/assets/aistudio/slide_12_1a9d1fa2.jpeg',
    alt: 'Guy talking earnestly while friend listens intently under neon lights',
    title: 'Ted Talk Nobody Registered For',
    caption: 'Explaining a 14-step conspiracy theory about why the waiter brought the bill too fast.',
    subreddit: 'r/UnhingedPhilosophy',
    category: 'chaos',
    exhibit: 'EX-12',
  },
  {
    id: 'gp-13',
    src: '/assets/aistudio/slide_9_622c3479.jpeg',
    alt: 'Girls cracking up while hugging their friend dramatically',
    title: 'Emotional Support Circus',
    caption: 'Holding her head together so the last two functioning braincells don’t escape before midnight.',
    subreddit: 'r/TraumaBonding',
    category: 'girls',
    exhibit: 'EX-13',
  },
  {
    id: 'gp-14',
    src: '/assets/aistudio/slide_10_f83fe1e5.jpeg',
    alt: 'Four girls laughing hysterically in front of the red photobooth',
    title: 'Banned From Three Malls Energy',
    caption: 'Laughing at a joke that would legally require a subpoena to explain to a normal person.',
    subreddit: 'r/ZeroRemorse',
    category: 'girls',
    exhibit: 'EX-14',
  },
  {
    id: 'gp-15',
    src: '/assets/aistudio/IMG_4592_bcc4bffd.jpeg',
    alt: 'Alternate candid frame of the four girls laughing outside the photobooth',
    title: 'Frame 2 of the Collapse',
    caption: 'The photobooth paid the price for our inability to pose like functional adults.',
    subreddit: 'r/PhotoboothMenace',
    category: 'girls',
    exhibit: 'EX-15',
  },
  {
    id: 'gp-16',
    src: '/assets/aistudio/IMG_4590_359fcd5b.jpeg',
    alt: 'Mid-laugh candid of four girls standing near SNAPIFY',
    title: 'Mid-Roast Evidence',
    caption: 'Nobody is safe once the flash turns on. Not even the cameraman.',
    subreddit: 'r/CaughtIn4K',
    category: 'girls',
    exhibit: 'EX-16',
  },
  {
    id: 'gp-17',
    src: '/assets/aistudio/IMG_4588_6a0006b6.jpeg',
    alt: 'Three girls standing unimpressed in front of the counter',
    title: 'Judgement in 4K Resolution',
    caption: 'The exact face the squad makes when you show up 45 minutes late saying “traffic was crazy.”',
    subreddit: 'r/DisappointedNotSurprised',
    category: 'girls',
    exhibit: 'EX-17',
  },
  {
    id: 'gp-18',
    src: '/assets/aistudio/IMG_4583_ba619163.jpeg',
    alt: 'Friends laughing and turning away near the photobooth',
    title: 'Witness Protection Attempt',
    caption: 'Trying to flee the crime scene while someone keeps holding down the shutter button.',
    subreddit: 'r/FleeingTheEvidence',
    category: 'girls',
    exhibit: 'EX-18',
  },
  {
    id: 'gp-19',
    src: '/assets/aistudio/IMG_4607_0a5e5785.jpeg',
    alt: 'Two friends leaning over a phone screen at the bowling alley',
    title: 'FBI Investigation In Progress',
    caption: 'Two detectives zooming in 400% on a screenshot from 2022 to prove a point nobody asked for.',
    subreddit: 'r/ReceiptsDepartment',
    category: 'candid',
    exhibit: 'EX-19',
  },
  {
    id: 'gp-20',
    src: '/assets/aistudio/IMG_4605_44de844f.jpeg',
    alt: 'Candid bowling alley moment gesturing mid-laugh with two friends',
    title: 'Explaining Why It Wasn’t Her Fault',
    caption: 'Hand gestures working overtime to rewrite history in real time.',
    subreddit: 'r/SpinDoctor',
    category: 'chaos',
    exhibit: 'EX-20',
  },
  {
    id: 'gp-21',
    src: '/assets/aistudio/IMG_4616_b106bdd6.jpeg',
    alt: 'Solo pose at the neon bowling alley',
    title: 'Innocent Until Proven Guilty',
    caption: 'Posing like an angel despite single-handedly keeping the group chat on thin ice.',
    subreddit: 'r/FalseAlibi',
    category: 'candid',
    exhibit: 'EX-21',
  },
  {
    id: 'gp-22',
    src: '/assets/aistudio/IMG_4615_db0f0f69.jpeg',
    alt: 'Alternate solo candid looking sideways at the bowling alley',
    title: 'Pretending Not to Know These People',
    caption: 'That sudden stare into the distance the second the group gets too loud in public.',
    subreddit: 'r/PublicEmbarrassment',
    category: 'candid',
    exhibit: 'EX-22',
  },
];

export const DEFAULT_MEMBERS: CrasherMember[] = [
  {
    id: 'harshit',
    index: '01',
    name: 'Harshit',
    initials: 'HA',
    tagline: 'CEO of “Bro trust me, I have a plan” (he never does)',
    archetype: 'Unlicensed Mastermind',
    message:
      'Happy New Year 2027, Harshit! Somehow your bad ideas keep turning into our best stories, which is honestly terrifying for society. May this year bring bigger wins, louder laughs, fewer police-adjacent misunderstandings, and at least one plan that actually goes according to schedule.',
    roast:
      'You treat deadlines like horror movies — ignore them completely and act shocked when they catch up. If delusion were cryptocurrency, you would have retired three years ago.',
    resolution2027: 'Stop pitching schemes that start with “Okay, hear me out.”',
    photoUrl: null,
    emoji: '⚡',
    theme: {
      id: 'violet-storm',
      label: 'Electric Violet',
      primary: '#8B5CF6',
      secondary: '#3B82F6',
      accent: '#C4B5FD',
      glow: 'rgba(139, 92, 246, 0.45)',
      gradient: 'linear-gradient(135deg, #6D28D9 0%, #2563EB 55%, #06B6D4 100%)',
      bgRadial:
        'radial-gradient(circle at 20% 20%, rgba(139,92,246,0.34), transparent 52%), radial-gradient(circle at 80% 75%, rgba(37,99,235,0.28), transparent 50%)',
      textAccent: '#C4B5FD',
    },
    accentWords: ['Mastermind', 'Delusional', 'Unbothered'],
  },
  {
    id: 'harshansh',
    index: '02',
    name: 'Harshansh',
    initials: 'HS',
    tagline: 'Says 4 words per night. All 4 are felony-level roasts.',
    archetype: 'Silent Menace',
    message:
      'Happy New Year 2027, Harshansh! May 2027 reward your deadpan genius, bless your sleep schedule, and give you endless material to silently judge the rest of us. Keep being the calm eye right before the absolute hurricane.',
    roast:
      'You sit quietly in the corner looking like a background NPC until you drop one sentence that sends somebody straight into an existential crisis. Zero empathy, 100% accuracy.',
    resolution2027: 'Warn people before ending their whole bloodline with one comment.',
    photoUrl: null,
    emoji: '💀',
    theme: {
      id: 'solar-crimson',
      label: 'Solar Crimson',
      primary: '#EF4444',
      secondary: '#F97316',
      accent: '#FCA5A5',
      glow: 'rgba(239, 68, 68, 0.45)',
      gradient: 'linear-gradient(135deg, #DC2626 0%, #EA580C 55%, #FACC15 100%)',
      bgRadial:
        'radial-gradient(circle at 25% 15%, rgba(239,68,68,0.34), transparent 52%), radial-gradient(circle at 85% 70%, rgba(249,115,22,0.28), transparent 50%)',
      textAccent: '#FDBA74',
    },
    accentWords: ['Deadpan', 'Menace', 'Lethal'],
  },
  {
    id: 'suhani',
    index: '03',
    name: 'Suhani',
    initials: 'SU',
    tagline: 'Sweet smile, FBI interrogation archive on speed dial',
    archetype: 'Chief Prosecutor',
    message:
      'Happy New Year 2027, Suhani! Wishing you a killer year stacked with real wins, chaotic late-night laughs, zero draining people, and tea hot enough to burn a hole through the group chat. Never stop demanding the full unedited story.',
    roast:
      'You look innocent right up until someone lies slightly and suddenly you pull up a 2024 screenshot, two timestamps, and a witness statement. Therapy would fear your cross-examination.',
    resolution2027: 'Let someone finish a lie once before exposing them in 4K.',
    photoUrl: null,
    emoji: '🔪',
    theme: {
      id: 'sunset-amber',
      label: 'Amber Sunset',
      primary: '#F97316',
      secondary: '#EC4899',
      accent: '#FDBA74',
      glow: 'rgba(249, 115, 22, 0.45)',
      gradient: 'linear-gradient(135deg, #EA580C 0%, #EC4899 55%, #FACC15 100%)',
      bgRadial:
        'radial-gradient(circle at 20% 22%, rgba(249,115,22,0.35), transparent 52%), radial-gradient(circle at 84% 72%, rgba(236,72,153,0.27), transparent 50%)',
      textAccent: '#FDBA74',
    },
    accentWords: ['Unfiltered', 'Receipts', 'Savage'],
  },
  {
    id: 'saanvi',
    index: '04',
    name: 'Saanvi',
    initials: 'SA',
    tagline: 'Surviving strictly on audacity, side-eye, and vibes',
    archetype: 'Chaos Commentator',
    message:
      'Happy New Year 2027, Saanvi! May this year finally match your energy with ridiculous luck, iconic memories, good karma, and zero boring weekends. Thanks for judging everyone’s bad life choices so lovingly in real time.',
    roast:
      'You claim to hate drama yet somehow always appear in the front row with snacks the millisecond anything catches fire. Your poker face couldn’t hide a secret for 0.8 seconds.',
    resolution2027: 'Pretend to act surprised when your own predictions come true.',
    photoUrl: null,
    emoji: '👑',
    theme: {
      id: 'magenta-rose',
      label: 'Electric Magenta',
      primary: '#EC4899',
      secondary: '#A855F7',
      accent: '#F9A8D4',
      glow: 'rgba(236, 72, 153, 0.45)',
      gradient: 'linear-gradient(135deg, #DB2777 0%, #9333EA 55%, #F97316 100%)',
      bgRadial:
        'radial-gradient(circle at 24% 20%, rgba(236,72,153,0.35), transparent 52%), radial-gradient(circle at 80% 72%, rgba(168,85,247,0.28), transparent 50%)',
      textAccent: '#F9A8D4',
    },
    accentWords: ['Sharp', 'Dramatic', 'Iconic'],
  },
  {
    id: 'lakshay',
    index: '05',
    name: 'Lakshay',
    initials: 'LA',
    tagline: 'If “hold my Tuborg” was a full-time career path',
    archetype: 'Chief Instigator',
    message:
      'Happy New Year 2027, Lakshay! May your year be massive — bigger wins, cleaner fits, wilder nights, colder Tuborgs, and stories we definitely have to delete before parents discover the cloud. Keep pushing the chaos slider past 100%.',
    roast:
      'You have never met a terrible decision you didn’t enthusiastically co-sign within three seconds. Your conscience clearly left the group chat sometime around 2022 and never rejoined.',
    resolution2027: 'Stop saying “just one more” when everyone knows it is a lie.',
    photoUrl: null,
    emoji: '🍺',
    theme: {
      id: 'cobalt-gold',
      label: 'Electric Cobalt',
      primary: '#2563EB',
      secondary: '#FACC15',
      accent: '#93C5FD',
      glow: 'rgba(37, 99, 235, 0.45)',
      gradient: 'linear-gradient(135deg, #1D4ED8 0%, #7C3AED 55%, #FACC15 100%)',
      bgRadial:
        'radial-gradient(circle at 18% 22%, rgba(37,99,235,0.38), transparent 52%), radial-gradient(circle at 82% 72%, rgba(250,204,21,0.24), transparent 48%)',
      textAccent: '#93C5FD',
    },
    accentWords: ['Instigator', 'Reckless', 'Day-One'],
  },
  {
    id: 'gauri',
    index: '06',
    name: 'Gauri',
    initials: 'GA',
    tagline: '“Going home early tonight” — top 10 anime betrayals',
    archetype: 'Midnight Hypocrite',
    message:
      'Happy New Year 2027, Gauri! Here is to a loud, fearless, ridiculously lucky 2027 packed with breakthroughs, unhinged nights, peace when you need it, and people who actually match your energy. Thanks for never letting the night end responsibly.',
    roast:
      'You start every hangout looking like the responsible adult and somehow end it leading the worst idea of the evening with zero regrets. Your sleep schedule filed a restraining order against you.',
    resolution2027: 'Stop lying to yourself about being asleep by 11 PM.',
    photoUrl: null,
    emoji: '🔥',
    theme: {
      id: 'ruby-indigo',
      label: 'Ruby Nebula',
      primary: '#F43F5E',
      secondary: '#6366F1',
      accent: '#FDA4AF',
      glow: 'rgba(244, 63, 94, 0.45)',
      gradient: 'linear-gradient(135deg, #E11D48 0%, #4F46E5 55%, #06B6D4 100%)',
      bgRadial:
        'radial-gradient(circle at 20% 24%, rgba(244,63,94,0.34), transparent 52%), radial-gradient(circle at 80% 70%, rgba(99,102,241,0.3), transparent 50%)',
      textAccent: '#FDA4AF',
    },
    accentWords: ['Chaotic', 'Witty', 'Unstoppable'],
  },
  {
    id: 'armaan',
    index: '07',
    name: 'Armaan',
    initials: 'AR',
    tagline: 'Legally classifies “just left my house” as fiction',
    archetype: 'Professional Late-Comer',
    message:
      'Happy New Year 2027, Armaan! Wishing you a stacked year full of huge Ws, peak comedy, real peace of mind, and zero regret texts fired off after midnight. Keep making every ordinary hangout feel like an unscheduled afterparty.',
    roast:
      'When you text “5 minutes away,” we know you haven’t even decided whether you’re showering today. You show up 40 minutes late holding a cold drink and somehow act annoyed that we started without you.',
    resolution2027: 'Arrive in the same calendar hour you promised.',
    photoUrl: null,
    emoji: '🕶️',
    theme: {
      id: 'emerald-cyan',
      label: 'Tuborg Cyan',
      primary: '#10B981',
      secondary: '#06B6D4',
      accent: '#6EE7B7',
      glow: 'rgba(16, 185, 129, 0.45)',
      gradient: 'linear-gradient(135deg, #059669 0%, #0891B2 55%, #FACC15 100%)',
      bgRadial:
        'radial-gradient(circle at 22% 18%, rgba(16,185,129,0.35), transparent 52%), radial-gradient(circle at 78% 76%, rgba(6,182,212,0.26), transparent 50%)',
      textAccent: '#6EE7B7',
    },
    accentWords: ['Late', 'Smooth', 'Delusional'],
  },
  {
    id: 'ojasvita',
    index: '08',
    name: 'OjasVita',
    initials: 'OV',
    tagline: 'Brain runs at 2x speed, bad ideas run at 4x',
    archetype: 'Chaos Spark Plug',
    message:
      'Happy New Year 2027, OjasVita! May this year be loud, unhinged, ridiculously lucky, and packed with the kind of nights that hurt your cheeks from laughing. Thanks for ensuring no room ever gets to stay peacefully quiet for longer than ten seconds.',
    roast:
      'You treat minor inconveniences like season-finale cliffhangers and somehow keep the entire group entertained purely off dramatic reactions and snacks. Trusting you with a secret lasts roughly 45 seconds before it becomes breaking news.',
    resolution2027: 'Hold onto one piece of tea without combusting for at least a week.',
    photoUrl: null,
    emoji: '🎆',
    theme: {
      id: 'aurora-gold',
      label: 'Aurora Gold',
      primary: '#FACC15',
      secondary: '#8B5CF6',
      accent: '#FDE047',
      glow: 'rgba(250, 204, 21, 0.42)',
      gradient: 'linear-gradient(135deg, #CA8A04 0%, #9333EA 55%, #EC4899 100%)',
      bgRadial:
        'radial-gradient(circle at 22% 18%, rgba(250,204,21,0.3), transparent 50%), radial-gradient(circle at 78% 74%, rgba(139,92,246,0.34), transparent 52%)',
      textAccent: '#FDE047',
    },
    accentWords: ['Electric', 'Dramatic', 'Unstoppable'],
  },
];

export const DARK_HUMOUR_LINES: DarkHumourEntry[] = [
  {
    id: 'dh-1',
    headline: 'New year, same unresolved character development.',
    subline: 'The writers ran out of budget in 2023 and decided to just recycle the trauma with better lighting.',
    subreddit: 'r/CrashersUnfiltered',
    upvotes: '14.2k',
    accent: '#EC4899',
  },
  {
    id: 'dh-2',
    headline: '2027: Because apparently 2026 wasn’t enough.',
    subline: 'No patch notes, no refunds, no witness protection. Just raw vibes and declining patience.',
    subreddit: 'r/ShowerThoughts',
    upvotes: '22.8k',
    accent: '#8B5CF6',
  },
  {
    id: 'dh-3',
    headline: 'Our group chat deserves its own psychological documentary.',
    subline: 'One leak from that chat and every single one of us is moving to an undisclosed island.',
    subreddit: 'r/GroupChatHallOfFame',
    upvotes: '18.9k',
    accent: '#3B82F6',
  },
  {
    id: 'dh-4',
    headline: 'New year, new opportunities to disappoint our own expectations.',
    subline: 'Set the bar in the basement so even tripping flat on your face counts as forward momentum.',
    subreddit: 'r/MeIRL',
    upvotes: '11.4k',
    accent: '#F97316',
  },
  {
    id: 'dh-5',
    headline: 'May our problems be temporary and our screenshots permanent.',
    subline: 'Unsending a message within 0.4 seconds only triggers our forensic archive team faster.',
    subreddit: 'r/ReceiptsOnly',
    upvotes: '27.1k',
    accent: '#FACC15',
  },
  {
    id: 'dh-6',
    headline: 'We survived another year. The plot is getting ridiculous.',
    subline: 'Zero foreshadowing, terrible financial choices, and somehow still renewed for Season 2027.',
    subreddit: 'r/UnexpectedFinale',
    upvotes: '16.6k',
    accent: '#EF4444',
  },
  {
    id: 'dh-7',
    headline: '“New Year, New Me” is the funniest lie told under alcohol.',
    subline: 'You will be back to ignoring texts and eating cold leftovers in bed by January 3rd.',
    subreddit: 'r/CertifiedClowns',
    upvotes: '31.5k',
    accent: '#10B981',
  },
  {
    id: 'dh-8',
    headline: 'My toxic trait is calling it “living in the moment” while ruining tomorrow.',
    subline: 'Future me hates current me, and honestly he has a very strong legal case.',
    subreddit: 'r/EmotionalBankruptcy',
    upvotes: '24.9k',
    accent: '#F43F5E',
  },
];

export const CHAOS_OUTCOMES: ChaosOutcome[] = [
  {
    id: 'chaos-1',
    title: 'ANOTHER UNSUCCESSFUL YEAR.',
    body: 'Congratulations, you wasted 365 days perfecting absolutely nothing. 2027 isn’t a fresh start — it’s just the same clown show with a new wallpaper and slightly worse knees.',
    subtext: 'Achievement unlocked: Zero progress, maximum delusion.',
    emoji: '💀',
    effect: 'screen_shake',
    color: '#EF4444',
  },
  {
    id: 'chaos-2',
    title: 'PADH LO MADARCHODO, PAPER HAI 5 KO.',
    body: 'Website khol ke fireworks dekhne se degree nahi milti. Syllabus itna bada hai ki PDF bhi khulne se mana kar raha hai, aur tum log yahan button daba rahe ho.',
    subtext: 'Attendance kam, backlog zyada, bhagwan bhi off pe hai.',
    emoji: '📚',
    effect: 'firework_barrage',
    color: '#FACC15',
  },
  {
    id: 'chaos-3',
    title: 'TERA BANK BALANCE DEKH KE BHIKHARI RO DEGA.',
    body: 'UPI app kholte hi phone vibrate karta hai sharam se. Party karne ka confidence Ambani wala, aur account mein ₹14.50 pade hain jo splitwise mein jaane wale hain.',
    subtext: '“Bhai tu pay kar de, ghar jaake bhejta hoon” — Top 10 lies.',
    emoji: '🤡',
    effect: 'confetti_storm',
    color: '#EC4899',
  },
  {
    id: 'chaos-4',
    title: 'BLOCKLIST SE ZYADA LONGER TERA L*DE KA LIST HAI.',
    body: 'Jisko “the one” bola tha usne tujhe seen pe chhod ke kisi gym bro se shaadi fix kar li. 2027 mein kam se kam apni self-respect ke liye ek candle jala lena.',
    subtext: 'Status: Seen · 3 weeks ago · Emotional autopsy pending.',
    emoji: '🪦',
    effect: 'gravity_flip',
    color: '#8B5CF6',
  },
  {
    id: 'chaos-5',
    title: 'TUMHARE PARENTS NE AB EXPECTATIONS CHHOD DI HAIN.',
    body: 'Ghar wale ab relatives ke saamne bolte hain “bas sehat theek rahe, baaki kuch hota hai toh bonus hai.” Itni low expectations toh Wi-Fi ne bhi nahi rakhi.',
    subtext: 'Disappointment speedrun: World record holder.',
    emoji: '🥲',
    effect: 'error_parody',
    color: '#F43F5E',
  },
  {
    id: 'chaos-6',
    title: 'GROUP CHAT LEAK HUA TOH SEEDHA JAIL.',
    body: 'Ek screenshot bahar gaya toh hum sabko alag-alag desh bhagna padega bina passport ke. Dark humour ke naam pe pura criminal dossier bana rakha hai bhosdiwalon ne.',
    subtext: 'Delete for Everyone ka button bas jhoothi tasalli hai.',
    emoji: '🚨',
    effect: 'disco_party',
    color: '#06B6D4',
  },
  {
    id: 'chaos-7',
    title: 'BRAINCELLS: 404 NOT FOUND.',
    body: 'System scanned all 8 Crashers. Found 0% career clarity, 100% bakchodi, aadhi raat ki bhook, aur kal subah padhne ke 14 jhoothe waade.',
    subtext: 'Downloading: Back papers & regret.zip',
    emoji: '🧠',
    effect: 'matrix_2027',
    color: '#10B981',
  },
  {
    id: 'chaos-8',
    title: 'SUBAH 6 BAJE UTHNA? LAUDE SE.',
    body: 'Alarms 5:30, 5:35, 5:40, 5:45 sab lagake 12:15 PM pe uthne wale log “2027 will be my year” ki story daal rahe hain. Thodi toh sharam kar lo.',
    subtext: 'Sleep schedule officially declared dead.',
    emoji: '🛏️',
    effect: 'emoji_avalanche',
    color: '#F97316',
  },
  {
    id: 'chaos-9',
    title: 'TU BHI TOH CHUTIYA HI HAI.',
    body: '“Do not click” likha tha bade-bade aksharon mein. Phir bhi 9 baar daba chuka hai. Tera yahi attitude tujhe zindagi ke saare galat jagah leke jaata hai.',
    subtext: 'Impulse control: Rest in peace.',
    emoji: '🖕',
    effect: 'giant_zoom',
    color: '#EF4444',
  },
  {
    id: 'chaos-10',
    title: 'AGLI SAAL BHI YAHI RONA CHALEGA.',
    body: 'Placement? Pending. Glow up? Cancelled. Gym membership? Charity donation. Par dosto ke saath raat ko Tuborg aur bakchodi? Permanent hai bhai.',
    subtext: 'See you at the exact same crisis in 2028.',
    emoji: '🍺',
    effect: 'spotlight_roast',
    color: '#FACC15',
  },
];

export const FLOATING_EMOJIS = ['🎆', '💀', '🍺', '🎉', '🔥', '🤡', '🪩', '🚀', '⚡', '👑'];
export const STORAGE_KEY = 'crashers_2027_members_v2';
