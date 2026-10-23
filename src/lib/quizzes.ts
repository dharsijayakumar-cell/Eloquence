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
  /** Per-quiz pass mark; defaults to PASS_MARK when omitted. */
  passMark?: number;
}

/** Correct answers needed to pass a level unless the quiz sets passMark. */
export const PASS_MARK = 8;
export const XP_PER_CORRECT = 10;

export function hasPassed(correct: number, passMark: number = PASS_MARK): boolean {
  return correct >= passMark;
}

export function missedQuestionIndices(total: number, correct: ReadonlySet<number>): number[] {
  return Array.from({ length: total }, (_, index) => index).filter((index) => !correct.has(index));
}

export const QUIZZES: Record<number, Quiz> = {
  1: {
    levelId: 1,
    badge: "Wordwood Explorer",
    passMark: 8,
    questions: [
      { prompt: "Although Maya was nervous about the interview, she remained composed throughout. What does “composed” mean in this sentence?", options: ["Confused and uncertain", "Calm and in control", "Excited and impatient", "Angry and frustrated"], answer: 1, explain: "“Composed” means calm and in control, especially in a stressful situation." },
      { prompt: "Choose the grammatically correct sentence.", options: ["She don't enjoy crowded places.", "She doesn't enjoys crowded places.", "She doesn't enjoy crowded places.", "She not enjoy crowded places."], answer: 2, explain: "After “doesn't”, use the base form of the verb: “enjoy”." },
      { prompt: "Your friend helped you prepare for an important presentation. What is the most natural response?", options: ["I owe you one!", "I own you one!", "I pay you one!", "I borrow you one!"], answer: 0, explain: "“I owe you one” expresses gratitude and suggests that you would like to return the favour someday." },
      { prompt: "The manager asked us to ______ the meeting because several team members were unavailable.", options: ["Postpone", "Prevent", "Propose", "Persuade"], answer: 0, explain: "“Postpone” means to arrange something for a later time." },
      { prompt: "Which part of this sentence needs correction? “He is interested on learning a new language.”", options: ["He is", "interested on", "learning a new language", "No correction is needed"], answer: 1, explain: "The correct expression is “interested in learning”." },
      { prompt: "“The instructions were vague, so I had to ask for clarification.” What does “vague” mean?", options: ["Extremely detailed", "Not clearly expressed or explained", "Completely incorrect", "Very interesting"], answer: 1, explain: "“Vague” describes something that is unclear or lacks precise details." },
      { prompt: "Choose the correctly arranged sentence.", options: ["Because of the heavy rain, was called off the match.", "The match was called off because of the heavy rain.", "The heavy rain because of the match was called off.", "The match because of was called off the heavy rain."], answer: 1, explain: "This sentence uses a natural subject–verb structure and correctly explains the reason the match was cancelled." },
      { prompt: "You didn't hear what someone said. Which response is polite and natural?", options: ["What?", "Speak properly.", "Sorry, could you say that again?", "You are not audible."], answer: 2, explain: "This is a polite, natural way to ask someone to repeat what they said." },
      { prompt: "Despite ______ tired, Nisha finished her assignment before the deadline.", options: ["be", "being", "was", "been"], answer: 1, explain: "“Despite” can be followed by a noun or a gerund. Here, “being tired” is correct." },
      { prompt: "“Arun initially hesitated to share his ideas during team meetings. After preparing notes beforehand and practising with a friend, he gradually began contributing more confidently.” What helped Arun participate more confidently?", options: ["Avoiding team meetings", "Preparing notes and practising beforehand", "Asking others to speak for him", "Waiting for meetings to end"], answer: 1, explain: "Preparing notes and practising with a friend helped Arun feel more confident about contributing." },
    ],
  },
  2: {
    levelId: 2,
    badge: "Grammar Voyager",
    passMark: 8,
    questions: [
      { prompt: "She ___ a teacher.", options: ["am", "is", "are", "be"], answer: 1, explain: "Use “is” with he, she and it." },
      { prompt: "Pick the correct sentence.", options: ["They is happy.", "They are happy.", "They am happy.", "They be happy."], answer: 1, explain: "“They” takes “are”." },
      { prompt: "I have ___ apple.", options: ["a", "an", "the two", "some a"], answer: 1, explain: "Use “an” before a vowel sound." },
      { prompt: "Which word is a verb?", options: ["Quickly", "Blue", "Run", "Table"], answer: 2, explain: "“Run” is an action word — a verb." },
      { prompt: "Make it plural: one child, two ___.", options: ["childs", "childes", "children", "childrens"], answer: 2, explain: "“Children” is the irregular plural of “child”." },
      { prompt: "“It's raining cats and dogs — take an umbrella!” What does the expression mean?", options: ["Animals are falling from the sky", "It is raining very heavily", "The weather is pleasant", "It might rain later"], answer: 1, explain: "“Raining cats and dogs” is an idiom meaning it is raining very heavily." },
      { prompt: "Choose the correct sentence.", options: ["He go to college by bus.", "He goes to college by bus.", "He going to college by bus.", "He gone to college by bus."], answer: 1, explain: "With he/she/it in the present simple, the verb takes -s: “goes”." },
      { prompt: "Choose the correctly arranged sentence.", options: ["Always she arrives early to class.", "She arrives always early to class.", "She always arrives early to class.", "She arrives early always to class."], answer: 2, explain: "Adverbs of frequency like “always” usually go before the main verb." },
      { prompt: "You need to borrow a classmate's pen. Which request is the most polite?", options: ["Give me your pen.", "Could I borrow your pen, please?", "I want your pen now.", "Your pen. Hand it over."], answer: 1, explain: "“Could I …, please?” is a polite way to ask for something." },
      { prompt: "“Priya double-checks her essays before submitting them. As a result, her teachers rarely find mistakes in her work.” Why do Priya's teachers rarely find mistakes?", options: ["She submits her essays late", "She double-checks her essays", "Her teachers do not read her work", "She writes very short essays"], answer: 1, explain: "The passage says double-checking her essays is the reason mistakes are rare." },
    ],
  },
  3: {
    levelId: 3,
    badge: "Vault Keyholder",
    passMark: 8,
    questions: [
      { prompt: "He ___ to work every day.", options: ["walk", "walks", "walking", "is walk"], answer: 1, explain: "Present simple with he/she/it adds -s." },
      { prompt: "Look! It ___ outside.", options: ["rains", "rain", "is raining", "raining"], answer: 2, explain: "Use present continuous for something happening now." },
      { prompt: "We ___ coffee in the mornings.", options: ["usually drink", "are usually drinking", "drinks usually", "usually drinks"], answer: 0, explain: "Habits use the present simple: “We usually drink”." },
      { prompt: "Choose the correct question.", options: ["Does she likes tea?", "Do she like tea?", "Does she like tea?", "She does like tea?"], answer: 2, explain: "After “does”, use the base verb: “like”." },
      { prompt: "I ___ my homework right now.", options: ["do", "am doing", "does", "doing"], answer: 1, explain: "“Right now” signals the present continuous." },
      { prompt: "“The library was enormous — it had five floors of books.” What does “enormous” mean?", options: ["Very old", "Very large", "Very quiet", "Very modern"], answer: 1, explain: "“Enormous” means extremely large." },
      { prompt: "Choose the correct spelling.", options: ["Definately", "Definitely", "Definitly", "Defenitely"], answer: 1, explain: "The correct spelling is “definitely” — remember “finite” sits inside it." },
      { prompt: "“The meal was complimentary, so we didn't have to pay.” What does “complimentary” mean here?", options: ["Free of charge", "Very delicious", "Served quickly", "Politely requested"], answer: 0, explain: "The clue “didn't have to pay” tells you “complimentary” means free." },
      { prompt: "A colleague says, “Could you give me a hand with these boxes?” What are they asking for?", options: ["A pair of gloves", "Some help", "A handshake", "Directions"], answer: 1, explain: "“Give me a hand” is an everyday way of asking for help." },
      { prompt: "“When Ravi moved to a new city, he joined a local football club. Within weeks, he had made several new friends.” How did Ravi make new friends?", options: ["By moving to a new city", "By joining a local football club", "By watching football on television", "By visiting old friends"], answer: 1, explain: "The passage says joining the club led to his new friendships." },
    ],
  },
};
