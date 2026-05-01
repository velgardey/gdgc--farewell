import { MediaFrame } from "../matrix/MediaFrame";
import { Typewriter } from "../matrix/Typewriter";
import game from "@/assets/game.png";

interface SlideGamesProps {
  question: string;
}

export function SlideGames({ question }: SlideGamesProps) {
  return (
    <div className="grid grid-cols-1 md:grid-cols-12 gap-8 h-full w-full items-center px-12 md:px-48">
      
      {/* LEFT */}
      <div className="md:col-span-6 pr-4">
        <div className="text-matrix-dim text-xs tracking-[0.4em] matrix-glow-text mb-3">
          {"// PERFORMANCE_STRESS_TEST"}
        </div>
        
        <h1 className="text-5xl md:text-7xl font-light leading-none matrix-glow-text-strong mb-8 uppercase">
          Who is most<br />likely to 
        </h1>
        
        <div className="text-2xl md:text-4xl font-light matrix-glow-text">
                  <Typewriter
                    lines={[question]}
                    showPrompt={false}
                    speed={32}
                    revealOnClick={false}
                  />
                </div>
        
        <div className="mt-10 flex items-center gap-4">
          <div className="h-2 w-2 bg-matrix animate-ping rounded-full" />
          <p className="text-xs tracking-[0.3em] text-matrix-dim matrix-glow-text uppercase">
            Awaiting player input...
          </p>
        </div>
      </div>

      {/* RIGHT */}
      <div className="md:col-span-6 flex items-center justify-center h-full">
        <MediaFrame 
          aspect="1/1" 
          label="GUESS ME" 
          className="w-full max-w-xl"
        >
          <img
            src={game}
            className="width-full height-full object-cover opacity-90 contrast-125 brightness-90"
          />
        </MediaFrame>
      </div>
    </div>
  );
}