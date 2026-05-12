import { c as createLucideIcon, a as useActor, g as useQueryClient, b as useNavigate, r as reactExports, d as useQuery, j as jsxRuntimeExports, L as Layout, B as Button, C as CreditCard, i as ue, f as createActor } from "./index-BcZvs3Jn.js";
import { B as Badge } from "./badge-CMGb7MT0.js";
import { C as Card, b as CardHeader, c as CardTitle, a as CardContent } from "./card-BMWOneX-.js";
import { L as Label, I as Input } from "./label-DWajNdjE.js";
import { S as Separator } from "./separator-CcDIlBsh.js";
import { u as useMutation } from "./useMutation-eaTjzcwi.js";
import { C as CircleCheck } from "./circle-check-MmDomUh7.js";
import { P as Package } from "./package-BGtNIpVV.js";
import "./index-s2Xs4gJN.js";
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode$1 = [["path", { d: "M21 12a9 9 0 1 1-6.219-8.56", key: "13zald" }]];
const LoaderCircle = createLucideIcon("loader-circle", __iconNode$1);
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode = [
  [
    "path",
    {
      d: "M12.586 2.586A2 2 0 0 0 11.172 2H4a2 2 0 0 0-2 2v7.172a2 2 0 0 0 .586 1.414l8.704 8.704a2.426 2.426 0 0 0 3.42 0l6.58-6.58a2.426 2.426 0 0 0 0-3.42z",
      key: "vktsd0"
    }
  ],
  ["circle", { cx: "7.5", cy: "7.5", r: ".5", fill: "currentColor", key: "kqv944" }]
];
const Tag = createLucideIcon("tag", __iconNode);
const VALID_COUPONS = {
  SAVE10: 0.1,
  WELCOME20: 0.2,
  DEAL30: 0.3
};
const TAX_RATE = 0.08;
function formatPrice(cents) {
  return (cents / 100).toFixed(2);
}
function Checkout() {
  const { actor, isFetching } = useActor(createActor);
  const queryClient = useQueryClient();
  const navigate = useNavigate();
  const [couponInput, setCouponInput] = reactExports.useState("");
  const [appliedCoupon, setAppliedCoupon] = reactExports.useState(null);
  const [discountRate, setDiscountRate] = reactExports.useState(0);
  const [placed, setPlaced] = reactExports.useState(null);
  const [cardNumber, setCardNumber] = reactExports.useState("");
  const [cardExpiry, setCardExpiry] = reactExports.useState("");
  const [cardCvv, setCardCvv] = reactExports.useState("");
  const [cardName, setCardName] = reactExports.useState("");
  const { data: items = [] } = useQuery({
    queryKey: ["cart"],
    queryFn: async () => actor ? actor.getCart() : [],
    enabled: !!actor && !isFetching
  });
  const subtotal = items.reduce(
    (sum, item) => {
      var _a;
      return sum + Number(((_a = item.product) == null ? void 0 : _a.price) ?? 0n) * Number(item.quantity);
    },
    0
  );
  const discount = Math.round(subtotal * discountRate);
  const discountedSubtotal = subtotal - discount;
  const tax = Math.round(discountedSubtotal * TAX_RATE);
  const total = discountedSubtotal + tax;
  const handleApplyCoupon = () => {
    const code = couponInput.trim().toUpperCase();
    if (!code) {
      ue.error("Please enter a coupon code");
      return;
    }
    const rate = VALID_COUPONS[code];
    if (rate !== void 0) {
      setAppliedCoupon(code);
      setDiscountRate(rate);
      ue.success(
        `Coupon applied! ${Math.round(rate * 100)}% discount unlocked.`
      );
    } else {
      setAppliedCoupon(null);
      setDiscountRate(0);
      ue.error("Invalid coupon code. Try SAVE10, WELCOME20, or DEAL30.");
    }
  };
  const orderMutation = useMutation({
    mutationFn: async () => {
      if (!actor) throw new Error("Not connected");
      const order = await actor.createOrder(appliedCoupon ?? null);
      return order;
    },
    onSuccess: (order) => {
      queryClient.invalidateQueries({ queryKey: ["cart"] });
      queryClient.invalidateQueries({ queryKey: ["orders"] });
      if (order) {
        setPlaced(order);
        ue.success(`Order #${order.id} placed successfully!`);
        setTimeout(() => navigate({ to: "/orders" }), 2500);
      }
    },
    onError: () => ue.error("Failed to place order. Please try again.")
  });
  const handleCardNumberChange = (val) => {
    const digits = val.replace(/\D/g, "").slice(0, 16);
    const formatted = digits.replace(/(\d{4})(?=\d)/g, "$1 ");
    setCardNumber(formatted);
  };
  const handleExpiryChange = (val) => {
    const digits = val.replace(/\D/g, "").slice(0, 4);
    const formatted = digits.length > 2 ? `${digits.slice(0, 2)}/${digits.slice(2)}` : digits;
    setCardExpiry(formatted);
  };
  if (placed) {
    return /* @__PURE__ */ jsxRuntimeExports.jsx(Layout, { children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
      "div",
      {
        className: "max-w-lg mx-auto px-4 sm:px-6 py-24 text-center",
        "data-ocid": "checkout.success_state",
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-20 h-20 rounded-full bg-primary/10 flex items-center justify-center mx-auto mb-6", children: /* @__PURE__ */ jsxRuntimeExports.jsx(CircleCheck, { className: "w-10 h-10 text-primary" }) }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("h1", { className: "font-display text-3xl font-bold text-foreground mb-3", children: "Order Confirmed!" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-muted-foreground text-lg mb-2", children: "Thank you for your purchase." }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-sm text-muted-foreground mb-8", children: [
            "Order",
            " ",
            /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "font-semibold text-foreground", children: [
              "#",
              placed.id.toString()
            ] }),
            " ",
            "has been placed."
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-xs text-muted-foreground mb-6 flex items-center justify-center gap-1", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(LoaderCircle, { className: "w-3 h-3 animate-spin" }),
            "Redirecting to your orders…"
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-col sm:flex-row justify-center gap-3", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              Button,
              {
                onClick: () => navigate({ to: "/orders" }),
                "data-ocid": "checkout.view_orders_button",
                children: "View My Orders"
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              Button,
              {
                variant: "outline",
                onClick: () => navigate({ to: "/products", search: { category: void 0 } }),
                "data-ocid": "checkout.continue_shopping_button",
                children: "Continue Shopping"
              }
            )
          ] })
        ]
      }
    ) });
  }
  return /* @__PURE__ */ jsxRuntimeExports.jsx(Layout, { children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
    "div",
    {
      className: "max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-10",
      "data-ocid": "checkout.page",
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mb-8", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("h1", { className: "font-display text-3xl font-bold text-foreground", children: "Checkout" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-muted-foreground mt-1", children: "Review your order and complete your purchase" })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid gap-8 lg:grid-cols-5", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "lg:col-span-3 space-y-6", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs(Card, { "data-ocid": "checkout.payment_section", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(CardHeader, { className: "pb-4", children: /* @__PURE__ */ jsxRuntimeExports.jsxs(CardTitle, { className: "font-display flex items-center gap-2 text-lg", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-8 h-8 rounded-full bg-primary/10 flex items-center justify-center", children: /* @__PURE__ */ jsxRuntimeExports.jsx(CreditCard, { className: "w-4 h-4 text-primary" }) }),
                "Payment Details"
              ] }) }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs(CardContent, { className: "space-y-4", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1.5", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { htmlFor: "card-name", children: "Cardholder Name" }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx(
                    Input,
                    {
                      id: "card-name",
                      placeholder: "Jane Smith",
                      value: cardName,
                      onChange: (e) => setCardName(e.target.value),
                      "data-ocid": "checkout.card_name_input"
                    }
                  )
                ] }),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1.5", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { htmlFor: "card-number", children: "Card Number" }),
                  /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "relative", children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx(
                      Input,
                      {
                        id: "card-number",
                        placeholder: "1234 5678 9012 3456",
                        value: cardNumber,
                        onChange: (e) => handleCardNumberChange(e.target.value),
                        className: "pr-10 font-mono tracking-wider",
                        "data-ocid": "checkout.card_number_input"
                      }
                    ),
                    /* @__PURE__ */ jsxRuntimeExports.jsx(CreditCard, { className: "absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" })
                  ] })
                ] }),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid grid-cols-2 gap-4", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1.5", children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { htmlFor: "card-expiry", children: "Expiry Date" }),
                    /* @__PURE__ */ jsxRuntimeExports.jsx(
                      Input,
                      {
                        id: "card-expiry",
                        placeholder: "MM/YY",
                        value: cardExpiry,
                        onChange: (e) => handleExpiryChange(e.target.value),
                        className: "font-mono",
                        "data-ocid": "checkout.card_expiry_input"
                      }
                    )
                  ] }),
                  /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1.5", children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { htmlFor: "card-cvv", children: "CVV" }),
                    /* @__PURE__ */ jsxRuntimeExports.jsx(
                      Input,
                      {
                        id: "card-cvv",
                        placeholder: "123",
                        type: "password",
                        maxLength: 4,
                        value: cardCvv,
                        onChange: (e) => setCardCvv(
                          e.target.value.replace(/\D/g, "").slice(0, 4)
                        ),
                        className: "font-mono",
                        "data-ocid": "checkout.card_cvv_input"
                      }
                    )
                  ] })
                ] }),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2 pt-1", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex gap-1.5", children: ["VISA", "MC", "AMEX"].map((brand) => /* @__PURE__ */ jsxRuntimeExports.jsx(
                    "span",
                    {
                      className: "text-xs font-semibold px-2 py-0.5 rounded bg-muted text-muted-foreground border border-border",
                      children: brand
                    },
                    brand
                  )) }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-xs text-muted-foreground", children: "Secured with 256-bit encryption" })
                ] })
              ] })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs(Card, { "data-ocid": "checkout.coupon_section", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(CardHeader, { className: "pb-4", children: /* @__PURE__ */ jsxRuntimeExports.jsxs(CardTitle, { className: "font-display flex items-center gap-2 text-lg", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-8 h-8 rounded-full bg-primary/10 flex items-center justify-center", children: /* @__PURE__ */ jsxRuntimeExports.jsx(Tag, { className: "w-4 h-4 text-primary" }) }),
                "Coupon Code"
              ] }) }),
              /* @__PURE__ */ jsxRuntimeExports.jsx(CardContent, { children: appliedCoupon ? /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between p-3 rounded-lg bg-primary/5 border border-primary/20", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(CircleCheck, { className: "w-4 h-4 text-primary" }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-semibold text-foreground font-mono", children: appliedCoupon }),
                  /* @__PURE__ */ jsxRuntimeExports.jsxs(Badge, { variant: "secondary", className: "text-xs", children: [
                    Math.round(discountRate * 100),
                    "% off"
                  ] })
                ] }),
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  Button,
                  {
                    variant: "ghost",
                    size: "sm",
                    type: "button",
                    onClick: () => {
                      setAppliedCoupon(null);
                      setDiscountRate(0);
                      setCouponInput("");
                    },
                    className: "text-muted-foreground hover:text-destructive h-auto py-1 text-xs",
                    "data-ocid": "checkout.remove_coupon_button",
                    children: "Remove"
                  }
                )
              ] }) : /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex gap-2", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  Input,
                  {
                    placeholder: "Enter coupon code (e.g. SAVE10)",
                    value: couponInput,
                    onChange: (e) => setCouponInput(e.target.value.toUpperCase()),
                    onKeyDown: (e) => e.key === "Enter" && handleApplyCoupon(),
                    className: "font-mono uppercase",
                    "data-ocid": "checkout.coupon_input"
                  }
                ),
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  Button,
                  {
                    variant: "outline",
                    type: "button",
                    onClick: handleApplyCoupon,
                    "data-ocid": "checkout.apply_coupon_button",
                    children: "Apply"
                  }
                )
              ] }) })
            ] })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "lg:col-span-2", children: /* @__PURE__ */ jsxRuntimeExports.jsxs(Card, { className: "sticky top-24", "data-ocid": "checkout.order_summary", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(CardHeader, { className: "pb-4", children: /* @__PURE__ */ jsxRuntimeExports.jsxs(CardTitle, { className: "font-display text-lg flex items-center gap-2", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(Package, { className: "w-4 h-4 text-muted-foreground" }),
              "Order Summary"
            ] }) }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs(CardContent, { className: "space-y-4", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "space-y-3 max-h-64 overflow-y-auto", children: items.map((item) => {
                var _a, _b, _c;
                return /* @__PURE__ */ jsxRuntimeExports.jsxs(
                  "div",
                  {
                    className: "flex items-start justify-between gap-3 text-sm",
                    children: [
                      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-start gap-2 min-w-0", children: [
                        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-8 h-8 rounded bg-muted flex items-center justify-center shrink-0 overflow-hidden", children: ((_a = item.product) == null ? void 0 : _a.imageUrl) ? /* @__PURE__ */ jsxRuntimeExports.jsx(
                          "img",
                          {
                            src: item.product.imageUrl,
                            alt: item.product.name,
                            className: "w-full h-full object-cover"
                          }
                        ) : /* @__PURE__ */ jsxRuntimeExports.jsx(Package, { className: "w-4 h-4 text-muted-foreground" }) }),
                        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "min-w-0", children: [
                          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-medium text-foreground truncate", children: ((_b = item.product) == null ? void 0 : _b.name) ?? `#${item.productId}` }),
                          /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-muted-foreground text-xs", children: [
                            "Qty: ",
                            item.quantity.toString()
                          ] })
                        ] })
                      ] }),
                      /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "font-medium text-foreground shrink-0", children: [
                        "$",
                        formatPrice(
                          Number(((_c = item.product) == null ? void 0 : _c.price) ?? 0n) * Number(item.quantity)
                        )
                      ] })
                    ]
                  },
                  item.productId.toString()
                );
              }) }),
              /* @__PURE__ */ jsxRuntimeExports.jsx(Separator, {}),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-2 text-sm", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex justify-between", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-muted-foreground", children: "Subtotal" }),
                  /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "font-medium", children: [
                    "$",
                    formatPrice(subtotal)
                  ] })
                ] }),
                discount > 0 && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex justify-between text-primary", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { children: [
                    "Discount (",
                    Math.round(discountRate * 100),
                    "%)"
                  ] }),
                  /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "font-medium", children: [
                    "-$",
                    formatPrice(discount)
                  ] })
                ] }),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex justify-between", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-muted-foreground", children: "Estimated Tax (8%)" }),
                  /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "font-medium", children: [
                    "$",
                    formatPrice(tax)
                  ] })
                ] }),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex justify-between", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-muted-foreground", children: "Shipping" }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-medium text-primary", children: "Free" })
                ] })
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsx(Separator, {}),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex justify-between font-display font-bold", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-foreground", children: "Total" }),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "text-foreground text-xl", children: [
                  "$",
                  formatPrice(total)
                ] })
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                Button,
                {
                  className: "w-full gap-2",
                  size: "lg",
                  type: "button",
                  onClick: () => orderMutation.mutate(),
                  disabled: orderMutation.isPending || items.length === 0,
                  "data-ocid": "checkout.place_order_button",
                  children: orderMutation.isPending ? /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx(LoaderCircle, { className: "w-4 h-4 animate-spin" }),
                    "Placing Order…"
                  ] }) : "Place Order"
                }
              ),
              orderMutation.isPending && /* @__PURE__ */ jsxRuntimeExports.jsx(
                "p",
                {
                  className: "text-xs text-muted-foreground text-center",
                  "data-ocid": "checkout.loading_state",
                  children: "Processing your order securely…"
                }
              )
            ] })
          ] }) })
        ] })
      ]
    }
  ) });
}
export {
  Checkout as default
};
