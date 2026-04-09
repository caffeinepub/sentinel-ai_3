import Types "../types/reviews";
import List "mo:core/List";
import Text "mo:core/Text";
import Char "mo:core/Char";
import Iter "mo:core/Iter";
import Array "mo:core/Array";
import Map "mo:core/Map";
import Nat "mo:core/Nat";

module {

  // ─── helpers ───────────────────────────────────────────────────────────────

  func toLower(t : Text) : Text { t.toLower() };

  // Split text into words (whitespace-delimited, letters/digits only)
  func tokenize(text : Text) : [Text] {
    let lower = toLower(text);
    // Split on whitespace
    let parts = lower.split(#predicate(func(c : Char) : Bool {
      not (c.isAlphabetic() or c.isDigit())
    }));
    // Filter empty tokens
    parts.toArray().filter<Text>(func(w) { w.size() > 0 })
  };

  func countCharsIf(text : Text, pred : Char -> Bool) : Nat {
    var count = 0;
    for (c in text.toIter()) {
      if (pred(c)) count += 1;
    };
    count;
  };

  func isUpperAlpha(c : Char) : Bool {
    let n = c.toNat32();
    n >= 65 and n <= 90
  };

  func isLowerAlpha(c : Char) : Bool {
    let n = c.toNat32();
    n >= 97 and n <= 122
  };

  func isPunct(c : Char) : Bool {
    c == '!' or c == '?' or c == '.'
  };

  func isSymbolOrDigit(c : Char) : Bool {
    c.isDigit() or (
      not c.isAlphabetic() and
      not c.isWhitespace()
    )
  };

  // ─── positive / negative word lists ───────────────────────────────────────

  let positiveWords : [Text] = [
    "amazing", "excellent", "perfect", "best", "wonderful",
    "fantastic", "love", "great", "awesome", "outstanding",
    "superb", "brilliant", "incredible", "exceptional", "magnificent",
    "terrific", "fabulous", "phenomenal", "splendid", "superior",
    "good", "nice", "happy", "pleased", "satisfied", "recommend",
    "quality", "beautiful", "delightful", "impressive"
  ];

  let negativeWords : [Text] = [
    "terrible", "awful", "bad", "poor", "horrible",
    "disappointing", "waste", "worst", "useless", "disgusting",
    "dreadful", "unacceptable", "mediocre", "subpar", "defective",
    "broken", "overpriced", "frustrating", "annoying", "regret",
    "avoid", "return", "refund", "scam", "fake",
    "ugly", "cheap", "flimsy", "misleading", "unreliable"
  ];

  let genericPhrases : [Text] = [
    "highly recommend", "five stars", "best product ever",
    "would recommend", "must buy", "must have", "value for money",
    "great value", "exceeded expectations", "exactly as described",
    "fast shipping", "as expected", "works as advertised",
    "easy to use", "does the job", "does what it says",
    "no complaints", "very happy", "very pleased", "totally worth"
  ];

  // ─── heuristic checks ──────────────────────────────────────────────────────

  // Score 0-100 based on how many heuristic signals fire
  // Returns (score, reasonParts)
  func computeHeuristics(text : Text) : (Nat, [Text]) {
    let words = tokenize(text);
    let wordCount = words.size();
    let charCount = text.size();

    var score = 0;
    let reasons = List.empty<Text>();

    // 1. Lack of detail: under 20 words
    if (wordCount < 20) {
      score += 30;
      reasons.add("The review is very short and lacks sufficient detail");
    };

    // 2. Repetitive words: any word appears >3 times
    let wordFreq = Map.empty<Text, Nat>();
    for (w in words.values()) {
      let prev = switch (wordFreq.get(w)) {
        case (?n) n;
        case null 0;
      };
      wordFreq.add(w, prev + 1);
    };
    var maxRepeat = 0;
    var repeatedWord = "";
    for ((w, cnt) in wordFreq.entries()) {
      if (cnt > maxRepeat) {
        maxRepeat := cnt;
        repeatedWord := w;
      };
    };
    if (maxRepeat > 3) {
      score += 25;
      reasons.add("Repetitive use of the word \"" # repeatedWord # "\" detected");
    };

    // 3. Excessive positivity: positive words > 50% of total words
    if (wordCount > 0) {
      var posCount = 0;
      for (w in words.values()) {
        if (positiveWords.find<Text>(func(p) { p == w }) != null) {
          posCount += 1;
        };
      };
      // Multiply to avoid float: posCount * 100 / wordCount > 50
      if (posCount * 100 / wordCount > 50) {
        score += 25;
        reasons.add("Excessive positive language relative to review length");
      };
    };

    // 4. All caps ratio: uppercase alpha chars > 30% of all alpha chars
    let upperCount = countCharsIf(text, isUpperAlpha);
    let lowerCount = countCharsIf(text, isLowerAlpha);
    let alphaTotal = upperCount + lowerCount;
    if (alphaTotal > 0 and upperCount * 100 / alphaTotal > 30) {
      score += 20;
      reasons.add("High proportion of uppercase letters, suggesting shouting or spam");
    };

    // 5. Excessive punctuation: more than 5 punctuation marks
    let punctCount = countCharsIf(text, isPunct);
    if (charCount > 0 and punctCount > 5) {
      score += 15;
      reasons.add("Excessive punctuation detected");
    };

    // 6. Numbers/symbols ratio > 20%
    if (charCount > 0) {
      let symCount = countCharsIf(text, isSymbolOrDigit);
      if (symCount * 100 / charCount > 20) {
        score += 15;
        reasons.add("High ratio of numbers and symbols, common in spam");
      };
    };

    // 7. Generic phrases
    let lowerText = toLower(text);
    var foundPhrases = 0;
    for (phrase in genericPhrases.values()) {
      if (lowerText.contains(#text phrase)) {
        foundPhrases += 1;
      };
    };
    if (foundPhrases >= 2) {
      score += 20;
      reasons.add("Contains multiple generic praise phrases (e.g. \"highly recommend\", \"best product ever\")");
    } else if (foundPhrases == 1) {
      score += 10;
      reasons.add("Contains a generic cliché phrase");
    };

    // Cap score at 100
    if (score > 100) { score := 100 };

    (score, reasons.toArray())
  };

  // ─── public API ────────────────────────────────────────────────────────────

  public func analyzeReview(text : Text) : Types.AnalysisResult {
    let words = tokenize(text);
    let _wordCount = words.size();

    // Sentiment analysis
    var posCount = 0;
    var negCount = 0;
    for (w in words.values()) {
      if (positiveWords.find<Text>(func(p) { p == w }) != null) {
        posCount += 1;
      };
      if (negativeWords.find<Text>(func(p) { p == w }) != null) {
        negCount += 1;
      };
    };
    let sentiment : Types.Sentiment = if (posCount > negCount) {
      #Positive
    } else if (negCount > posCount) {
      #Negative
    } else {
      #Neutral
    };

    // Heuristic score
    let (score, reasonParts) = computeHeuristics(text);

    // Classification
    let classification : Types.Classification = if (score >= 60) {
      #Fake
    } else if (score >= 30) {
      #Suspicious
    } else {
      #Real
    };

    // Confidence: inverse for Real, direct for Fake/Suspicious
    let confidence : Nat = switch (classification) {
      case (#Real) 100 - score;
      case (#Suspicious) 50 + (score - 30) * 50 / 30;
      case (#Fake) 60 + (score - 60) * 40 / 40;
    };

    // Build reason string
    let reason : Text = if (reasonParts.size() == 0) {
      "No suspicious patterns detected. This review appears authentic."
    } else {
      let prefix = switch (classification) {
        case (#Fake) "This review shows strong signs of being fake: ";
        case (#Suspicious) "This review shows some suspicious patterns: ";
        case (#Real) "Minor patterns noted but likely authentic: ";
      };
      prefix # reasonParts.values().join("; ") # "."
    };

    {
      classification;
      confidence;
      sentiment;
      reason;
    }
  };

  public func saveReview(
    history : List.List<Types.ReviewEntry>,
    nextId : { var value : Nat },
    text : Text,
    result : Types.AnalysisResult,
    timestamp : Int,
  ) : Types.ReviewEntry {
    let id = nextId.value;
    nextId.value += 1;
    let entry : Types.ReviewEntry = { id; text; result; timestamp };
    history.add(entry);
    entry
  };

  public func getHistory(history : List.List<Types.ReviewEntry>) : [Types.ReviewEntry] {
    // Return in reverse order (newest first)
    let arr = history.toArray();
    arr.reverse()
  };

  public func deleteReview(history : List.List<Types.ReviewEntry>, id : Nat) : Bool {
    let sizeBefore = history.size();
    let remaining = history.filter(func(e : Types.ReviewEntry) : Bool { e.id != id });
    history.clear();
    history.append(remaining);
    history.size() < sizeBefore
  };

  public func clearHistory(history : List.List<Types.ReviewEntry>) {
    history.clear();
  };
};
