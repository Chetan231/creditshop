import List "mo:core/List";
import ProductTypes "../types/products";
import ProductsLib "../lib/products";
import AdminLib "../lib/admin";

mixin (products : List.List<ProductTypes.Product>, state : { var nextProductId : Nat; var adminPrincipal : ?Principal; var seeded : Bool }) {
  public shared ({ caller }) func createProduct(req : ProductTypes.CreateProductRequest) : async ProductTypes.Product {
    AdminLib.requireAdmin(state, caller);
    ProductsLib.createProduct(products, state, req);
  };

  public shared ({ caller }) func updateProduct(req : ProductTypes.UpdateProductRequest) : async ?ProductTypes.Product {
    AdminLib.requireAdmin(state, caller);
    ProductsLib.updateProduct(products, req);
  };

  public shared ({ caller }) func deleteProduct(id : Nat) : async Bool {
    AdminLib.requireAdmin(state, caller);
    ProductsLib.deleteProduct(products, id);
  };

  public query func getProduct(id : Nat) : async ?ProductTypes.Product {
    ProductsLib.getProduct(products, id);
  };

  public query func getProducts(page : Nat, pageSize : Nat) : async ProductTypes.ProductsPage {
    ProductsLib.getProducts(products, page, pageSize);
  };

  public query func searchProducts(searchQuery : Text) : async [ProductTypes.Product] {
    ProductsLib.searchProducts(products, searchQuery);
  };

  public query func getProductsByCategory(category : Text) : async [ProductTypes.Product] {
    ProductsLib.getProductsByCategory(products, category);
  };
};
