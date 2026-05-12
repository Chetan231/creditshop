import { c as createLucideIcon, k as useParams, a as useActor, u as useAuth, g as useQueryClient, b as useNavigate, r as reactExports, d as useQuery, j as jsxRuntimeExports, L as Layout, e as Link, S as Skeleton, B as Button, h as ShoppingCart, i as ue, f as createActor } from "./index-BcZvs3Jn.js";
import { B as Badge } from "./badge-CMGb7MT0.js";
import { S as Separator } from "./separator-CcDIlBsh.js";
import { u as useMutation } from "./useMutation-eaTjzcwi.js";
import { H as House } from "./house-DDXjV7vF.js";
import { C as ChevronRight } from "./chevron-right-BEPQ2J8I.js";
import { A as ArrowLeft } from "./arrow-left-T-8uLOWO.js";
import { P as Package } from "./package-BGtNIpVV.js";
import { C as CircleCheck } from "./circle-check-MmDomUh7.js";
import { M as Minus } from "./minus-JNibwMku.js";
import { P as Plus } from "./plus-GE77CvLt.js";
import "./index-s2Xs4gJN.js";
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode = [
  ["circle", { cx: "12", cy: "12", r: "10", key: "1mglay" }],
  ["path", { d: "m15 9-6 6", key: "1uzhvr" }],
  ["path", { d: "m9 9 6 6", key: "z0biqf" }]
];
const CircleX = createLucideIcon("circle-x", __iconNode);
function ProductDetailSkeleton() {
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid md:grid-cols-2 gap-10 lg:gap-16", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-[480px] w-full rounded-2xl" }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-col gap-4 pt-2", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex gap-2", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-6 w-20 rounded-full" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-6 w-16 rounded-full" })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-9 w-3/4" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-4 w-full" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-4 w-5/6" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-4 w-4/6" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-px w-full mt-2" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-10 w-28" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-5 w-36" }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex gap-3 mt-2", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-10 w-28 rounded-lg" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-10 flex-1 rounded-lg" })
      ] })
    ] })
  ] });
}
function ProductDetail() {
  const { productId } = useParams({ from: "/products/$productId" });
  const { actor, isFetching } = useActor(createActor);
  const { isAuthenticated, login } = useAuth();
  const queryClient = useQueryClient();
  const navigate = useNavigate();
  const [qty, setQty] = reactExports.useState(1);
  const { data: product, isLoading } = useQuery({
    queryKey: ["product", productId],
    queryFn: async () => {
      if (!actor) return null;
      return actor.getProduct(BigInt(productId));
    },
    enabled: !!actor && !isFetching
  });
  const addMutation = useMutation({
    mutationFn: async () => {
      if (!actor) throw new Error("Not connected");
      await actor.addToCart(BigInt(productId), BigInt(qty));
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["cart"] });
      ue.success(`${(product == null ? void 0 : product.name) ?? "Item"} added to cart!`, {
        description: `Quantity: ${qty}`
      });
    },
    onError: () => ue.error("Failed to add to cart. Please try again.")
  });
  const isOutOfStock = product ? product.stock === 0n : false;
  const maxQty = product ? Math.min(Number(product.stock), 10) : 10;
  return /* @__PURE__ */ jsxRuntimeExports.jsx(Layout, { children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
    "div",
    {
      className: "max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-8",
      "data-ocid": "product_detail.page",
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs(
          "nav",
          {
            className: "flex items-center gap-1 text-sm text-muted-foreground mb-8",
            "aria-label": "Breadcrumb",
            "data-ocid": "product_detail.breadcrumb",
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsxs(
                Link,
                {
                  to: "/",
                  className: "flex items-center gap-1 hover:text-foreground transition-colors duration-200",
                  "data-ocid": "product_detail.breadcrumb_home",
                  children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx(House, { className: "w-3.5 h-3.5" }),
                    "Home"
                  ]
                }
              ),
              /* @__PURE__ */ jsxRuntimeExports.jsx(ChevronRight, { className: "w-3.5 h-3.5 shrink-0" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                Link,
                {
                  to: "/products",
                  search: { category: void 0 },
                  className: "hover:text-foreground transition-colors duration-200",
                  "data-ocid": "product_detail.breadcrumb_products",
                  children: "Products"
                }
              ),
              /* @__PURE__ */ jsxRuntimeExports.jsx(ChevronRight, { className: "w-3.5 h-3.5 shrink-0" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-foreground font-medium truncate max-w-[180px]", children: isLoading ? /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-4 w-24 inline-block" }) : (product == null ? void 0 : product.name) ?? "Product" })
            ]
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsxs(
          "button",
          {
            type: "button",
            onClick: () => navigate({ to: "/products", search: { category: void 0 } }),
            className: "inline-flex items-center gap-1.5 text-sm text-muted-foreground hover:text-foreground mb-6 transition-colors duration-200 group",
            "data-ocid": "product_detail.back_button",
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(ArrowLeft, { className: "w-4 h-4 group-hover:-translate-x-0.5 transition-transform duration-200" }),
              "Back to Products"
            ]
          }
        ),
        isLoading ? /* @__PURE__ */ jsxRuntimeExports.jsx(ProductDetailSkeleton, {}) : !product ? /* @__PURE__ */ jsxRuntimeExports.jsxs(
          "div",
          {
            className: "flex flex-col items-center py-28 gap-5 text-center",
            "data-ocid": "product_detail.empty_state",
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-20 h-20 rounded-2xl bg-muted flex items-center justify-center", children: /* @__PURE__ */ jsxRuntimeExports.jsx(Package, { className: "w-10 h-10 text-muted-foreground" }) }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xl font-display font-semibold text-foreground mb-1", children: "Product Not Found" }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-muted-foreground text-sm", children: "This product doesn't exist or may have been removed." })
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs(
                Button,
                {
                  variant: "outline",
                  onClick: () => navigate({ to: "/products", search: { category: void 0 } }),
                  className: "mt-2",
                  "data-ocid": "product_detail.back_to_products_button",
                  children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx(ArrowLeft, { className: "w-4 h-4 mr-2" }),
                    "Browse All Products"
                  ]
                }
              )
            ]
          }
        ) : /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid md:grid-cols-2 gap-10 lg:gap-16", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "div",
            {
              className: "rounded-2xl bg-muted overflow-hidden flex items-center justify-center h-[480px] border border-border",
              "data-ocid": "product_detail.image",
              children: product.imageUrl ? /* @__PURE__ */ jsxRuntimeExports.jsx(
                "img",
                {
                  src: product.imageUrl,
                  alt: product.name,
                  className: "w-full h-full object-cover"
                }
              ) : /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-col items-center gap-3 text-muted-foreground", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(Package, { className: "w-16 h-16" }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-sm", children: "No image available" })
              ] })
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-col", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs(
              "div",
              {
                className: "flex items-center gap-2 mb-3",
                "data-ocid": "product_detail.badges",
                children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(Badge, { variant: "secondary", className: "capitalize", children: product.category }),
                  isOutOfStock ? /* @__PURE__ */ jsxRuntimeExports.jsxs(Badge, { variant: "destructive", className: "gap-1", children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx(CircleX, { className: "w-3 h-3" }),
                    "Out of Stock"
                  ] }) : /* @__PURE__ */ jsxRuntimeExports.jsxs(
                    Badge,
                    {
                      variant: "outline",
                      className: "gap-1 border-green-600/40 text-green-700 bg-green-50 dark:text-green-400 dark:bg-green-950/40",
                      children: [
                        /* @__PURE__ */ jsxRuntimeExports.jsx(CircleCheck, { className: "w-3 h-3" }),
                        "In Stock"
                      ]
                    }
                  )
                ]
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsx("h1", { className: "font-display text-3xl lg:text-4xl font-bold text-foreground leading-tight mb-4", children: product.name }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-muted-foreground leading-relaxed mb-6", children: product.description }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(Separator, { className: "mb-6" }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-end justify-between mb-6", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm text-muted-foreground mb-1", children: "Price" }),
                /* @__PURE__ */ jsxRuntimeExports.jsxs(
                  "p",
                  {
                    className: "font-display text-4xl font-bold text-foreground",
                    "data-ocid": "product_detail.price",
                    children: [
                      "$",
                      (Number(product.price) / 100).toFixed(2)
                    ]
                  }
                )
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "text-right", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm text-muted-foreground mb-1", children: "Availability" }),
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  "p",
                  {
                    className: `text-sm font-medium ${isOutOfStock ? "text-destructive" : "text-green-700 dark:text-green-400"}`,
                    "data-ocid": "product_detail.stock_status",
                    children: isOutOfStock ? "Out of Stock" : `In Stock (${Number(product.stock)} left)`
                  }
                )
              ] })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-4", children: [
              !isOutOfStock && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-3", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-sm font-medium text-foreground min-w-[5rem]", children: "Quantity:" }),
                /* @__PURE__ */ jsxRuntimeExports.jsxs(
                  "div",
                  {
                    className: "flex items-center rounded-lg border border-input overflow-hidden bg-background",
                    "data-ocid": "product_detail.qty_selector",
                    children: [
                      /* @__PURE__ */ jsxRuntimeExports.jsx(
                        "button",
                        {
                          type: "button",
                          onClick: () => setQty((q) => Math.max(1, q - 1)),
                          disabled: qty <= 1,
                          className: "p-2.5 hover:bg-muted transition-colors duration-200 disabled:opacity-40 disabled:cursor-not-allowed",
                          "aria-label": "Decrease quantity",
                          "data-ocid": "product_detail.qty_decrease",
                          children: /* @__PURE__ */ jsxRuntimeExports.jsx(Minus, { className: "w-3.5 h-3.5" })
                        }
                      ),
                      /* @__PURE__ */ jsxRuntimeExports.jsx(
                        "span",
                        {
                          className: "px-5 py-2 text-sm font-semibold min-w-[3rem] text-center tabular-nums border-x border-input",
                          "data-ocid": "product_detail.qty_display",
                          children: qty
                        }
                      ),
                      /* @__PURE__ */ jsxRuntimeExports.jsx(
                        "button",
                        {
                          type: "button",
                          onClick: () => setQty((q) => Math.min(maxQty, q + 1)),
                          disabled: qty >= maxQty,
                          className: "p-2.5 hover:bg-muted transition-colors duration-200 disabled:opacity-40 disabled:cursor-not-allowed",
                          "aria-label": "Increase quantity",
                          "data-ocid": "product_detail.qty_increase",
                          children: /* @__PURE__ */ jsxRuntimeExports.jsx(Plus, { className: "w-3.5 h-3.5" })
                        }
                      )
                    ]
                  }
                ),
                maxQty < 10 && /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "text-xs text-muted-foreground", children: [
                  "Max ",
                  maxQty
                ] })
              ] }),
              isAuthenticated ? /* @__PURE__ */ jsxRuntimeExports.jsxs(
                Button,
                {
                  size: "lg",
                  onClick: () => addMutation.mutate(),
                  disabled: isOutOfStock || addMutation.isPending,
                  className: "gap-2 w-full",
                  "data-ocid": "product_detail.add_to_cart_button",
                  children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx(ShoppingCart, { className: "w-4 h-4" }),
                    addMutation.isPending ? "Adding to Cart…" : isOutOfStock ? "Out of Stock" : "Add to Cart"
                  ]
                }
              ) : /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-2", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsxs(
                  Button,
                  {
                    size: "lg",
                    onClick: login,
                    disabled: isOutOfStock,
                    className: "gap-2 w-full",
                    "data-ocid": "product_detail.login_button",
                    children: [
                      /* @__PURE__ */ jsxRuntimeExports.jsx(ShoppingCart, { className: "w-4 h-4" }),
                      isOutOfStock ? "Out of Stock" : "Login to Purchase"
                    ]
                  }
                ),
                !isOutOfStock && /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-center text-muted-foreground", children: "Sign in with Internet Identity to add items to your cart" })
              ] }),
              addMutation.isSuccess && /* @__PURE__ */ jsxRuntimeExports.jsxs(
                "p",
                {
                  className: "text-sm text-green-700 dark:text-green-400 flex items-center gap-1.5",
                  "data-ocid": "product_detail.success_state",
                  children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx(CircleCheck, { className: "w-4 h-4" }),
                    "Added to your cart!"
                  ]
                }
              )
            ] })
          ] })
        ] })
      ]
    }
  ) });
}
export {
  ProductDetail as default
};
