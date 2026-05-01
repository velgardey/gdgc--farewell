import { useCallback, useEffect, useRef, useState, type ReactElement } from "react";
import { DigitalRain } from "./matrix/DigitalRain";
import { MemeOverlay } from "./matrix/MemeOverlay";
import { beep } from "./matrix/beep";

import { SlideWaiting } from "./slides/SlideWaiting";
import { SlideGettingStarted } from "./slides/SlideGettingStarted";
import { SlideCake } from "./slides/SlideCake";
import { SlideWishes } from "./slides/SlideWishes";
import { SlideWish_k } from "./slides/SlideWish_k";
import { SlideMusic } from "./slides/SlideMusic";
import { SlideWho } from "./slides/SlideWho";
import { SlideMeme_k } from "./slides/SlideMeme_k";
import { SlideDance } from "./slides/SlideDance";
import { SlideGameScribble } from "./slides/SlideGameScribble";
import { SlideBonus } from "./slides/SlideBonus";
import { SlideEndingVideo } from "./slides/SlideEndingVideo";
import { SlideMore } from "./slides/SlideMore";
import { SlideGift } from "./slides/SlideGift";
import { SlideGames } from "./slides/SlideGames";
import { SlideEnding } from "./slides/SlideEnding";
import { SlideDamsharaj } from "./slides/SlideDamsharaj";
import { SlideDrink } from "./slides/SlideDrink";
import { SlideGameTorS } from "./slides/SlideGameTorS";
import { SlideTorSRules } from "./slides/SlideTorSRules";
import { SlideConfess } from "./slides/SlideConfess";

// Images here
import who1 from "@/assets/child1.jpeg"
import who2 from "@/assets/child2.jpeg"
import who3 from "@/assets/child3.jpeg"
import who4 from "@/assets/child4.jpeg"
import who5 from "@/assets/child5.jpeg"


// videos here
import video1 from "@/assets/senior_vdo.mp4"
import video2 from "@/assets/senior3.mp4"
import video3 from "@/assets/senior5.mp4"

type Slide = {
  id: string;
  title: string;
  render: () => ReactElement;
};

const SLIDES: Slide[] = [
  // ~ Waiting Page
  { id: "waiting", title: "awaiting connection...", render: () => <SlideWaiting /> },
  // ~ First Introductory Slide
  { id: "getting-started", title: "the matrix has you...", render: () => <SlideGettingStarted /> },
  // ~ Cake cutting ceremony
  { id: "cake", title: "slicing the cake", render: () => <SlideCake /> },
  // ~ Wishes from Seniors
  { id: "wishes", title: "WISHES FROM OUR SENIORS", render: () => <SlideWishes /> },
  { id: "wishe_k1", title: "WISHES FROM OUR SENIORS", render: () => <SlideWish_k src={video1} lab="Congrats Neo, You're finally free"/> },
  { id: "wishe_k2", title: "WISHES FROM OUR SENIORS", render: () => <SlideWish_k src={video2} lab="Congrats Neo, You're finally free"/> },
  { id: "wishe_k3", title: "WISHES FROM OUR SENIORS", render: () => <SlideWish_k src={video3} lab="Congrats Neo, You're finally free"/> },

  // ~ Scribble Game
  { id: "game1", title: "The answer is out there", render: () => <SlideGameScribble /> },

  // ~ Guess Who
  { id: "guess who1", title: "I got my eyes on you", render: () => <SlideWho src = {who1} name="He's our Target" tar="Guess who?" tar2="From the Childhood Photo" lab="01/18"/> },
  { id: "guess who2", title: "I got my eyes on you", render: () => <SlideWho src = {who2} name="Little guy" tar="Guess Who?" tar2="From the Childhood Photo" lab="01/18"/> },
  { id: "guess who3", title: "I got my eyes on you", render: () => <SlideWho src = {who3} name="Innocence" tar="Guess Who?" tar2="From the Childhood Photo" lab="01/18"/> },
  { id: "guess who4", title: "I got my eyes on you", render: () => <SlideWho src = {who4} name="Mystery Kid" tar="Guess Who?" tar2="From the Childhood Photo" lab="01/18"/> },
  { id: "guess who5", title: "I got my eyes on you", render: () => <SlideWho src = {who5} name="The Suspect" tar="Guess Who?" tar2="From the Childhood Photo" lab="01/18"/> },

  // ~ Gift Ceremony (with confessions and memes interspersed)
  { id: "gifts", title: "one final transaction", render: () => <SlideGift /> },
  { id: "confess", title: "I'm finally ready", render: () => <SlideConfess /> },

  // ~ Who is most likely to
  { id: "who_1", title: "He's beginning to believe", render: () => <SlideGames question="[1] laugh at their own jokes while everyone else finds it lame?" /> },
  { id: "who_2", title: "He's beginning to believe", render: () => <SlideGames question="[2] stay friend-zoned forever?" /> },
  { id: "who_3", title: "He's beginning to believe", render: () => <SlideGames question="[3] act busy but do nothing?" /> },
  { id: "who_4", title: "He's beginning to believe", render: () => <SlideGames question="[4] disappear when the bill arrives?" /> },
  { id: "who_5", title: "He's beginning to believe", render: () => <SlideGames question="[5] flirt with a senior/junior?" /> },
  { id: "who_6", title: "He's beginning to believe", render: () => <SlideGames question="[6] act like a team leader but do the least work?" /> },
  { id: "who_7", title: "He's beginning to believe", render: () => <SlideGames question="[7] promise &quot;this is my last drink&quot; but take three more?" /> },
  { id: "who_8", title: "He's beginning to believe", render: () => <SlideGames question="[8] roast everybody but cant take a single comeback?" /> },
  { id: "who_9", title: "He's beginning to believe", render: () => <SlideGames question="[9] fumble a baddie?" /> },
  { id: "who_10", title: "He's beginning to believe", render: () => <SlideGames question="[10] still be in the closet?" /> },
  { id: "who_11", title: "He's beginning to believe", render: () => <SlideGames question="[11] stalk someone's social handles?" /> },

  // ~ Truth or Shot Game
  { id: "game2", title: "You're empty, you're already dead", render: () => <SlideGameTorS /> },
  { id: "game2 - rules", title: "You're empty, you're already dead", render: () => <SlideTorSRules /> },

  // ~ Ending Video
  { id: "ending-video", title: "ending video", render: () => <SlideEndingVideo /> },
  // ~ End
  { id: "ending", title: "ending", render: () => <SlideEnding /> },
];

