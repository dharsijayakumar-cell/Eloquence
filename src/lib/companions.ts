import fox from "@/assets/companions/fox.png";
import owl from "@/assets/companions/owl.png";
import panda from "@/assets/companions/panda.png";
import cat from "@/assets/companions/cat.png";
import rabbit from "@/assets/companions/rabbit.png";
import penguin from "@/assets/companions/penguin.png";
import lion from "@/assets/companions/lion.png";
import butterfly from "@/assets/companions/butterfly.png";

export type CompanionId =
  | "fox" | "owl" | "panda" | "cat" | "rabbit" | "penguin" | "lion" | "butterfly";

export interface Companion {
  id: CompanionId;
  name: string;
  trait: string;
  image: string;
}

export const COMPANIONS: Companion[] = [
  { id: "owl", name: "Owl", trait: "Wise and patient", image: owl },
  { id: "fox", name: "Fox", trait: "Clever and curious", image: fox },
  { id: "panda", name: "Panda", trait: "Calm and steady", image: panda },
  { id: "cat", name: "Cat", trait: "Elegant and sharp", image: cat },
  { id: "rabbit", name: "Rabbit", trait: "Quick and bright", image: rabbit },
  { id: "penguin", name: "Penguin", trait: "Loyal and cheerful", image: penguin },
  { id: "lion", name: "Lion", trait: "Brave and bold", image: lion },
  { id: "butterfly", name: "Butterfly", trait: "Graceful and free", image: butterfly },
];

/** The ELOQUENCE mascot. */
export const MASCOT = { name: "Quill the Owl", image: owl };

export function getCompanion(id: CompanionId | null | undefined): Companion {
  const companion = COMPANIONS.find((c) => c.id === id) ?? COMPANIONS[0];
  if (!companion) throw new Error("ELOQUENCE needs a mascot companion.");
  return companion;
}
