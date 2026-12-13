import { PATH_LEVEL_COUNT, PATH_PASS_MARK, PATHS, type PathId } from "./paths";

export interface PathCertificate {
  id: string;
  completedAt: string;
}
export interface CompletionRecord {
  completedLevels: number[];
  scores: Record<number, { score: number }>;
}

export function isPathComplete(progress?: CompletionRecord): boolean {
  if (!progress) return false;
  return Array.from({ length: PATH_LEVEL_COUNT }, (_, index) => index + 1).every(
    (level) =>
      progress.completedLevels.includes(level) &&
      (progress.scores[level]?.score ?? 0) >= PATH_PASS_MARK,
  );
}

export function remainingPathLevels(progress?: CompletionRecord): number {
  return Array.from({ length: PATH_LEVEL_COUNT }, (_, index) => index + 1).filter(
    (level) =>
      !progress?.completedLevels.includes(level) ||
      (progress.scores[level]?.score ?? 0) < PATH_PASS_MARK,
  ).length;
}

export function nextProficiency(pathId: PathId): PathId | undefined {
  const index = PATHS.findIndex((path) => path.id === pathId);
  return PATHS[index + 1]?.id;
}
