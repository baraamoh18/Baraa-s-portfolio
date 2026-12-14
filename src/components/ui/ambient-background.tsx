import { cn } from "@/lib/utils";

export interface AmbientBackgroundProps {
  className?: string;
  showGrain?: boolean;
}

/**
 * Shared decorative backdrop: a fine film-grain texture with a faint warm
 * light from the top, instead of a grid. Purely presentational, so it is
 * always aria-hidden.
 */
export const AmbientBackground = ({ className, showGrain = true }: AmbientBackgroundProps) => {
  return (
    <div
      aria-hidden
      className={cn("pointer-events-none absolute inset-0 -z-10 overflow-hidden", className)}
    >
      {showGrain && <div className="absolute inset-0 bg-grain mask-fade-bottom opacity-[0.07]" />}
      <div className="absolute left-1/2 top-0 h-[36rem] w-[36rem] -translate-x-1/2 -translate-y-1/3 rounded-full bg-sand/[0.07] blur-[120px]" />
      <div className="absolute bottom-0 right-0 h-[24rem] w-[24rem] translate-x-1/3 translate-y-1/3 rounded-full bg-white/[0.04] blur-[100px]" />
    </div>
  );
};
