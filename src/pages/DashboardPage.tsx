import { useQuery } from "@tanstack/react-query";
import { BookOpen, ClipboardCheck, Sparkles } from "lucide-react";
import { Link } from "react-router-dom";
import { getDashboard } from "@/api/dashboard";
import { CourseCard } from "@/components/dashboard/CourseCard";
import { Section } from "@/components/dashboard/Section";
import { WeeklyActivity } from "@/components/dashboard/WeeklyActivity";

const activityIcons = { lesson: BookOpen, quiz: ClipboardCheck, tutor: Sparkles };

function greeting(hour = new Date().getHours()) {
  return hour < 12 ? "Good morning" : hour < 17 ? "Good afternoon" : "Good evening";
}

export default function DashboardPage() {
  const { data, isPending, isError, refetch } = useQuery({ queryKey: ["dashboard"], queryFn: getDashboard });

  if (isPending) return <p role="status" className="p-8 text-muted-foreground">Loading dashboard…</p>;
  if (isError)
    return (
      <div role="alert" className="p-8">
        Couldn’t load your dashboard. <button type="button" onClick={() => refetch()} className="text-primary underline">Try again</button>
      </div>
    );

  const { userName, stats, courses, recommendations, week, activity } = data;
  const weekMinutes = week.reduce((sum, d) => sum + d.minutes, 0);
  const statItems = [
    ["Courses in progress", courses.length],
    ["Learning hours", stats.learningHours],
    ["Average quiz score", `${stats.quizAverage}%`],
    ["Current streak", `${stats.streakDays} days`],
  ];

  return (
    <div className="mx-auto max-w-6xl space-y-10 px-4 py-8 sm:px-8">
      <header className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <h1 className="text-3xl font-semibold tracking-tight">{greeting()}, {userName}</h1>
          <p className="mt-2 text-muted-foreground">Your personalized learning journey starts here.</p>
          <p className="mt-1 text-xs text-muted-foreground">Showing sample data</p>
        </div>
        <Link to="/tutor" className="inline-flex items-center gap-2 rounded-lg bg-primary px-5 py-3 font-medium text-primary-foreground hover:bg-accent-foreground">
          <Sparkles size={18} /> Ask Learnova AI
        </Link>
      </header>

      <dl className="grid grid-cols-2 gap-y-6 border-y py-5 lg:grid-cols-4">
        {statItems.map(([label, value]) => (
          <div key={label} className="flex flex-col-reverse">
            <dt className="text-sm text-muted-foreground">{label}</dt>
            <dd className="text-2xl font-semibold tabular-nums">{value}</dd>
          </div>
        ))}
      </dl>

      <Section title="Continue learning">
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {courses.map((course) => <CourseCard key={course.id} {...course} />)}
        </div>
      </Section>

      <div className="grid gap-10 lg:grid-cols-5">
        <div className="min-w-0 lg:col-span-3">
          <Section title="Weekly activity" note={`${(weekMinutes / 60).toFixed(1)} hours this week`}>
            <WeeklyActivity week={week} />
          </Section>
        </div>
        <div className="lg:col-span-2">
          <Section title="Recommended for you">
            <ul className="divide-y">
              {recommendations.map((item) => (
                <li key={item.id}>
                  <Link to={item.href} className="block rounded-lg px-2 py-3 hover:bg-muted">
                    <span className="text-xs font-medium text-ai">{item.kind}</span>
                    <span className="block font-medium">{item.title}</span>
                    <span className="block text-sm text-muted-foreground">{item.reason}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </Section>
        </div>
      </div>

      <Section title="Recent activity">
        <ul className="divide-y border-y">
          {activity.map(({ id, kind, title, detail, when }) => {
            const Icon = activityIcons[kind];
            return (
              <li key={id} className="flex items-center gap-3 py-3">
                <Icon size={18} className="shrink-0 text-muted-foreground" />
                <div className="min-w-0 flex-1">
                  <p className="text-sm font-medium">{title}</p>
                  <p className="text-sm text-muted-foreground">{detail}</p>
                </div>
                <span className="text-xs text-muted-foreground">{when}</span>
              </li>
            );
          })}
        </ul>
      </Section>
    </div>
  );
}
