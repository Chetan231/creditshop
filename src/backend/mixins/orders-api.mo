import Map "mo:core/Map";
import List "mo:core/List";
import OrderTypes "../types/orders";
import CartTypes "../types/cart";
import ProductTypes "../types/products";
import UserTypes "../types/users";
import OrdersLib "../lib/orders";
import UsersLib "../lib/users";
import AdminLib "../lib/admin";

mixin (
  orders : List.List<OrderTypes.Order>,
  carts : Map.Map<Principal, List.List<CartTypes.CartItem>>,
  products : List.List<ProductTypes.Product>,
  profiles : Map.Map<Principal, UserTypes.UserProfile>,
  state : { var nextOrderId : Nat; var adminPrincipal : ?Principal },
) {
  public shared ({ caller }) func createOrder(couponCode : ?Text) : async ?OrderTypes.Order {
    let result = OrdersLib.createOrder(orders, carts, products, state, caller, couponCode);
    switch (result) {
      case (?order) {
        UsersLib.recordPurchase(profiles, caller, order.total);
      };
      case null {};
    };
    result;
  };

  public shared ({ caller }) func getOrders() : async [OrderTypes.Order] {
    OrdersLib.getOrders(orders, caller);
  };

  public shared ({ caller }) func getOrder(orderId : Nat) : async ?OrderTypes.Order {
    OrdersLib.getOrder(orders, caller, orderId);
  };

  public shared ({ caller }) func updateOrderStatus(orderId : Nat, status : OrderTypes.OrderStatus) : async ?OrderTypes.Order {
    AdminLib.requireAdmin(state, caller);
    OrdersLib.updateOrderStatus(orders, orderId, status);
  };

  public shared ({ caller }) func getAllOrders() : async [OrderTypes.Order] {
    AdminLib.requireAdmin(state, caller);
    OrdersLib.getAllOrders(orders);
  };
};
