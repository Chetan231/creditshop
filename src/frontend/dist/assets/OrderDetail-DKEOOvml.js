import { c as createLucideIcon, k as useParams, a as useActor, d as useQuery, j as jsxRuntimeExports, L as Layout, e as Link, S as Skeleton, B as Button, O as OrderStatus, f as createActor } from "./index-BcZvs3Jn.js";
import { B as Badge } from "./badge-CMGb7MT0.js";
import { S as Separator } from "./separator-CcDIlBsh.js";
import { A as ArrowLeft } from "./arrow-left-T-8uLOWO.js";
import { P as Package } from "./package-BGtNIpVV.js";
import { H as Hash, C as CalendarDays } from "./hash-BD_yjYc_.js";
import "./index-s2Xs4gJN.js";
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode$1 = [
  [
    "path",
    {
      d: "M20 10c0 4.993-5.539 10.193-7.399 11.799a1 1 0 0 1-1.202 0C9.539 20.193 4 14.993 4 10a8 8 0 0 1 16 0",
      key: "1r0f0z"
    }
  ],
  ["circle", { cx: "12", cy: "10", r: "3", key: "ilqhr7" }]
];
const MapPin = createLucideIcon("map-pin", __iconNode$1);
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode = [
  ["path", { d: "M14 18V6a2 2 0 0 0-2-2H4a2 2 0 0 0-2 2v11a1 1 0 0 0 1 1h2", key: "wrbu53" }],
  ["path", { d: "M15 18H9", key: "1lyqi6" }],
  [
    "path",
    {
      d: "M19 18h2a1 1 0 0 0 1-1v-3.65a1 1 0 0 0-.22-.624l-3.48-4.35A1 1 0 0 0 17.52 8H14",
      key: "lysw3i"
    }
  ],
  ["circle", { cx: "17", cy: "18", r: "2", key: "332jqn" }],
  ["circle", { cx: "7", cy: "18", r: "2", key: "19iecd" }]
];
const Truck = createLucideIcon("truck", __iconNode);
const STATUS_CONFIG = {
  [OrderStatus.pending]: {
    label: "Pending",
    className: "bg-yellow-100 text-yellow-800 border-yellow-200"
  },
  [OrderStatus.processing]: {
    label: "Processing",
    className: "bg-blue-100 text-blue-800 border-blue-200"
  },
  [OrderStatus.shipped]: {
    label: "Shipped",
    className: "bg-purple-100 text-purple-800 border-purple-200"
  },
  [OrderStatus.delivered]: {
    label: "Delivered",
    className: "bg-green-100 text-green-800 border-green-200"
  },
  [OrderStatus.cancelled]: {
    label: "Cancelled",
    className: "bg-red-100 text-red-800 border-red-200"
  }
};
function OrderDetail() {
  const { orderId } = useParams({ from: "/orders/$orderId" });
  const { actor, isFetching } = useActor(createActor);
  const { data: order, isLoading } = useQuery({
    queryKey: ["orders", orderId],
    queryFn: async () => actor ? actor.getOrder(BigInt(orderId)) : null,
    enabled: !!actor && !isFetching
  });
  const subtotal = (order == null ? void 0 : order.items.reduce((sum, item) => sum + item.price * item.quantity, 0n)) ?? 0n;
  const discount = order && subtotal > order.total ? subtotal - order.total : 0n;
  const formatCurrency = (v) => new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD"
  }).format(Number(v) / 100);
  const formatDate = (ns) => new Intl.DateTimeFormat("en-US", {
    year: "numeric",
    month: "long",
    day: "numeric",
    hour: "2-digit",
    minute: "2-digit"
  }).format(new Date(Number(ns) / 1e6));
  return /* @__PURE__ */ jsxRuntimeExports.jsx(Layout, { children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-10", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs(
      Link,
      {
        to: "/orders",
        className: "inline-flex items-center gap-1.5 text-sm text-muted-foreground hover:text-foreground transition-smooth mb-6",
        "data-ocid": "order-detail.back_link",
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(ArrowLeft, { className: "h-4 w-4" }),
          "Back to Orders"
        ]
      }
    ),
    isLoading ? /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-5", "data-ocid": "order-detail.loading_state", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "bg-card rounded-2xl border border-border p-6 space-y-4", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-6 w-48" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-4 w-32" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-5 w-24 rounded-full" })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "bg-card rounded-2xl border border-border p-6 space-y-4", children: Array.from({ length: 3 }).map((_, i) => (
        // biome-ignore lint/suspicious/noArrayIndexKey: skeleton
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-4", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-10 w-10 rounded-xl" }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex-1 space-y-2", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-4 w-48" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-3 w-24" })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-4 w-20" })
        ] }, i)
      )) })
    ] }) : !order ? /* @__PURE__ */ jsxRuntimeExports.jsxs(
      "div",
      {
        className: "bg-card rounded-2xl border border-border p-12 text-center",
        "data-ocid": "order-detail.error_state",
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "h-16 w-16 rounded-2xl bg-muted flex items-center justify-center mx-auto mb-4", children: /* @__PURE__ */ jsxRuntimeExports.jsx(Package, { className: "h-8 w-8 text-muted-foreground" }) }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "text-xl font-bold font-display text-foreground mb-2", children: "Order not found" }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-muted-foreground text-sm mb-6", children: [
            "We couldn't find order #",
            orderId,
            ". It may have been removed or you may not have access."
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(Link, { to: "/orders", children: /* @__PURE__ */ jsxRuntimeExports.jsx(Button, { "data-ocid": "order-detail.back_button", children: "View All Orders" }) })
        ]
      }
    ) : /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-5", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs(
        "nav",
        {
          className: "flex items-center gap-1.5 text-sm text-muted-foreground",
          "aria-label": "Breadcrumb",
          "data-ocid": "order-detail.breadcrumb",
          children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              Link,
              {
                to: "/orders",
                className: "hover:text-foreground transition-smooth",
                children: "Orders"
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: "/" }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "text-foreground font-medium", children: [
              "Order #",
              order.id.toString().padStart(6, "0")
            ] })
          ]
        }
      ),
      /* @__PURE__ */ jsxRuntimeExports.jsx(
        "div",
        {
          className: "bg-card rounded-2xl border border-border p-6",
          "data-ocid": "order-detail.header",
          children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-col sm:flex-row sm:items-start sm:justify-between gap-4", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2 mb-2", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(Hash, { className: "h-4 w-4 text-muted-foreground" }),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("h1", { className: "text-xl font-bold font-display text-foreground", children: [
                  "Order ",
                  order.id.toString().padStart(6, "0")
                ] })
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-1.5 text-sm text-muted-foreground", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(CalendarDays, { className: "h-3.5 w-3.5" }),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { children: [
                  "Placed on ",
                  formatDate(order.createdAt)
                ] })
              ] })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              Badge,
              {
                variant: "outline",
                className: `text-xs font-medium px-2.5 py-0.5 border ${STATUS_CONFIG[order.status].className}`,
                children: STATUS_CONFIG[order.status].label
              }
            )
          ] })
        }
      ),
      /* @__PURE__ */ jsxRuntimeExports.jsxs(
        "div",
        {
          className: "bg-card rounded-2xl border border-border overflow-hidden",
          "data-ocid": "order-detail.items_table",
          children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "px-6 py-4 border-b border-border bg-muted/30", children: /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "font-semibold text-foreground text-sm", children: "Items Ordered" }) }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "px-6", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("table", { className: "w-full", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("thead", { children: /* @__PURE__ */ jsxRuntimeExports.jsxs("tr", { className: "border-b border-border", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("th", { className: "py-3 pr-4 text-left text-xs font-medium text-muted-foreground uppercase tracking-wider", children: "Product" }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("th", { className: "py-3 pr-4 text-right text-xs font-medium text-muted-foreground uppercase tracking-wider", children: "Unit Price" }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("th", { className: "py-3 pr-4 text-right text-xs font-medium text-muted-foreground uppercase tracking-wider", children: "Qty" }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("th", { className: "py-3 text-right text-xs font-medium text-muted-foreground uppercase tracking-wider", children: "Total" })
              ] }) }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("tbody", { children: order.items.map((item, index) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
                "tr",
                {
                  className: "border-b border-border last:border-0 hover:bg-muted/30 transition-smooth",
                  "data-ocid": `order-detail.item.${index + 1}`,
                  children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "py-4 pr-4", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-3", children: [
                      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "h-9 w-9 rounded-lg bg-primary/10 flex items-center justify-center shrink-0", children: /* @__PURE__ */ jsxRuntimeExports.jsx(Package, { className: "h-4 w-4 text-primary" }) }),
                      /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-medium text-foreground text-sm", children: item.productName })
                    ] }) }),
                    /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "py-4 pr-4 text-sm text-muted-foreground text-right", children: formatCurrency(item.price) }),
                    /* @__PURE__ */ jsxRuntimeExports.jsxs("td", { className: "py-4 pr-4 text-sm text-muted-foreground text-right", children: [
                      "×",
                      Number(item.quantity)
                    ] }),
                    /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "py-4 text-sm font-semibold text-foreground text-right", children: formatCurrency(item.price * item.quantity) })
                  ]
                },
                item.productId.toString()
              )) })
            ] }) })
          ]
        }
      ),
      /* @__PURE__ */ jsxRuntimeExports.jsxs(
        "div",
        {
          className: "bg-card rounded-2xl border border-border p-6",
          "data-ocid": "order-detail.summary",
          children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "font-semibold text-foreground text-sm mb-4", children: "Order Summary" }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-2", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex justify-between text-sm", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-muted-foreground", children: "Subtotal" }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-foreground", children: formatCurrency(subtotal) })
              ] }),
              discount > 0n && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex justify-between text-sm", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-muted-foreground", children: "Discount applied" }),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "text-green-600 font-medium", children: [
                  "-",
                  formatCurrency(discount)
                ] })
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsx(Separator, { className: "my-2" }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex justify-between", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-semibold text-foreground", children: "Total" }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-bold text-lg text-foreground", children: formatCurrency(order.total) })
              ] })
            ] })
          ]
        }
      ),
      /* @__PURE__ */ jsxRuntimeExports.jsxs(
        "div",
        {
          className: "bg-card rounded-2xl border border-border p-6",
          "data-ocid": "order-detail.shipping",
          children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2 mb-4", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(Truck, { className: "h-4 w-4 text-muted-foreground" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "font-semibold text-foreground text-sm", children: "Shipping Information" })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-start gap-3 rounded-xl bg-muted/40 p-4", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(MapPin, { className: "h-4 w-4 text-muted-foreground mt-0.5 shrink-0" }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "text-sm text-muted-foreground", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-medium text-foreground mb-0.5", children: "Delivery address" }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("p", { children: "Shipping details will appear here once confirmed." }),
                (order.status === OrderStatus.shipped || order.status === OrderStatus.delivered) && /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "mt-1 text-primary font-medium", children: "Your package is on its way!" })
              ] })
            ] })
          ]
        }
      )
    ] })
  ] }) });
}
export {
  OrderDetail as default
};
