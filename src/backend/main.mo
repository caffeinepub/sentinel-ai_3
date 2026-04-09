import Types "types/reviews";
import ReviewsMixin "mixins/reviews-api";
import List "mo:core/List";

actor {
  let history = List.empty<Types.ReviewEntry>();
  let nextId = { var value : Nat = 0 };

  include ReviewsMixin(history, nextId);
};