const TRANSITION_MS = 380;

export function MatrixPresentation() {
  const [index, setIndex] = useState(0);
  const [phase, setPhase] = useState<"in" | "out">("in");
  const [memeStats, setMemeStats] = useState({ shown: 0, total: 0 });
  const lockRef = useRef(false);
  const memeActiveRef = useRef(false);

  const go = useCallback(
    (delta: number) => {
      if (lockRef.current || memeActiveRef.current) return;
      const next = (index + delta + SLIDES.length) % SLIDES.length;
      if (next === index) return;
      lockRef.current = true;
      beep(delta > 0 ? 880 : 660, 80);
      setPhase("out");
      window.setTimeout(() => {
        setIndex(next);
        setPhase("in");
        beep(1320, 40, 0.025);
        window.setTimeout(() => {
          lockRef.current = false;
        }, TRANSITION_MS);
      }, TRANSITION_MS);
    },
    [index]
  );

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "ArrowRight" || e.key === " " || e.key === "PageDown") {
        e.preventDefault();
        go(1);
      } else if (e.key === "ArrowLeft" || e.key === "PageUp") {
        e.preventDefault();
        go(-1);
      } else if (e.key === "Home") {
        setIndex(0);
      } else if (e.key === "End") {
        setIndex(SLIDES.length - 1);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [go]);

  const current = SLIDES[index];
  const isConstruct = current.id === "ending";

  return (
    <div
      className="fixed inset-0 overflow-hidden"
      style={{ background: isConstruct ? "#FFFFFF" : "#000000" }}
    >
      {!isConstruct && <DigitalRain />}

      {/* Meme overlay — press M to summon, any key to dismiss */}
      <MemeOverlay
        enabled={!isConstruct}
        onMemeActive={(active) => { memeActiveRef.current = active; }}
        onMemeStats={(shown, total) => {
          setMemeStats(prev =>
            prev.shown === shown && prev.total === total ? prev : { shown, total }
          );
        }}
      />

      {/* Slide stage */}
      <div
        className="absolute inset-0 z-10"
        key={current.id + phase}
      >
        <div
          className={`h-full w-full ${phase === "out" ? "glitch-out" : "glitch-in"}`}
        >
          {current.render()}
        </div>
      </div>

      {/* HUD overlay (hidden on construct) */}
      {!isConstruct && (
        <>
          {/* Top bar */}
          <div className="pointer-events-none absolute top-0 left-0 right-0 z-30 flex items-center justify-between px-6 py-4 text-[14px] tracking-[0.35em] text-matrix-dim matrix-glow-text">
            <div>o_o THE_MATRIX</div>
            <div className="text-matrix-bright matrix-glow-text-strong">
              {current.title.toUpperCase()}
            </div>
            <div>
              GDGC FAREWELL
            </div>
          </div>
          {/* Bottom bar — meme counter + hint */}
          <div className="pointer-events-none absolute bottom-0 left-0 right-0 z-30 flex items-center justify-between px-6 py-3 text-[11px] tracking-[0.3em] text-matrix-dim matrix-glow-text">
            <div className="meme-hud-hint">
              [M] MEME
            </div>
            <div>
              {memeStats.total > 0 && (
                <span>
                  MEMES: {memeStats.shown}/{memeStats.total}
                  {memeStats.shown >= memeStats.total && " ✓ ALL DEPLOYED"}
                </span>
              )}
            </div>
            <div>
              SLIDE {index + 1}/{SLIDES.length}
            </div>
          </div>
        </>
      )}      
    </div>
  );
}
