import List "mo:core/List";
import Nat "mo:core/Nat";
import ProductTypes "../types/products";

module {
  public type Product = ProductTypes.Product;
  public type CreateProductRequest = ProductTypes.CreateProductRequest;
  public type UpdateProductRequest = ProductTypes.UpdateProductRequest;
  public type ProductsPage = ProductTypes.ProductsPage;

  public func seedProducts(products : List.List<Product>, state : { var nextProductId : Nat; var seeded : Bool }) {
    if (state.seeded) return;
    let samples : [(Text, Text, Nat, Text, Text, Nat)] = [
      ("Wireless Headphones", "Premium noise-cancelling over-ear headphones with 30h battery", 9999, "https://picsum.photos/seed/headphones/400/300", "Electronics", 50),
      ("Mechanical Keyboard", "RGB backlit tenkeyless mechanical keyboard with Cherry MX switches", 7499, "https://picsum.photos/seed/keyboard/400/300", "Electronics", 30),
      ("Classic Denim Jacket", "Timeless denim jacket with button closure and chest pockets", 4999, "https://picsum.photos/seed/denim/400/300", "Clothing", 80),
      ("Running Sneakers", "Lightweight breathable running shoes with responsive cushioning", 6999, "https://picsum.photos/seed/sneakers/400/300", "Sports", 60),
      ("Bamboo Desk Lamp", "Adjustable LED desk lamp with USB charging port and 3 colour modes", 2999, "https://picsum.photos/seed/desklamp/400/300", "Home", 40),
      ("Yoga Mat", "Non-slip eco-friendly 6mm thick yoga and exercise mat", 2499, "https://picsum.photos/seed/yogamat/400/300", "Sports", 100),
      ("The Art of Thinking Clearly", "Bestselling guide to 99 cognitive biases that affect your decisions", 1499, "https://picsum.photos/seed/bookthink/400/300", "Books", 200),
      ("Ceramic Pour-Over Coffee Set", "Handcrafted ceramic dripper with server and two mugs", 3499, "https://picsum.photos/seed/coffeeset/400/300", "Home", 25),
    ];
    for ((name, description, price, imageUrl, category, stock) in samples.values()) {
      let id = state.nextProductId;
      state.nextProductId += 1;
      products.add({
        id;
        name;
        description;
        price;
        imageUrl;
        category;
        stock;
        isActive = true;
        createdAt = 0;
      });
    };
    state.seeded := true;
  };

  public func createProduct(products : List.List<Product>, state : { var nextProductId : Nat }, req : CreateProductRequest) : Product {
    let id = state.nextProductId;
    state.nextProductId += 1;
    let product : Product = {
      id;
      name = req.name;
      description = req.description;
      price = req.price;
      imageUrl = req.imageUrl;
      category = req.category;
      stock = req.stock;
      isActive = true;
      createdAt = 0;
    };
    products.add(product);
    product;
  };

  public func updateProduct(products : List.List<Product>, req : UpdateProductRequest) : ?Product {
    var result : ?Product = null;
    products.mapInPlace(func(p) {
      if (p.id == req.id) {
        let updated : Product = {
          id = p.id;
          name = req.name;
          description = req.description;
          price = req.price;
          imageUrl = req.imageUrl;
          category = req.category;
          stock = req.stock;
          isActive = req.isActive;
          createdAt = p.createdAt;
        };
        result := ?updated;
        updated;
      } else { p };
    });
    result;
  };

  public func deleteProduct(products : List.List<Product>, id : Nat) : Bool {
    var found = false;
    products.mapInPlace(func(p) {
      if (p.id == id) {
        found := true;
        { p with isActive = false };
      } else { p };
    });
    found;
  };

  public func getProduct(products : List.List<Product>, id : Nat) : ?Product {
    products.find(func(p) { p.id == id and p.isActive });
  };

  public func getProducts(products : List.List<Product>, page : Nat, pageSize : Nat) : ProductsPage {
    let active = products.filter(func(p) { p.isActive });
    let total = active.size();
    let safePageSize = if (pageSize == 0) { 10 } else { pageSize };
    let startIndex = page * safePageSize;
    let endIndex = Nat.min(startIndex + safePageSize, total);
    let items = if (startIndex >= total) {
      [];
    } else {
      active.sliceToArray(startIndex, endIndex);
    };
    { items; total; page; pageSize = safePageSize };
  };

  public func searchProducts(products : List.List<Product>, searchQuery : Text) : [Product] {
    let lowerQuery = searchQuery.toLower();
    products.filter(func(p) {
      p.isActive and (
        p.name.toLower().contains(#text lowerQuery) or
        p.description.toLower().contains(#text lowerQuery) or
        p.category.toLower().contains(#text lowerQuery)
      );
    }).toArray();
  };

  public func getProductsByCategory(products : List.List<Product>, category : Text) : [Product] {
    products.filter(func(p) { p.isActive and p.category == category }).toArray();
  };
};
