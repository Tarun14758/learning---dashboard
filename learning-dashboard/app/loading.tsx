import { SkeletonCard } from "@/components/dashboard/SkeletonCard";

export default function Loading() {
  return (
    <main className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
      <SkeletonCard />
      <SkeletonCard />
      <SkeletonCard />
      <SkeletonCard />
    </main>
  );
}