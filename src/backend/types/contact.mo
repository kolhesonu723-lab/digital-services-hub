import Common "common";

module {
  public type Timestamp = Common.Timestamp;

  public type ServiceInterest = {
    #digitalMarketing;
    #webDesign;
    #personalCounseling;
    #graphicDesign;
    #logoMaking;
    #other;
  };

  public type ContactSubmission = {
    id : Nat;
    name : Text;
    email : Text;
    phone : ?Text;
    serviceInterest : ServiceInterest;
    message : Text;
    submittedAt : Timestamp;
  };

  public type ContactFormInput = {
    name : Text;
    email : Text;
    phone : ?Text;
    serviceInterest : ServiceInterest;
    message : Text;
  };
};
