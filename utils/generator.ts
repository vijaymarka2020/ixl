// utils/generator.ts

export type QuestionType = 
  | 'visual-count' 
  | 'equation' 
  | 'geometry' 
  | 'place-value' 
  | 'fraction-pie' 
  | 'time-clock' 
  | 'money-coins';

export type Question = {
  id: string;
  type: QuestionType;
  prompt: string;
  subPrompt?: string;
  visualData?: {
    item: 'mitten' | 'star' | 'cube' | 'block-10' | 'shape-triangle' | 'shape-square' | 'shape-pentagon' | 'pie' | 'clock' | 'coins';
    count: number;       // Total count or numerator
    groups?: number;     // Denominator or multiplier
    tens?: number;       // For place value / Hours / Dimes
    ones?: number;       // For place value / Minutes / Pennies
  };
  correctAnswer: string;
};

const getRandom = (min: number, max: number) => Math.floor(Math.random() * (max - min + 1)) + min;

export const generateQuestion = (topicId: string): Question => {
  const id = Math.random().toString(36).substr(2, 9);

  switch (topicId) {
    // ================= CLASS I =================
    case 'c1-counting-stars':
      const starCount = getRandom(3, 12);
      return {
        id,
        type: 'visual-count',
        prompt: 'Count the stars.',
        subPrompt: 'How many stars are there?',
        visualData: { item: 'star', count: starCount },
        correctAnswer: starCount.toString(),
      };

    case 'c1-addition-sums':
      const a1 = getRandom(1, 9);
      const b1 = getRandom(1, 9);
      return {
        id,
        type: 'equation',
        prompt: 'Add the numbers.',
        subPrompt: 'What is the sum?',
        visualData: { item: 'cube', count: 0 },
        correctAnswer: (a1 + b1).toString(),
      };

    // ================= CLASS II =================
    case 'c2-skip-counting':
      const groups = getRandom(2, 6);
      return {
        id,
        type: 'visual-count',
        prompt: 'Count the mittens by 2s.',
        subPrompt: 'How many mittens are there?',
        visualData: { item: 'mitten', count: groups, groups: 2 },
        correctAnswer: (groups * 2).toString(),
      };

    case 'c2-place-value':
      const tens = getRandom(1, 5);
      const ones = getRandom(1, 9);
      return {
        id,
        type: 'place-value',
        prompt: 'Count the blocks.',
        subPrompt: 'What number is shown?',
        visualData: { item: 'block-10', count: 0, tens, ones },
        correctAnswer: ((tens * 10) + ones).toString(),
      };

    case 'c2-time-clock':
      const hour = getRandom(1, 12);
      const minuteStep = getRandom(0, 3); // 0, 15, 30, 45
      const minutes = minuteStep * 15;
      return {
        id,
        type: 'time-clock',
        prompt: 'Look at the clock.',
        subPrompt: 'What time is shown?',
        visualData: { item: 'clock', count: 0, tens: hour, ones: minutes },
        correctAnswer: `${hour}:${minutes === 0 ? '00' : minutes}`,
      };

    case 'c2-money-coins':
      const dimes = getRandom(1, 5);
      const pennies = getRandom(1, 5);
      const totalMoney = (dimes * 10) + pennies;
      return {
        id,
        type: 'money-coins',
        prompt: 'Count the money.',
        subPrompt: 'How much money is there? (in ¢)',
        visualData: { item: 'coins', count: 0, tens: dimes, ones: pennies },
        correctAnswer: totalMoney.toString(),
      };

    // ================= CLASS III =================
    case 'c3-geometry-sides':
      const shapes = [
        { name: 'triangle', sides: 3, type: 'shape-triangle' },
        { name: 'square', sides: 4, type: 'shape-square' },
        { name: 'pentagon', sides: 5, type: 'shape-pentagon' },
      ];
      const selectedShape = shapes[getRandom(0, 2)];
      return {
        id,
        type: 'geometry',
        prompt: `Look at this ${selectedShape.name}.`,
        subPrompt: 'How many sides does it have?',
        visualData: { item: selectedShape.type as any, count: 1 },
        correctAnswer: selectedShape.sides.toString(),
      };

    case 'c3-multiplication':
      const m1 = getRandom(2, 9);
      const m2 = getRandom(2, 9);
      return {
        id,
        type: 'equation',
        prompt: 'Multiply.',
        subPrompt: `Solve: ${m1} × ${m2}`,
        correctAnswer: (m1 * m2).toString(),
      };

    case 'c3-fractions-visual':
      const denominator = getRandom(2, 6);
      const numerator = getRandom(1, denominator - 1);
      return {
        id,
        type: 'fraction-pie',
        prompt: 'What fraction of the shape is shaded?',
        subPrompt: 'Write your answer like 1/2',
        visualData: { item: 'pie', count: numerator, groups: denominator }, // count=num, groups=denom
        correctAnswer: `${numerator}/${denominator}`,
      };

    // ================= CLASS IV =================
    case 'c4-division-basic':
      const divAnswer = getRandom(2, 9);
      const divisor = getRandom(2, 9);
      const dividend = divAnswer * divisor;
      return {
        id,
        type: 'equation',
        prompt: 'Divide.',
        subPrompt: `Solve: ${dividend} ÷ ${divisor}`,
        correctAnswer: divAnswer.toString(),
      };

    default:
      return {
        id,
        type: 'equation',
        prompt: 'Error loading topic',
        subPrompt: 'Try refreshing',
        visualData: { item: 'cube', count: 0 },
        correctAnswer: '0',
      };
  }
};