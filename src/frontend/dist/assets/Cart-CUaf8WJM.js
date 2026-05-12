import { a as useActor, g as useQueryClient, b as useNavigate, u as useAuth, d as useQuery, j as jsxRuntimeExports, L as Layout, B as Button, l as LogIn, S as Skeleton, h as ShoppingCart, e as Link, i as ue, f as createActor } from "./index-BcZvs3Jn.js";
import { C as Card, a as CardContent } from "./card-BMWOneX-.js";
import { S as Separator } from "./separator-CcDIlBsh.js";
import { u as useMutation } from "./useMutation-eaTjzcwi.js";
import { P as Package } from "./package-BGtNIpVV.js";
import { M as Minus } from "./minus-JNibwMku.js";
import { P as Plus } from "./plus-GE77CvLt.js";
import { T as Trash2 } from "./trash-2-jJLQwrJA.js";
import { A as ArrowRight } from "./arrow-right-BHMZ1VPD.js";
import "./index-s2Xs4gJN.js";
const TAX_RATE = 0.08;
function CartItemSkeleton() {
  return /* @__PURE__ */ jsxRuntimeExports.jsx(Card, { className: "overflow-hidden", children: /* @__PURE__ */ jsxRuntimeExports.jsxs(CardContent, { className: "p-4 flex items-center gap-4", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "w-16 h-16 rounded-lg shrink-0" }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex-1 space-y-2", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-4 w-3/5" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-3 w-2/5" })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-8 w-24" }),
    /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-6 w-14" }),
    /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-6 w-6 rounded" })
  ] }) });
}
function Cart() {
  const { actor, isFetching } = useActor(createActor);
  const queryClient = useQueryClient();
  const navigate = useNavigate();
  const { isAuthenticated, login } = useAuth();
  const { data: items = [], isLoading } = useQuery({
    queryKey: ["cart"],
    queryFn: async () => actor ? actor.getCart() : [],
    enabled: !!actor && !isFetching && isAuthenticated
  });
  const removeMutation = useMutation({
    mutationFn: async (productId) => {
      if (!actor) throw new Error("Not connected");
      await actor.removeFromCart(productId);
    },
    onSuccess: () => queryClient.invalidateQueries({ queryKey: ["cart"] }),
    onError: () => ue.error("Failed to remove item")
  });
  const updateMutation = useMutation({
    mutationFn: async ({
      productId,
      qty
    }) => {
      if (!actor) throw new Error("Not connected");
      await actor.updateCartQuantity(productId, qty);
    },
    onSuccess: () => queryClient.invalidateQueries({ queryKey: ["cart"] }),
    onError: () => ue.error("Failed to update quantity")
  });
  const clearMutation = useMutation({
    mutationFn: async () => {
      if (!actor) throw new Error("Not connected");
      await actor.clearCart();
    },
    onSuccess: () => queryClient.invalidateQueries({ queryKey: ["cart"] }),
    onError: () => ue.error("Failed to clear cart")
  });
  const subtotal = items.reduce(
    (sum, item) => {
      var _a;
      return sum + Number(((_a = item.product) == null ? void 0 : _a.price) ?? 0n) * Number(item.quantity);
    },
    0
  );
  const tax = Math.round(subtotal * TAX_RATE);
  const total = subtotal + tax;
  const handleCheckout = () => {
    if (!isAuthenticated) {
      ue.info("Please sign in to proceed to checkout");
      login();
      return;
    }
    navigate({ to: "/checkout" });
  };
  return /* @__PURE__ */ jsxRuntimeExports.jsx(Layout, { children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
    "div",
    {
      className: "max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-10",
      "data-ocid": "cart.page",
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between mb-8", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("h1", { className: "font-display text-3xl font-bold text-foreground", children: "Shopping Cart" }),
            items.length > 0 && /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-muted-foreground mt-1 text-sm", children: [
              items.length,
              " item",
              items.length !== 1 ? "s" : "",
              " in your cart"
            ] })
          ] }),
          items.length > 0 && /* @__PURE__ */ jsxRuntimeExports.jsx(
            Button,
            {
              variant: "ghost",
              size: "sm",
              onClick: () => clearMutation.mutate(),
              disabled: clearMutation.isPending,
              className: "text-muted-foreground hover:text-destructive transition-colors duration-200",
              "data-ocid": "cart.clear_button",
              children: "Clear All"
            }
          )
        ] }),
        !isAuthenticated && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mb-6 flex items-center gap-3 p-4 rounded-lg bg-primary/5 border border-primary/20", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(LogIn, { className: "w-5 h-5 text-primary shrink-0" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm text-foreground flex-1", children: "Sign in to sync your cart and proceed to checkout" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            Button,
            {
              size: "sm",
              onClick: login,
              className: "shrink-0",
              "data-ocid": "cart.login_button",
              children: "Sign In"
            }
          )
        ] }),
        isLoading ? /* @__PURE__ */ jsxRuntimeExports.jsxs(
          "div",
          {
            className: "grid lg:grid-cols-3 gap-8",
            "data-ocid": "cart.loading_state",
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "lg:col-span-2 space-y-3", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(CartItemSkeleton, {}),
                /* @__PURE__ */ jsxRuntimeExports.jsx(CartItemSkeleton, {}),
                /* @__PURE__ */ jsxRuntimeExports.jsx(CartItemSkeleton, {})
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("div", { children: /* @__PURE__ */ jsxRuntimeExports.jsx(Card, { children: /* @__PURE__ */ jsxRuntimeExports.jsxs(CardContent, { className: "p-6 space-y-4", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-5 w-32" }),
                /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-px w-full" }),
                /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-4 w-full" }),
                /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-4 w-full" }),
                /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-4 w-full" }),
                /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-10 w-full" })
              ] }) }) })
            ]
          }
        ) : items.length === 0 ? (
          /* Empty state */
          /* @__PURE__ */ jsxRuntimeExports.jsxs(
            "div",
            {
              className: "flex flex-col items-center py-24 gap-4",
              "data-ocid": "cart.empty_state",
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-20 h-20 rounded-full bg-muted flex items-center justify-center", children: /* @__PURE__ */ jsxRuntimeExports.jsx(ShoppingCart, { className: "w-9 h-9 text-muted-foreground" }) }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xl font-semibold text-foreground", children: "Your cart is empty" }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-muted-foreground text-center max-w-xs", children: "Browse our products and add items to get started with your purchase" }),
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  Button,
                  {
                    asChild: true,
                    className: "gap-2 mt-2",
                    "data-ocid": "cart.browse_button",
                    children: /* @__PURE__ */ jsxRuntimeExports.jsxs(Link, { to: "/products", search: { category: void 0 }, children: [
                      /* @__PURE__ */ jsxRuntimeExports.jsx(Package, { className: "w-4 h-4" }),
                      " Browse Products"
                    ] })
                  }
                )
              ]
            }
          )
        ) : (
          /* Cart with items */
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid lg:grid-cols-3 gap-8", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "lg:col-span-2 space-y-3", children: items.map((item, i) => {
              var _a, _b, _c, _d, _e, _f;
              return /* @__PURE__ */ jsxRuntimeExports.jsx(
                Card,
                {
                  className: "overflow-hidden border-border",
                  "data-ocid": `cart.item.${i + 1}`,
                  children: /* @__PURE__ */ jsxRuntimeExports.jsxs(CardContent, { className: "p-4 flex items-center gap-4", children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-16 h-16 rounded-lg bg-muted flex items-center justify-center shrink-0 overflow-hidden border border-border", children: ((_a = item.product) == null ? void 0 : _a.imageUrl) ? /* @__PURE__ */ jsxRuntimeExports.jsx(
                      "img",
                      {
                        src: item.product.imageUrl,
                        alt: ((_b = item.product) == null ? void 0 : _b.name) ?? "Product",
                        className: "w-full h-full object-cover"
                      }
                    ) : /* @__PURE__ */ jsxRuntimeExports.jsx(Package, { className: "w-7 h-7 text-muted-foreground" }) }),
                    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex-1 min-w-0", children: [
                      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-medium text-foreground truncate", children: ((_c = item.product) == null ? void 0 : _c.name) ?? `Product #${item.productId}` }),
                      ((_d = item.product) == null ? void 0 : _d.category) && /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground mt-0.5 uppercase tracking-wide", children: item.product.category }),
                      /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-sm text-muted-foreground mt-0.5", children: [
                        "$",
                        (Number(((_e = item.product) == null ? void 0 : _e.price) ?? 0n) / 100).toFixed(2),
                        " ",
                        "each"
                      ] })
                    ] }),
                    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center border border-border rounded-lg overflow-hidden shrink-0", children: [
                      /* @__PURE__ */ jsxRuntimeExports.jsx(
                        "button",
                        {
                          type: "button",
                          onClick: () => item.quantity > 1n ? updateMutation.mutate({
                            productId: item.productId,
                            qty: item.quantity - 1n
                          }) : removeMutation.mutate(item.productId),
                          disabled: updateMutation.isPending || removeMutation.isPending,
                          className: "p-2 hover:bg-muted transition-colors duration-200 disabled:opacity-50",
                          "aria-label": "Decrease quantity",
                          "data-ocid": `cart.qty_decrease.${i + 1}`,
                          children: /* @__PURE__ */ jsxRuntimeExports.jsx(Minus, { className: "w-3 h-3" })
                        }
                      ),
                      /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "px-3 py-1.5 text-sm font-semibold min-w-[2.25rem] text-center", children: item.quantity.toString() }),
                      /* @__PURE__ */ jsxRuntimeExports.jsx(
                        "button",
                        {
                          type: "button",
                          onClick: () => updateMutation.mutate({
                            productId: item.productId,
                            qty: item.quantity + 1n
                          }),
                          disabled: updateMutation.isPending,
                          className: "p-2 hover:bg-muted transition-colors duration-200 disabled:opacity-50",
                          "aria-label": "Increase quantity",
                          "data-ocid": `cart.qty_increase.${i + 1}`,
                          children: /* @__PURE__ */ jsxRuntimeExports.jsx(Plus, { className: "w-3 h-3" })
                        }
                      )
                    ] }),
                    /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "font-semibold text-foreground w-20 text-right shrink-0", children: [
                      "$",
                      (Number(((_f = item.product) == null ? void 0 : _f.price) ?? 0n) * Number(item.quantity) / 100).toFixed(2)
                    ] }),
                    /* @__PURE__ */ jsxRuntimeExports.jsx(
                      "button",
                      {
                        type: "button",
                        onClick: () => removeMutation.mutate(item.productId),
                        disabled: removeMutation.isPending,
                        className: "p-1.5 text-muted-foreground hover:text-destructive transition-colors duration-200 disabled:opacity-50 shrink-0",
                        "aria-label": "Remove item",
                        "data-ocid": `cart.delete_button.${i + 1}`,
                        children: /* @__PURE__ */ jsxRuntimeExports.jsx(Trash2, { className: "w-4 h-4" })
                      }
                    )
                  ] })
                },
                item.productId.toString()
              );
            }) }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { children: /* @__PURE__ */ jsxRuntimeExports.jsx(Card, { className: "sticky top-24", children: /* @__PURE__ */ jsxRuntimeExports.jsxs(CardContent, { className: "p-6 space-y-4", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "font-display font-semibold text-lg text-foreground", children: "Order Summary" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx(Separator, {}),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-3 text-sm", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex justify-between", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "text-muted-foreground", children: [
                    "Subtotal (",
                    items.length,
                    " item",
                    items.length !== 1 ? "s" : "",
                    ")"
                  ] }),
                  /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "font-medium text-foreground", children: [
                    "$",
                    (subtotal / 100).toFixed(2)
                  ] })
                ] }),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex justify-between", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-muted-foreground", children: "Estimated Tax (8%)" }),
                  /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "font-medium text-foreground", children: [
                    "$",
                    (tax / 100).toFixed(2)
                  ] })
                ] }),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex justify-between", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-muted-foreground", children: "Shipping" }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-primary font-medium", children: "Free" })
                ] })
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsx(Separator, {}),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex justify-between font-display font-bold", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-foreground", children: "Total" }),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "text-foreground text-xl", children: [
                  "$",
                  (total / 100).toFixed(2)
                ] })
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs(
                Button,
                {
                  className: "w-full gap-2",
                  size: "lg",
                  onClick: handleCheckout,
                  "data-ocid": "cart.checkout_button",
                  children: [
                    "Proceed to Checkout ",
                    /* @__PURE__ */ jsxRuntimeExports.jsx(ArrowRight, { className: "w-4 h-4" })
                  ]
                }
              ),
              !isAuthenticated && /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground text-center", children: "Sign in required to checkout" })
            ] }) }) })
          ] })
        )
      ]
    }
  ) });
}
export {
  Cart as default
};
