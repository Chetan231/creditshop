module {
  public type Product = {
    id : Nat;
    name : Text;
    description : Text;
    price : Nat;
    imageUrl : Text;
    category : Text;
    stock : Nat;
    isActive : Bool;
    createdAt : Int;
  };

  public type CreateProductRequest = {
    name : Text;
    description : Text;
    price : Nat;
    imageUrl : Text;
    category : Text;
    stock : Nat;
  };

  public type UpdateProductRequest = {
    id : Nat;
    name : Text;
    description : Text;
    price : Nat;
    imageUrl : Text;
    category : Text;
    stock : Nat;
    isActive : Bool;
  };

  public type ProductsPage = {
    items : [Product];
    total : Nat;
    page : Nat;
    pageSize : Nat;
  };
};
