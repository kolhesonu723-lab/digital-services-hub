import List "mo:core/List";
import Runtime "mo:core/Runtime";
import Types "../types/contact";

module {
  public func submit(
    submissions : List.List<Types.ContactSubmission>,
    nextId : Nat,
    input : Types.ContactFormInput,
  ) : (Types.ContactSubmission, Nat) {
    Runtime.trap("not implemented");
  };

  public func listAll(
    submissions : List.List<Types.ContactSubmission>,
  ) : [Types.ContactSubmission] {
    Runtime.trap("not implemented");
  };

  public func getById(
    submissions : List.List<Types.ContactSubmission>,
    id : Nat,
  ) : ?Types.ContactSubmission {
    Runtime.trap("not implemented");
  };
};
