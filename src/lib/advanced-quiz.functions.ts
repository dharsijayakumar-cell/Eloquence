import { createServerFn } from "@tanstack/react-start";
import { z } from "zod";

const selectionSchema = z.object({
  levelId: z.number().int().min(1).max(15),
  questionNumber: z.number().int().min(1).max(10),
  selected: z.number().int().min(0).max(3),
});

/** Validates one submitted Advanced answer without shipping its key to the browser. */
export const validateAdvancedAnswer = createServerFn({ method: "POST" })
  .inputValidator((input) => selectionSchema.parse(input))
  .handler(async ({ data }) => {
    const { validateAdvancedSelection } = await import("./question-banks/advanced-answers.server");
    return validateAdvancedSelection(data.levelId, data.questionNumber, data.selected);
  });
