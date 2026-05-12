import { c as createLucideIcon, a as useActor, u as useAuth, g as useQueryClient, b as useNavigate, r as reactExports, d as useQuery, j as jsxRuntimeExports, L as Layout, X, B as Button, h as ShoppingCart, i as ue, S as Skeleton, f as createActor } from "./index-BcZvs3Jn.js";
import { B as Badge } from "./badge-CMGb7MT0.js";
import { C as Card, a as CardContent } from "./card-BMWOneX-.js";
import { I as Input, L as Label } from "./label-DWajNdjE.js";
import { u as useMutation } from "./useMutation-eaTjzcwi.js";
import { P as Package } from "./package-BGtNIpVV.js";
import { C as ChevronRight } from "./chevron-right-BEPQ2J8I.js";
import "./index-s2Xs4gJN.js";
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode$4 = [
  ["path", { d: "m3 16 4 4 4-4", key: "1co6wj" }],
  ["path", { d: "M7 20V4", key: "1yoxec" }],
  ["path", { d: "m21 8-4-4-4 4", key: "1c9v7m" }],
  ["path", { d: "M17 4v16", key: "7dpous" }]
];
const ArrowDownUp = createLucideIcon("arrow-down-up", __iconNode$4);
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode$3 = [["path", { d: "m15 18-6-6 6-6", key: "1wnfg3" }]];
const ChevronLeft = createLucideIcon("chevron-left", __iconNode$3);
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode$2 = [
  [
    "path",
    {
      d: "M10 20a1 1 0 0 0 .553.895l2 1A1 1 0 0 0 14 21v-7a2 2 0 0 1 .517-1.341L21.74 4.67A1 1 0 0 0 21 3H3a1 1 0 0 0-.742 1.67l7.225 7.989A2 2 0 0 1 10 14z",
      key: "sc7q7i"
    }
  ]
];
const Funnel = createLucideIcon("funnel", __iconNode$2);
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode$1 = [
  ["path", { d: "m21 21-4.34-4.34", key: "14j7rj" }],
  ["circle", { cx: "11", cy: "11", r: "8", key: "4ej97u" }]
];
const Search = createLucideIcon("search", __iconNode$1);
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode = [
  ["line", { x1: "21", x2: "14", y1: "4", y2: "4", key: "obuewd" }],
  ["line", { x1: "10", x2: "3", y1: "4", y2: "4", key: "1q6298" }],
  ["line", { x1: "21", x2: "12", y1: "12", y2: "12", key: "1iu8h1" }],
  ["line", { x1: "8", x2: "3", y1: "12", y2: "12", key: "ntss68" }],
  ["line", { x1: "21", x2: "16", y1: "20", y2: "20", key: "14d8ph" }],
  ["line", { x1: "12", x2: "3", y1: "20", y2: "20", key: "m0wm8r" }],
  ["line", { x1: "14", x2: "14", y1: "2", y2: "6", key: "14e1ph" }],
  ["line", { x1: "8", x2: "8", y1: "10", y2: "14", key: "1i6ji0" }],
  ["line", { x1: "16", x2: "16", y1: "18", y2: "22", key: "1lctlv" }]
];
const SlidersHorizontal = createLucideIcon("sliders-horizontal", __iconNode);
const PAGE_SIZE = 12;
const CATEGORIES = [
  "All",
  "Electronics",
  "Clothing",
  "Home",
  "Sports",
  "Books"
];
const SORT_OPTIONS = [
  { value: "default", label: "Default" },
  { value: "price_asc", label: "Price: Low to High" },
  { value: "price_desc", label: "Price: High to Low" },
  { value: "newest", label: "Newest First" }
];
function ProductCardSkeleton() {
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(Card, { className: "overflow-hidden", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-52 w-full rounded-none" }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs(CardContent, { className: "p-4 space-y-3", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-start justify-between gap-2", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-4 w-3/4" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-5 w-16 rounded-full" })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-3 w-full" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-3 w-2/3" }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between pt-1", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-6 w-20" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-3 w-16" })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-9 w-full mt-1" })
    ] })
  ] });
}
function useDebounce(value, delay) {
  const [debounced, setDebounced] = reactExports.useState(value);
  reactExports.useEffect(() => {
    const t = setTimeout(() => setDebounced(value), delay);
    return () => clearTimeout(t);
  }, [value, delay]);
  return debounced;
}
function productImage(id, w = 400, h = 300) {
  const seed = Number(id % 1000n);
  return `https://picsum.photos/seed/${seed}/${w}/${h}`;
}
function Products() {
  const { actor, isFetching } = useActor(createActor);
  const { isAuthenticated, login } = useAuth();
  const queryClient = useQueryClient();
  const navigate = useNavigate();
  const searchParams = typeof window !== "undefined" ? new URLSearchParams(window.location.search) : new URLSearchParams();
  const urlCategory = searchParams.get("category") ?? "All";
  const [page, setPage] = reactExports.useState(1n);
  const [searchInput, setSearchInput] = reactExports.useState("");
  const [selectedCategory, setSelectedCategory] = reactExports.useState(
    CATEGORIES.includes(urlCategory) ? urlCategory : "All"
  );
  const [minPrice, setMinPrice] = reactExports.useState("");
  const [maxPrice, setMaxPrice] = reactExports.useState("");
  const [sort, setSort] = reactExports.useState("default");
  const [showFilters, setShowFilters] = reactExports.useState(false);
  const debouncedSearch = useDebounce(searchInput, 300);
  const didSyncRef = reactExports.useRef(false);
  reactExports.useEffect(() => {
    if (didSyncRef.current) return;
    didSyncRef.current = true;
    const param = new URLSearchParams(window.location.search).get("category");
    if (param && CATEGORIES.includes(param)) {
      setSelectedCategory(param);
    }
  }, []);
  const { data: productsPage, isLoading: pageLoading } = useQuery(
    {
      queryKey: ["products", "page", page],
      queryFn: async () => {
        if (!actor)
          return {
            items: [],
            total: 0n,
            page: 1n,
            pageSize: BigInt(PAGE_SIZE)
          };
        return actor.getProducts(page, BigInt(PAGE_SIZE));
      },
      enabled: !!actor && !isFetching
    }
  );
  const { data: searchResults, isFetching: searching } = useQuery({
    queryKey: ["products", "search", debouncedSearch],
    queryFn: async () => {
      if (!actor || !debouncedSearch.trim()) return [];
      return actor.searchProducts(debouncedSearch.trim());
    },
    enabled: !!actor && !isFetching && debouncedSearch.trim().length > 1
  });
  const { data: categoryResults, isFetching: catFetching } = useQuery({
    queryKey: ["products", "category", selectedCategory],
    queryFn: async () => {
      if (!actor || selectedCategory === "All") return [];
      return actor.getProductsByCategory(selectedCategory);
    },
    enabled: !!actor && !isFetching && selectedCategory !== "All"
  });
  const addToCartMutation = useMutation({
    mutationFn: async (productId) => {
      if (!actor) throw new Error("Not connected");
      return actor.addToCart(productId, 1n);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["cart"] });
      ue.success("Added to cart");
    },
    onError: () => {
      ue.error("Failed to add to cart");
    }
  });
  const rawProducts = reactExports.useMemo(() => {
    if (debouncedSearch.trim().length > 1) return searchResults ?? [];
    if (selectedCategory !== "All") return categoryResults ?? [];
    return (productsPage == null ? void 0 : productsPage.items) ?? [];
  }, [
    debouncedSearch,
    searchResults,
    selectedCategory,
    categoryResults,
    productsPage
  ]);
  const displayProducts = reactExports.useMemo(() => {
    let items = [...rawProducts];
    const min = minPrice ? Number.parseFloat(minPrice) * 100 : null;
    const max = maxPrice ? Number.parseFloat(maxPrice) * 100 : null;
    if (min !== null) items = items.filter((p) => Number(p.price) >= min);
    if (max !== null) items = items.filter((p) => Number(p.price) <= max);
    if (sort === "price_asc")
      items.sort((a, b) => Number(a.price) - Number(b.price));
    else if (sort === "price_desc")
      items.sort((a, b) => Number(b.price) - Number(a.price));
    else if (sort === "newest")
      items.sort((a, b) => Number(b.createdAt) - Number(a.createdAt));
    return items;
  }, [rawProducts, minPrice, maxPrice, sort]);
  const isFiltered = debouncedSearch.trim().length > 1 || selectedCategory !== "All";
  const totalPages = productsPage ? Math.ceil(Number(productsPage.total) / PAGE_SIZE) : 1;
  const isLoading = pageLoading || debouncedSearch.trim().length > 1 && searching || selectedCategory !== "All" && catFetching;
  function handleCategoryChange(cat) {
    setSelectedCategory(cat);
    setPage(1n);
    const params = new URLSearchParams(window.location.search);
    if (cat === "All") params.delete("category");
    else params.set("category", cat);
    const newUrl = `${window.location.pathname}${params.toString() ? `?${params.toString()}` : ""}`;
    window.history.replaceState(null, "", newUrl);
  }
  function handleAddToCart(e, product) {
    e.stopPropagation();
    if (!isAuthenticated) {
      ue.info("Sign in to add items to your cart", {
        action: { label: "Sign In", onClick: login }
      });
      return;
    }
    addToCartMutation.mutate(product.id);
  }
  const hasActiveFilters = selectedCategory !== "All" || searchInput.trim().length > 0 || minPrice !== "" || maxPrice !== "";
  function clearFilters() {
    setSearchInput("");
    setSelectedCategory("All");
    setMinPrice("");
    setMaxPrice("");
    setSort("default");
    window.history.replaceState(null, "", window.location.pathname);
  }
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(Layout, { children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "bg-card border-b", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("h1", { className: "font-display text-3xl font-bold text-foreground", children: "Product Catalog" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-muted-foreground mt-1", children: "Discover products available with your credit profile" })
    ] }) }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs(
      "div",
      {
        className: "max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8",
        "data-ocid": "products.page",
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-col sm:flex-row gap-3 mb-6", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "relative flex-1", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(Search, { className: "absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground pointer-events-none" }),
              searching && debouncedSearch.trim().length > 1 ? /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "absolute right-3 top-1/2 -translate-y-1/2 w-3.5 h-3.5 border-2 border-primary border-t-transparent rounded-full animate-spin" }) : searchInput ? /* @__PURE__ */ jsxRuntimeExports.jsx(
                "button",
                {
                  type: "button",
                  className: "absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground",
                  onClick: () => setSearchInput(""),
                  "aria-label": "Clear search",
                  children: /* @__PURE__ */ jsxRuntimeExports.jsx(X, { className: "w-3.5 h-3.5" })
                }
              ) : null,
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                Input,
                {
                  placeholder: "Search products…",
                  value: searchInput,
                  onChange: (e) => {
                    setSearchInput(e.target.value);
                    setPage(1n);
                  },
                  className: "pl-9 pr-9",
                  "data-ocid": "products.search_input"
                }
              )
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex gap-2", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsxs(
                Button,
                {
                  type: "button",
                  variant: "outline",
                  size: "sm",
                  className: "gap-2 h-10 px-4",
                  onClick: () => setShowFilters((v) => !v),
                  "data-ocid": "products.filter_toggle",
                  children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx(SlidersHorizontal, { className: "w-4 h-4" }),
                    /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "hidden sm:inline", children: "Filters" }),
                    hasActiveFilters && /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "w-1.5 h-1.5 rounded-full bg-primary" })
                  ]
                }
              ),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "relative", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(ArrowDownUp, { className: "absolute left-3 top-1/2 -translate-y-1/2 w-3.5 h-3.5 text-muted-foreground pointer-events-none" }),
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  "select",
                  {
                    value: sort,
                    onChange: (e) => setSort(e.target.value),
                    className: "h-10 pl-9 pr-3 text-sm bg-card border border-input rounded-md text-foreground focus:outline-none focus:ring-2 focus:ring-ring appearance-none cursor-pointer",
                    "data-ocid": "products.sort_select",
                    children: SORT_OPTIONS.map((opt) => /* @__PURE__ */ jsxRuntimeExports.jsx("option", { value: opt.value, children: opt.label }, opt.value))
                  }
                )
              ] })
            ] })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-1.5 overflow-x-auto pb-2 mb-4 scrollbar-hide", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(Funnel, { className: "w-3.5 h-3.5 text-muted-foreground shrink-0 mr-1" }),
            CATEGORIES.map((cat) => /* @__PURE__ */ jsxRuntimeExports.jsx(
              "button",
              {
                type: "button",
                onClick: () => handleCategoryChange(cat),
                className: `px-3.5 py-1.5 rounded-full text-sm font-medium whitespace-nowrap transition-colors duration-200 ${selectedCategory === cat ? "bg-primary text-primary-foreground shadow-sm" : "bg-muted text-muted-foreground hover:text-foreground hover:bg-secondary"}`,
                "data-ocid": `products.category_filter.${cat.toLowerCase()}`,
                children: cat
              },
              cat
            ))
          ] }),
          showFilters && /* @__PURE__ */ jsxRuntimeExports.jsxs(
            "div",
            {
              className: "bg-card border border-border rounded-xl p-5 mb-6 grid sm:grid-cols-2 gap-5",
              "data-ocid": "products.filter_panel",
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-2", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { className: "text-xs font-medium text-muted-foreground uppercase tracking-wider", children: "Price Range" }),
                  /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2", children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "relative flex-1", children: [
                      /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground text-sm", children: "$" }),
                      /* @__PURE__ */ jsxRuntimeExports.jsx(
                        Input,
                        {
                          type: "number",
                          placeholder: "Min",
                          value: minPrice,
                          onChange: (e) => setMinPrice(e.target.value),
                          className: "pl-6",
                          min: "0",
                          "data-ocid": "products.price_min_input"
                        }
                      )
                    ] }),
                    /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-muted-foreground text-sm", children: "–" }),
                    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "relative flex-1", children: [
                      /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground text-sm", children: "$" }),
                      /* @__PURE__ */ jsxRuntimeExports.jsx(
                        Input,
                        {
                          type: "number",
                          placeholder: "Max",
                          value: maxPrice,
                          onChange: (e) => setMaxPrice(e.target.value),
                          className: "pl-6",
                          min: "0",
                          "data-ocid": "products.price_max_input"
                        }
                      )
                    ] })
                  ] })
                ] }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex items-end", children: hasActiveFilters && /* @__PURE__ */ jsxRuntimeExports.jsxs(
                  Button,
                  {
                    type: "button",
                    variant: "ghost",
                    size: "sm",
                    onClick: clearFilters,
                    className: "gap-1.5 text-muted-foreground hover:text-destructive",
                    "data-ocid": "products.clear_filters_button",
                    children: [
                      /* @__PURE__ */ jsxRuntimeExports.jsx(X, { className: "w-3.5 h-3.5" }),
                      "Clear all filters"
                    ]
                  }
                ) })
              ]
            }
          ),
          !isLoading && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between mb-5", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm text-muted-foreground", children: displayProducts.length > 0 ? `${displayProducts.length} product${displayProducts.length !== 1 ? "s" : ""} found` : null }),
            hasActiveFilters && /* @__PURE__ */ jsxRuntimeExports.jsx(
              "button",
              {
                type: "button",
                onClick: clearFilters,
                className: "text-xs text-primary hover:underline",
                "data-ocid": "products.clear_inline_button",
                children: "Clear filters"
              }
            )
          ] }),
          isLoading ? /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6", children: Array.from({ length: 8 }, (_, i) => i).map((i) => (
            // biome-ignore lint/suspicious/noArrayIndexKey: skeleton loading placeholder
            /* @__PURE__ */ jsxRuntimeExports.jsx(ProductCardSkeleton, {}, i)
          )) }) : displayProducts.length === 0 ? /* @__PURE__ */ jsxRuntimeExports.jsxs(
            "div",
            {
              className: "flex flex-col items-center justify-center py-28 gap-4 bg-card rounded-2xl border border-border",
              "data-ocid": "products.empty_state",
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-16 h-16 rounded-full bg-muted flex items-center justify-center", children: /* @__PURE__ */ jsxRuntimeExports.jsx(Package, { className: "w-8 h-8 text-muted-foreground" }) }),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "text-center", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-lg font-semibold text-foreground", children: "No products found" }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm text-muted-foreground mt-1", children: "Try adjusting your search or filters" })
                ] }),
                hasActiveFilters && /* @__PURE__ */ jsxRuntimeExports.jsx(
                  Button,
                  {
                    type: "button",
                    variant: "outline",
                    size: "sm",
                    onClick: clearFilters,
                    "data-ocid": "products.empty_state_clear_button",
                    children: "Clear filters"
                  }
                )
              ]
            }
          ) : /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6", children: displayProducts.map((product, i) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
            Card,
            {
              className: "overflow-hidden hover:shadow-md transition-all duration-200 cursor-pointer group border border-border bg-card",
              "data-ocid": `products.item.${i + 1}`,
              onClick: () => navigate({
                to: "/products/$productId",
                params: { productId: product.id.toString() }
              }),
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "h-52 overflow-hidden bg-muted", children: /* @__PURE__ */ jsxRuntimeExports.jsx(
                  "img",
                  {
                    src: product.imageUrl || productImage(product.id),
                    alt: product.name,
                    className: "w-full h-full object-cover group-hover:scale-105 transition-transform duration-300",
                    onError: (e) => {
                      e.currentTarget.src = productImage(
                        product.id
                      );
                    }
                  }
                ) }),
                /* @__PURE__ */ jsxRuntimeExports.jsxs(CardContent, { className: "p-4", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-start justify-between gap-2 mb-1.5", children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "font-medium text-foreground text-sm line-clamp-2 leading-snug min-w-0", children: product.name }),
                    /* @__PURE__ */ jsxRuntimeExports.jsx(
                      Badge,
                      {
                        variant: "secondary",
                        className: "shrink-0 text-xs font-medium",
                        children: product.category
                      }
                    )
                  ] }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground line-clamp-2 mb-3", children: product.description }),
                  /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between mb-3", children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "font-display font-bold text-lg text-foreground", children: [
                      "$",
                      (Number(product.price) / 100).toFixed(2)
                    ] }),
                    /* @__PURE__ */ jsxRuntimeExports.jsx(
                      "span",
                      {
                        className: `text-xs font-medium ${product.stock > 0n ? "text-muted-foreground" : "text-destructive"}`,
                        children: product.stock > 0n ? `${product.stock} in stock` : "Out of stock"
                      }
                    )
                  ] }),
                  isAuthenticated ? /* @__PURE__ */ jsxRuntimeExports.jsxs(
                    Button,
                    {
                      type: "button",
                      className: "w-full gap-2",
                      size: "sm",
                      disabled: product.stock === 0n || addToCartMutation.isPending,
                      onClick: (e) => handleAddToCart(e, product),
                      "data-ocid": `products.add_to_cart_button.${i + 1}`,
                      children: [
                        /* @__PURE__ */ jsxRuntimeExports.jsx(ShoppingCart, { className: "w-3.5 h-3.5" }),
                        "Add to Cart"
                      ]
                    }
                  ) : /* @__PURE__ */ jsxRuntimeExports.jsx(
                    Button,
                    {
                      type: "button",
                      variant: "outline",
                      className: "w-full gap-2",
                      size: "sm",
                      onClick: (e) => {
                        e.stopPropagation();
                        navigate({
                          to: "/products/$productId",
                          params: { productId: product.id.toString() }
                        });
                      },
                      "data-ocid": `products.view_details_button.${i + 1}`,
                      children: "View Details"
                    }
                  )
                ] })
              ]
            },
            product.id.toString()
          )) }),
          !isFiltered && totalPages > 1 && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-center gap-3 mt-10", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs(
              Button,
              {
                type: "button",
                variant: "outline",
                size: "sm",
                onClick: () => {
                  setPage((p) => p > 1n ? p - 1n : 1n);
                  window.scrollTo({ top: 0, behavior: "smooth" });
                },
                disabled: page <= 1n,
                "data-ocid": "products.pagination_prev",
                children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(ChevronLeft, { className: "w-4 h-4 mr-1" }),
                  "Previous"
                ]
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex items-center gap-1", children: Array.from({ length: Math.min(totalPages, 7) }, (_, i) => {
              const p = i + 1;
              return /* @__PURE__ */ jsxRuntimeExports.jsx(
                "button",
                {
                  type: "button",
                  onClick: () => {
                    setPage(BigInt(p));
                    window.scrollTo({ top: 0, behavior: "smooth" });
                  },
                  className: `w-8 h-8 rounded-md text-sm font-medium transition-colors ${Number(page) === p ? "bg-primary text-primary-foreground" : "text-muted-foreground hover:bg-muted"}`,
                  "data-ocid": `products.pagination_page.${p}`,
                  children: p
                },
                p
              );
            }) }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs(
              Button,
              {
                type: "button",
                variant: "outline",
                size: "sm",
                onClick: () => {
                  setPage((p) => p + 1n);
                  window.scrollTo({ top: 0, behavior: "smooth" });
                },
                disabled: Number(page) >= totalPages,
                "data-ocid": "products.pagination_next",
                children: [
                  "Next",
                  /* @__PURE__ */ jsxRuntimeExports.jsx(ChevronRight, { className: "w-4 h-4 ml-1" })
                ]
              }
            )
          ] })
        ]
      }
    )
  ] });
}
export {
  Products as default
};
