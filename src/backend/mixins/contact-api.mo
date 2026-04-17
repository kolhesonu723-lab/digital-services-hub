import List "mo:core/List";
import Runtime "mo:core/Runtime";
import ContactLib "../lib/contact";
import Types "../types/contact";

mixin (
  submissions : List.List<Types.ContactSubmission>,
) {
  /// Submit a new contact form — public, no authentication required.
  public func submitContactForm(input : Types.ContactFormInput) : async Types.ContactSubmission {
    Runtime.trap("not implemented");
  };

  /// List all contact form submissions.
  public func listContactSubmissions() : async [Types.ContactSubmission] {
    Runtime.trap("not implemented");
  };

  /// Get a single contact submission by ID.
  public func getContactSubmission(id : Nat) : async ?Types.ContactSubmission {
    Runtime.trap("not implemented");
  };
};
