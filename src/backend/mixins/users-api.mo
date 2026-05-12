import Map "mo:core/Map";
import UserTypes "../types/users";
import UsersLib "../lib/users";

mixin (profiles : Map.Map<Principal, UserTypes.UserProfile>) {
  public shared ({ caller }) func getUserProfile() : async UserTypes.UserProfile {
    UsersLib.getOrCreateProfile(profiles, caller);
  };

  public shared ({ caller }) func updateUserProfile(name : Text, email : Text) : async ?UserTypes.UserProfile {
    ignore UsersLib.getOrCreateProfile(profiles, caller);
    UsersLib.updateUserProfile(profiles, caller, name, email);
  };
};
