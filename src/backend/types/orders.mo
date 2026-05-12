module {
  public type OrderStatus = { #pending; #processing; #shipped; #delivered; #cancelled };

  public type OrderItem = {
    productId : Nat;
    productName : Text;
    price : Nat;
    quantity : Nat;
  };

  public type Order = {
    id : Nat;
    userId : Principal;
    items : [OrderItem];
    total : Nat;
    status : OrderStatus;
    createdAt : Int;
    updatedAt : Int;
  };

  public type CreateOrderRequest = {
    couponCode : ?Text;
  };
};
