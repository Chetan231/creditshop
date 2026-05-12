import Principal "mo:core/Principal";
import Runtime "mo:core/Runtime";

module {
  public func isAdmin(state : { var adminPrincipal : ?Principal }, caller : Principal) : Bool {
    switch (state.adminPrincipal) {
      case (?admin) { Principal.equal(admin, caller) };
      case null { false };
    };
  };

  public func setAdminIfUnset(state : { var adminPrincipal : ?Principal }, caller : Principal) {
    switch (state.adminPrincipal) {
      case null { state.adminPrincipal := ?caller };
      case (?_) {};
    };
  };

  public func requireAdmin(state : { var adminPrincipal : ?Principal }, caller : Principal) {
    if (not isAdmin(state, caller)) {
      Runtime.trap("Unauthorized: admin only");
    };
  };
};
