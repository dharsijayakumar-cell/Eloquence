import { describe, expect, it } from "vitest";
import { isLevelUnlocked, nextLevelId } from "@/lib/levels";
import { validateProfile } from "@/lib/validation";

describe("level unlocking", () => {
  it("unlocks level 1 for new learners and locks level 2", () => {
    expect(isLevelUnlocked(1, [])).toBe(true);
    expect(isLevelUnlocked(2, [])).toBe(false);
  });
  it("unlocks the next level after completing the previous one", () => {
    expect(isLevelUnlocked(3, [1, 2])).toBe(true);
    expect(nextLevelId([1, 2])).toBe(3);
  });
});

describe("profile validation", () => {
  it("requires a name", () => {
    expect(validateProfile({ name: "  ", email: "" }).name).toBeDefined();
  });
  it("keeps email optional but rejects malformed ones", () => {
    expect(validateProfile({ name: "Aisha", email: "" })).toEqual({});
    expect(validateProfile({ name: "Aisha", email: "nope" }).email).toBeDefined();
  });
});
