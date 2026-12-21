/** MOCK SERVICE: replace the body with a Spring Boot call. No AI model or PDF parsing is involved. */
import type { Message, StudyDoc } from "@/types/chat";

export async function requestReply(history: Message[], doc?: StudyDoc): Promise<Omit<Message, "id" | "role">> {
  await new Promise((resolve) => setTimeout(resolve, 900));
  const question = history.at(-1)?.content ?? "";
  if (question.includes("/error")) throw new Error("Simulated failure");
  return {
    content: `**Mock response.** No AI is connected yet, so this doesn’t answer your question. It shows how replies will render.\n\n- Lists and \`inline code\`\n- Highlighted code blocks\n\n\`\`\`java\n@GetMapping("/hello")\npublic String hello() {\n    return "Hello, Learnova";\n}\n\`\`\``,
    citations: doc && [{ document: doc.name, page: 1, excerpt: "Placeholder excerpt. It was not read from your file." }],
  };
}
