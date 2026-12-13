import { Mic, Pause, Play, RotateCcw, Square, Volume2 } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { Button, ProgressBar } from "@/components/ui-kit";

/** Free browser speech with play, pause, replay and progress; the script stays hidden until submission. */
export function ListeningPlayer({ script, onPlayed }: { script: string; onPlayed: () => void }) {
  const [status, setStatus] = useState<"idle" | "playing" | "paused" | "ended">("idle");
  const [progress, setProgress] = useState(0);
  const supported = typeof window !== "undefined" && "speechSynthesis" in window;
  const timer = useRef<ReturnType<typeof setInterval> | null>(null);
  const progressRef = useRef(0);
  const playedRef = useRef(onPlayed);
  playedRef.current = onPlayed;

  const clearTimer = () => {
    if (timer.current) clearInterval(timer.current);
    timer.current = null;
  };
  const updateProgress = (value: number) => {
    progressRef.current = value;
    setProgress(value);
  };
  const complete = () => {
    clearTimer();
    updateProgress(1);
    setStatus("ended");
    playedRef.current();
  };
  const startTimer = () => {
    clearTimer();
    const duration = Math.max(6000, script.length * 65);
    const started = Date.now() - progressRef.current * duration;
    timer.current = setInterval(() => {
      const value = Math.min(1, (Date.now() - started) / duration);
      if (value >= 1) complete();
      else updateProgress(value);
    }, 200);
  };

  useEffect(
    () => () => {
      clearTimer();
      if (supported) window.speechSynthesis.cancel();
    },
    [supported],
  );

  const play = () => {
    if (!supported) {
      complete();
      return;
    }
    clearTimer();
    window.speechSynthesis.cancel();
    const utterance = new SpeechSynthesisUtterance(script);
    utterance.lang = "en-GB";
    utterance.rate = 0.92;
    utterance.onboundary = (event) =>
      updateProgress(Math.min(0.99, event.charIndex / script.length));
    utterance.onend = complete;
    utterance.onerror = complete;
    updateProgress(0);
    setStatus("playing");
    window.speechSynthesis.speak(utterance);
    startTimer();
  };
  const toggle = () => {
    if (status === "playing") {
      window.speechSynthesis.pause();
      clearTimer();
      setStatus("paused");
    } else if (status === "paused") {
      window.speechSynthesis.resume();
      setStatus("playing");
      startTimer();
    } else play();
  };

  return (
    <div className="mt-5 rounded-2xl bg-muted p-4">
      <div className="flex flex-wrap items-center gap-3">
        <Button onClick={toggle} variant={status === "ended" ? "outline" : "primary"}>
          {status === "playing" ? (
            <Pause className="h-4 w-4" />
          ) : status === "idle" ? (
            <Volume2 className="h-4 w-4" />
          ) : (
            <Play className="h-4 w-4" />
          )}
          {supported
            ? status === "playing"
              ? "Pause audio"
              : status === "paused"
                ? "Resume audio"
                : status === "ended"
                  ? "Play again"
                  : "Play audio"
            : "Show answer options"}
        </Button>
        {status !== "idle" && supported && (
          <Button variant="outline" onClick={play}>
            <RotateCcw className="h-4 w-4" />
            Replay
          </Button>
        )}
      </div>
      <ProgressBar value={progress * 100} className="mt-4" aria-label="Listening audio progress" />
      <p className="mt-3 text-sm text-muted-foreground">
        {supported
          ? status === "ended"
            ? "Audio complete — choose your answer."
            : "Listen first — the answer options appear after the audio."
          : "Audio isn't supported in this browser; use the button above to continue."}
      </p>
    </div>
  );
}

/** Records a spoken response for self-review. Never scored automatically. */
export function SpeakingRecorder({
  submitted,
  onSubmit,
}: {
  submitted: boolean;
  onSubmit: () => void;
}) {
  const [recording, setRecording] = useState(false);
  const [url, setUrl] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);
  const rec = useRef<MediaRecorder | null>(null);

  useEffect(
    () => () => {
      rec.current?.stream.getTracks().forEach((t) => t.stop());
    },
    [],
  );

  const start = async () => {
    setError(null);
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      const r = new MediaRecorder(stream);
      const chunks: Blob[] = [];
      r.ondataavailable = (e) => chunks.push(e.data);
      r.onstop = () => {
        setUrl(URL.createObjectURL(new Blob(chunks, { type: r.mimeType })));
        stream.getTracks().forEach((t) => t.stop());
      };
      rec.current = r;
      r.start();
      setRecording(true);
    } catch {
      setError("Microphone unavailable. You can speak your answer aloud and submit it.");
    }
  };
  const stop = () => {
    rec.current?.stop();
    setRecording(false);
  };

  return (
    <div className="mt-5 space-y-3 rounded-2xl bg-muted p-4">
      <div className="flex flex-wrap gap-3">
        {!recording ? (
          <Button variant="outline" onClick={start} disabled={submitted}>
            <Mic className="h-4 w-4" /> {url ? "Record again" : "Start recording"}
          </Button>
        ) : (
          <Button variant="outline" onClick={stop}>
            <Square className="h-4 w-4" /> Stop
          </Button>
        )}
        <Button onClick={onSubmit} disabled={submitted || recording}>
          Submit response
        </Button>
      </div>
      {url && <audio controls src={url} className="w-full" />}
      {error && <p className="text-sm text-muted-foreground">{error}</p>}
    </div>
  );
}
