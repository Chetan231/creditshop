import { c as createLucideIcon, a as useActor, u as useAuth, g as useQueryClient, r as reactExports, d as useQuery, j as jsxRuntimeExports, L as Layout, B as Button, e as Link, h as ShoppingCart, S as Skeleton, C as CreditCard, U as User, X, i as ue, f as createActor } from "./index-BcZvs3Jn.js";
import { C as Card, b as CardHeader, c as CardTitle, a as CardContent } from "./card-BMWOneX-.js";
import { L as Label, I as Input } from "./label-DWajNdjE.js";
import { S as Separator } from "./separator-CcDIlBsh.js";
import { u as useMutation } from "./useMutation-eaTjzcwi.js";
import { S as ShoppingBag } from "./shopping-bag-Ca4YdhSf.js";
import { T as TrendingUp } from "./trending-up-ae9Mi2KV.js";
import "./index-s2Xs4gJN.js";
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode$1 = [
  ["path", { d: "M8 2v4", key: "1cmpym" }],
  ["path", { d: "M16 2v4", key: "4m81vk" }],
  ["rect", { width: "18", height: "18", x: "3", y: "4", rx: "2", key: "1hopcy" }],
  ["path", { d: "M3 10h18", key: "8toen8" }]
];
const Calendar = createLucideIcon("calendar", __iconNode$1);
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
      d: "M15.2 3a2 2 0 0 1 1.4.6l3.8 3.8a2 2 0 0 1 .6 1.4V19a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2z",
      key: "1c8476"
    }
  ],
  ["path", { d: "M17 21v-7a1 1 0 0 0-1-1H8a1 1 0 0 0-1 1v7", key: "1ydtos" }],
  ["path", { d: "M7 3v4a1 1 0 0 0 1 1h7", key: "t51u73" }]
];
const Save = createLucideIcon("save", __iconNode);
function truncatePrincipal(p) {
  if (p.length <= 20) return p;
  return `${p.slice(0, 10)}…${p.slice(-8)}`;
}
function getCreditTier(score) {
  if (score >= 800)
    return {
      label: "Exceptional",
      color: "text-purple-600",
      trackClass: "stroke-purple-500",
      badgeVariant: "default",
      badgeClass: "bg-purple-100 text-purple-700 border-purple-200"
    };
  if (score >= 740)
    return {
      label: "Very Good",
      color: "text-blue-600",
      trackClass: "stroke-blue-500",
      badgeVariant: "default",
      badgeClass: "bg-blue-100 text-blue-700 border-blue-200"
    };
  if (score >= 670)
    return {
      label: "Good",
      color: "text-emerald-600",
      trackClass: "stroke-emerald-500",
      badgeVariant: "default",
      badgeClass: "bg-emerald-100 text-emerald-700 border-emerald-200"
    };
  if (score >= 580)
    return {
      label: "Fair",
      color: "text-yellow-600",
      trackClass: "stroke-amber-500",
      badgeVariant: "default",
      badgeClass: "bg-yellow-100 text-yellow-700 border-yellow-200"
    };
  return {
    label: "Poor",
    color: "text-red-600",
    trackClass: "stroke-red-500",
    badgeVariant: "destructive",
    badgeClass: "bg-red-100 text-red-700 border-red-200"
  };
}
function CreditGauge({ score }) {
  const tier = getCreditTier(score);
  const min = 300;
  const max = 850;
  const pct = Math.min(100, Math.max(0, (score - min) / (max - min) * 100));
  const r = 72;
  const cx = 96;
  const cy = 96;
  const circumference = Math.PI * r;
  const strokeDasharray = circumference;
  const strokeDashoffset = circumference - pct / 100 * circumference;
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-col items-center", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "relative w-48 h-28", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs(
        "svg",
        {
          width: "192",
          height: "110",
          viewBox: "0 0 192 110",
          className: "w-48 h-28",
          "aria-label": `Credit score gauge: ${score}`,
          role: "img",
          children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              "path",
              {
                d: `M ${cx - r} ${cy} A ${r} ${r} 0 0 1 ${cx + r} ${cy}`,
                fill: "none",
                strokeWidth: "14",
                strokeLinecap: "round",
                className: "stroke-muted text-muted"
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              "path",
              {
                d: `M ${cx - r} ${cy} A ${r} ${r} 0 0 1 ${cx + r} ${cy}`,
                fill: "none",
                strokeWidth: "14",
                strokeLinecap: "round",
                strokeDasharray,
                strokeDashoffset,
                className: `${tier.trackClass} transition-[stroke-dashoffset] duration-1000 ease-in-out`
              }
            )
          ]
        }
      ),
      /* @__PURE__ */ jsxRuntimeExports.jsxs(
        "div",
        {
          className: "absolute inset-x-0 flex flex-col items-center",
          style: { bottom: 4 },
          children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              "span",
              {
                className: `font-display text-4xl font-bold leading-none ${tier.color}`,
                children: score
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-xs text-muted-foreground mt-0.5", children: "of 850" })
          ]
        }
      )
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "mt-2", children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
      "span",
      {
        className: `inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-sm font-semibold border ${tier.badgeClass}`,
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(TrendingUp, { className: "w-3.5 h-3.5" }),
          tier.label
        ]
      }
    ) })
  ] });
}
function Profile() {
  const { actor, isFetching } = useActor(createActor);
  const { principal } = useAuth();
  const queryClient = useQueryClient();
  const [name, setName] = reactExports.useState("");
  const [email, setEmail] = reactExports.useState("");
  const [editing, setEditing] = reactExports.useState(false);
  const { data: profile, isLoading } = useQuery({
    queryKey: ["profile"],
    queryFn: async () => {
      if (!actor) throw new Error("No actor");
      return actor.getUserProfile();
    },
    enabled: !!actor && !isFetching
  });
  reactExports.useEffect(() => {
    if (profile) {
      setName(profile.name);
      setEmail(profile.email);
    }
  }, [profile]);
  const updateMutation = useMutation({
    mutationFn: async () => {
      if (!actor) throw new Error("Not connected");
      return actor.updateUserProfile(name, email);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["profile"] });
      setEditing(false);
      ue.success("Profile updated successfully!");
    },
    onError: () => ue.error("Failed to update profile")
  });
  const creditScore = profile ? Number(profile.creditScore) : 720;
  const tier = getCreditTier(creditScore);
  const availableCredit = profile ? (Number(profile.availableCredit) / 100).toLocaleString("en-US", {
    minimumFractionDigits: 0,
    maximumFractionDigits: 0
  }) : "—";
  const totalPurchases = profile ? Number(profile.totalPurchases) : 0;
  const memberSince = profile ? new Date(Number(profile.memberSince) / 1e6).toLocaleDateString(
    "en-US",
    { year: "numeric", month: "long", day: "numeric" }
  ) : "—";
  return /* @__PURE__ */ jsxRuntimeExports.jsx(Layout, { children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
    "div",
    {
      className: "max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-10",
      "data-ocid": "profile.page",
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-col sm:flex-row sm:items-end sm:justify-between gap-3 mb-8", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("h1", { className: "font-display text-3xl font-bold text-foreground", children: "My Profile" }),
            principal && /* @__PURE__ */ jsxRuntimeExports.jsx(
              "p",
              {
                className: "text-sm text-muted-foreground font-mono mt-1",
                title: principal,
                "data-ocid": "profile.principal_display",
                children: truncatePrincipal(principal)
              }
            )
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex gap-2", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              Button,
              {
                variant: "outline",
                size: "sm",
                className: "gap-1.5",
                asChild: true,
                "data-ocid": "profile.orders_link",
                children: /* @__PURE__ */ jsxRuntimeExports.jsxs(Link, { to: "/orders", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(ShoppingBag, { className: "w-4 h-4" }),
                  "Order History"
                ] })
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              Button,
              {
                variant: "outline",
                size: "sm",
                className: "gap-1.5",
                asChild: true,
                "data-ocid": "profile.cart_link",
                children: /* @__PURE__ */ jsxRuntimeExports.jsxs(Link, { to: "/cart", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(ShoppingCart, { className: "w-4 h-4" }),
                  "My Cart"
                ] })
              }
            )
          ] })
        ] }),
        isLoading ? /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-6", "data-ocid": "profile.loading_state", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-56 w-full rounded-xl" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-48 w-full rounded-xl" })
        ] }) : /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-6", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs(
            Card,
            {
              className: "bg-card border-border overflow-hidden",
              "data-ocid": "profile.credit_card",
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(CardHeader, { className: "pb-2", children: /* @__PURE__ */ jsxRuntimeExports.jsxs(CardTitle, { className: "font-display text-lg flex items-center gap-2", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(CreditCard, { className: "w-5 h-5 text-primary" }),
                  "Credit Profile"
                ] }) }),
                /* @__PURE__ */ jsxRuntimeExports.jsxs(CardContent, { children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid grid-cols-1 sm:grid-cols-3 gap-6 items-center", children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex justify-center", children: /* @__PURE__ */ jsxRuntimeExports.jsx(CreditGauge, { score: creditScore }) }),
                    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "sm:col-span-2 grid grid-cols-2 gap-4", children: [
                      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "bg-muted/50 rounded-lg p-4", children: [
                        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground uppercase tracking-wide mb-1", children: "Available Credit" }),
                        /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "font-display text-2xl font-bold text-foreground", children: [
                          "$",
                          availableCredit
                        ] })
                      ] }),
                      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "bg-muted/50 rounded-lg p-4", children: [
                        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground uppercase tracking-wide mb-1", children: "Total Purchases" }),
                        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-display text-2xl font-bold text-foreground", children: totalPurchases })
                      ] }),
                      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "bg-muted/50 rounded-lg p-4 col-span-2", children: [
                        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground uppercase tracking-wide mb-1", children: "Credit Tier" }),
                        /* @__PURE__ */ jsxRuntimeExports.jsx(
                          "p",
                          {
                            className: `font-display text-xl font-bold ${tier.color}`,
                            children: tier.label
                          }
                        ),
                        /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-xs text-muted-foreground mt-0.5", children: [
                          "Score range: ",
                          creditScore,
                          " / 850"
                        ] })
                      ] })
                    ] })
                  ] }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx(Separator, { className: "my-4" }),
                  /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2 text-sm text-muted-foreground", children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx(Calendar, { className: "w-4 h-4 text-primary" }),
                    "Member since ",
                    memberSince
                  ] })
                ] })
              ]
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsxs(Card, { "data-ocid": "profile.account_card", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs(CardHeader, { className: "flex-row items-center justify-between pb-3", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsxs(CardTitle, { className: "font-display text-lg flex items-center gap-2", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(User, { className: "w-5 h-5 text-primary" }),
                "Account Information"
              ] }),
              !editing && /* @__PURE__ */ jsxRuntimeExports.jsx(
                Button,
                {
                  variant: "outline",
                  size: "sm",
                  onClick: () => setEditing(true),
                  "data-ocid": "profile.edit_button",
                  children: "Edit"
                }
              )
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs(CardContent, { className: "space-y-4", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid sm:grid-cols-2 gap-4", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1.5", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { htmlFor: "profile-name", children: "Full Name" }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx(
                    Input,
                    {
                      id: "profile-name",
                      value: name,
                      onChange: (e) => setName(e.target.value),
                      disabled: !editing,
                      placeholder: "Your full name",
                      "data-ocid": "profile.name_input"
                    }
                  )
                ] }),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1.5", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { htmlFor: "profile-email", children: "Email Address" }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx(
                    Input,
                    {
                      id: "profile-email",
                      type: "email",
                      value: email,
                      onChange: (e) => setEmail(e.target.value),
                      disabled: !editing,
                      placeholder: "your@email.com",
                      "data-ocid": "profile.email_input"
                    }
                  )
                ] })
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1.5", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { children: "Principal ID" }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs font-mono text-muted-foreground bg-muted px-3 py-2 rounded-md break-all select-all", children: principal ?? "—" })
              ] }),
              editing && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex gap-2 pt-1", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsxs(
                  Button,
                  {
                    onClick: () => updateMutation.mutate(),
                    disabled: updateMutation.isPending,
                    className: "gap-2",
                    "data-ocid": "profile.save_button",
                    children: [
                      /* @__PURE__ */ jsxRuntimeExports.jsx(Save, { className: "w-3.5 h-3.5" }),
                      updateMutation.isPending ? "Saving…" : "Save Changes"
                    ]
                  }
                ),
                /* @__PURE__ */ jsxRuntimeExports.jsxs(
                  Button,
                  {
                    type: "button",
                    variant: "outline",
                    className: "gap-1.5",
                    onClick: () => {
                      setEditing(false);
                      if (profile) {
                        setName(profile.name);
                        setEmail(profile.email);
                      }
                    },
                    "data-ocid": "profile.cancel_button",
                    children: [
                      /* @__PURE__ */ jsxRuntimeExports.jsx(X, { className: "w-3.5 h-3.5" }),
                      "Cancel"
                    ]
                  }
                )
              ] })
            ] })
          ] })
        ] })
      ]
    }
  ) });
}
export {
  Profile as default
};
