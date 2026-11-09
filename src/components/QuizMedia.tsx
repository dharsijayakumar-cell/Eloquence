import { Mic, Square, Volume2 } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { Button } from "@/components/ui-kit";

/** Reads the hidden listening script aloud with the browser's free speech voice. */
export function ListeningPlayer({ script, onPlayed }: { script: string; onPlayed: () => void }) {
  const [playing, setPlaying] = useState(false);
  const supported = typeof window !== "undefined" && "speechSynthesis" in window;

  useEffect(() => () => { if (supported) window.speechSynthesis.cancel(); }, [supported]);

  const play = () => {
    if (!supported) { onPlayed(); return; }
    window.speechSynthesis.cancel();
    const u = new SpeechSynthesisUtterance(script);
    u.lang = "en-GB";
    u.rate = 0.92;
    u.onend = () => { setPlaying(false); onPlayed(); };
    u.onerror = () => { setPlaying(false); onPlayed(); };
    setPlaying(true);
    window.speechSynthesis.speak(u);
  };

  return (
    <div className="mt-5 flex flex-wrap items-center gap-3 rounded-2xl bg-muted p-4">
      <Button onClick={play} disabled={playing}>
        <Volume2 className="h-4 w-4" /> {playing ? "Playing…" : "Play audio"}
      </Button>
      <p className="text-sm text-muted-foreground">
        {supported ? "Listen first — the answer options appear after the audio." : "Audio isn't supported in this browser; tap to show the options."}
      </p>
    </div>
  );
}

/** Records a spoken response for self-review. Never scored automatically. */
export function SpeakingRecorder({ submitted, onSubmit }: { submitted: boolean; onSubmit: () => void }) {
  const [recording, setRecording] = useState(false);
  const [url, setUrl] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);
  const rec = useRef<MediaRecorder | null>(null);

  useEffect(() => () => { rec.current?.stream.getTracks().forEach((t) => t.stop()); }, []);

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
  const stop = () => { rec.current?.stop(); setRecording(false); };

  return (
    <div className="mt-5 space-y-3 rounded-2xl bg-muted p-4">
      <div className="flex flex-wrap gap-3">
        {!recording ? (
          <Button variant="outline" onClick={start} disabled={submitted}><Mic className="h-4 w-4" /> {url ? "Record again" : "Start recording"}</Button>
        ) : (
          <Button variant="outline" onClick={stop}><Square className="h-4 w-4" /> Stop</Button>
        )}
        <Button onClick={onSubmit} disabled={submitted || recording}>Submit response</Button>
      </div>
      {url && <audio controls src={url} className="w-full" />}
      {error && <p className="text-sm text-muted-foreground">{error}</p>}
    </div>
  );
}
