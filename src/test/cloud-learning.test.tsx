import { act, cleanup, render, screen, waitFor } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { CloudLearning } from "@/components/CloudLearning";
import { actions, emptyAppState, replaceAppState, useAppState } from "@/lib/store";
import { emptyPathProgress } from "@/lib/path-progress";

const mock = vi.hoisted(() => ({
  callback: undefined as
    undefined | ((event: string, session: { user: { id: string } } | null) => void),
  remote: new Map<string, unknown>(),
  writes: [] as { user_id: string; state: unknown }[],
  fail: false,
}));
vi.mock("@tanstack/react-router", () => ({
  useRouter: () => ({
    invalidate: vi.fn(),
    options: { context: { queryClient: { invalidateQueries: vi.fn() } } },
  }),
  Link: ({ children }: { children: import("react").ReactNode }) => <a>{children}</a>,
}));
vi.mock("@/integrations/supabase/client", () => ({
  supabase: {
    auth: {
      onAuthStateChange: (callback: typeof mock.callback) => {
        mock.callback = callback;
        return { data: { subscription: { unsubscribe: vi.fn() } } };
      },
    },
    from: () => ({
      select: () => ({
        eq: (_: string, id: string) => ({
          maybeSingle: async () => ({
            data: mock.remote.has(id)
              ? { state: mock.remote.get(id), updated_at: "2026-12-11T19:00:00Z" }
              : null,
            error: mock.fail ? new Error("read failed") : null,
          }),
        }),
      }),
      upsert: async (row: { user_id: string; state: unknown }) => {
        mock.writes.push(row);
        mock.remote.set(row.user_id, row.state);
        return { error: null };
      },
    }),
  },
}));
function Learner() {
  const state = useAppState();
  return (
    <p>
      {state.profile?.name ?? "No learner"}: {state.paths.elementary?.xp ?? 0} XP
    </p>
  );
}
async function identity(id: string | null, event = "SIGNED_IN") {
  await act(async () => {
    mock.callback?.(event, id ? { user: { id } } : null);
  });
}
beforeEach(() => {
  localStorage.clear();
  replaceAppState(emptyAppState());
  mock.remote.clear();
  mock.writes.length = 0;
  mock.fail = false;
});
afterEach(cleanup);
const profile = (name: string) => ({
  name,
  companion: "fox" as const,
  createdAt: "2026-12-01",
  englishLevel: "elementary" as const,
});

describe("Cloud learner state lifecycle", () => {
  it("loads account database progress before exposing the learner page", async () => {
    mock.remote.set("a", {
      ...emptyAppState(),
      profile: profile("Account A"),
      paths: { elementary: { ...emptyPathProgress(), completedLevels: [1], xp: 70 } },
    });
    render(
      <CloudLearning>
        <Learner />
      </CloudLearning>,
    );
    expect(screen.queryByText(/Account A/)).toBeNull();
    await identity("a", "INITIAL_SESSION");
    expect(await screen.findByText("Account A: 70 XP")).toBeInTheDocument();
  });
  it("imports existing browser progress once and saves subsequent state changes under that owner", async () => {
    replaceAppState({
      ...emptyAppState(),
      profile: profile("Existing Learner"),
      paths: { elementary: { ...emptyPathProgress(), xp: 70, completedLevels: [1] } },
    });
    render(
      <CloudLearning>
        <Learner />
      </CloudLearning>,
    );
    await identity("a", "INITIAL_SESSION");
    await waitFor(() => expect(mock.writes[0]?.user_id).toBe("a"));
    expect(screen.getByText("Existing Learner: 70 XP")).toBeInTheDocument();
    act(() => actions.saveProfile(profile("Renamed Learner")));
    await waitFor(() =>
      expect((mock.writes.at(-1)?.state as import("@/lib/store").AppState).profile?.name).toBe(
        "Renamed Learner",
      ),
    );
  });
  it("never copies learner A's progress into learner B and clears state on sign out", async () => {
    mock.remote.set("a", {
      ...emptyAppState(),
      profile: profile("Account A"),
      paths: { elementary: { ...emptyPathProgress(), xp: 70 } },
    });
    render(
      <CloudLearning>
        <Learner />
      </CloudLearning>,
    );
    await identity("a", "INITIAL_SESSION");
    expect(await screen.findByText("Account A: 70 XP")).toBeInTheDocument();
    await identity("b");
    expect(await screen.findByText("No learner: 0 XP")).toBeInTheDocument();
    expect(
      (mock.writes.find((row) => row.user_id === "b")?.state as import("@/lib/store").AppState)
        .paths,
    ).toEqual({});
    await identity(null, "SIGNED_OUT");
    expect(screen.queryByText(/Account A/)).toBeNull();
  });
  it("does not expose previous local learner data when the database read fails", async () => {
    replaceAppState({ ...emptyAppState(), profile: profile("Previous Learner") });
    mock.fail = true;
    render(
      <CloudLearning>
        <Learner />
      </CloudLearning>,
    );
    await identity("a", "INITIAL_SESSION");
    expect(
      await screen.findByText(/Your account progress could not be loaded/),
    ).toBeInTheDocument();
    expect(screen.queryByText(/Previous Learner/)).toBeNull();
    expect(mock.writes).toHaveLength(0);
  });
});
