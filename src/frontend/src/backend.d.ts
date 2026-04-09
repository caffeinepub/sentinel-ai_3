import type { Principal } from "@icp-sdk/core/principal";
export interface Some<T> {
    __kind__: "Some";
    value: T;
}
export interface None {
    __kind__: "None";
}
export type Option<T> = Some<T> | None;
export interface ReviewEntry {
    id: bigint;
    result: AnalysisResult;
    text: string;
    timestamp: bigint;
}
export interface AnalysisResult {
    sentiment: Sentiment;
    confidence: bigint;
    reason: string;
    classification: Classification;
}
export enum Classification {
    Fake = "Fake",
    Real = "Real",
    Suspicious = "Suspicious"
}
export enum Sentiment {
    Negative = "Negative",
    Positive = "Positive",
    Neutral = "Neutral"
}
export interface backendInterface {
    analyzeReview(text: string): Promise<AnalysisResult>;
    clearHistory(): Promise<void>;
    deleteReview(id: bigint): Promise<boolean>;
    getHistory(): Promise<Array<ReviewEntry>>;
    saveReview(text: string, result: AnalysisResult): Promise<bigint>;
}
