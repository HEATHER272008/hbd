import { createFileRoute } from "@tanstack/react-router";
import { AnimatePresence } from "framer-motion";
import { useEffect, useState } from "react";
import { SceneShell } from "@/components/SceneShell";
import { SceneNav } from "@/components/SceneNav";
import { FloatingMessages } from "@/components/FloatingMessages";
import { EntryScene } from "@/components/scenes/EntryScene";
import { SecretUnlockScene } from "@/components/scenes/SecretUnlockScene";
import { EnvelopeRevealScene } from "@/components/scenes/EnvelopeRevealScene";
import { LetterScene } from "@/components/scenes/LetterScene";
import { CakeScene } from "@/components/scenes/CakeScene";
import { AboutYouScene } from "@/components/scenes/AboutYouScene";
import { FriendsScene } from "@/components/scenes/FriendsScene";
import { ExtendedGalleryScene } from "@/components/scenes/ExtendedGalleryScene";
import { MemoryHighlightScene } from "@/components/scenes/MemoryHighlightScene";
import { WishJarScene } from "@/components/scenes/WishJarScene";
import { VoiceMessageScene } from "@/components/scenes/VoiceMessageScene";
import { FavoriteSongsScene } from "@/components/scenes/FavoriteSongsScene";
import { FinalSurpriseScene } from "@/components/scenes/FinalSurpriseScene";
import { OutroScene } from "@/components/scenes/OutroScene";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "A Letter for Angela · Happy 18th 💌" },
      {
        name: "description",
        content:
          "An interactive birthday letter for Angela — a dark, intimate experience made just for you.",
      },
      { property: "og:title", content: "A Letter for Angela · Happy 18th" },
      { property: "og:description", content: "Tap to open the envelope. Made just for you." },
    ],
  }),
  component: Index,
});

type SceneDef = {
  key: string;
  render: (next: () => void) => React.ReactNode;
  /** If true, the user cannot advance until the scene calls onNext itself. */
  gated?: boolean;
};

function Index() {
  const [index, setIndex] = useState(0);
  const [unlocked, setUnlocked] = useState(false);

  const scenes: SceneDef[] = [
    { key: "entry", render: (next) => <EntryScene onNext={next} /> },
    {
      key: "secret",
      gated: true,
      render: (next) => (
        <SecretUnlockScene
          onNext={() => {
            setUnlocked(true);
            next();
          }}
        />
      ),
    },
    { key: "envelope", render: (next) => <EnvelopeRevealScene onNext={next} /> },
    { key: "letter", render: () => <LetterScene /> },
    { key: "cake", render: () => <CakeScene /> },
    { key: "about", render: () => <AboutYouScene /> },
    { key: "friends", render: () => <FriendsScene /> },
    { key: "gallery", render: () => <ExtendedGalleryScene /> },
    { key: "memories", render: () => <MemoryHighlightScene /> },
    { key: "songs", render: () => <FavoriteSongsScene /> },
    { key: "wishes", render: () => <WishJarScene /> },
    { key: "voice", render: () => <VoiceMessageScene /> },
    { key: "final", render: () => <FinalSurpriseScene /> },
    { key: "outro", render: () => <OutroScene /> },
  ];

  const total = scenes.length;
  const current = scenes[index];

  // The secret scene is gated — the Continue button must be hidden until unlocked.
  const isGated = !!current.gated && !(current.key === "secret" && unlocked);

  const goNext = () => setIndex((i) => Math.min(total - 1, i + 1));
  const goPrev = () => setIndex((i) => Math.max(0, i - 1));

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  }, [index]);

  return (
    <main className="relative">
      <AnimatePresence mode="wait">
        <SceneShell key={current.key} theme="dark">
          {current.render(goNext)}
        </SceneShell>
      </AnimatePresence>

      {index > 1 && <FloatingMessages />}

      {index > 0 && (
        <SceneNav
          theme="dark"
          onPrev={goPrev}
          onNext={goNext}
          showPrev={index > 0}
          showNext={index < total - 1 && !isGated}
          current={index + 1}
          total={total}
        />
      )}
    </main>
  );
}
