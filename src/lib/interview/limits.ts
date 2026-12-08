/** Mülakat modülü sınırları (sunucu eylemleri ve DB CHECK kısıtlarıyla aynı değerler). */
export const MAX_NOTE = 4000;
export const MAX_QUESTION = 500;
export const MAX_ANSWER = 8000;
export const MAX_CATEGORY = 80;
export const MAX_CUSTOM_QUESTIONS = 500;
export const DEFAULT_CUSTOM_CATEGORY = "Kendi sorularım";
export const STATUSES = ["known", "review"] as const;
export type InterviewStatus = (typeof STATUSES)[number];
