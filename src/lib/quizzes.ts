export interface Question {
  prompt: string;
  options: string[];
  answer: number;
  explain: string;
}

export interface Quiz {
  levelId: number;
  badge: string;
  questions: Question[];
}

/** Correct answers needed to pass a level (out of 5). */
export const PASS_MARK = 4;
export const XP_PER_CORRECT = 10;

export function hasPassed(correct: number): boolean {
  return correct >= PASS_MARK;
}

export const QUIZZES: Record<number, Quiz> = {
  1: {
    levelId: 1,
    badge: "Word Starter",
    questions: [
      { prompt: "Which word means the opposite of “hot”?", options: ["Warm", "Cold", "Bright", "Loud"], answer: 1, explain: "“Cold” is the opposite of “hot”." },
      { prompt: "You eat breakfast in the…", options: ["Evening", "Night", "Morning", "Afternoon"], answer: 2, explain: "Breakfast is the first meal of the morning." },
      { prompt: "Choose the word for a place where you buy medicine.", options: ["Bakery", "Pharmacy", "Library", "Garage"], answer: 1, explain: "A pharmacy (or chemist's) sells medicine." },
      { prompt: "Which is a fruit?", options: ["Carrot", "Potato", "Mango", "Onion"], answer: 2, explain: "A mango is a fruit; the others are vegetables." },
      { prompt: "“Thank you” — the polite reply is…", options: ["You're welcome", "Excuse me", "Goodbye", "Sorry"], answer: 0, explain: "“You're welcome” is the usual reply to “thank you”." },
    ],
  },
  2: {
    levelId: 2,
    badge: "Sentence Builder",
    questions: [
      { prompt: "She ___ a teacher.", options: ["am", "is", "are", "be"], answer: 1, explain: "Use “is” with he, she and it." },
      { prompt: "Pick the correct sentence.", options: ["They is happy.", "They are happy.", "They am happy.", "They be happy."], answer: 1, explain: "“They” takes “are”." },
      { prompt: "I have ___ apple.", options: ["a", "an", "the two", "some a"], answer: 1, explain: "Use “an” before a vowel sound." },
      { prompt: "Which word is a verb?", options: ["Quickly", "Blue", "Run", "Table"], answer: 2, explain: "“Run” is an action word — a verb." },
      { prompt: "Make it plural: one child, two ___.", options: ["childs", "childes", "children", "childrens"], answer: 2, explain: "“Children” is the irregular plural of “child”." },
    ],
  },
  3: {
    levelId: 3,
    badge: "Present Pro",
    questions: [
      { prompt: "He ___ to work every day.", options: ["walk", "walks", "walking", "is walk"], answer: 1, explain: "Present simple with he/she/it adds -s." },
      { prompt: "Look! It ___ outside.", options: ["rains", "rain", "is raining", "raining"], answer: 2, explain: "Use present continuous for something happening now." },
      { prompt: "We ___ coffee in the mornings.", options: ["usually drink", "are usually drinking", "drinks usually", "usually drinks"], answer: 0, explain: "Habits use the present simple: “We usually drink”." },
      { prompt: "Choose the correct question.", options: ["Does she likes tea?", "Do she like tea?", "Does she like tea?", "She does like tea?"], answer: 2, explain: "After “does”, use the base verb: “like”." },
      { prompt: "I ___ my homework right now.", options: ["do", "am doing", "does", "doing"], answer: 1, explain: "“Right now” signals the present continuous." },
    ],
  },
};
