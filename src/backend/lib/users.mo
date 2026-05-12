import Map "mo:core/Map";
import UserTypes "../types/users";
import Nat "mo:core/Nat";

module {
  public type UserProfile = UserTypes.UserProfile;

  public func getOrCreateProfile(profiles : Map.Map<Principal, UserProfile>, userId : Principal) : UserProfile {
    switch (profiles.get(userId)) {
      case (?p) { p };
      case null {
        let newProfile : UserProfile = {
          principal = userId;
          name = "";
          email = "";
          creditScore = 750;
          availableCredit = 5000;
          totalPurchases = 0;
          memberSince = 0;
        };
        profiles.add(userId, newProfile);
        newProfile;
      };
    };
  };

  public func getUserProfile(profiles : Map.Map<Principal, UserProfile>, userId : Principal) : ?UserProfile {
    profiles.get(userId);
  };

  public func updateUserProfile(profiles : Map.Map<Principal, UserProfile>, userId : Principal, name : Text, email : Text) : ?UserProfile {
    switch (profiles.get(userId)) {
      case null { null };
      case (?p) {
        let updated = { p with name; email };
        profiles.add(userId, updated);
        ?updated;
      };
    };
  };

  public func recordPurchase(profiles : Map.Map<Principal, UserProfile>, userId : Principal, amount : Nat) {
    let profile = getOrCreateProfile(profiles, userId);
    // amount is in cents; every $100 (10000 cents) spent adds 2 credit score points (cap 850)
    let dollarsSpent = amount / 10000;
    let scoreIncrease = dollarsSpent * 2;
    let newScore = Nat.min(profile.creditScore + scoreIncrease, 850);
    // Every order adds $100 to available credit (cap $15000 = 15000 units)
    let newCredit = Nat.min(profile.availableCredit + 100, 15000);
    let updated = { profile with creditScore = newScore; availableCredit = newCredit; totalPurchases = profile.totalPurchases + amount };
    profiles.add(userId, updated);
  };
};
