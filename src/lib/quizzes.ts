import type { Category } from "./learning";

export interface BaseQuestion {
  prompt: string;
  options: string[];
  /** Explicit editorial assignment; omitted questions are not in category totals. */
  category?: Category;
  /** "listening" plays `script` aloud before options appear; "speaking" records an unscored response. */
  kind?: "listening" | "speaking";
  /** Listening audio script — never shown to the learner during the attempt. */
  script?: string;
}

export interface Question extends BaseQuestion {
  answer: number;
  explain: string;
}

/** Learner-facing content for a server-validated quiz; it has no answer key. */
export type PublicQuestion = BaseQuestion;

/** Speaking responses are never auto-marked, so they never count as correct. */
export function isScored(q: BaseQuestion): boolean {
  return q.kind !== "speaking";
}

export interface Quiz<Q extends BaseQuestion = Question> {
  levelId: number;
  badge: string;
  questions: Q[];
  /** Per-quiz pass mark; defaults to PASS_MARK when omitted. */
  passMark?: number;
  /** Secure quizzes omit answers and explanations until the server validates a selection. */
  secure?: boolean;
}

/** Correct answers needed to pass a level unless the quiz sets passMark. */
export const PASS_MARK = 8;
export const XP_PER_CORRECT = 10;

export function hasPassed(correct: number, passMark: number = PASS_MARK): boolean {
  return correct >= passMark;
}

