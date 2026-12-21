import { Link } from "react-router-dom";
import type { Course } from "@/types/dashboard";

export function CourseCard({ title, topic, progress, code }: Course) {
  return (
    <article className="flex flex-col overflow-hidden rounded-lg border bg-card">
      <div aria-hidden className="grid h-24 place-items-center bg-accent font-mono text-3xl text-primary">{code}</div>
      <div className="flex flex-1 flex-col p-4">
        <h3 className="font-semibold">{title}</h3>
        <p className="mt-1 text-sm text-muted-foreground">{topic}</p>
        <div className="mt-auto flex items-center gap-3 pt-4">
          <progress value={progress} max={100} aria-label={`${title} progress`} className="h-1.5 flex-1 appearance-none overflow-hidden rounded-full [&::-moz-progress-bar]:bg-primary [&::-webkit-progress-bar]:bg-muted [&::-webkit-progress-value]:bg-primary" />
          <span className="text-sm tabular-nums">{progress}%</span>
        </div>
        {/* Course workspace arrives in milestone 4 */}
        <Link to="/learning" className="mt-4 rounded-lg border py-2 text-center text-sm font-medium hover:bg-muted">Continue Learning</Link>
      </div>
    </article>
  );
}
