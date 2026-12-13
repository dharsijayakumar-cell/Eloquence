import { createContext, useContext, useEffect, useRef, useState, type ReactNode } from "react";
import { useRouter } from "@tanstack/react-router";
import { supabase } from "@/integrations/supabase/client";
import type { Json } from "@/integrations/supabase/types";
import {
  getCurrentState,
  replaceAppState,
  setProgressPersistence,
  emptyAppState,
  type AppState,
} from "@/lib/store";
import { Button } from "./ui-kit";
import { canImportGuest, chooseProgress } from "@/lib/cloud-progress";

interface CloudStatus {
  userId: string | null;
  ready: boolean;
  status: "local" | "saving" | "saved" | "error";
  retry: () => Promise<void>;
  flush: () => Promise<void>;
}
const CloudContext = createContext<CloudStatus>({
  userId: null,
  ready: false,
  status: "local",
  retry: async () => {},
  flush: async () => {},
});
export const useCloudLearning = () => useContext(CloudContext);

export function CloudLearning({ children }: { children: ReactNode }) {
  const router = useRouter();
  const [userId, setUserId] = useState<string | null>(null);
  const [ready, setReady] = useState(false);
  const [status, setStatus] = useState<CloudStatus["status"]>("local");
  const active = useRef<string | null>(null);
  const pending = useRef<{ owner: string; state: AppState; updatedAt: number } | null>(null);
  const running = useRef<Promise<void> | null>(null);
  const generation = useRef(0);
  const initialized = useRef(false);
  const reload = useRef<() => Promise<void>>(async () => {});

  const flush = async () => {
    if (running.current) {
      await running.current;
      if (!pending.current) return;
    }
    const work = async () => {
      while (pending.current) {
        const item = pending.current;
        if (active.current !== item.owner) return;
        setStatus("saving");
        const { error } = await supabase.from("learner_records").upsert({
          user_id: item.owner,
          state: item.state as unknown as NonNullable<Json>,
          updated_at: new Date(item.updatedAt).toISOString(),
        });
        if (error) {
          setStatus("error");
          throw new Error("Your account progress could not be saved. Please reconnect and retry.");
        }
        if (pending.current === item) pending.current = null;
      }
      setStatus(active.current ? "saved" : "local");
    };
    running.current = work();
    try {
      await running.current;
    } finally {
      running.current = null;
    }
  };

  useEffect(() => {
    let disposed = false;
    const loadAccount = async (id: string | null) => {
      const version = ++generation.current;
      if (id === active.current && initialized.current) return;
      initialized.current = false;
      setProgressPersistence(null);
      setReady(false);
      const previous = active.current;
      active.current = id;
      setUserId(id);
      pending.current = null;
      reload.current = () => loadAccount(id);
      if (!id) {
        if (previous || localStorage.getItem("eloquence:active-account"))
          replaceAppState(emptyAppState());
        localStorage.removeItem("eloquence:active-account");
        initialized.current = true;
        setStatus("local");
        setReady(true);
        return;
      }
      if (!localStorage.getItem("eloquence:guest-owner")) {
        localStorage.setItem("eloquence:legacy-backup", JSON.stringify(getCurrentState()));
        localStorage.setItem("eloquence:guest-owner", id);
      }
      try {
        const { data, error } = await supabase
          .from("learner_records")
          .select("state, updated_at")
          .eq("user_id", id)
          .maybeSingle();
        if (disposed || version !== generation.current) return;
        if (error) throw error;
        let cached: { state: AppState; updatedAt: number } | null = null;
        try {
          cached = JSON.parse(
            localStorage.getItem(`eloquence:account:${id}`) ?? "null",
          ) as typeof cached;
        } catch {
          /* damaged cache */
        }
        const remote = data?.state ? (data.state as unknown as AppState) : null;
        let chosen = chooseProgress(remote, cached, data ? Date.parse(data.updated_at) : 0);
        const owner = localStorage.getItem("eloquence:guest-owner");
        if (!chosen && canImportGuest(owner, id)) {
          chosen = JSON.parse(
            localStorage.getItem("eloquence:legacy-backup") ?? "null",
          ) as AppState | null;
        }
        localStorage.setItem("eloquence:active-account", id);
        replaceAppState(chosen ?? emptyAppState());
        const save = (state: AppState) => {
          if (active.current !== id) return;
          const item = { owner: id, state, updatedAt: Date.now() };
          localStorage.setItem(`eloquence:account:${id}`, JSON.stringify(item));
          pending.current = item;
          void flush().catch(() => {});
        };
        setProgressPersistence(save);
        if (!remote || chosen !== remote) save(getCurrentState());
        else setStatus("saved");
        initialized.current = true;
        setReady(true);
      } catch {
        // Never expose the previous learner's state when an account read fails.
        setStatus("error");
        setReady(false);
      }
    };
    const {
      data: { subscription },
    } = supabase.auth.onAuthStateChange((event, session) => {
      if (!["INITIAL_SESSION", "SIGNED_IN", "SIGNED_OUT", "USER_UPDATED"].includes(event)) return;
      queueMicrotask(() => {
        if (disposed) return;
        if (event === "SIGNED_IN" || event === "SIGNED_OUT" || event === "USER_UPDATED") {
          void router.invalidate();
          if (event !== "SIGNED_OUT") void router.options.context?.queryClient.invalidateQueries();
        }
        void loadAccount(session?.user.id ?? null);
      });
    });
    return () => {
      disposed = true;
      subscription.unsubscribe();
      setProgressPersistence(null);
    };
  }, []);

  return (
    <CloudContext
      value={{
        userId,
        ready,
        status,
        retry: async () => {
          if (!initialized.current) await reload.current();
          else await flush();
        },
        flush,
      }}
    >
      {ready ? (
        children
      ) : (
        <div className="min-h-screen bg-background" role="status">
          <p className="mx-auto max-w-6xl px-5 py-10 text-muted-foreground">
            {status === "error"
              ? "Your account progress could not be loaded. Your saved records are unchanged."
              : "Loading your learning progress…"}
          </p>
          {status === "error" && (
            <Button className="ml-5" variant="outline" onClick={() => void reload.current()}>
              Retry loading progress
            </Button>
          )}
        </div>
      )}
    </CloudContext>
  );
}
