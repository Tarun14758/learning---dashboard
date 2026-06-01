import { BentoCard } from "./BentoCard";

const days = Array.from({ length: 35 }, (_, index) => index);

export function ActivityTile() {
  return (
    <BentoCard className="min-h-[260px]">
      <section>
        <p className="text-sm text-violet-300">Weekly Activity</p>
        <h2 className="mt-2 text-2xl font-semibold text-white">
          Learning consistency
        </h2>

        <div className="mt-8 grid grid-cols-7 gap-2">
          {days.map((day) => (
            <div
              key={day}
              className="aspect-square rounded-md bg-cyan-300/10"
              style={{
                opacity: 0.25 + ((day % 5) + 1) * 0.12,
              }}
            />
          ))}
        </div>

        <p className="mt-6 text-sm text-zinc-400">
          You studied on 23 of the last 35 days.
        </p>
      </section>
    </BentoCard>
  );
}