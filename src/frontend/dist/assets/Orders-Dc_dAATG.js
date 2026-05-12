import { a as useActor, u as useAuth, d as useQuery, f as createActor, j as jsxRuntimeExports, L as Layout, S as Skeleton, e as Link, B as Button, O as OrderStatus } from "./index-BcZvs3Jn.js";
import { B as Badge } from "./badge-CMGb7MT0.js";
import { S as ShoppingBag } from "./shopping-bag-Ca4YdhSf.js";
import { P as Package } from "./package-BGtNIpVV.js";
import { H as Hash, C as CalendarDays } from "./hash-BD_yjYc_.js";
import { C as ChevronRight } from "./chevron-right-BEPQ2J8I.js";
function useOrders() {
  const { actor, isFetching } = useActor(createActor);
  const { isAuthenticated } = useAuth();
  return useQuery({
    queryKey: ["orders"],
    queryFn: async () => {
      if (!actor) return [];
      const orders = await actor.getOrders();
      return [...orders].sort(
        (a, b) => Number(b.createdAt) - Number(a.createdAt)
      );
    },
    enabled: !!actor && !isFetching && isAuthenticated
  });
}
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
function Orders() {
  const { data: orders, isLoading } = useOrders();
  return /* @__PURE__ */ jsxRuntimeExports.jsx(Layout, { children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
    "div",
    {
      className: "max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-10",
      "data-ocid": "orders.page",
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mb-8", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-3 mb-2", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "h-9 w-9 rounded-xl bg-primary/10 flex items-center justify-center", children: /* @__PURE__ */ jsxRuntimeExports.jsx(ShoppingBag, { className: "h-5 w-5 text-primary" }) }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("h1", { className: "text-2xl font-bold font-display text-foreground", children: "Order History" })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-muted-foreground text-sm ml-12", children: "Track and manage all your past purchases." })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          "div",
          {
            className: "bg-card rounded-2xl border border-border shadow-sm overflow-hidden",
            "data-ocid": "orders.list",
            children: isLoading ? /* @__PURE__ */ jsxRuntimeExports.jsx("div", { "data-ocid": "orders.loading_state", children: Array.from({ length: 4 }, (_, i) => i).map((i) => (
              // biome-ignore lint/suspicious/noArrayIndexKey: skeleton loading placeholder
              /* @__PURE__ */ jsxRuntimeExports.jsxs(
                "div",
                {
                  className: "flex items-center gap-4 p-5 border-b border-border last:border-0",
                  children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "hidden sm:flex flex-col gap-1.5 flex-1 min-w-0", children: [
                      /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-4 w-32" }),
                      /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-3 w-24" })
                    ] }),
                    /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-4 w-16 flex-1 sm:flex-none" }),
                    /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-4 w-12" }),
                    /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-6 w-20 rounded-full" }),
                    /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-4 w-4" })
                  ]
                },
                i
              )
            )) }) : !orders || orders.length === 0 ? /* @__PURE__ */ jsxRuntimeExports.jsxs(
              "div",
              {
                className: "flex flex-col items-center justify-center py-20 px-6 text-center",
                "data-ocid": "orders.empty_state",
                children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "h-16 w-16 rounded-2xl bg-muted flex items-center justify-center mb-4", children: /* @__PURE__ */ jsxRuntimeExports.jsx(Package, { className: "h-8 w-8 text-muted-foreground" }) }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "text-lg font-semibold text-foreground mb-2", children: "No orders yet" }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-muted-foreground text-sm max-w-xs mb-6", children: "You haven't placed any orders. Browse our products and make your first purchase." }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx(Link, { to: "/products", search: { category: void 0 }, children: /* @__PURE__ */ jsxRuntimeExports.jsx(Button, { "data-ocid": "orders.empty_state.link", children: "Browse Products" }) })
                ]
              }
            ) : /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "hidden md:flex items-center gap-4 px-5 py-3 bg-muted/40 border-b border-border text-xs font-medium text-muted-foreground uppercase tracking-wider", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "hidden sm:block w-10" }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex-1", children: "Order" }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-16", children: "Items" }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-20 text-right", children: "Total" }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-24 text-center", children: "Status" }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-4" })
              ] }),
              orders.map((order, index) => {
                const itemCount = order.items.reduce(
                  (sum, item) => sum + Number(item.quantity),
                  0
                );
                const ms = Number(order.createdAt) / 1e6;
                const dateStr = new Intl.DateTimeFormat("en-US", {
                  year: "numeric",
                  month: "short",
                  day: "numeric"
                }).format(new Date(ms));
                const totalStr = new Intl.NumberFormat("en-US", {
                  style: "currency",
                  currency: "USD"
                }).format(Number(order.total) / 100);
                const statusCfg = STATUS_CONFIG[order.status];
                return /* @__PURE__ */ jsxRuntimeExports.jsxs(
                  Link,
                  {
                    to: "/orders/$orderId",
                    params: { orderId: order.id.toString() },
                    "data-ocid": `orders.item.${index + 1}`,
                    className: "flex items-center gap-4 p-5 border-b border-border last:border-0 hover:bg-muted/40 transition-smooth group cursor-pointer",
                    children: [
                      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "hidden sm:flex h-10 w-10 rounded-xl bg-primary/10 items-center justify-center shrink-0", children: /* @__PURE__ */ jsxRuntimeExports.jsx(Package, { className: "h-5 w-5 text-primary" }) }),
                      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex-1 min-w-0", children: [
                        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-1.5 mb-0.5", children: [
                          /* @__PURE__ */ jsxRuntimeExports.jsx(Hash, { className: "h-3.5 w-3.5 text-muted-foreground" }),
                          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-semibold text-foreground font-mono text-sm", children: order.id.toString().padStart(6, "0") })
                        ] }),
                        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-1 text-xs text-muted-foreground", children: [
                          /* @__PURE__ */ jsxRuntimeExports.jsx(CalendarDays, { className: "h-3 w-3" }),
                          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: dateStr })
                        ] })
                      ] }),
                      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "hidden md:block text-sm text-muted-foreground shrink-0 w-16", children: [
                        itemCount,
                        " ",
                        itemCount === 1 ? "item" : "items"
                      ] }),
                      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "text-sm font-semibold text-foreground shrink-0 w-20 text-right", children: totalStr }),
                      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "shrink-0 w-24 flex justify-center", children: /* @__PURE__ */ jsxRuntimeExports.jsx(
                        Badge,
                        {
                          variant: "outline",
                          className: `text-xs font-medium px-2.5 py-0.5 border ${statusCfg.className}`,
                          children: statusCfg.label
                        }
                      ) }),
                      /* @__PURE__ */ jsxRuntimeExports.jsx(ChevronRight, { className: "h-4 w-4 text-muted-foreground group-hover:text-foreground group-hover:translate-x-0.5 transition-smooth shrink-0" })
                    ]
                  },
                  order.id.toString()
                );
              })
            ] })
          }
        )
      ]
    }
  ) });
}
export {
  Orders as default
};
