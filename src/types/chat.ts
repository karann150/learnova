export interface StudyDoc { id: string; name: string; size: number }
export interface Citation { document: string; page: number; excerpt: string }
export interface Message { id: string; role: "user" | "assistant"; content: string; citations?: Citation[]; feedback?: "up" | "down" }
export interface Conversation { id: string; title: string; messages: Message[]; doc?: StudyDoc }
