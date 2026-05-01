import { MediaFrame } from "../matrix/MediaFrame";
import { Typewriter } from "../matrix/Typewriter";
import TorS from "@/assets/TorS.png";

export function SlideTorSRules() {
  return (
    <div className="grid grid-cols-1 md:grid-cols-12 gap-12 md:gap-24 h-full w-full items-center px-12 md:px-24">
      <div className="md:col-span-4 space-y-6">
        <div className="text-matrix-dim text-xs tracking-[0.4em] matrix-glow-text">
          // Now dodge this
        </div>
        <h1 className="text-6xl md:text-8xl font-light leading-none matrix-glow-text-strong">
          <Typewriter
              lines={["RULES"]}
              speed={45}
              showPrompt={false}
            />
        </h1>
        <ul className="space-y-4 text-xl md:text-2xl font-light matrix-glow-text">
          <li className="flex items-center gap-3">
            <span className="text-matrix-dim text-sm">[01]</span> 
            <span>You either tell the truth or take a shot</span>
          </li>
          <li className="flex items-center gap-3">
            <span className="text-matrix-dim text-sm">[02]</span> 
            <span>You have 3 lives, 3 shots</span>
          </li>
          <li className="flex items-center gap-3">
            <span className="text-matrix-dim text-sm">[03]</span> 
            <span>If you are found lying, then you shall be punished</span>
          </li>
        </ul>

        <p className="text-matrix-dim text-xs tracking-widest matrix-glow-text">
          {"What are you telling to tell me"}
        </p>
      </div>
      <div className="md:col-span-8 max-w-2xl">
        <MediaFrame label="DRAW THE DOOR">
          <img src={TorS} alt="scribble" className="w-full h-full object-cover" />
        </MediaFrame>
      </div>
    </div>
  );
}
