export interface Course { id: string; title: string; topic: string; progress: number; code: string }
export interface Recommendation { id: string; kind: "Weak topic" | "Lesson" | "Quiz"; title: string; reason: string; href: string }
export interface Activity { id: string; kind: "lesson" | "quiz" | "tutor"; title: string; detail: string; when: string }
export interface DashboardData {
  userName: string;
  stats: { learningHours: number; quizAverage: number; streakDays: number };
  courses: Course[];
  recommendations: Recommendation[];
  week: { day: string; minutes: number }[];
  activity: Activity[];
}
