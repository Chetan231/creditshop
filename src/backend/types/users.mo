module {
  public type UserProfile = {
    principal : Principal;
    name : Text;
    email : Text;
    creditScore : Nat;
    availableCredit : Nat;
    totalPurchases : Nat;
    memberSince : Int;
  };

  public type UpdateProfileRequest = {
    name : Text;
    email : Text;
  };
};
