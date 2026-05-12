import ProductTypes "products";

module {
  public type CartItem = {
    productId : Nat;
    quantity : Nat;
    addedAt : Int;
  };

  public type CartItemWithProduct = {
    productId : Nat;
    quantity : Nat;
    addedAt : Int;
    product : ?ProductTypes.Product;
  };
};
