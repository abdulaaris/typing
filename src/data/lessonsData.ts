export interface Lesson {
  id: string;
  unitId: string;
  unitTitle: string;
  title: string;
  gradeLevel: 'Grade K-1' | 'Grade 2-3' | 'Grade 4-5';
  targetKeys: string[];
  description: string;
  tips: string;
  textToType: string;
  funFact?: string;
}

export interface Unit {
  id: string;
  title: string;
  subtitle: string;
  icon: string;
  color: string;
  lessons: Lesson[];
}

export const CURRICULUM_UNITS: Unit[] = [
  {
    id: 'unit-1-home-row',
    title: 'Unit 1: The Magic Home Row',
    subtitle: 'Learn where your fingers always rest. Find the secret tactile bumps!',
    icon: '🏠',
    color: 'from-amber-400 to-orange-500',
    lessons: [
      {
        id: 'u1-l1',
        unitId: 'unit-1-home-row',
        unitTitle: 'The Magic Home Row',
        title: 'Meet F & J (Bumpy Keys)',
        gradeLevel: 'Grade K-1',
        targetKeys: ['f', 'j', ' '],
        description: 'Feel the tiny bumps on F and J with your two pointer fingers!',
        tips: 'Keep your fingers curved like you are holding a friendly little hamster.',
        textToType: 'f j f j ff jj fff jjj fj fj jf jf f j f j ff jj fj',
        funFact: 'Almost every keyboard in the world has tiny bumps on F and J so you never have to look down!',
      },
      {
        id: 'u1-l2',
        unitId: 'unit-1-home-row',
        unitTitle: 'The Magic Home Row',
        title: 'D & K (Middle Finger Pals)',
        gradeLevel: 'Grade K-1',
        targetKeys: ['d', 'k', ' '],
        description: 'Your longest middle fingers rest right next door on D and K.',
        tips: 'Left middle finger on D, right middle finger on K.',
        textToType: 'd k d k dd kk dkd kdk dk kd dk dk ff dd jj kk',
        funFact: 'Your middle finger is your strongest finger!',
      },
      {
        id: 'u1-l3',
        unitId: 'unit-1-home-row',
        unitTitle: 'The Magic Home Row',
        title: 'S & L (Ring Finger Power)',
        gradeLevel: 'Grade K-1',
        targetKeys: ['s', 'l', ' '],
        description: 'Train your ring fingers to stay strong and independent.',
        tips: 'Ring fingers can be shy. Practice tapping them gently.',
        textToType: 's l s l ss ll sl ls sl sl as df jk l; sl ls',
        funFact: 'Ring fingers share a tendon with your middle fingers, making them trickier to move!',
      },
      {
        id: 'u1-l4',
        unitId: 'unit-1-home-row',
        unitTitle: 'The Magic Home Row',
        title: 'A & ; (Little Pinky Giants)',
        gradeLevel: 'Grade K-1',
        targetKeys: ['a', ';', ' '],
        description: 'Wake up your pinkies on the outside keys A and semicolon.',
        tips: 'Light tap with your pinkies without lifting your whole hand.',
        textToType: 'a ; a ; aa ;; a; ;a a; ;a as df jk l; aa ;;',
        funFact: 'In piano and typing, pinkies become mighty with just a few minutes of daily practice!',
      },
      {
        id: 'u1-l5',
        unitId: 'unit-1-home-row',
        unitTitle: 'The Magic Home Row',
        title: 'First Real Words on Home Row',
        gradeLevel: 'Grade 2-3',
        targetKeys: ['a', 's', 'd', 'f', 'j', 'k', 'l'],
        description: 'Combine all your home row keys to type real English words!',
        tips: 'Think about the letters before you strike. Smooth beats fast!',
        textToType: 'dad ask fad lad all fall flask salad glad as dad ask',
        funFact: 'You can type delicious words like "salad" and "flask" using only the home row!',
      },
    ],
  },
  {
    id: 'unit-2-top-row',
    title: 'Unit 2: Reaching High (Top Row)',
    subtitle: 'Stretch your fingers up to the top row and snap right back home!',
    icon: '🚀',
    color: 'from-sky-400 to-blue-600',
    lessons: [
      {
        id: 'u2-l1',
        unitId: 'unit-2-top-row',
        unitTitle: 'Reaching High (Top Row)',
        title: 'Reach for E & I',
        gradeLevel: 'Grade 2-3',
        targetKeys: ['e', 'i', ' '],
        description: 'Stretch your middle fingers upward: Left to E, Right to I.',
        tips: 'Remember to return your fingers to D and K right after reaching!',
        textToType: 'd e d k i k de ki de ki feed kid like side side',
        funFact: 'The letter "E" is the most commonly used letter in the whole English language!',
      },
      {
        id: 'u2-l2',
        unitId: 'unit-2-top-row',
        unitTitle: 'Reaching High (Top Row)',
        title: 'Rockets R & U',
        gradeLevel: 'Grade 2-3',
        targetKeys: ['r', 'u', ' '],
        description: 'Pointer fingers reach up: F reaches to R, J reaches to U.',
        tips: 'Keep your thumbs floating gently above the spacebar.',
        textToType: 'f r f j u j fr ju fur jar run sun red rule fur',
        funFact: 'Rocket starts with R and Universe starts with U!',
      },
      {
        id: 'u2-l3',
        unitId: 'unit-2-top-row',
        unitTitle: 'Reaching High (Top Row)',
        title: 'Tall Reach: T & Y',
        gradeLevel: 'Grade 2-3',
        targetKeys: ['t', 'y', ' '],
        description: 'Pointer fingers reach diagonally up to the middle towers: T and Y.',
        tips: 'T is typed with Left Pointer, Y is typed with Right Pointer.',
        textToType: 'f t f j y j ft jy toy try you stay they tree you',
        funFact: 'T and Y are in the middle of the keyboard like twin towers!',
      },
      {
        id: 'u2-l4',
        unitId: 'unit-2-top-row',
        unitTitle: 'Reaching High (Top Row)',
        title: 'Puppy & Kitty Words',
        gradeLevel: 'Grade 2-3',
        targetKeys: ['w', 'o', 'p', 'q'],
        description: 'Complete the top row with W, O, and P for cute pet words!',
        tips: 'Ring fingers reach to W and O. Pinky reaches to P.',
        textToType: 'puppy kitten playful paw tail bark purr sleep play pet',
        funFact: 'Puppies and kittens love snoozing on warm keyboards, but Typing-iFa is for you!',
      },
    ],
  },
  {
    id: 'unit-3-bottom-row',
    title: 'Unit 3: Diving Deep (Bottom Row)',
    subtitle: 'Dive your fingers down to explore the bottom row treasures!',
    icon: '🌊',
    color: 'from-emerald-400 to-teal-600',
    lessons: [
      {
        id: 'u3-l1',
        unitId: 'unit-3-bottom-row',
        unitTitle: 'Diving Deep (Bottom Row)',
        title: 'Valley Walkers: V & M',
        gradeLevel: 'Grade 2-3',
        targetKeys: ['v', 'm', ' '],
        description: 'Pointer fingers step down: F steps to V, J steps to M.',
        tips: 'Take a soft step down and bounce right back to home base.',
        textToType: 'f v f j m j fv jm vim move van map jump drum move',
        funFact: 'Music, movie, and magic all start on the bottom row with M!',
      },
      {
        id: 'u3-l2',
        unitId: 'unit-3-bottom-row',
        unitTitle: 'Diving Deep (Bottom Row)',
        title: 'C & Comma Cats',
        gradeLevel: 'Grade 2-3',
        targetKeys: ['c', ',', ' '],
        description: 'Middle fingers curl down: Left reaches C, Right reaches comma.',
        tips: 'Keep your wrists up off the desk for good posture.',
        textToType: 'd c d k , k dc k, cat, camp, cool, cake, come, cat,',
        funFact: 'A comma tells your reader to take a tiny breath!',
      },
      {
        id: 'u3-l3',
        unitId: 'unit-3-bottom-row',
        unitTitle: 'Diving Deep (Bottom Row)',
        title: 'The Great Alphabet Sprint',
        gradeLevel: 'Grade 4-5',
        targetKeys: ['a', 'b', 'c', 'd', 'e', 'f', 'g', 'h', 'i', 'j', 'k', 'l', 'm', 'n', 'o', 'p', 'q', 'r', 's', 't', 'u', 'v', 'w', 'x', 'y', 'z'],
        description: 'Type sentences that use all 26 letters of the English alphabet!',
        tips: 'Pangrams are sentences containing every single letter.',
        textToType: 'the quick brown fox jumps over the lazy dog',
        funFact: 'This famous sentence has been used since the 1800s to test telegraphs and typewriters!',
      },
    ],
  },
  {
    id: 'unit-4-fun-stories',
    title: 'Unit 4: Silly Stories & Space Tales',
    subtitle: 'Put it all together with laugh-out-loud elementary stories!',
    icon: '📚',
    color: 'from-purple-400 to-indigo-600',
    lessons: [
      {
        id: 'u4-l1',
        unitId: 'unit-4-fun-stories',
        unitTitle: 'Silly Stories & Space Tales',
        title: 'The Astronaut Hamster',
        gradeLevel: 'Grade 2-3',
        targetKeys: ['all'],
        description: 'Help Captain Pip navigate his rocket to the Cheese Planet!',
        tips: 'Breathe smoothly and maintain a steady typing rhythm.',
        textToType: 'Captain Pip was a brave hamster who built a spaceship out of cardboard boxes. He packed three giant sunflower seeds and flew to the moon.',
        funFact: 'Hamsters run up to 5 miles every night on their exercise wheels!',
      },
      {
        id: 'u4-l2',
        unitId: 'unit-4-fun-stories',
        unitTitle: 'Silly Stories & Space Tales',
        title: 'The Dinosaur Who Lost His Glasses',
        gradeLevel: 'Grade 4-5',
        targetKeys: ['all'],
        description: 'A T-Rex with short arms tries to find his purple reading glasses.',
        tips: 'Watch out for capital letters and periods at the ends of sentences.',
        textToType: 'Barnaby the friendly dinosaur could not find his purple reading glasses. He looked under the volcano and behind the fern tree. They were on top of his head all along!',
        funFact: 'Tyrannosaurus Rex arms were about 3 feet long, but super strong!',
      },
      {
        id: 'u4-l3',
        unitId: 'unit-4-fun-stories',
        unitTitle: 'Silly Stories & Space Tales',
        title: 'Robot Birthday Pancake Fiesta',
        gradeLevel: 'Grade 4-5',
        targetKeys: ['all'],
        description: 'Robots bake high-voltage blueberry pancakes with syrup!',
        tips: 'Type each word with calm confidence. Mistakes are just learning stepping stones!',
        textToType: 'Beep the robot woke up excited because today was the annual robot pancake festival. He flipped forty fluffy blueberry pancakes straight into the sky with a titanium spatula.',
        funFact: 'The word robot comes from the Czech word robota, which means work!',
      },
    ],
  },
];

export const ALL_LESSONS = CURRICULUM_UNITS.flatMap((u) => u.lessons);

export function getLessonById(id: string): Lesson | undefined {
  return ALL_LESSONS.find((l) => l.id === id);
}

export function getNextLesson(currentId: string): Lesson | undefined {
  const idx = ALL_LESSONS.findIndex((l) => l.id === currentId);
  if (idx >= 0 && idx < ALL_LESSONS.length - 1) {
    return ALL_LESSONS[idx + 1];
  }
  return undefined;
}
