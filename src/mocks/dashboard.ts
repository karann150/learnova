/** MOCK DATA: no backend yet. */
import type { DashboardData } from "@/types/dashboard";

export const mockDashboard: DashboardData = {
  userName: "Karan",
  stats: { learningHours: 46.5, quizAverage: 78, streakDays: 6 },
  courses: [
    { id: "dsa", title: "Data Structures & Algorithms", topic: "Binary search on answers", progress: 62, code: "{ }" },
    { id: "spring", title: "Java & Spring Boot", topic: "Building REST controllers", progress: 38, code: "@" },
    { id: "dbms", title: "Database Systems", topic: "Normalization: 3NF and BCNF", progress: 17, code: "⋈" },
  ],
  recommendations: [
    { id: "r1", kind: "Weak topic", title: "Dynamic programming", reason: "52% across your last two quizzes", href: "/courses" },
    { id: "r2", kind: "Lesson", title: "Memoization vs tabulation", reason: "18 min, builds up your weak topic", href: "/courses" },
    { id: "r3", kind: "Quiz", title: "SQL joins check-in", reason: "10 questions, medium", href: "/assessments" },
  ],
  week: [
    { day: "Mon", minutes: 45 }, { day: "Tue", minutes: 70 }, { day: "Wed", minutes: 30 }, { day: "Thu", minutes: 95 },
    { day: "Fri", minutes: 55 }, { day: "Sat", minutes: 120 }, { day: "Sun", minutes: 0 },
  ],
  activity: [
    { id: "a1", kind: "lesson", title: "Completed: Lower and upper bound", detail: "Data Structures & Algorithms", when: "Today" },
    { id: "a2", kind: "quiz", title: "Quiz: Dynamic programming basics", detail: "Scored 5 of 10", when: "Yesterday" },
    { id: "a3", kind: "tutor", title: "AI Tutor: How does @Autowired work?", detail: "8 messages", when: "2 days ago" },
  ],
};
