import { BarChart3, Bookmark, BookOpen, ClipboardCheck, Library, LayoutDashboard, Settings, Sparkles, type LucideIcon } from "lucide-react";

export interface NavItem {
  path: string;
  label: string;
  icon: LucideIcon;
  description: string;
  milestone?: number;
}

/** Single source of truth for sidebar links, routes and page titles. */
export const NAV_ITEMS: NavItem[] = [
  { path: "/", label: "Dashboard", icon: LayoutDashboard, description: "Your progress, streak and what to study next.", milestone: 2 },
  { path: "/tutor", label: "AI Tutor", icon: Sparkles, description: "Ask questions and study your PDFs in a chat.", milestone: 3 },
  { path: "/learning", label: "My Learning", icon: BookOpen, description: "Courses you’re enrolled in.", milestone: 4 },
  { path: "/courses", label: "Courses", icon: Library, description: "Browse structured learning paths.", milestone: 4 },
  { path: "/assessments", label: "Assessments", icon: ClipboardCheck, description: "Quizzes with results and explanations.", milestone: 5 },
  { path: "/analytics", label: "Analytics", icon: BarChart3, description: "Topic mastery and weak areas.", milestone: 6 },
  { path: "/saved", label: "Saved Resources", icon: Bookmark, description: "Lessons and answers you keep for later." },
  { path: "/settings", label: "Settings", icon: Settings, description: "Profile, preferences and notifications.", milestone: 6 },
];
