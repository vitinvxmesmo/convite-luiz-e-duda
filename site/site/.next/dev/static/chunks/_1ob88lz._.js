(globalThis["TURBOPACK"] || (globalThis["TURBOPACK"] = [])).push([typeof document === "object" ? document.currentScript : undefined,
"[project]/components/gifts/GiftCatalog.tsx [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "default",
    ()=>GiftCatalog
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$image$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/image.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/client/app-dir/link.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$framer$2d$motion$2f$dist$2f$es$2f$components$2f$AnimatePresence$2f$index$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/framer-motion/dist/es/components/AnimatePresence/index.mjs [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$framer$2d$motion$2f$dist$2f$es$2f$render$2f$components$2f$motion$2f$proxy$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/framer-motion/dist/es/render/components/motion/proxy.mjs [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$search$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Search$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/search.mjs [app-client] (ecmascript) <export default as Search>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$shopping$2d$bag$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__ShoppingBag$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/shopping-bag.mjs [app-client] (ecmascript) <export default as ShoppingBag>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/index.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$demo$2d$data$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/demo-data.ts [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$config$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/config.ts [app-client] (ecmascript)");
;
var _s = __turbopack_context__.k.signature();
"use client";
;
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
    const gifts = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useMemo"])({
        "GiftCatalog.useMemo[gifts]": ()=>__TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$demo$2d$data$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["demoGifts"].filter({
                "GiftCatalog.useMemo[gifts]": (g)=>g.name.toLowerCase().includes(q.toLowerCase()) && (range === "all" || (range === "low" ? g.price < 200 : g.price >= 200))
            }["GiftCatalog.useMemo[gifts]"]).sort({
                "GiftCatalog.useMemo[gifts]": (a, b)=>sort === "asc" ? a.price - b.price : b.price - a.price
            }["GiftCatalog.useMemo[gifts]"])
    }["GiftCatalog.useMemo[gifts]"], [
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
                            lineNumber: 52,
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
                                        lineNumber: 54,
                                        columnNumber: 137
                                    }, this)
                                }, void 0, false, {
                                    fileName: "[project]/components/gifts/GiftCatalog.tsx",
                                    lineNumber: 54,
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
                                    lineNumber: 55,
                                    columnNumber: 22
                                }, this)
                            ]
                        }, void 0, true, {
                            fileName: "[project]/components/gifts/GiftCatalog.tsx",
                            lineNumber: 53,
                            columnNumber: 7
                        }, this)
                    ]
                }, void 0, true, {
                    fileName: "[project]/components/gifts/GiftCatalog.tsx",
                    lineNumber: 51,
                    columnNumber: 63
                }, this)
            }, void 0, false, {
                fileName: "[project]/components/gifts/GiftCatalog.tsx",
                lineNumber: 51,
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
                        lineNumber: 59,
                        columnNumber: 7
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("h1", {
                        className: "mt-3 text-5xl md:text-7xl",
                        children: "Nossa lista de presentes"
                    }, void 0, false, {
                        fileName: "[project]/components/gifts/GiftCatalog.tsx",
                        lineNumber: 59,
                        columnNumber: 87
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                        className: "mt-5 max-w-2xl leading-7 text-[#6d665d]",
                        children: "Sua presença é o que realmente importa. Mas, se desejar nos presentear, reunimos algumas escolhas que farão parte do nosso novo capítulo."
                    }, void 0, false, {
                        fileName: "[project]/components/gifts/GiftCatalog.tsx",
                        lineNumber: 60,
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
                                        lineNumber: 62,
                                        columnNumber: 37
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$search$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Search$3e$__["Search"], {
                                        className: "absolute left-3 top-3",
                                        size: 18
                                    }, void 0, false, {
                                        fileName: "[project]/components/gifts/GiftCatalog.tsx",
                                        lineNumber: 62,
                                        columnNumber: 79
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("input", {
                                        value: q,
                                        onChange: (e)=>setQ(e.target.value),
                                        placeholder: "Pesquisar presente",
                                        className: "field pl-10"
                                    }, void 0, false, {
                                        fileName: "[project]/components/gifts/GiftCatalog.tsx",
                                        lineNumber: 62,
                                        columnNumber: 132
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/components/gifts/GiftCatalog.tsx",
                                lineNumber: 62,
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
                                        lineNumber: 63,
                                        columnNumber: 118
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("option", {
                                        value: "low",
                                        children: "Até R$ 200"
                                    }, void 0, false, {
                                        fileName: "[project]/components/gifts/GiftCatalog.tsx",
                                        lineNumber: 63,
                                        columnNumber: 163
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("option", {
                                        value: "high",
                                        children: "Acima de R$ 200"
                                    }, void 0, false, {
                                        fileName: "[project]/components/gifts/GiftCatalog.tsx",
                                        lineNumber: 63,
                                        columnNumber: 202
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/components/gifts/GiftCatalog.tsx",
                                lineNumber: 63,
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
                                        lineNumber: 64,
                                        columnNumber: 111
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("option", {
                                        value: "desc",
                                        children: "Maior valor"
                                    }, void 0, false, {
                                        fileName: "[project]/components/gifts/GiftCatalog.tsx",
                                        lineNumber: 64,
                                        columnNumber: 151
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/components/gifts/GiftCatalog.tsx",
                                lineNumber: 64,
                                columnNumber: 9
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/components/gifts/GiftCatalog.tsx",
                        lineNumber: 61,
                        columnNumber: 7
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3",
                        children: gifts.map((g)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$framer$2d$motion$2f$dist$2f$es$2f$render$2f$components$2f$motion$2f$proxy$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["motion"].article, {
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
                                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$image$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {
                                            src: g.imageUrl,
                                            alt: "",
                                            fill: true,
                                            sizes: "(max-width:640px) 100vw, 33vw",
                                            className: "object-cover transition duration-700 group-hover:scale-105"
                                        }, void 0, false, {
                                            fileName: "[project]/components/gifts/GiftCatalog.tsx",
                                            lineNumber: 67,
                                            columnNumber: 77
                                        }, this)
                                    }, void 0, false, {
                                        fileName: "[project]/components/gifts/GiftCatalog.tsx",
                                        lineNumber: 67,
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
                                                lineNumber: 68,
                                                columnNumber: 30
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("h2", {
                                                className: "mt-2 text-3xl",
                                                children: g.name
                                            }, void 0, false, {
                                                fileName: "[project]/components/gifts/GiftCatalog.tsx",
                                                lineNumber: 68,
                                                columnNumber: 162
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                                className: "mt-2 min-h-12 text-sm leading-6 text-[#6d665d]",
                                                children: g.description
                                            }, void 0, false, {
                                                fileName: "[project]/components/gifts/GiftCatalog.tsx",
                                                lineNumber: 68,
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
                                                                lineNumber: 69,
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
                                                                lineNumber: 69,
                                                                columnNumber: 141
                                                            }, this)
                                                        ]
                                                    }, void 0, true, {
                                                        fileName: "[project]/components/gifts/GiftCatalog.tsx",
                                                        lineNumber: 69,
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
                                                        lineNumber: 70,
                                                        columnNumber: 13
                                                    }, this)
                                                ]
                                            }, void 0, true, {
                                                fileName: "[project]/components/gifts/GiftCatalog.tsx",
                                                lineNumber: 69,
                                                columnNumber: 11
                                            }, this)
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/components/gifts/GiftCatalog.tsx",
                                        lineNumber: 68,
                                        columnNumber: 9
                                    }, this)
                                ]
                            }, g.id, true, {
                                fileName: "[project]/components/gifts/GiftCatalog.tsx",
                                lineNumber: 66,
                                columnNumber: 87
                            }, this))
                    }, void 0, false, {
                        fileName: "[project]/components/gifts/GiftCatalog.tsx",
                        lineNumber: 66,
                        columnNumber: 7
                    }, this),
                    !gifts.length && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                        className: "py-20 text-center text-[#6d665d]",
                        children: "Nenhum presente encontrado."
                    }, void 0, false, {
                        fileName: "[project]/components/gifts/GiftCatalog.tsx",
                        lineNumber: 74,
                        columnNumber: 25
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/components/gifts/GiftCatalog.tsx",
                lineNumber: 58,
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
                            lineNumber: 76,
                            columnNumber: 324
                        }, this),
                        " ",
                        addedName
                    ]
                }, void 0, true, {
                    fileName: "[project]/components/gifts/GiftCatalog.tsx",
                    lineNumber: 76,
                    columnNumber: 36
                }, this)
            }, void 0, false, {
                fileName: "[project]/components/gifts/GiftCatalog.tsx",
                lineNumber: 76,
                columnNumber: 5
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/components/gifts/GiftCatalog.tsx",
        lineNumber: 50,
        columnNumber: 10
    }, this);
}
_s(GiftCatalog, "wsUU/T+lZK910s1Ht4mV1Sryw28=");
_c = GiftCatalog;
var _c;
__turbopack_context__.k.register(_c, "GiftCatalog");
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
"[project]/lib/demo-data.ts [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "demoGifts",
    ()=>demoGifts
]);
const demoGifts = [
    {
        id: "gift-01",
        name: "Home Anápolis painel TV 60 off white canela 160 cm",
        description: "Uma escolha para o nosso novo lar.",
        imageUrl: "/images/presentes/01.jpg",
        price: 549.00,
        stock: 1,
        purchasedQuantity: 0,
        active: true,
        featured: true
    },
    {
        id: "gift-02",
        name: "Guarda roupa Caemmun Cléo espelho 4 gavetas 6 portas freijó cinza",
        description: "Uma escolha para o nosso novo lar.",
        imageUrl: "/images/presentes/02.jpg",
        price: 2089.91,
        stock: 1,
        purchasedQuantity: 0,
        active: true,
        featured: true
    },
    {
        id: "gift-03",
        name: "Micro ondas Midea 20L prata porta espelhada Minuto Fácil",
        description: "Uma escolha para o nosso novo lar.",
        imageUrl: "/images/presentes/03.jpg",
        price: 419.00,
        stock: 1,
        purchasedQuantity: 0,
        active: true,
        featured: true
    },
    {
        id: "gift-04",
        name: "Smart TV LG 50QNED70BSA 50 polegadas",
        description: "Uma escolha para o nosso novo lar.",
        imageUrl: "/images/presentes/04.jpg",
        price: 2469.05,
        stock: 1,
        purchasedQuantity: 0,
        active: true,
        featured: true
    },
    {
        id: "gift-05",
        name: "Kit 6 cadeiras Laráz Clarice Cloe nude",
        description: "Uma escolha para o nosso novo lar.",
        imageUrl: "/images/presentes/05.jpg",
        price: 815.35,
        stock: 1,
        purchasedQuantity: 0,
        active: true,
        featured: false
    },
    {
        id: "gift-06",
        name: "Sanduicheira Cadence Click SAN400 750W",
        description: "Uma escolha para o nosso novo lar.",
        imageUrl: "/images/presentes/06.jpg",
        price: 84.90,
        stock: 1,
        purchasedQuantity: 0,
        active: true,
        featured: false
    },
    {
        id: "gift-07",
        name: "Liquidificador Electrolux EBL1000 cinza 1000W",
        description: "Uma escolha para o nosso novo lar.",
        imageUrl: "/images/presentes/07.jpg",
        price: 124.37,
        stock: 1,
        purchasedQuantity: 0,
        active: true,
        featured: false
    },
    {
        id: "gift-08",
        name: "Purificador Electrolux PE15X cinza bivolt",
        description: "Uma escolha para o nosso novo lar.",
        imageUrl: "/images/presentes/08.jpg",
        price: 509.90,
        stock: 1,
        purchasedQuantity: 0,
        active: true,
        featured: false
    },
    {
        id: "gift-09",
        name: "Conjunto 2 mesas cabeceira porta celular off white cinamomo",
        description: "Uma escolha para o nosso novo lar.",
        imageUrl: "/images/presentes/09.jpg",
        price: 178.60,
        stock: 1,
        purchasedQuantity: 0,
        active: true,
        featured: false
    },
    {
        id: "gift-10",
        name: "Cozinha completa MGM Brilhante CZ636 6 peças cinamomo off",
        description: "Uma escolha para o nosso novo lar.",
        imageUrl: "/images/presentes/10.jpg",
        price: 2594.76,
        stock: 1,
        purchasedQuantity: 0,
        active: true,
        featured: false
    },
    {
        id: "gift-11",
        name: "Aparador orgânico madeira maciça 160cm mel",
        description: "Uma escolha para o nosso novo lar.",
        imageUrl: "/images/presentes/11.jpg",
        price: 813.00,
        stock: 1,
        purchasedQuantity: 0,
        active: true,
        featured: false
    },
    {
        id: "gift-12",
        name: "Mesa centro orgânica madeira maciça 120cm De Lavie mel Treboll",
        description: "Uma escolha para o nosso novo lar.",
        imageUrl: "/images/presentes/12.jpg",
        price: 639.99,
        stock: 1,
        purchasedQuantity: 0,
        active: true,
        featured: false
    },
    {
        id: "gift-13",
        name: "Sofá canto 5 lugares suede Qatar Estofados marrom capitonê",
        description: "Uma escolha para o nosso novo lar.",
        imageUrl: "/images/presentes/13.jpg",
        price: 976.59,
        stock: 1,
        purchasedQuantity: 0,
        active: true,
        featured: false
    },
    {
        id: "gift-14",
        name: "Air fryer Philco Redstone PAF40A 4L",
        description: "Uma escolha para o nosso novo lar.",
        imageUrl: "/images/presentes/14.jpg",
        price: 197.10,
        stock: 1,
        purchasedQuantity: 0,
        active: true,
        featured: false
    },
    {
        id: "gift-15",
        name: "Climatizador Ventisol CLIN16L-02 16 litros",
        description: "Uma escolha para o nosso novo lar.",
        imageUrl: "/images/presentes/15.jpg",
        price: 440.26,
        stock: 1,
        purchasedQuantity: 0,
        active: true,
        featured: false
    },
    {
        id: "gift-16",
        name: "Sapateira espelho Demóbile 2 portas 1 gaveta amêndola",
        description: "Uma escolha para o nosso novo lar.",
        imageUrl: "/images/presentes/16.jpg",
        price: 599.78,
        stock: 1,
        purchasedQuantity: 0,
        active: true,
        featured: false
    },
    {
        id: "gift-17",
        name: "Estante industrial 5 prateleiras MDP 190cm laminado preto",
        description: "Uma escolha para o nosso novo lar.",
        imageUrl: "/images/presentes/17.jpg",
        price: 256.99,
        stock: 1,
        purchasedQuantity: 0,
        active: true,
        featured: false
    },
    {
        id: "gift-18",
        name: "Escorredor louça Yab Home aço preto 2 andares",
        description: "Uma escolha para o nosso novo lar.",
        imageUrl: "/images/presentes/18.jpg",
        price: 76.62,
        stock: 1,
        purchasedQuantity: 0,
        active: true,
        featured: false
    },
    {
        id: "gift-19",
        name: "Cesto tampa vaivém Higipack 22L cinza 50cm",
        description: "Uma escolha para o nosso novo lar.",
        imageUrl: "/images/presentes/19.jpg",
        price: 73.46,
        stock: 1,
        purchasedQuantity: 0,
        active: true,
        featured: false
    },
    {
        id: "gift-20",
        name: "Kit banheiro Mimo Style bambu 6 peças cinza",
        description: "Uma escolha para o nosso novo lar.",
        imageUrl: "/images/presentes/20.jpg",
        price: 100.49,
        stock: 1,
        purchasedQuantity: 0,
        active: true,
        featured: false
    },
    {
        id: "gift-21",
        name: "Tábua passar roupa Itagold tecido térmico dobrável preta",
        description: "Uma escolha para o nosso novo lar.",
        imageUrl: "/images/presentes/21.jpg",
        price: 152.91,
        stock: 1,
        purchasedQuantity: 0,
        active: true,
        featured: false
    },
    {
        id: "gift-22",
        name: "Ferro Black Decker FX2550 roxo branco",
        description: "Uma escolha para o nosso novo lar.",
        imageUrl: "/images/presentes/22.jpg",
        price: 109.00,
        stock: 1,
        purchasedQuantity: 0,
        active: true,
        featured: false
    },
    {
        id: "gift-23",
        name: "Kit cafeteira Dolce Gusto Genio S Basic grafite Kopenhagen",
        description: "Uma escolha para o nosso novo lar.",
        imageUrl: "/images/presentes/23.jpg",
        price: 399.99,
        stock: 1,
        purchasedQuantity: 0,
        active: true,
        featured: false
    },
    {
        id: "gift-24",
        name: "Panelas Brinox Optima Stone Wood indução 5 peças",
        description: "Uma escolha para o nosso novo lar.",
        imageUrl: "/images/presentes/24.jpg",
        price: 436.91,
        stock: 1,
        purchasedQuantity: 0,
        active: true,
        featured: false
    },
    {
        id: "gift-25",
        name: "Conjunto assadeiras vidro Marinex 6 peças vermelho",
        description: "Uma escolha para o nosso novo lar.",
        imageUrl: "/images/presentes/25.jpg",
        price: 134.83,
        stock: 1,
        purchasedQuantity: 0,
        active: true,
        featured: false
    },
    {
        id: "gift-26",
        name: "Jogo formas assadeiras retangulares antiaderente Nacional 3 peças cereja",
        description: "Uma escolha para o nosso novo lar.",
        imageUrl: "/images/presentes/26.jpg",
        price: 89.17,
        stock: 1,
        purchasedQuantity: 0,
        active: true,
        featured: false
    },
    {
        id: "gift-27",
        name: "Faqueiro Tramontina Búzios inox 24 peças",
        description: "Uma escolha para o nosso novo lar.",
        imageUrl: "/images/presentes/27.jpg",
        price: 62.77,
        stock: 1,
        purchasedQuantity: 0,
        active: true,
        featured: false
    },
    {
        id: "gift-28",
        name: "Kit utensílios cozinha silicone 10 peças preto",
        description: "Uma escolha para o nosso novo lar.",
        imageUrl: "/images/presentes/28.jpg",
        price: 71.24,
        stock: 1,
        purchasedQuantity: 0,
        active: true,
        featured: false
    },
    {
        id: "gift-29",
        name: "Panela pressão Tramontina Vancouver Effect 4,5L 20591/420",
        description: "Uma escolha para o nosso novo lar.",
        imageUrl: "/images/presentes/29.jpg",
        price: 154.21,
        stock: 1,
        purchasedQuantity: 0,
        active: true,
        featured: false
    },
    {
        id: "gift-30",
        name: "Aparelho jantar chá Oxford Mendi marfim 30 peças",
        description: "Uma escolha para o nosso novo lar.",
        imageUrl: "/images/presentes/30.jpg",
        price: 273.56,
        stock: 1,
        purchasedQuantity: 0,
        active: true,
        featured: false
    },
    {
        id: "gift-31",
        name: "Jogo 6 copos canelado 450ml Leshop",
        description: "Uma escolha para o nosso novo lar.",
        imageUrl: "/images/presentes/31.jpg",
        price: 39.89,
        stock: 1,
        purchasedQuantity: 0,
        active: true,
        featured: false
    },
    {
        id: "gift-32",
        name: "Jogo 6 taças cristal ecológico Syrah 400ml Lehavi",
        description: "Uma escolha para o nosso novo lar.",
        imageUrl: "/images/presentes/32.jpg",
        price: 131.82,
        stock: 1,
        purchasedQuantity: 0,
        active: true,
        featured: false
    },
    {
        id: "gift-33",
        name: "6 taças cristal vinho 460ml Xtra Titanio",
        description: "Uma escolha para o nosso novo lar.",
        imageUrl: "/images/presentes/33.jpg",
        price: 130.57,
        stock: 1,
        purchasedQuantity: 0,
        active: true,
        featured: false
    },
    {
        id: "gift-34",
        name: "Jogo copos Glass cristal quadrado 260ml kit 6 Original Glass",
        description: "Uma escolha para o nosso novo lar.",
        imageUrl: "/images/presentes/34.jpg",
        price: 33.15,
        stock: 1,
        purchasedQuantity: 0,
        active: true,
        featured: false
    },
    {
        id: "gift-35",
        name: "Kit 2 garrafas geladeira vidro 1L tampa inox âmbar canelado",
        description: "Uma escolha para o nosso novo lar.",
        imageUrl: "/images/presentes/35.jpg",
        price: 48.40,
        stock: 1,
        purchasedQuantity: 0,
        active: true,
        featured: false
    },
    {
        id: "gift-36",
        name: "Jarra vidro borossilicato 1,8L tampa inox SóLar",
        description: "Uma escolha para o nosso novo lar.",
        imageUrl: "/images/presentes/36.jpg",
        price: 40.63,
        stock: 1,
        purchasedQuantity: 0,
        active: true,
        featured: false
    },
    {
        id: "gift-37",
        name: "Porta temperos giratório 6 potes vidro preto",
        description: "Uma escolha para o nosso novo lar.",
        imageUrl: "/images/presentes/37.jpg",
        price: 40.70,
        stock: 1,
        purchasedQuantity: 0,
        active: true,
        featured: false
    },
    {
        id: "gift-38",
        name: "Saleiro pimenteiro cerâmica branco suporte bambu Hauskraft",
        description: "Uma escolha para o nosso novo lar.",
        imageUrl: "/images/presentes/38.jpg",
        price: 31.93,
        stock: 1,
        purchasedQuantity: 0,
        active: true,
        featured: false
    },
    {
        id: "gift-39",
        name: "Espelho orgânico corpo inteiro 115x40 sem moldura",
        description: "Uma escolha para o nosso novo lar.",
        imageUrl: "/images/presentes/39.jpg",
        price: 179.35,
        stock: 1,
        purchasedQuantity: 0,
        active: true,
        featured: false
    },
    {
        id: "gift-40",
        name: "Kit 4 tapetes banheiro 40x60 antiderrapante bolinha",
        description: "Uma escolha para o nosso novo lar.",
        imageUrl: "/images/presentes/40.jpg",
        price: 59.94,
        stock: 1,
        purchasedQuantity: 0,
        active: true,
        featured: false
    },
    {
        id: "gift-41",
        name: "Tapete cozinha geométrico 3 peças Havana preto",
        description: "Uma escolha para o nosso novo lar.",
        imageUrl: "/images/presentes/41.jpg",
        price: 46.90,
        stock: 1,
        purchasedQuantity: 0,
        active: true,
        featured: false
    },
    {
        id: "gift-42",
        name: "Tapete cozinha geométrico 3 peças Campagna caramelo",
        description: "Uma escolha para o nosso novo lar.",
        imageUrl: "/images/presentes/42.jpg",
        price: 42.41,
        stock: 1,
        purchasedQuantity: 0,
        active: true,
        featured: false
    },
    {
        id: "gift-43",
        name: "Capacho antiderrapante 45x75 grafite",
        description: "Uma escolha para o nosso novo lar.",
        imageUrl: "/images/presentes/43.jpg",
        price: 54.99,
        stock: 1,
        purchasedQuantity: 0,
        active: true,
        featured: false
    },
    {
        id: "gift-44",
        name: "Kit 10 panos prato atoalhados premium",
        description: "Uma escolha para o nosso novo lar.",
        imageUrl: "/images/presentes/44.jpg",
        price: 69.90,
        stock: 1,
        purchasedQuantity: 0,
        active: true,
        featured: false
    },
    {
        id: "gift-45",
        name: "Cortina linho voil gaze 2,70 x 2,50 Flame bege",
        description: "Uma escolha para o nosso novo lar.",
        imageUrl: "/images/presentes/45.jpg",
        price: 70.22,
        stock: 1,
        purchasedQuantity: 0,
        active: true,
        featured: false
    },
    {
        id: "gift-46",
        name: "Cortina linho voil gaze 2,70 x 2,50 Flame cinza claro",
        description: "Uma escolha para o nosso novo lar.",
        imageUrl: "/images/presentes/46.jpg",
        price: 70.22,
        stock: 1,
        purchasedQuantity: 0,
        active: true,
        featured: false
    },
    {
        id: "gift-47",
        name: "Cortina voil linho 6,00 x 2,60 forro microfibra",
        description: "Uma escolha para o nosso novo lar.",
        imageUrl: "/images/presentes/47.jpg",
        price: 259.63,
        stock: 1,
        purchasedQuantity: 0,
        active: true,
        featured: false
    },
    {
        id: "gift-48",
        name: "Colcha dupla face Duo Color casal 3 peças",
        description: "Uma escolha para o nosso novo lar.",
        imageUrl: "/images/presentes/48.jpg",
        price: 66.49,
        stock: 1,
        purchasedQuantity: 0,
        active: true,
        featured: false
    },
    {
        id: "gift-49",
        name: "Kit casal 6 peças edredom lençol porcelana palha Casaborda",
        description: "Uma escolha para o nosso novo lar.",
        imageUrl: "/images/presentes/49.jpg",
        price: 344.00,
        stock: 1,
        purchasedQuantity: 0,
        active: true,
        featured: false
    },
    {
        id: "gift-50",
        name: "Kit edredom Edu casal jogo lençol 4 peças box cinza",
        description: "Uma escolha para o nosso novo lar.",
        imageUrl: "/images/presentes/50.jpg",
        price: 185.31,
        stock: 1,
        purchasedQuantity: 0,
        active: true,
        featured: false
    },
    {
        id: "gift-51",
        name: "Kit edredom casal lençol 3 peças micropercal 400 fios branco",
        description: "Uma escolha para o nosso novo lar.",
        imageUrl: "/images/presentes/51.jpg",
        price: 157.96,
        stock: 1,
        purchasedQuantity: 0,
        active: true,
        featured: false
    },
    {
        id: "gift-52",
        name: "Mesa cabeceira nicho gaveta UV cinamomo Mobiliae",
        description: "Uma escolha para o nosso novo lar.",
        imageUrl: "/images/presentes/52.jpg",
        price: 71.54,
        stock: 1,
        purchasedQuantity: 0,
        active: true,
        featured: false
    },
    {
        id: "gift-53",
        name: "Jogo toalhas Karsten 4 peças bege marrom",
        description: "Uma escolha para o nosso novo lar.",
        imageUrl: "/images/presentes/53.jpg",
        price: 132.48,
        stock: 1,
        purchasedQuantity: 0,
        active: true,
        featured: false
    },
    {
        id: "gift-54",
        name: "Jogo toalhas Camesa Loft 4 peças algodão 400 g/m",
        description: "Uma escolha para o nosso novo lar.",
        imageUrl: "/images/presentes/54.jpg",
        price: 83.61,
        stock: 1,
        purchasedQuantity: 0,
        active: true,
        featured: false
    },
    {
        id: "gift-55",
        name: "Jogo toalhas Karsten floral grossa 4 peças",
        description: "Uma escolha para o nosso novo lar.",
        imageUrl: "/images/presentes/55.jpg",
        price: 112.23,
        stock: 1,
        purchasedQuantity: 0,
        active: true,
        featured: false
    },
    {
        id: "gift-56",
        name: "Jogo toalhas Buddemeyer Bella Extra Soft 4 grafite cinza",
        description: "Uma escolha para o nosso novo lar.",
        imageUrl: "/images/presentes/56.jpg",
        price: 149.92,
        stock: 1,
        purchasedQuantity: 0,
        active: true,
        featured: false
    },
    {
        id: "gift-57",
        name: "Batedeira planetária Philco PBP90A 900W 5L",
        description: "Uma escolha para o nosso novo lar.",
        imageUrl: "/images/presentes/57.jpg",
        price: 269.90,
        stock: 1,
        purchasedQuantity: 0,
        active: true,
        featured: false
    },
    {
        id: "gift-58",
        name: "Aspirador vertical Electrolux PTE10 1300W",
        description: "Uma escolha para o nosso novo lar.",
        imageUrl: "/images/presentes/58.jpg",
        price: 199.90,
        stock: 1,
        purchasedQuantity: 0,
        active: true,
        featured: false
    },
    {
        id: "gift-59",
        name: "Robô aspirador Velds 3 em 1 mapeamento app preto",
        description: "Uma escolha para o nosso novo lar.",
        imageUrl: "/images/presentes/59.jpg",
        price: 836.07,
        stock: 1,
        purchasedQuantity: 0,
        active: true,
        featured: false
    },
    {
        id: "gift-60",
        name: "Kit 10 potes herméticos acrílico Aura Utilidades",
        description: "Uma escolha para o nosso novo lar.",
        imageUrl: "/images/presentes/60.jpg",
        price: 96.90,
        stock: 1,
        purchasedQuantity: 0,
        active: true,
        featured: false
    },
    {
        id: "gift-61",
        name: "Electrolux kit 3 bowls inox tampa 1,4L 2L 2,6L",
        description: "Uma escolha para o nosso novo lar.",
        imageUrl: "/images/presentes/61.jpg",
        price: 111.44,
        stock: 1,
        purchasedQuantity: 0,
        active: true,
        featured: false
    },
    {
        id: "gift-62",
        name: "Kit 10 potes vidro marmita hermético 370ml Vitrex",
        description: "Uma escolha para o nosso novo lar.",
        imageUrl: "/images/presentes/62.jpg",
        price: 62.70,
        stock: 1,
        purchasedQuantity: 0,
        active: true,
        featured: false
    },
    {
        id: "gift-63",
        name: "Jogo potes vidro canelado tampa branca mantimentos",
        description: "Uma escolha para o nosso novo lar.",
        imageUrl: "/images/presentes/63.jpg",
        price: 28.40,
        stock: 1,
        purchasedQuantity: 0,
        active: true,
        featured: false
    },
    {
        id: "gift-64",
        name: "Conjunto organizador geladeira potes herméticos frutas legumes",
        description: "Uma escolha para o nosso novo lar.",
        imageUrl: "/images/presentes/64.jpg",
        price: 68.10,
        stock: 1,
        purchasedQuantity: 0,
        active: true,
        featured: false
    }
];
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
]);

//# sourceMappingURL=_1ob88lz._.js.map