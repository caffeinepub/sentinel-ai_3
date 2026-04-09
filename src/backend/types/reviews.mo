module {
  public type Classification = { #Real; #Suspicious; #Fake };

  public type Sentiment = { #Positive; #Neutral; #Negative };

  public type AnalysisResult = {
    classification : Classification;
    confidence : Nat;
    sentiment : Sentiment;
    reason : Text;
  };

  public type ReviewEntry = {
    id : Nat;
    text : Text;
    result : AnalysisResult;
    timestamp : Int;
  };
};
