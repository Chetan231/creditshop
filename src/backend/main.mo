import List "mo:core/List";
import Map "mo:core/Map";
import ProductTypes "types/products";
import CartTypes "types/cart";
import OrderTypes "types/orders";
import UserTypes "types/users";
import ProductsMixin "mixins/products-api";
import CartMixin "mixins/cart-api";
import OrdersMixin "mixins/orders-api";
import UsersMixin "mixins/users-api";
import AdminMixin "mixins/admin-api";
import ProductsLib "lib/products";

actor {
  let products = List.empty<ProductTypes.Product>();
  let carts = Map.empty<Principal, List.List<CartTypes.CartItem>>();
  let orders = List.empty<OrderTypes.Order>();
  let profiles = Map.empty<Principal, UserTypes.UserProfile>();
  let state = {
    var nextProductId : Nat = 1;
    var nextOrderId : Nat = 1;
    var adminPrincipal : ?Principal = null;
    var seeded : Bool = false;
  };

  ProductsLib.seedProducts(products, state);

  include ProductsMixin(products, state);
  include CartMixin(carts, products);
  include OrdersMixin(orders, carts, products, profiles, state);
  include UsersMixin(profiles);
  include AdminMixin(state);
};