export const QUIZZES: Record<number, Quiz> = {
  1: {
    levelId: 1,
    badge: "Wordwood Explorer",
    passMark: 8,
    questions: [
      {
        prompt:
          "Although Maya was nervous about the interview, she remained composed throughout. What does “composed” mean in this sentence?",
        options: [
          "Confused and uncertain",
          "Calm and in control",
          "Excited and impatient",
          "Angry and frustrated",
        ],
        answer: 1,
        explain: "“Composed” means calm and in control, especially in a stressful situation.",
      },
      {
        prompt: "Choose the grammatically correct sentence.",
        options: [
          "She don't enjoy crowded places.",
          "She doesn't enjoys crowded places.",
          "She doesn't enjoy crowded places.",
          "She not enjoy crowded places.",
        ],
        answer: 2,
        explain: "After “doesn't”, use the base form of the verb: “enjoy”.",
      },
      {
        prompt:
          "Your friend helped you prepare for an important presentation. What is the most natural response?",
        options: ["I owe you one!", "I own you one!", "I pay you one!", "I borrow you one!"],
        answer: 0,
        explain:
          "“I owe you one” expresses gratitude and suggests that you would like to return the favour someday.",
      },
      {
        prompt:
          "The manager asked us to ______ the meeting because several team members were unavailable.",
        options: ["Postpone", "Prevent", "Propose", "Persuade"],
        answer: 0,
        explain: "“Postpone” means to arrange something for a later time.",
      },
      {
        prompt:
          "Which part of this sentence needs correction? “He is interested on learning a new language.”",
        options: ["He is", "interested on", "learning a new language", "No correction is needed"],
        answer: 1,
        explain: "The correct expression is “interested in learning”.",
      },
      {
        prompt:
          "“The instructions were vague, so I had to ask for clarification.” What does “vague” mean?",
        options: [
          "Extremely detailed",
          "Not clearly expressed or explained",
          "Completely incorrect",
          "Very interesting",
        ],
        answer: 1,
        explain: "“Vague” describes something that is unclear or lacks precise details.",
      },
      {
        prompt: "Choose the correctly arranged sentence.",
        options: [
          "Because of the heavy rain, was called off the match.",
          "The match was called off because of the heavy rain.",
          "The heavy rain because of the match was called off.",
          "The match because of was called off the heavy rain.",
        ],
        answer: 1,
        explain:
          "This sentence uses a natural subject–verb structure and correctly explains the reason the match was cancelled.",
      },
      {
        prompt: "You didn't hear what someone said. Which response is polite and natural?",
        options: [
          "What?",
          "Speak properly.",
          "Sorry, could you say that again?",
          "You are not audible.",
        ],
        answer: 2,
        explain: "This is a polite, natural way to ask someone to repeat what they said.",
      },
      {
        prompt: "Despite ______ tired, Nisha finished her assignment before the deadline.",
        options: ["be", "being", "was", "been"],
        answer: 1,
        explain: "“Despite” can be followed by a noun or a gerund. Here, “being tired” is correct.",
      },
      {
        prompt:
          "“Arun initially hesitated to share his ideas during team meetings. After preparing notes beforehand and practising with a friend, he gradually began contributing more confidently.” What helped Arun participate more confidently?",
        options: [
          "Avoiding team meetings",
          "Preparing notes and practising beforehand",
          "Asking others to speak for him",
          "Waiting for meetings to end",
        ],
        answer: 1,
        explain:
          "Preparing notes and practising with a friend helped Arun feel more confident about contributing.",
      },
    ],
  },
  2: {
    levelId: 2,
    badge: "Grammar Voyager",
    passMark: 8,
    questions: [
      {
        prompt:
          "Reading Comprehension: “Maya had planned to attend a workshop, but heavy rain delayed her journey. Instead of returning home, she took another bus and arrived just before it began.” What does this show about Maya?",
        options: [
          "She gives up easily.",
          "She is determined.",
          "She dislikes workshops.",
          "She avoids challenges.",
        ],
        answer: 1,
        explain:
          "Maya found another way to get there despite the delay, which shows determination.",
      },
      {
        kind: "listening",
        script:
          "Hi, Riya! Are you coming to the library this evening? I need to return two books and prepare for tomorrow's presentation. We could also practise together if you have time.",
        prompt: "Why does the speaker want to visit the library?",
        options: [
          "To meet a teacher",
          "To return books and prepare for a presentation",
          "To borrow a laptop",
          "To attend a music class",
        ],
        answer: 1,
        explain: "The speaker needs to return two books and prepare for tomorrow's presentation.",
      },
      {
        kind: "listening",
        script:
          "The school exhibition will take place on Friday at 10 a.m. Students must arrive by 9:15 a.m. Each participant should bring their identity card and project materials.",
        prompt: "What time should participants arrive?",
        options: ["10:00 a.m.", "9:45 a.m.", "9:15 a.m.", "8:30 a.m."],
        answer: 2,
        explain: "The exhibition starts at 10 a.m., but students must arrive by 9:15 a.m.",
      },
      {
        prompt: "Choose the correct sentence.",
        options: [
          "She has completed her assignment yesterday.",
          "She completed her assignment yesterday.",
          "She completing her assignment yesterday.",
          "She have completed her assignment yesterday.",
        ],
        answer: 1,
        explain: "With a finished past time like “yesterday”, use the simple past: “completed”.",
      },
      {
        prompt: "What does “reluctant” mean?",
        options: [
          "Excited to do something",
          "Unwilling or hesitant",
          "Extremely confident",
          "Completely unaware",
        ],
        answer: 1,
        explain: "“Reluctant” means unwilling or hesitant to do something.",
      },
      {
        prompt: "What does the expression “break the ice” mean?",
        options: [
          "To damage something",
          "To start a friendly conversation",
          "To end an argument",
          "To avoid meeting someone",
        ],
        answer: 1,
        explain: "“Break the ice” means to start a friendly conversation and ease tension.",
      },
      {
        prompt: "Neither of the students _____ submitted the assignment.",
        options: ["have", "are", "has", "were"],
        answer: 2,
        explain: "“Neither” is singular, so it takes “has”.",
      },
      {
        prompt:
          "Your friend has helped you prepare for an important presentation. What is the most appropriate response?",
        options: [
          "You didn't have to do that.",
          "I appreciate your help. It made a difference.",
          "Whatever, I could have done it alone.",
          "That's not important.",
        ],
        answer: 1,
        explain: "This response clearly and warmly expresses gratitude.",
      },
      {
        prompt: "Choose the best replacement: “He was very tired, but he continued working.”",
        options: [
          "Although he was tired, he continued working.",
          "Because he was tired, he stopped working.",
          "He was tired so he never worked.",
          "He continued working because he was not tired.",
        ],
        answer: 0,
        explain: "“Although” keeps the same contrast as “but” while keeping the meaning.",
      },
      {
        prompt:
          "You did not understand what someone said during a conversation. Which response is the most polite?",
        options: [
          "What are you even saying?",
          "Speak properly.",
          "Could you please repeat that?",
          "I don't care.",
        ],
        answer: 2,
        explain: "“Could you please repeat that?” is polite and natural.",
      },
    ],
  },
  3: {
    levelId: 3,
    badge: "Vault Keyholder",
    passMark: 8,
    questions: [
      {
        prompt:
          "Reading Comprehension: “A company introduced flexible working hours. Initially, some employees struggled to manage their schedules. Over time, they developed better routines and reported improved productivity.” What can be inferred?",
        options: [
          "Flexible hours always reduce productivity.",
          "Employees adapted and benefited from the change.",
          "Employees stopped working.",
          "The company removed all schedules.",
        ],
        answer: 1,
        explain:
          "Employees struggled at first but developed better routines and reported improved productivity.",
      },
      {
        kind: "listening",
        script:
          "Many people believe that productivity means working for long hours. However, taking short breaks can improve concentration and help people complete tasks more effectively. The key is to maintain a balance between focused work and rest.",
        prompt: "What is the main idea of the passage?",
        options: [
          "Working continuously is the best way to succeed.",
          "Taking breaks can support productivity.",
          "People should avoid difficult tasks.",
          "Productivity depends only on working hours.",
        ],
        answer: 1,
        explain:
          "The speaker says short breaks improve concentration and help people work more effectively.",
      },
      {
        kind: "listening",
        script:
          "Hello everyone. The workshop scheduled for Wednesday has been postponed because the guest speaker is unavailable. It will now take place on Saturday at 11 a.m. The venue remains unchanged, and registered participants do not need to register again.",
        prompt: "Why was the workshop postponed?",
        options: [
          "The venue was unavailable.",
          "There were not enough participants.",
          "The guest speaker was unavailable.",
          "The organisers cancelled the event permanently.",
        ],
        answer: 2,
        explain: "The announcement says it was postponed because the guest speaker is unavailable.",
      },
      {
        prompt: "The manager appreciated her _____ approach to solving the problem.",
        options: ["careless", "innovative", "reluctant", "ordinary"],
        answer: 1,
        explain: "“Innovative” — new and creative — fits something a manager would appreciate.",
      },
      {
        prompt:
          "Identify the incorrect part: “Each of the participants / were given / a certificate / after the event.”",
        options: ["Each of the participants", "were given", "a certificate", "after the event"],
        answer: 1,
        explain: "“Each” is singular, so it should be “was given”.",
      },
      {
        prompt:
          "After several attempts, Arjun finally understood the difficult concept. His friend said, “Better late than never!” What does this expression suggest?",
        options: [
          "It is better to do something late than not do it at all.",
          "Everything should be completed immediately.",
          "Late work is always incorrect.",
          "Success is impossible after a delay.",
        ],
        answer: 0,
        explain: "“Better late than never” means doing something late beats not doing it at all.",
      },
      {
        prompt:
          "Choose the correct passive form: “The committee selected Maya as the team leader.”",
        options: [
          "Maya selected the committee as team leader.",
          "Maya was selected as the team leader by the committee.",
          "Maya is selecting the team leader.",
          "The committee was selected by Maya.",
        ],
        answer: 1,
        explain: "The object (Maya) becomes the subject, with “was selected … by the committee”.",
      },
      {
        prompt:
          "You are unable to attend a meeting due to an unexpected situation. Which message is most appropriate?",
        options: [
          "I won't come. Don't wait.",
          "Something came up. Bye.",
          "I apologise, but I won't be able to attend the meeting today due to an unexpected commitment.",
          "I don't think the meeting matters.",
        ],
        answer: 2,
        explain: "This message is polite, professional and gives a reason.",
      },
      {
        prompt:
          "“Although the project faced several delays, the team managed to complete it before the final deadline.” What can you infer about the team?",
        options: [
          "They abandoned the project.",
          "They were able to overcome difficulties.",
          "They ignored the deadline.",
          "They did not face any challenges.",
        ],
        answer: 1,
        explain: "Despite delays, they finished on time — they overcame difficulties.",
      },
      {
        prompt:
          "A classmate presents an idea that you partly disagree with. What is the best way to respond?",
        options: [
          "That's completely ridiculous.",
          "You clearly don't understand the topic.",
          "I see your point, but I have a slightly different perspective.",
          "Your idea makes no sense.",
        ],
        answer: 2,
        explain: "This respectfully acknowledges their view while sharing your own.",
      },
    ],
  },
};
