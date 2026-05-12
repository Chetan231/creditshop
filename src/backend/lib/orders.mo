import List "mo:core/List";
import Map "mo:core/Map";
import Principal "mo:core/Principal";
import OrderTypes "../types/orders";
import CartTypes "../types/cart";
import ProductTypes "../types/products";

module {
  public type Order = OrderTypes.Order;
  public type OrderStatus = OrderTypes.OrderStatus;

  public func applyCoupon(subtotal : Nat, couponCode : ?Text) : Nat {
    switch (couponCode) {
      case (?code) {
        if (code == "SAVE10") { subtotal - subtotal / 10 }
        else if (code == "WELCOME20") { subtotal - subtotal / 5 }
        else if (code == "DEAL30") { subtotal - (subtotal * 3 / 10) }
        else { subtotal };
      };
      case null { subtotal };
    };
  };

  public func createOrder(
    orders : List.List<Order>,
    carts : Map.Map<Principal, List.List<CartTypes.CartItem>>,
    products : List.List<ProductTypes.Product>,
    state : { var nextOrderId : Nat },
    userId : Principal,
    couponCode : ?Text,
  ) : ?Order {
    switch (carts.get(userId)) {
      case null { null };
      case (?userCart) {
        if (userCart.isEmpty()) { return null };
        var subtotal : Nat = 0;
        let orderItems = List.empty<OrderTypes.OrderItem>();
        var stockOk = true;
        for (item in userCart.values()) {
          switch (products.find(func(p) { p.id == item.productId and p.isActive })) {
            case null { stockOk := false };
            case (?p) {
              if (p.stock < item.quantity) {
                stockOk := false;
              } else {
                subtotal += p.price * item.quantity;
                orderItems.add({
                  productId = p.id;
                  productName = p.name;
                  price = p.price;
                  quantity = item.quantity;
                });
              };
            };
          };
        };
        if (not stockOk or orderItems.isEmpty()) { return null };
        products.mapInPlace(func(p) {
          switch (userCart.find(func(item) { item.productId == p.id })) {
            case (?cartItem) { { p with stock = p.stock - cartItem.quantity } };
            case null { p };
          };
        });
        let total = applyCoupon(subtotal, couponCode);
        let id = state.nextOrderId;
        state.nextOrderId += 1;
        let order : Order = {
          id;
          userId;
          items = orderItems.toArray();
          total;
          status = #pending;
          createdAt = 0;
          updatedAt = 0;
        };
        orders.add(order);
        userCart.clear();
        ?order;
      };
    };
  };

  public func getOrders(orders : List.List<Order>, userId : Principal) : [Order] {
    orders.filter(func(o) { Principal.equal(o.userId, userId) }).toArray();
  };

  public func getOrder(orders : List.List<Order>, userId : Principal, orderId : Nat) : ?Order {
    orders.find(func(o) { o.id == orderId and Principal.equal(o.userId, userId) });
  };

  public func getAllOrders(orders : List.List<Order>) : [Order] {
    orders.toArray();
  };

  public func updateOrderStatus(orders : List.List<Order>, orderId : Nat, status : OrderStatus) : ?Order {
    var result : ?Order = null;
    orders.mapInPlace(func(o) {
      if (o.id == orderId) {
        let updated = { o with status; updatedAt = 0 };
        result := ?updated;
        updated;
      } else { o };
    });
    result;
  };
};
