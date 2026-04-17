import List "mo:core/List";
import ContactMixin "mixins/contact-api";
import Types "types/contact";

actor {
  let submissions = List.empty<Types.ContactSubmission>();

  include ContactMixin(submissions);
};
