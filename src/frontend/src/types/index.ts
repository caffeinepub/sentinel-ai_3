import { Classification, Sentiment } from "../backend";

export type { Classification, Sentiment };
export type { AnalysisResult, ReviewEntry } from "../backend";

export interface User {
  name: string;
  email: string;
  passwordHash: string;
}

export interface Session {
  email: string;
  name: string;
}

export const CLASSIFICATION_LABELS: Record<Classification, string> = {
  [Classification.Real]: "Real",
  [Classification.Suspicious]: "Suspicious",
  [Classification.Fake]: "Fake",
};

export const SENTIMENT_LABELS: Record<Sentiment, string> = {
  [Sentiment.Positive]: "Positive",
  [Sentiment.Neutral]: "Neutral",
  [Sentiment.Negative]: "Negative",
};
