(globalThis["TURBOPACK"] || (globalThis["TURBOPACK"] = [])).push([typeof document === "object" ? document.currentScript : undefined,
"[project]/components/gifts/GiftCatalog.tsx [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "default",
    ()=>GiftCatalog
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/client/app-dir/link.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$framer$2d$motion$2f$dist$2f$es$2f$components$2f$AnimatePresence$2f$index$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/framer-motion/dist/es/components/AnimatePresence/index.mjs [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$framer$2d$motion$2f$dist$2f$es$2f$render$2f$components$2f$motion$2f$proxy$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/framer-motion/dist/es/render/components/motion/proxy.mjs [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$search$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Search$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/search.mjs [app-client] (ecmascript) <export default as Search>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$shopping$2d$bag$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__ShoppingBag$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/shopping-bag.mjs [app-client] (ecmascript) <export default as ShoppingBag>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/index.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$config$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/config.ts [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$gifts$2f$GiftImage$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/components/gifts/GiftImage.tsx [app-client] (ecmascript)");
;
var _s = __turbopack_context__.k.signature();
"use client";
;
;
;
;
;
;
const read = ()=>{
    if ("TURBOPACK compile-time falsy", 0) //TURBOPACK unreachable
    ;
    try {
        return JSON.parse(localStorage.getItem("ml-cart") || "[]");
    } catch  {
        return [];
    }
};
function GiftCatalog() {
    _s();
    const [q, setQ] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])("");
    const [sort, setSort] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])("asc");
    const [range, setRange] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])("all");
    const [cart, setCart] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])([]);
    const [hydrated, setHydrated] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(false);
    const [addedName, setAddedName] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])("");
    const [cartPulse, setCartPulse] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(false);
    const [gifts, setGifts] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])([]);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "GiftCatalog.useEffect": ()=>{
            const timer = window.setTimeout({
                "GiftCatalog.useEffect.timer": ()=>{
                    setCart(read());
                    setHydrated(true);
                }
            }["GiftCatalog.useEffect.timer"], 0);
            return ({
                "GiftCatalog.useEffect": ()=>window.clearTimeout(timer)
            })["GiftCatalog.useEffect"];
        }
    }["GiftCatalog.useEffect"], []);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "GiftCatalog.useEffect": ()=>{
            fetch(window.location.hostname === "localhost" ? "/api/local/gifts-list" : "/.netlify/functions/gifts-list").then({
                "GiftCatalog.useEffect": (response)=>response.ok ? response.json() : Promise.reject(new Error("load"))
            }["GiftCatalog.useEffect"]).then({
                "GiftCatalog.useEffect": (rows)=>setGifts(rows.map({
                        "GiftCatalog.useEffect": (row)=>({
                                id: row.id,
                                name: row.name,
                                description: "Uma escolha para o nosso novo lar.",
                                imageUrl: row.image_url,
                                price: row.price_cents / 100,
                                stock: row.stock_quantity,
                                purchasedQuantity: 0,
                                active: row.active,
                                featured: false
                            })
                    }["GiftCatalog.useEffect"]))
            }["GiftCatalog.useEffect"]).catch({
                "GiftCatalog.useEffect": ()=>setGifts([])
            }["GiftCatalog.useEffect"]);
        }
    }["GiftCatalog.useEffect"], []);
    const filteredGifts = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useMemo"])({
        "GiftCatalog.useMemo[filteredGifts]": ()=>gifts.filter({
                "GiftCatalog.useMemo[filteredGifts]": (g)=>g.name.toLowerCase().includes(q.toLowerCase()) && (range === "all" || (range === "low" ? g.price < 200 : g.price >= 200))
            }["GiftCatalog.useMemo[filteredGifts]"]).sort({
                "GiftCatalog.useMemo[filteredGifts]": (a, b)=>sort === "asc" ? a.price - b.price : b.price - a.price
            }["GiftCatalog.useMemo[filteredGifts]"])
    }["GiftCatalog.useMemo[filteredGifts]"], [
        gifts,
        q,
        sort,
        range
    ]);
    function add(g) {
        const next = cart.some((i)=>i.id === g.id) ? cart.map((i)=>i.id === g.id ? {
                ...i,
                quantity: Math.min(i.quantity + 1, g.stock)
            } : i) : [
            ...cart,
            {
                ...g,
                quantity: 1
            }
        ];
        setCart(next);
        localStorage.setItem("ml-cart", JSON.stringify(next));
        setAddedName(g.name);
        setCartPulse(true);
        window.setTimeout(()=>setAddedName(""), 2200);
        window.setTimeout(()=>setCartPulse(false), 550);
    }
    const totalItems = cart.reduce((a, i)=>a + i.quantity, 0);
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("main", {
        className: "min-h-screen bg-[#f5f0e5]",
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("header", {
                className: "border-b border-[#b7975d55] px-5 py-5",
                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                    className: "mx-auto flex max-w-6xl items-center justify-between",
                    children: [
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {
                            href: "/convite",
                            className: "serif text-xl",
                            children: "M • L"
                        }, void 0, false, {
                            fileName: "[project]/components/gifts/GiftCatalog.tsx",
                            lineNumber: 59,
                            columnNumber: 7
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {
                            href: "/checkout",
                            className: "relative grid size-12 place-items-center",
                            "aria-label": "Carrinho",
                            children: [
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$framer$2d$motion$2f$dist$2f$es$2f$render$2f$components$2f$motion$2f$proxy$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["motion"].span, {
                                    animate: cartPulse ? {
                                        scale: [
                                            1,
                                            1.35,
                                            1
                                        ],
                                        rotate: [
                                            0,
                                            -8,
                                            8,
                                            0
                                        ]
                                    } : {
                                        scale: 1
                                    },
                                    transition: {
                                        duration: .45
                                    },
                                    children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$shopping$2d$bag$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__ShoppingBag$3e$__["ShoppingBag"], {}, void 0, false, {
                                        fileName: "[project]/components/gifts/GiftCatalog.tsx",
                                        lineNumber: 61,
                                        columnNumber: 137
                                    }, this)
                                }, void 0, false, {
                                    fileName: "[project]/components/gifts/GiftCatalog.tsx",
                                    lineNumber: 61,
                                    columnNumber: 9
                                }, this),
                                hydrated && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$framer$2d$motion$2f$dist$2f$es$2f$render$2f$components$2f$motion$2f$proxy$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["motion"].span, {
                                    initial: {
                                        scale: .5
                                    },
                                    animate: {
                                        scale: 1
                                    },
                                    className: "absolute right-0 top-0 grid size-5 place-items-center rounded-full bg-[#171612] text-[10px] text-white",
                                    children: totalItems
                                }, totalItems, false, {
                                    fileName: "[project]/components/gifts/GiftCatalog.tsx",
                                    lineNumber: 62,
                                    columnNumber: 22
                                }, this)
                            ]
                        }, void 0, true, {
                            fileName: "[project]/components/gifts/GiftCatalog.tsx",
                            lineNumber: 60,
                            columnNumber: 7
                        }, this)
                    ]
                }, void 0, true, {
                    fileName: "[project]/components/gifts/GiftCatalog.tsx",
                    lineNumber: 58,
                    columnNumber: 63
                }, this)
            }, void 0, false, {
                fileName: "[project]/components/gifts/GiftCatalog.tsx",
                lineNumber: 58,
                columnNumber: 5
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("section", {
                className: "mx-auto max-w-6xl px-5 py-12 md:py-20",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                        className: "text-xs uppercase tracking-[.35em] text-[#8a7042]",
                        children: "Com carinho"
                    }, void 0, false, {
                        fileName: "[project]/components/gifts/GiftCatalog.tsx",
                        lineNumber: 66,
                        columnNumber: 7
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("h1", {
                        className: "mt-3 text-5xl md:text-7xl",
                        children: "Nossa lista de presentes"
                    }, void 0, false, {
                        fileName: "[project]/components/gifts/GiftCatalog.tsx",
                        lineNumber: 66,
                        columnNumber: 87
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                        className: "mt-5 max-w-2xl leading-7 text-[#6d665d]",
                        children: "Sua presença é o que realmente importa. Mas, se desejar nos presentear, reunimos algumas escolhas que farão parte do nosso novo capítulo."
                    }, void 0, false, {
                        fileName: "[project]/components/gifts/GiftCatalog.tsx",
                        lineNumber: 67,
                        columnNumber: 7
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "mt-10 grid gap-3 border-y border-[#b7975d55] py-5 md:grid-cols-3",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("label", {
                                className: "relative",
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                        className: "sr-only",
                                        children: "Pesquisar"
                                    }, void 0, false, {
                                        fileName: "[project]/components/gifts/GiftCatalog.tsx",
                                        lineNumber: 69,
                                        columnNumber: 37
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$search$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Search$3e$__["Search"], {
                                        className: "absolute left-3 top-3",
                                        size: 18
                                    }, void 0, false, {
                                        fileName: "[project]/components/gifts/GiftCatalog.tsx",
                                        lineNumber: 69,
                                        columnNumber: 79
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("input", {
                                        value: q,
                                        onChange: (e)=>setQ(e.target.value),
                                        placeholder: "Pesquisar presente",
                                        className: "field pl-10"
                                    }, void 0, false, {
                                        fileName: "[project]/components/gifts/GiftCatalog.tsx",
                                        lineNumber: 69,
                                        columnNumber: 132
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/components/gifts/GiftCatalog.tsx",
                                lineNumber: 69,
                                columnNumber: 9
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("select", {
                                "aria-label": "Faixa de preço",
                                value: range,
                                onChange: (e)=>setRange(e.target.value),
                                className: "field",
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("option", {
                                        value: "all",
                                        children: "Todos os valores"
                                    }, void 0, false, {
                                        fileName: "[project]/components/gifts/GiftCatalog.tsx",
                                        lineNumber: 70,
                                        columnNumber: 118
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("option", {
                                        value: "low",
                                        children: "Até R$ 200"
                                    }, void 0, false, {
                                        fileName: "[project]/components/gifts/GiftCatalog.tsx",
                                        lineNumber: 70,
                                        columnNumber: 163
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("option", {
                                        value: "high",
                                        children: "Acima de R$ 200"
                                    }, void 0, false, {
                                        fileName: "[project]/components/gifts/GiftCatalog.tsx",
                                        lineNumber: 70,
                                        columnNumber: 202
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/components/gifts/GiftCatalog.tsx",
                                lineNumber: 70,
                                columnNumber: 9
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("select", {
                                "aria-label": "Ordenação",
                                value: sort,
                                onChange: (e)=>setSort(e.target.value),
                                className: "field",
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("option", {
                                        value: "asc",
                                        children: "Menor valor"
                                    }, void 0, false, {
                                        fileName: "[project]/components/gifts/GiftCatalog.tsx",
                                        lineNumber: 71,
                                        columnNumber: 111
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("option", {
                                        value: "desc",
                                        children: "Maior valor"
                                    }, void 0, false, {
                                        fileName: "[project]/components/gifts/GiftCatalog.tsx",
                                        lineNumber: 71,
                                        columnNumber: 151
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/components/gifts/GiftCatalog.tsx",
                                lineNumber: 71,
                                columnNumber: 9
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/components/gifts/GiftCatalog.tsx",
                        lineNumber: 68,
                        columnNumber: 7
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3",
                        children: filteredGifts.map((g)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$framer$2d$motion$2f$dist$2f$es$2f$render$2f$components$2f$motion$2f$proxy$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["motion"].article, {
                                layout: true,
                                initial: {
                                    opacity: 0,
                                    y: 16
                                },
                                animate: {
                                    opacity: 1,
                                    y: 0
                                },
                                className: "group border border-[#b7975d55] bg-[#faf7f0] p-3",
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                        className: "relative aspect-[4/3] overflow-hidden bg-[#d8c8ad]",
                                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$components$2f$gifts$2f$GiftImage$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {
                                            src: g.imageUrl,
                                            alt: g.name,
                                            className: "h-full w-full object-cover transition duration-700 group-hover:scale-105"
                                        }, void 0, false, {
                                            fileName: "[project]/components/gifts/GiftCatalog.tsx",
                                            lineNumber: 74,
                                            columnNumber: 77
                                        }, this)
                                    }, void 0, false, {
                                        fileName: "[project]/components/gifts/GiftCatalog.tsx",
                                        lineNumber: 74,
                                        columnNumber: 9
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                        className: "p-4",
                                        children: [
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                                className: "text-[9px] uppercase tracking-[.25em] text-[#8a7042]",
                                                children: g.featured ? "Escolha em destaque" : "Nosso novo capítulo"
                                            }, void 0, false, {
                                                fileName: "[project]/components/gifts/GiftCatalog.tsx",
                                                lineNumber: 75,
                                                columnNumber: 30
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("h2", {
                                                className: "mt-2 text-3xl",
                                                children: g.name
                                            }, void 0, false, {
                                                fileName: "[project]/components/gifts/GiftCatalog.tsx",
                                                lineNumber: 75,
                                                columnNumber: 162
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                                className: "mt-2 min-h-12 text-sm leading-6 text-[#6d665d]",
                                                children: g.description
                                            }, void 0, false, {
                                                fileName: "[project]/components/gifts/GiftCatalog.tsx",
                                                lineNumber: 75,
                                                columnNumber: 205
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                className: "mt-5 flex items-end justify-between",
                                                children: [
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                        children: [
                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("strong", {
                                                                className: "serif text-2xl font-medium",
                                                                children: (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$config$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["money"])(g.price)
                                                            }, void 0, false, {
                                                                fileName: "[project]/components/gifts/GiftCatalog.tsx",
                                                                lineNumber: 76,
                                                                columnNumber: 69
                                                            }, this),
                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                                                className: "text-[10px] text-[#6d665d]",
                                                                children: [
                                                                    g.stock,
                                                                    " disponíveis"
                                                                ]
                                                            }, void 0, true, {
                                                                fileName: "[project]/components/gifts/GiftCatalog.tsx",
                                                                lineNumber: 76,
                                                                columnNumber: 141
                                                            }, this)
                                                        ]
                                                    }, void 0, true, {
                                                        fileName: "[project]/components/gifts/GiftCatalog.tsx",
                                                        lineNumber: 76,
                                                        columnNumber: 64
                                                    }, this),
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$framer$2d$motion$2f$dist$2f$es$2f$render$2f$components$2f$motion$2f$proxy$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["motion"].button, {
                                                        whileTap: {
                                                            scale: .94
                                                        },
                                                        whileHover: {
                                                            y: -2
                                                        },
                                                        onClick: ()=>add(g),
                                                        disabled: !g.stock,
                                                        className: "btn btn-dark disabled:cursor-not-allowed disabled:opacity-40",
                                                        children: g.stock ? "Adicionar" : "Indisponível"
                                                    }, void 0, false, {
                                                        fileName: "[project]/components/gifts/GiftCatalog.tsx",
                                                        lineNumber: 77,
                                                        columnNumber: 13
                                                    }, this)
                                                ]
                                            }, void 0, true, {
                                                fileName: "[project]/components/gifts/GiftCatalog.tsx",
                                                lineNumber: 76,
                                                columnNumber: 11
                                            }, this)
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/components/gifts/GiftCatalog.tsx",
                                        lineNumber: 75,
                                        columnNumber: 9
                                    }, this)
                                ]
                            }, g.id, true, {
                                fileName: "[project]/components/gifts/GiftCatalog.tsx",
                                lineNumber: 73,
                                columnNumber: 95
                            }, this))
                    }, void 0, false, {
                        fileName: "[project]/components/gifts/GiftCatalog.tsx",
                        lineNumber: 73,
                        columnNumber: 7
                    }, this),
                    !filteredGifts.length && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                        className: "py-20 text-center text-[#6d665d]",
                        children: "Nenhum presente encontrado."
                    }, void 0, false, {
                        fileName: "[project]/components/gifts/GiftCatalog.tsx",
                        lineNumber: 81,
                        columnNumber: 33
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/components/gifts/GiftCatalog.tsx",
                lineNumber: 65,
                columnNumber: 5
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$framer$2d$motion$2f$dist$2f$es$2f$components$2f$AnimatePresence$2f$index$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["AnimatePresence"], {
                children: addedName && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$framer$2d$motion$2f$dist$2f$es$2f$render$2f$components$2f$motion$2f$proxy$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["motion"].div, {
                    initial: {
                        opacity: 0,
                        y: 18,
                        scale: .96
                    },
                    animate: {
                        opacity: 1,
                        y: 0,
                        scale: 1
                    },
                    exit: {
                        opacity: 0,
                        y: 10,
                        scale: .96
                    },
                    className: "fixed bottom-6 left-1/2 z-50 -translate-x-1/2 border border-[#b7975d55] bg-[#171612] px-5 py-3 text-sm text-white shadow-xl",
                    role: "status",
                    children: [
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                            className: "text-[#d8b978]",
                            children: "Adicionado ao carrinho:"
                        }, void 0, false, {
                            fileName: "[project]/components/gifts/GiftCatalog.tsx",
                            lineNumber: 83,
                            columnNumber: 324
                        }, this),
                        " ",
                        addedName
                    ]
                }, void 0, true, {
                    fileName: "[project]/components/gifts/GiftCatalog.tsx",
                    lineNumber: 83,
                    columnNumber: 36
                }, this)
            }, void 0, false, {
                fileName: "[project]/components/gifts/GiftCatalog.tsx",
                lineNumber: 83,
                columnNumber: 5
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/components/gifts/GiftCatalog.tsx",
        lineNumber: 57,
        columnNumber: 10
    }, this);
}
_s(GiftCatalog, "7oMi37W5R9mdAZk3ZT68fnSM87E=");
_c = GiftCatalog;
var _c;
__turbopack_context__.k.register(_c, "GiftCatalog");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/components/gifts/GiftImage.tsx [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "default",
    ()=>GiftImage
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/index.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$gift$2d$image$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/gift-image.ts [app-client] (ecmascript)");
;
var _s = __turbopack_context__.k.signature();
"use client";
;
;
function GiftImage({ src, alt, className, loading = "lazy" }) {
    _s();
    const safeSrc = (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$gift$2d$image$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["getSafeGiftImageSrc"])(src);
    const [failedSrc, setFailedSrc] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(null);
    const imageSrc = safeSrc && failedSrc !== safeSrc ? safeSrc : __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$gift$2d$image$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["GIFT_IMAGE_PLACEHOLDER"];
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("img", {
        src: imageSrc,
        alt: alt,
        className: className,
        loading: loading,
        decoding: "async",
        onError: ()=>{
            if (imageSrc !== __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$gift$2d$image$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["GIFT_IMAGE_PLACEHOLDER"]) setFailedSrc(imageSrc);
        }
    }, void 0, false, {
        fileName: "[project]/components/gifts/GiftImage.tsx",
        lineNumber: 18,
        columnNumber: 10
    }, this);
}
_s(GiftImage, "UStsmCRg2Alb27a1Bss88do17Gw=");
_c = GiftImage;
var _c;
__turbopack_context__.k.register(_c, "GiftImage");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/lib/config.ts [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "eventConfig",
    ()=>eventConfig,
    "money",
    ()=>money
]);
const eventConfig = {
    date: "12/02/2027",
    time: "19:00",
    venue: "ASSUNA - Associação dos Servidores do SAAE Unaí",
    address: "",
    mapsUrl: "https://maps.app.goo.gl/Y2vgRHwWR8eukvEk7",
    calendarUrl: "https://calendar.google.com/calendar/render?action=TEMPLATE&text=Noivado%20Maria%20Eduarda%20%26%20Luiz%20Otavio&dates=20270212T190000/20270212T220000&location=ASSUNA%20-%20Associa%C3%A7%C3%A3o%20dos%20Servidores%20do%20SAAE%20Una%C3%AD&details=Festa%20de%20noivado%20de%20Maria%20Eduarda%20e%20Luiz%20Otavio",
    dressCode: "",
    rsvpDeadline: "PRAZO_A_DEFINIR",
    musicUrl: "",
    maxCompanions: 5
};
const money = (n)=>new Intl.NumberFormat("pt-BR", {
        style: "currency",
        currency: "BRL"
    }).format(n);
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/lib/gift-image.ts [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "GIFT_IMAGE_PLACEHOLDER",
    ()=>GIFT_IMAGE_PLACEHOLDER,
    "getSafeGiftImageSrc",
    ()=>getSafeGiftImageSrc
]);
const GIFT_IMAGE_PLACEHOLDER = "/images/presentes-placeholder.svg";
function getSafeGiftImageSrc(value) {
    if (typeof value !== "string") return null;
    const source = value.trim();
    if (!source || source.startsWith("//")) return null;
    if (source.startsWith("/")) return source;
    try {
        const url = new URL(source);
        return url.protocol === "https:" ? url.toString() : null;
    } catch  {
        return null;
    }
}
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
]);

//# sourceMappingURL=_10ej53_._.js.map