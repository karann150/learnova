import { Link } from "react-router-dom";
import type { NavItem } from "@/lib/navigation";

export function PlaceholderPage({ label, description, icon: Icon, milestone }: Omit<NavItem, "path">) {
  return (
    <div className="mx-auto max-w-6xl px-4 py-8 sm:px-8">
      <h1 className="text-2xl font-semibold tracking-tight">{label}</h1>
      <p className="mt-1 text-muted-foreground">{description}</p>
      <section className="mt-8 rounded-lg border bg-card px-6 py-16 text-center">
        <Icon className="mx-auto text-muted-foreground" size={28} />
        <p className="mt-3 text-sm text-muted-foreground">
          {milestone ? `This page arrives in milestone ${milestone}.` : "This page isn’t scheduled in a milestone yet."}
        </p>
      </section>
    </div>
  );
}

export function NotFoundPage() {
  return (
    <div className="px-4 py-24 text-center">
      <h1 className="text-2xl font-semibold">Page not found</h1>
      <Link to="/" className="mt-3 inline-block text-primary underline">Go to Dashboard</Link>
    </div>
  );
}
