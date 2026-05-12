import Map "mo:core/Map";
import List "mo:core/List";
import CartTypes "../types/cart";
import ProductTypes "../types/products";

module {
  public type CartItem = CartTypes.CartItem;
  public type CartItemWithProduct = CartTypes.CartItemWithProduct;

  public func addToCart(carts : Map.Map<Principal, List.List<CartItem>>, userId : Principal, productId : Nat, quantity : Nat) {
    switch (carts.get(userId)) {
      case (?userCart) {
        switch (userCart.find(func(item) { item.productId == productId })) {
          case (?_existing) {
            userCart.mapInPlace(func(item) {
              if (item.productId == productId) {
                { item with quantity = item.quantity + quantity };
              } else { item };
            });
          };
          case null {
            userCart.add({ productId; quantity; addedAt = 0 });
          };
        };
      };
      case null {
        let newCart = List.empty<CartItem>();
        newCart.add({ productId; quantity; addedAt = 0 });
        carts.add(userId, newCart);
      };
    };
  };

  public func removeFromCart(carts : Map.Map<Principal, List.List<CartItem>>, userId : Principal, productId : Nat) {
    switch (carts.get(userId)) {
      case (?userCart) {
        let filtered = userCart.filter(func(item) { item.productId != productId });
        userCart.clear();
        userCart.append(filtered);
      };
      case null {};
    };
  };

  public func updateCartQuantity(carts : Map.Map<Principal, List.List<CartItem>>, userId : Principal, productId : Nat, quantity : Nat) {
    switch (carts.get(userId)) {
      case (?userCart) {
        if (quantity == 0) {
          removeFromCart(carts, userId, productId);
        } else {
          userCart.mapInPlace(func(item) {
            if (item.productId == productId) { { item with quantity } } else { item };
          });
        };
      };
      case null {};
    };
  };

  public func getCart(carts : Map.Map<Principal, List.List<CartItem>>, products : List.List<ProductTypes.Product>, userId : Principal) : [CartItemWithProduct] {
    switch (carts.get(userId)) {
      case (?userCart) {
        userCart.map<CartItem, CartItemWithProduct>(func(item) {
          let product = products.find(func(p) { p.id == item.productId and p.isActive });
          { productId = item.productId; quantity = item.quantity; addedAt = item.addedAt; product };
        }).toArray();
      };
      case null { [] };
    };
  };

  public func clearCart(carts : Map.Map<Principal, List.List<CartItem>>, userId : Principal) {
    switch (carts.get(userId)) {
      case (?userCart) { userCart.clear() };
      case null {};
    };
  };
};
