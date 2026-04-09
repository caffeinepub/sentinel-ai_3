import Types "../types/reviews";
import ReviewsLib "../lib/reviews";
import List "mo:core/List";
import Time "mo:core/Time";

mixin (
  history : List.List<Types.ReviewEntry>,
  nextId : { var value : Nat },
) {
  public func analyzeReview(text : Text) : async Types.AnalysisResult {
    ReviewsLib.analyzeReview(text)
  };

  public func saveReview(text : Text, result : Types.AnalysisResult) : async Nat {
    let now = Time.now();
    let entry = ReviewsLib.saveReview(history, nextId, text, result, now);
    entry.id
  };

  public query func getHistory() : async [Types.ReviewEntry] {
    ReviewsLib.getHistory(history)
  };

  public func deleteReview(id : Nat) : async Bool {
    ReviewsLib.deleteReview(history, id)
  };

  public func clearHistory() : async () {
    ReviewsLib.clearHistory(history)
  };
};
