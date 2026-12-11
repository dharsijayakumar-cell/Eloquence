import { ELEMENTARY_EXPLANATIONS } from "./elementary-explanations.server";
import { ELEMENTARY_BANK } from "./elementary";
/** Server-only Elementary answer keys; never import this into learner-facing modules. */
const ANSWERS: Record<number, { answer: number; explain: string }[]> = {
  "1": [
    {
      "answer": 2,
      "explain": ""
    },
    {
      "answer": 1,
      "explain": ""
    },
    {
      "answer": 1,
      "explain": ""
    },
    {
      "answer": 1,
      "explain": ""
    },
    {
      "answer": 1,
      "explain": ""
    },
    {
      "answer": 0,
      "explain": ""
    },
    {
      "answer": 1,
      "explain": ""
    },
    {
      "answer": 2,
      "explain": ""
    },
    {
      "answer": 2,
      "explain": ""
    },
    {
      "answer": 0,
      "explain": ""
    }
  ],
  "2": [
    {
      "answer": 1,
      "explain": ""
    },
    {
      "answer": 2,
      "explain": ""
    },
    {
      "answer": 2,
      "explain": ""
    },
    {
      "answer": 1,
      "explain": ""
    },
    {
      "answer": 1,
      "explain": ""
    },
    {
      "answer": 2,
      "explain": ""
    },
    {
      "answer": 2,
      "explain": ""
    },
    {
      "answer": 0,
      "explain": ""
    },
    {
      "answer": 2,
      "explain": ""
    },
    {
      "answer": 1,
      "explain": ""
    }
  ],
  "3": [
    {
      "answer": 1,
      "explain": ""
    },
    {
      "answer": 2,
      "explain": ""
    },
    {
      "answer": 0,
      "explain": ""
    },
    {
      "answer": 1,
      "explain": ""
    },
    {
      "answer": 1,
      "explain": ""
    },
    {
      "answer": 1,
      "explain": ""
    },
    {
      "answer": 2,
      "explain": ""
    },
    {
      "answer": 1,
      "explain": ""
    },
    {
      "answer": 2,
      "explain": ""
    },
    {
      "answer": 0,
      "explain": ""
    }
  ],
  "4": [
    {
      "answer": 1,
      "explain": ""
    },
    {
      "answer": 1,
      "explain": ""
    },
    {
      "answer": 2,
      "explain": ""
    },
    {
      "answer": 1,
      "explain": ""
    },
    {
      "answer": 2,
      "explain": ""
    },
    {
      "answer": 0,
      "explain": ""
    },
    {
      "answer": 1,
      "explain": ""
    },
    {
      "answer": 2,
      "explain": ""
    },
    {
      "answer": 1,
      "explain": ""
    },
    {
      "answer": 0,
      "explain": ""
    }
  ],
  "5": [
    {
      "answer": 1,
      "explain": ""
    },
    {
      "answer": 2,
      "explain": ""
    },
    {
      "answer": 1,
      "explain": ""
    },
    {
      "answer": 2,
      "explain": ""
    },
    {
      "answer": 1,
      "explain": ""
    },
    {
      "answer": 0,
      "explain": ""
    },
    {
      "answer": 1,
      "explain": ""
    },
    {
      "answer": 1,
      "explain": ""
    },
    {
      "answer": 0,
      "explain": ""
    },
    {
      "answer": 0,
      "explain": ""
    }
  ],
  "6": [
    {
      "answer": 2,
      "explain": ""
    },
    {
      "answer": 1,
      "explain": ""
    },
    {
      "answer": 1,
      "explain": ""
    },
    {
      "answer": 1,
      "explain": ""
    },
    {
      "answer": 0,
      "explain": ""
    },
    {
      "answer": 1,
      "explain": ""
    },
    {
      "answer": 1,
      "explain": ""
    },
    {
      "answer": 2,
      "explain": ""
    },
    {
      "answer": 1,
      "explain": ""
    },
    {
      "answer": 0,
      "explain": ""
    }
  ],
  "7": [
    {
      "answer": 1,
      "explain": ""
    },
    {
      "answer": 2,
      "explain": ""
    },
    {
      "answer": 1,
      "explain": ""
    },
    {
      "answer": 1,
      "explain": ""
    },
    {
      "answer": 2,
      "explain": ""
    },
    {
      "answer": 1,
      "explain": ""
    },
    {
      "answer": 1,
      "explain": ""
    },
    {
      "answer": 1,
      "explain": ""
    },
    {
      "answer": 2,
      "explain": ""
    },
    {
      "answer": 0,
      "explain": ""
    }
  ],
  "8": [
    {
      "answer": 1,
      "explain": ""
    },
    {
      "answer": 1,
      "explain": ""
    },
    {
      "answer": 1,
      "explain": ""
    },
    {
      "answer": 1,
      "explain": ""
    },
    {
      "answer": 0,
      "explain": ""
    },
    {
      "answer": 2,
      "explain": ""
    },
    {
      "answer": 1,
      "explain": ""
    },
    {
      "answer": 1,
      "explain": ""
    },
    {
      "answer": 1,
      "explain": ""
    },
    {
      "answer": 0,
      "explain": ""
    }
  ],
  "9": [
    {
      "answer": 1,
      "explain": ""
    },
    {
      "answer": 1,
      "explain": ""
    },
    {
      "answer": 2,
      "explain": ""
    },
    {
      "answer": 1,
      "explain": ""
    },
    {
      "answer": 0,
      "explain": ""
    },
    {
      "answer": 1,
      "explain": ""
    },
    {
      "answer": 1,
      "explain": ""
    },
    {
      "answer": 1,
      "explain": ""
    },
    {
      "answer": 0,
      "explain": ""
    },
    {
      "answer": 1,
      "explain": ""
    }
  ],
  "10": [
    {
      "answer": 0,
      "explain": ""
    },
    {
      "answer": 1,
      "explain": ""
    },
    {
      "answer": 2,
      "explain": ""
    },
    {
      "answer": 1,
      "explain": ""
    },
    {
      "answer": 2,
      "explain": ""
    },
    {
      "answer": 0,
      "explain": ""
    },
    {
      "answer": 1,
      "explain": ""
    },
    {
      "answer": 1,
      "explain": ""
    },
    {
      "answer": 1,
      "explain": ""
    },
    {
      "answer": 0,
      "explain": ""
    }
  ],
  "11": [
    {
      "answer": 1,
      "explain": ""
    },
    {
      "answer": 0,
      "explain": ""
    },
    {
      "answer": 1,
      "explain": ""
    },
    {
      "answer": 1,
      "explain": ""
    },
    {
      "answer": 0,
      "explain": ""
    },
    {
      "answer": 1,
      "explain": ""
    },
    {
      "answer": 1,
      "explain": ""
    },
    {
      "answer": 1,
      "explain": ""
    },
    {
      "answer": 1,
      "explain": ""
    },
    {
      "answer": 0,
      "explain": ""
    }
  ],
  "12": [
    {
      "answer": 1,
      "explain": ""
    },
    {
      "answer": 1,
      "explain": ""
    },
    {
      "answer": 1,
      "explain": ""
    },
    {
      "answer": 1,
      "explain": ""
    },
    {
      "answer": 0,
      "explain": ""
    },
    {
      "answer": 1,
      "explain": ""
    },
    {
      "answer": 1,
      "explain": ""
    },
    {
      "answer": 1,
      "explain": ""
    },
    {
      "answer": 2,
      "explain": ""
    },
    {
      "answer": 0,
      "explain": ""
    }
  ],
  "13": [
    {
      "answer": 1,
      "explain": ""
    },
    {
      "answer": 1,
      "explain": ""
    },
    {
      "answer": 0,
      "explain": ""
    },
    {
      "answer": 0,
      "explain": ""
    },
    {
      "answer": 0,
      "explain": ""
    },
    {
      "answer": 0,
      "explain": ""
    },
    {
      "answer": 1,
      "explain": ""
    },
    {
      "answer": 1,
      "explain": ""
    },
    {
      "answer": 1,
      "explain": ""
    },
    {
      "answer": 0,
      "explain": ""
    }
  ],
  "14": [
    {
      "answer": 0,
      "explain": ""
    },
    {
      "answer": 0,
      "explain": ""
    },
    {
      "answer": 1,
      "explain": ""
    },
    {
      "answer": 1,
      "explain": ""
    },
    {
      "answer": 0,
      "explain": ""
    },
    {
      "answer": 1,
      "explain": ""
    },
    {
      "answer": 1,
      "explain": ""
    },
    {
      "answer": 1,
      "explain": ""
    },
    {
      "answer": 2,
      "explain": ""
    },
    {
      "answer": 0,
      "explain": ""
    }
  ],
  "15": [
    {
      "answer": 0,
      "explain": ""
    },
    {
      "answer": 1,
      "explain": ""
    },
    {
      "answer": 1,
      "explain": ""
    },
    {
      "answer": 1,
      "explain": ""
    },
    {
      "answer": 0,
      "explain": ""
    },
    {
      "answer": 1,
      "explain": ""
    },
    {
      "answer": 1,
      "explain": ""
    },
    {
      "answer": 0,
      "explain": ""
    },
    {
      "answer": 1,
      "explain": ""
    },
    {
      "answer": 0,
      "explain": ""
    }
  ]
};

export function validateElementarySelection(levelId: number, questionNumber: number, selected: number) {
  const row = ANSWERS[levelId]?.[questionNumber - 1];
  if (!row) throw new Error("Unknown Elementary question");
  const question = ELEMENTARY_BANK[levelId]?.questions[questionNumber - 1];
  const explanation = ELEMENTARY_EXPLANATIONS[levelId]?.[questionNumber - 1];
  if (!question || !explanation || !Number.isInteger(selected) || selected < 0 || selected > 3) throw new Error("Invalid Elementary selection");
  return { correct: selected === row.answer, correctIndex: row.answer, explanation: selected === row.answer ? explanation : `“${question.options[selected]}” does not fit the rule or detail in this question. ${explanation}` };
}
