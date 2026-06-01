import { createSupabaseServerClient } from "@/lib/supabase/server";
import { Course } from "@/lib/types";

import { Sidebar } from "@/components/dashboard/Sidebar";
import { HeroTile } from "@/components/dashboard/HeroTile";
import { ActivityTile } from "@/components/dashboard/ActivityTile";
import { CourseCard } from "@/components/dashboard/CourseCard";
import { AnimatedGrid } from "@/components/dashboard/AnimatedGrid";

export default async function Home() {
  const supabase = createSupabaseServerClient();

  const { data: courses, error } = await supabase
    .from("courses")
    .select("*")
    .order("created_at");

  if (error) {
    throw new Error(error.message);
  }

  return (
    <div className="relative min-h-screen overflow-hidden bg-black text-white">
      <div className="pointer-events-none fixed inset-0 bg-[radial-gradient(circle_at_top_left,rgba(34,211,238,0.18),transparent_35%),radial-gradient(circle_at_bottom_right,rgba(139,92,246,0.18),transparent_35%)]" />

      <div className="relative z-10 grid min-h-screen lg:grid-cols-[260px_1fr]">
        <Sidebar />

        <main className="p-6 pb-28 md:p-10 lg:pb-10">
          <AnimatedGrid>
            <HeroTile />

            {courses?.map((course: Course) => (
              <CourseCard
                key={course.id}
                course={course}
              />
            ))}

            <ActivityTile />
          </AnimatedGrid>
        </main>
      </div>
    </div>
  );
}