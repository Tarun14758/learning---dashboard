import { Flame } from "lucide-react";
import { BentoCard } from "./BentoCard";

export function HeroTile() {
  return (
    <BentoCard className="lg:col-span-2 min-h-[280px]">
      <div className="flex h-full flex-col justify-between">
        <div>
          <p className="text-sm text-cyan-300">
            Student Dashboard
          </p>

          <h1 className="mt-4 text-5xl font-bold tracking-tight text-white">
            Welcome back, Tarun
          </h1>

          <p className="mt-4 max-w-xl text-zinc-400">
            Continue your learning journey with active courses,
            progress tracking and real-time activity insights.
          </p>
        </div>

        <div className="mt-8 inline-flex w-fit items-center gap-3 rounded-full border border-orange-500/20 bg-orange-500/10 px-4 py-2">
          <Flame className="h-5 w-5 text-orange-300" />

          <span className="text-sm text-orange-200">
            12 day learning streak
          </span>
        </div>
      </div>
    </BentoCard>
  );
}