import AdminLib "../lib/admin";

mixin (state : { var adminPrincipal : ?Principal }) {
  public shared ({ caller }) func isAdmin() : async Bool {
    AdminLib.setAdminIfUnset(state, caller);
    AdminLib.isAdmin(state, caller);
  };

  public shared ({ caller }) func triggerAdminSetup() : async Bool {
    AdminLib.setAdminIfUnset(state, caller);
    AdminLib.isAdmin(state, caller);
  };
};
