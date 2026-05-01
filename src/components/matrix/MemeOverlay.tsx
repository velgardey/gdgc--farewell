import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { beep } from "./beep";

// ─── Auto-discover all memes via Vite glob import ───
// This eagerly imports every file in src/assets/memes/ so new files are
// automatically picked up without touching code.
const memeModules = import.meta.glob<{ default: string }>(
  "/src/assets/memes/*.{png,jpg,jpeg,gif,webp,mp4,webm,mov}",
  { eager: true }
);

type MemeItem = {
  src: string;
  type: "image" | "video";
};

const VIDEO_EXTENSIONS = [".mp4", ".webm", ".mov"];

/** Build the pool from glob results */
function buildMemePool(): MemeItem[] {
  return Object.entries(memeModules).map(([path, mod]) => {
    const isVideo = VIDEO_EXTENSIONS.some((ext) =>
      path.toLowerCase().endsWith(ext)
    );
    return { src: mod.default, type: isVideo ? "video" : "image" };
  });
}

/** Fisher-Yates shuffle (returns a new array) */
function shuffle<T>(arr: T[]): T[] {
  const a = [...arr];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

const GLITCH_CAPTIONS = [
  "SYSTEM_BREACH_DETECTED",
  "ANOMALY IN SECTOR 7G",
  "DÉJÀ VU — THEY CHANGED SOMETHING",
  "THE MATRIX HAS YOU",
  "FOLLOW THE WHITE RABBIT",
  "WAKE UP, NEO...",
  "SIGNAL HIJACKED",
  "ERR0R: REALITY_NOT_FOUND",
  "INCOMING TRANSMISSION",
  "▓▓▓ BUFFER OVERFLOW ▓▓▓",
  "UNAUTHORIZED ACCESS",
  "MEME.EXE EXECUTED",
  "RESISTANCE IS FUTILE",
  "THEY'RE WATCHING",
  "KERNEL PANIC: TOO MUCH FUN",
  "SENTINELS APPROACHING",
  "GLITCH_IN_THE_MATRIX",
  "RED PILL CONSUMED",
  "MEMORY LEAK DETECTED",
  "IT'S NOT A BUG, IT'S A FEATURE",
  "EMOTIONAL DAMAGE DETECTED",
  "NOSTALGIA OVERFLOW",
  "CORE MEMORY UNLOCKED",
  "FRIENDSHIP.DLL LOADED",
];

type ActiveMeme = {
  item: MemeItem;
  caption: string;
  phase: "entering" | "visible" | "exiting";
  id: number;
  index: number; // which # in the queue (1-based for display)
};

interface MemeOverlayProps {
  enabled?: boolean;
  /** Callback to tell the parent whether a meme is blocking the screen */
  onMemeActive?: (active: boolean) => void;
  /** Expose meme stats to parent for HUD display */
  onMemeStats?: (shown: number, total: number) => void;
}

let memeIdCounter = 0;

export function MemeOverlay({
  enabled = true,
  onMemeActive,
  onMemeStats,
}: MemeOverlayProps) {
  // Build and shuffle the meme queue once on mount
  const memeQueue = useMemo(() => shuffle(buildMemePool()), []);
  const totalMemes = memeQueue.length;

  const [activeMeme, setActiveMeme] = useState<ActiveMeme | null>(null);
  const [shownCount, setShownCount] = useState(0);
  const memeActiveRef = useRef(false);
  const dismissingRef = useRef(false); // debounce guard
  const queueIndexRef = useRef(0); // next meme to show
  const onMemeStatsRef = useRef(onMemeStats);
  onMemeStatsRef.current = onMemeStats;

  // Report stats to parent (use ref to avoid infinite re-render loop)
  useEffect(() => {
    onMemeStatsRef.current?.(shownCount, totalMemes);
  }, [shownCount, totalMemes]);

  const dismissMeme = useCallback(() => {
    if (!memeActiveRef.current || dismissingRef.current) return;
    dismissingRef.current = true;
    beep(150, 80, 0.03);
    setActiveMeme((prev) => (prev ? { ...prev, phase: "exiting" } : null));
    setTimeout(() => {
      setActiveMeme(null);
      memeActiveRef.current = false;
      dismissingRef.current = false;
      onMemeActive?.(false);
    }, 500);
  }, [onMemeActive]);

  const showMemeAtOffset = useCallback((offset: number) => {
    let targetIndex;
    if (memeActiveRef.current) {
      targetIndex = (queueIndexRef.current - 1) + offset;
    } else {
      targetIndex = offset === 1 ? queueIndexRef.current : queueIndexRef.current - 1;
    }

    if (targetIndex < 0 || targetIndex >= totalMemes) {
      beep(200, 200, 0.08);
      return;
    }

    const item = memeQueue[targetIndex];
    queueIndexRef.current = targetIndex + 1;
    const memeNumber = targetIndex + 1; // 1-based

    const caption =
      GLITCH_CAPTIONS[Math.floor(Math.random() * GLITCH_CAPTIONS.length)];
    const id = ++memeIdCounter;

    // Dramatic entrance sound
    beep(200 + Math.random() * 400, 150, 0.07);
    setTimeout(() => beep(800 + Math.random() * 400, 80, 0.04), 100);

    memeActiveRef.current = true;
    onMemeActive?.(true);
    setShownCount(memeNumber);

    setActiveMeme({
      item,
      caption,
      phase: "entering",
      id,
      index: memeNumber,
    });

    // Transition to visible after entrance animation
    setTimeout(() => {
      setActiveMeme((prev) =>
        prev && prev.id === id ? { ...prev, phase: "visible" } : prev
      );
    }, 400);
  }, [memeQueue, totalMemes, onMemeActive]);

  // Key listener:
  //   B key → summon previous meme
  //   M or N key → summon next meme
  //   Any other key → dismiss active meme
  useEffect(() => {
    if (!enabled) return;

    const onKey = (e: KeyboardEvent) => {
      const key = e.key.toLowerCase();

      if (memeActiveRef.current) {
        if (key === "b") {
          e.preventDefault();
          e.stopPropagation();
          showMemeAtOffset(-1);
          return;
        }
        if (key === "m" || key === "n") {
          e.preventDefault();
          e.stopPropagation();
          showMemeAtOffset(1);
          return;
        }

        // Any other key dismisses the current meme
        e.preventDefault();
        e.stopPropagation();
        dismissMeme();
        return;
      }

      // If no meme is active
      if (key === "b") {
        e.preventDefault();
        e.stopPropagation();
        showMemeAtOffset(-1);
        return;
      }
      if (key === "m" || key === "n") {
        e.preventDefault();
        e.stopPropagation();
        showMemeAtOffset(1);
        return;
      }
    };

    // Capture phase so we intercept before slide navigation
    window.addEventListener("keydown", onKey, true);
    return () => window.removeEventListener("keydown", onKey, true);
  }, [enabled, dismissMeme, showMemeAtOffset]);

  if (!enabled || !activeMeme) return null;

  const allShown = queueIndexRef.current >= totalMemes;

  return (
    <div
      className={`meme-fullscreen-overlay ${
        activeMeme.phase === "entering"
          ? "meme-glitch-in"
          : activeMeme.phase === "exiting"
            ? "meme-glitch-out"
            : "meme-visible"
      }`}
    >
      {/* Background darkener */}
      <div className="meme-fullscreen-bg" />

      {/* Top caption bar */}
      <div className="meme-fullscreen-caption-bar">
        <span className="meme-caption-text">
          ⚠ {activeMeme.caption}
        </span>
        <span className="meme-counter">
          MEME {activeMeme.index}/{totalMemes}
          {allShown && " — ALL DEPLOYED ✓"}
        </span>
        <span className="meme-status-blink">● LIVE</span>
      </div>

      {/* Centered meme content */}
      <div className="meme-fullscreen-content">
        {activeMeme.item.type === "image" ? (
          <img
            src={activeMeme.item.src}
            alt="matrix glitch"
            draggable={false}
          />
        ) : (
          <video
            src={activeMeme.item.src}
            autoPlay
            playsInline
            muted={false}
            loop
          />
        )}
        {/* CRT scan overlay */}
        <div className="meme-scanline-overlay" />
      </div>

      {/* Bottom status bar */}
      <div className="meme-fullscreen-status-bar">
        <span>SIGNAL: UNSTABLE</span>
        <span className="meme-caption-hint">
          PRESS ANY KEY TO DISMISS
        </span>
        <span className="meme-caption-close">[ANY KEY]</span>
      </div>
    </div>
  );
}
