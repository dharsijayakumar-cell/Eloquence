import type { AppState } from "./store";

/** A guest record may be claimed once, never copied into another learner's account. */
export function canImportGuest(owner: string | null, userId: string): boolean {
  return owner === null || owner === userId;
}
export function chooseProgress(
  remote: AppState | null,
  cached: { state: AppState; updatedAt: number } | null,
  remoteUpdatedAt: number,
): AppState | null {
  return cached && cached.updatedAt > remoteUpdatedAt ? cached.state : remote;
}
