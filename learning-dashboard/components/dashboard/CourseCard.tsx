"use client";

import { motion } from "framer-motion";
import { Course } from "@/lib/types";
import { iconMap } from "@/lib/icons";
import { BentoCard } from "./BentoCard";

interface Props {
  course: Course;
}

export function CourseCard({ course }: Props) {
  const Icon = iconMap[course.icon_name];

  return (
    <BentoCard>
      <div className="absolute inset-0 bg-gradient-to-br from-cyan-500/5 via-transparent to-violet-500/5" />

      <div className="relative z-10">
        <div className="flex items-center justify-between">
          <div className="rounded-xl border border-cyan-500/20 bg-cyan-500/10 p-3">
            {Icon && (
              <Icon className="h-6 w-6 text-cyan-300" />
            )}
          </div>

          <span className="text-sm font-medium text-zinc-400">
            {course.progress}%
          </span>
        </div>

        <h3 className="mt-6 text-lg font-semibold text-white">
          {course.title}
        </h3>

        <div className="mt-6 h-2 overflow-hidden rounded-full bg-zinc-800">
          <motion.div
            initial={{ width: 0 }}
            animate={{
              width: `${course.progress}%`,
            }}
            transition={{
              duration: 1.2,
              ease: "easeOut",
            }}
            className="h-full rounded-full bg-gradient-to-r from-cyan-400 to-violet-500"
          />
        </div>
      </div>
    </BentoCard>
  );
}