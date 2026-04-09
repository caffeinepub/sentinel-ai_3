import type { backendInterface } from "../backend";
import { Classification, Sentiment } from "../backend";

export const mockBackend: backendInterface = {
  analyzeReview: async (text: string) => ({
    classification: Classification.Real,
    confidence: BigInt(87),
    sentiment: Sentiment.Positive,
    reason:
      "The review contains specific details and balanced language. No spam-like patterns detected. The text reads naturally and provides genuine user experience.",
  }),
  clearHistory: async () => undefined,
  deleteReview: async (_id: bigint) => true,
  getHistory: async () => [
    {
      id: BigInt(1),
      text: "This product absolutely changed my life! The quality is outstanding and the customer service was incredibly helpful. Highly recommend to everyone.",
      timestamp: BigInt(Date.now() - 86400000) * BigInt(1000000),
      result: {
        classification: Classification.Real,
        confidence: BigInt(91),
        sentiment: Sentiment.Positive,
        reason: "Review contains specific details and natural language patterns.",
      },
    },
    {
      id: BigInt(2),
      text: "BEST PRODUCT EVER!!! BUY NOW BUY NOW!!! Amazing amazing amazing!!!",
      timestamp: BigInt(Date.now() - 172800000) * BigInt(1000000),
      result: {
        classification: Classification.Fake,
        confidence: BigInt(95),
        sentiment: Sentiment.Positive,
        reason: "Excessive repetition, all-caps spam patterns, and lack of specific details detected.",
      },
    },
    {
      id: BigInt(3),
      text: "Good product. Works as expected. Nothing special but nothing bad either.",
      timestamp: BigInt(Date.now() - 259200000) * BigInt(1000000),
      result: {
        classification: Classification.Suspicious,
        confidence: BigInt(62),
        sentiment: Sentiment.Neutral,
        reason: "Vague language and minimal detail make this review hard to verify.",
      },
    },
  ],
  saveReview: async (_text: string, _result: any) => BigInt(4),
};
