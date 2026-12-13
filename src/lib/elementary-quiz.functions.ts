import { createServerFn } from "@tanstack/react-start";
import { z } from "zod";

const selectionSchema = z.object({
  levelId: z.number().int().min(1).max(15),
  questionNumber: z.number().int().min(1).max(10),
  selected: z.number().int().min(0).max(3),
});

/** Validates one submitted Elementary answer without shipping its key to the browser. */
export const validateElementaryAnswer = createServerFn({ method: "POST" })
  .inputValidator((input) => selectionSchema.parse(input))
  .handler(async ({ data }) => {
    const { validateElementarySelection } =
      await import("./question-banks/elementary-answers.server");
    return validateElementarySelection(data.levelId, data.questionNumber, data.selected);
  });

/** Validates one submitted Beginner answer without shipping its key to the browser. */
export const validateBeginnerAnswer = createServerFn({ method: "POST" })
  .inputValidator((input) => selectionSchema.parse(input))
  .handler(async ({ data }) => {
    const { validateBeginnerSelection } = await import("./question-banks/beginner-answers.server");
    return validateBeginnerSelection(data.levelId, data.questionNumber, data.selected);
  });
