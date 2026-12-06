import { Grade, Question } from '../types';
import { toMarathiDigits } from './translations';

export function getRandomInt(min: number, max: number): number {
  return Math.floor(Math.random() * (max - min + 1)) + min;
}

export function shuffleArray<T>(array: T[]): T[] {
  const arr = [...array];
  for (let i = arr.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
  return arr;
}

// Generate Addition Question
export function generateAdditionQuestion(grade: Grade, isVisual = false): Question {
  let num1 = 0;
  let num2 = 0;

  if (isVisual) {
    num1 = getRandomInt(2, 8);
    num2 = getRandomInt(1, 8);
  } else if (grade === 2) {
    const isTwoDigit = Math.random() > 0.4;
    num1 = isTwoDigit ? getRandomInt(10, 50) : getRandomInt(3, 9);
    num2 = isTwoDigit ? getRandomInt(10, 40) : getRandomInt(2, 9);
  } else {
    num1 = getRandomInt(20, 250);
    num2 = getRandomInt(15, 250);
  }

  const ans = num1 + num2;
  const num1Mr = toMarathiDigits(num1);
  const num2Mr = toMarathiDigits(num2);
  const ansMr = toMarathiDigits(ans);

  // Generate options
  const wrong1 = ans + getRandomInt(1, 3);
  const wrong2 = Math.max(1, ans - getRandomInt(1, 3));
  const wrong3 = ans + 10;
  const rawOptions = Array.from(new Set([ans, wrong1, wrong2, wrong3])).slice(0, 4);

  while (rawOptions.length < 4) {
    const candidate = ans + getRandomInt(-5, 5);
    if (candidate > 0 && !rawOptions.includes(candidate)) {
      rawOptions.push(candidate);
    }
  }

  const visualTypes: ('apples' | 'stars' | 'balloons' | 'blocks')[] = ['apples', 'stars', 'balloons', 'blocks'];
  const chosenVisual = visualTypes[getRandomInt(0, visualTypes.length - 1)];

  return {
    id: `add_${Date.now()}_${Math.random()}`,
    type: 'addition',
    questionMr: `${num1Mr} + ${num2Mr} = किती?`,
    questionEn: `What is ${num1} + ${num2}?`,
    num1,
    num2,
    operator: '+',
    visualType: isVisual ? chosenVisual : 'none',
    visualCount1: num1,
    visualCount2: num2,
    options: shuffleArray(rawOptions),
    correctAnswer: ans,
    explanationMr: `${num1Mr} मध्ये ${num2Mr} मिळवल्यास उत्तर ${ansMr} येते.`,
    explanationEn: `Adding ${num1} and ${num2} gives ${ans}.`,
  };
}

// Generate Subtraction Question
export function generateSubtractionQuestion(grade: Grade, isBorrowing = false, isVisual = false): Question {
  let num1 = 0;
  let num2 = 0;

  if (isVisual) {
    num1 = getRandomInt(5, 12);
    num2 = getRandomInt(1, num1 - 1);
  } else if (isBorrowing) {
    // Force borrowing e.g. 42 - 17 (units place of num1 < units place of num2)
    const tens1 = getRandomInt(3, 8);
    const tens2 = getRandomInt(1, tens1 - 1);
    const unit1 = getRandomInt(1, 4);
    const unit2 = getRandomInt(5, 9);
    num1 = tens1 * 10 + unit1;
    num2 = tens2 * 10 + unit2;
  } else if (grade === 2) {
    num1 = getRandomInt(10, 49);
    num2 = getRandomInt(1, num1 - 1);
  } else {
    num1 = getRandomInt(50, 300);
    num2 = getRandomInt(10, num1 - 5);
  }

  const ans = num1 - num2;
  const num1Mr = toMarathiDigits(num1);
  const num2Mr = toMarathiDigits(num2);
  const ansMr = toMarathiDigits(ans);

  const wrong1 = ans + getRandomInt(1, 4);
  const wrong2 = Math.max(0, ans - getRandomInt(1, 3));
  const wrong3 = ans + 10;
  const rawOptions = Array.from(new Set([ans, wrong1, wrong2, wrong3])).slice(0, 4);

  while (rawOptions.length < 4) {
    const candidate = ans + getRandomInt(-4, 4);
    if (candidate >= 0 && !rawOptions.includes(candidate)) {
      rawOptions.push(candidate);
    }
  }

  return {
    id: `sub_${Date.now()}_${Math.random()}`,
    type: 'subtraction',
    questionMr: `${num1Mr} - ${num2Mr} = किती?`,
    questionEn: `What is ${num1} - ${num2}?`,
    num1,
    num2,
    operator: '-',
    visualType: isVisual ? 'balloons' : 'none',
    visualCount1: num1,
    visualCount2: num2,
    options: shuffleArray(rawOptions),
    correctAnswer: ans,
    explanationMr: `${num1Mr} मधून ${num2Mr} वजा केल्यावर ${ansMr} उरतात.`,
    explanationEn: `Subtracting ${num2} from ${num1} leaves ${ans}.`,
  };
}

// Generate Multiplication Question
export function generateMultiplicationQuestion(grade: Grade): Question {
  const maxTable = grade === 2 ? 10 : 20;
  const table = getRandomInt(2, maxTable);
  const multiplier = getRandomInt(1, 10);
  const ans = table * multiplier;

  const tableMr = toMarathiDigits(table);
  const multMr = toMarathiDigits(multiplier);
  const ansMr = toMarathiDigits(ans);

  const wrong1 = ans + table;
  const wrong2 = Math.max(1, ans - table);
  const wrong3 = ans + getRandomInt(1, 5);
  const rawOptions = Array.from(new Set([ans, wrong1, wrong2, wrong3])).slice(0, 4);

  while (rawOptions.length < 4) {
    const candidate = ans + getRandomInt(-6, 6);
    if (candidate > 0 && !rawOptions.includes(candidate)) {
      rawOptions.push(candidate);
    }
  }

  return {
    id: `mult_${Date.now()}_${Math.random()}`,
    type: 'multiplication',
    questionMr: `${tableMr} × ${multMr} = किती?`,
    questionEn: `What is ${table} × ${multiplier}?`,
    num1: table,
    num2: multiplier,
    operator: '×',
    visualType: 'none',
    options: shuffleArray(rawOptions),
    correctAnswer: ans,
    explanationMr: `${tableMr} चा पाढा ${multMr} पर्यंत म्हटल्यास उत्तर ${ansMr} येते.`,
    explanationEn: `${table} multiplied by ${multiplier} equals ${ans}.`,
  };
}

// Generate Division Question
export function generateDivisionQuestion(grade: Grade): Question {
  const divisor = getRandomInt(2, grade === 2 ? 5 : 10);
  const quotient = getRandomInt(1, 10);
  const dividend = divisor * quotient;

  const dividendMr = toMarathiDigits(dividend);
  const divisorMr = toMarathiDigits(divisor);
  const quotientMr = toMarathiDigits(quotient);

  const wrong1 = quotient + getRandomInt(1, 2);
  const wrong2 = Math.max(1, quotient - getRandomInt(1, 2));
  const wrong3 = quotient + 5;
  const rawOptions = Array.from(new Set([quotient, wrong1, wrong2, wrong3])).slice(0, 4);

  while (rawOptions.length < 4) {
    const candidate = quotient + getRandomInt(-3, 3);
    if (candidate > 0 && !rawOptions.includes(candidate)) {
      rawOptions.push(candidate);
    }
  }

  return {
    id: `div_${Date.now()}_${Math.random()}`,
    type: 'division',
    questionMr: `${dividendMr} ÷ ${divisorMr} = किती?`,
    questionEn: `What is ${dividend} ÷ ${divisor}?`,
    num1: dividend,
    num2: divisor,
    operator: '÷',
    visualType: 'none',
    options: shuffleArray(rawOptions),
    correctAnswer: quotient,
    explanationMr: `${dividendMr} वस्तू ${divisorMr} जणात समान वाटल्यास प्रत्येकाला ${quotientMr} वस्तू मिळतील.`,
    explanationEn: `Dividing ${dividend} items into ${divisor} equal groups gives ${quotient} per group.`,
  };
}

// Generate Greater / Smaller Number Comparison Question
export function generateComparisonQuestion(grade: Grade): Question {
  const max = grade === 2 ? 100 : 999;
  let num1 = getRandomInt(10, max);
  let num2 = getRandomInt(10, max);
  while (num1 === num2) {
    num2 = getRandomInt(10, max);
  }

  const num1Mr = toMarathiDigits(num1);
  const num2Mr = toMarathiDigits(num2);

  const correctAnswer = num1 > num2 ? '>' : '<';

  return {
    id: `comp_${Date.now()}_${Math.random()}`,
    type: 'comparison',
    questionMr: `योग्य चिन्ह निवडा: ${num1Mr} [ ? ] ${num2Mr}`,
    questionEn: `Choose the correct symbol: ${num1} [ ? ] ${num2}`,
    num1,
    num2,
    options: ['>', '<', '='],
    correctAnswer,
    explanationMr: num1 > num2 ? `${num1Mr} ही ${num2Mr} पेक्षा मोठी आहे, म्हणून '>' चिन्ह येईल.` : `${num1Mr} ही ${num2Mr} पेक्षा लहान आहे, म्हणून '<' चिन्ह येईल.`,
    explanationEn: num1 > num2 ? `${num1} is greater than ${num2}, so use '>' symbol.` : `${num1} is smaller than ${num2}, so use '<' symbol.`,
  };
}

// Place Value Question (शतक, दशक, एकक)
export function generatePlaceValueQuestion(grade: Grade): Question {
  const max = grade === 2 ? 99 : 999;
  const num = getRandomInt(grade === 2 ? 10 : 100, max);
  const numStr = String(num);

  const units = parseInt(numStr[numStr.length - 1], 10);
  const tens = parseInt(numStr[numStr.length - 2], 10);
  const hundreds = numStr.length === 3 ? parseInt(numStr[0], 10) : 0;

  const targetPlace = hundreds > 0 && Math.random() > 0.5 ? 'hundreds' : Math.random() > 0.5 ? 'tens' : 'units';

  let targetValue = 0;
  let placeNameMr = '';
  let placeNameEn = '';

  if (targetPlace === 'hundreds') {
    targetValue = hundreds * 100;
    placeNameMr = 'शतक (Hundreds)';
    placeNameEn = 'Hundreds';
  } else if (targetPlace === 'tens') {
    targetValue = tens * 10;
    placeNameMr = 'दशक (Tens)';
    placeNameEn = 'Tens';
  } else {
    targetValue = units;
    placeNameMr = 'एकक (Units)';
    placeNameEn = 'Units';
  }

  const numMr = toMarathiDigits(num);
  const targetValueMr = toMarathiDigits(targetValue);

  const wrong1 = targetValue + 10;
  const wrong2 = Math.max(0, targetValue - 5);
  const wrong3 = targetValue * 10 || 100;

  const options = shuffleArray(Array.from(new Set([targetValue, wrong1, wrong2, wrong3])).slice(0, 4));

  return {
    id: `place_${Date.now()}_${Math.random()}`,
    type: 'place_value',
    questionMr: `${numMr} या संख्येतील '${placeNameMr}' स्थानाची स्थानिक किंमत सांगा:`,
    questionEn: `What is the place value of ${placeNameEn} in ${num}?`,
    num1: num,
    options,
    correctAnswer: targetValue,
    explanationMr: `${numMr} मध्ये ${placeNameMr} ची स्थानिक किंमत ${targetValueMr} आहे.`,
    explanationEn: `In ${num}, the value of ${placeNameEn} place is ${targetValue}.`,
  };
}

// Generate Quiz Set of 10 mixed questions
export function generateQuizQuestions(grade: Grade): Question[] {
  const list: Question[] = [];
  list.push(generateAdditionQuestion(grade, false));
  list.push(generateAdditionQuestion(grade, true));
  list.push(generateSubtractionQuestion(grade, false, false));
  list.push(generateSubtractionQuestion(grade, true, false));
  list.push(generateMultiplicationQuestion(grade));
  list.push(generateMultiplicationQuestion(grade));
  list.push(generateDivisionQuestion(grade));
  list.push(generateComparisonQuestion(grade));
  list.push(generatePlaceValueQuestion(grade));
  list.push(generateAdditionQuestion(grade, false));
  return shuffleArray(list);
}
