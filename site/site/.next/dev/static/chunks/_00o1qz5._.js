(globalThis["TURBOPACK"] || (globalThis["TURBOPACK"] = [])).push([typeof document === "object" ? document.currentScript : undefined,
"[project]/components/invitation/Invitation.tsx [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "default",
    ()=>Invitation
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$image$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/image.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$framer$2d$motion$2f$dist$2f$es$2f$components$2f$AnimatePresence$2f$index$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/framer-motion/dist/es/components/AnimatePresence/index.mjs [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$framer$2d$motion$2f$dist$2f$es$2f$render$2f$components$2f$motion$2f$proxy$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/framer-motion/dist/es/render/components/motion/proxy.mjs [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$calendar$2d$plus$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__CalendarPlus$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/calendar-plus.mjs [app-client] (ecmascript) <export default as CalendarPlus>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$chevron$2d$left$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__ChevronLeft$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/chevron-left.mjs [app-client] (ecmascript) <export default as ChevronLeft>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$chevron$2d$right$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__ChevronRight$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/chevron-right.mjs [app-client] (ecmascript) <export default as ChevronRight>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$map$2d$pin$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__MapPin$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/map-pin.mjs [app-client] (ecmascript) <export default as MapPin>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$music$2d$2$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Music2$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/music-2.mjs [app-client] (ecmascript) <export default as Music2>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$volume$2d$x$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__VolumeX$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/volume-x.mjs [app-client] (ecmascript) <export default as VolumeX>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$x$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__X$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/x.mjs [app-client] (ecmascript) <export default as X>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/index.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$config$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/config.ts [app-client] (ecmascript)");
;
var _s = __turbopack_context__.k.signature(), _s1 = __turbopack_context__.k.signature();
"use client";
;
;
;
;
;
const pages = [
    {
        title: "Maria Eduarda & Luiz Otavio",
        eyebrow: "Celebramos a nossa união",
        body: "Um novo capítulo da nossa história",
        cover: true
    },
    {
        title: "O começo",
        body: "Algumas histórias começam por acaso. Outras parecem ter sido cuidadosamente escritas pelo tempo.\n\nA nossa foi crescendo entre conversas, descobertas, sonhos e a certeza de que a vida é ainda mais bonita quando caminhamos juntos.",
        photo: true
    },
    {
        title: "Um sonho que ganha endereço",
        body: "Toda casa começa com um sonho.\n\nO sonho de ter um cantinho nosso, de escolher cada detalhe, preencher espaços com carinho e transformar paredes em um lar.\n\nAgora, esse sonho começa ganhar forma. Entre planos, conquistas e novos começos, estamos preparando esse cantinho para viver muitas histórias. E queremos celebrar esse momento ao lado de pessoas que fazem parte da nossa caminhada."
    },
    {
        title: "Celebre conosco",
        body: "Com muita alegria, convidamos você para celebrar o nosso chá de casa.\n\nSerá uma noite preparada com carinho para reunir família, amigos e pessoas especiais que fazem parte da nossa caminhada.\n\nEsperamos você para viver esse momento conosco.",
        signature: true
    },
    {
        title: "Nosso encontro",
        details: true
    },
    {
        title: "Estamos contando os dias",
        body: "Obrigado por fazer parte da nossa história e por celebrar conosco o começo dessa nova etapa.\n\nCom carinho,",
        signature: true,
        final: true
    }
];
function Invitation() {
    _s();
    const [started, setStarted] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(false), [page, setPage] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(0), [rsvp, setRsvp] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(false), [hint, setHint] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(false), [playing, setPlaying] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(false);
    const touch = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRef"])(0);
    const begin = async ()=>{
        sessionStorage.setItem("invitationStarted", "1");
        setStarted(true);
        setHint(true);
        setTimeout(()=>setHint(false), 2500);
        try {
            await document.documentElement.requestFullscreen?.();
        } catch  {}
    };
    const move = (n)=>setPage((p)=>Math.max(0, Math.min(pages.length - 1, p + n)));
    const p = pages[page];
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("main", {
        className: "h-[100dvh] overflow-hidden bg-[#151411]",
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$framer$2d$motion$2f$dist$2f$es$2f$components$2f$AnimatePresence$2f$index$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["AnimatePresence"], {
                children: !started && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$framer$2d$motion$2f$dist$2f$es$2f$render$2f$components$2f$motion$2f$proxy$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["motion"].section, {
                    exit: {
                        opacity: 0,
                        scale: 1.03
                    },
                    transition: {
                        duration: .8
                    },
                    className: "grain fixed inset-0 z-50 flex items-end justify-center overflow-hidden text-white",
                    children: [
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$image$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {
                            src: "/images/casal.png",
                            alt: "Maria Eduarda e Luiz Otavio",
                            fill: true,
                            priority: true,
                            className: "object-cover object-[50%_35%]"
                        }, void 0, false, {
                            fileName: "[project]/components/invitation/Invitation.tsx",
                            lineNumber: 11,
                            columnNumber: 196
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            className: "absolute inset-0 bg-gradient-to-t from-black via-black/45 to-black/10"
                        }, void 0, false, {
                            fileName: "[project]/components/invitation/Invitation.tsx",
                            lineNumber: 11,
                            columnNumber: 318
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            className: "relative z-10 mx-auto max-w-xl px-7 pb-12 text-center md:pb-16",
                            children: [
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                    className: "mb-7 text-xs tracking-[.45em]",
                                    children: "M • L"
                                }, void 0, false, {
                                    fileName: "[project]/components/invitation/Invitation.tsx",
                                    lineNumber: 11,
                                    columnNumber: 486
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("h1", {
                                    className: "serif text-4xl leading-tight md:text-6xl",
                                    children: "Bem-vindo(a) ao começo de um novo capítulo."
                                }, void 0, false, {
                                    fileName: "[project]/components/invitation/Invitation.tsx",
                                    lineNumber: 11,
                                    columnNumber: 540
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                    className: "mx-auto mt-5 max-w-md text-sm leading-7 text-white/80",
                                    children: "Entre encontros, escolhas e sonhos compartilhados, decidimos dar mais um passo em nossa história. E queremos celebrar esse momento com pessoas especiais como você."
                                }, void 0, false, {
                                    fileName: "[project]/components/invitation/Invitation.tsx",
                                    lineNumber: 11,
                                    columnNumber: 645
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                    className: "serif mt-5 text-2xl",
                                    children: "Maria Eduarda & Luiz Otavio"
                                }, void 0, false, {
                                    fileName: "[project]/components/invitation/Invitation.tsx",
                                    lineNumber: 11,
                                    columnNumber: 881
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                    className: "mt-1 text-[10px] uppercase tracking-[.35em]",
                                    children: "Chá de casa Nova"
                                }, void 0, false, {
                                    fileName: "[project]/components/invitation/Invitation.tsx",
                                    lineNumber: 11,
                                    columnNumber: 947
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                    onClick: begin,
                                    className: "btn btn-light mt-8 w-full sm:w-auto",
                                    children: "Abrir nosso convite"
                                }, void 0, false, {
                                    fileName: "[project]/components/invitation/Invitation.tsx",
                                    lineNumber: 11,
                                    columnNumber: 1026
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                    className: "mt-3 text-[10px] uppercase tracking-widest text-white/60",
                                    children: "Toque para começar esta experiência"
                                }, void 0, false, {
                                    fileName: "[project]/components/invitation/Invitation.tsx",
                                    lineNumber: 11,
                                    columnNumber: 1126
                                }, this)
                            ]
                        }, void 0, true, {
                            fileName: "[project]/components/invitation/Invitation.tsx",
                            lineNumber: 11,
                            columnNumber: 406
                        }, this)
                    ]
                }, void 0, true, {
                    fileName: "[project]/components/invitation/Invitation.tsx",
                    lineNumber: 11,
                    columnNumber: 29
                }, this)
            }, void 0, false, {
                fileName: "[project]/components/invitation/Invitation.tsx",
                lineNumber: 11,
                columnNumber: 1
            }, this),
            started && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("section", {
                className: "relative mx-auto flex h-full max-w-6xl items-center justify-center p-3 md:p-8",
                onTouchStart: (e)=>touch.current = e.touches[0].clientX,
                onTouchEnd: (e)=>{
                    const d = e.changedTouches[0].clientX - touch.current;
                    if (Math.abs(d) > 45) move(d < 0 ? 1 : -1);
                },
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "absolute left-5 top-5 z-20 text-[10px] tracking-[.3em] text-white/65",
                        children: "M • L"
                    }, void 0, false, {
                        fileName: "[project]/components/invitation/Invitation.tsx",
                        lineNumber: 12,
                        columnNumber: 264
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                        onClick: ()=>setPlaying((v)=>!v),
                        className: "absolute right-5 top-3 z-20 grid size-11 place-items-center text-white",
                        "aria-label": playing ? "Pausar música" : "Reproduzir música",
                        children: playing ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$music$2d$2$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Music2$3e$__["Music2"], {
                            size: 18
                        }, void 0, false, {
                            fileName: "[project]/components/invitation/Invitation.tsx",
                            lineNumber: 12,
                            columnNumber: 550
                        }, this) : /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$volume$2d$x$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__VolumeX$3e$__["VolumeX"], {
                            size: 18
                        }, void 0, false, {
                            fileName: "[project]/components/invitation/Invitation.tsx",
                            lineNumber: 12,
                            columnNumber: 570
                        }, this)
                    }, void 0, false, {
                        fileName: "[project]/components/invitation/Invitation.tsx",
                        lineNumber: 12,
                        columnNumber: 361
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                        onClick: ()=>move(-1),
                        disabled: page === 0,
                        "aria-label": "Página anterior",
                        className: "absolute left-0 z-20 h-1/2 w-14 text-white disabled:opacity-20",
                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$chevron$2d$left$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__ChevronLeft$3e$__["ChevronLeft"], {
                            className: "mx-auto"
                        }, void 0, false, {
                            fileName: "[project]/components/invitation/Invitation.tsx",
                            lineNumber: 13,
                            columnNumber: 156
                        }, this)
                    }, void 0, false, {
                        fileName: "[project]/components/invitation/Invitation.tsx",
                        lineNumber: 13,
                        columnNumber: 1
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$framer$2d$motion$2f$dist$2f$es$2f$components$2f$AnimatePresence$2f$index$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["AnimatePresence"], {
                        mode: "wait",
                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$framer$2d$motion$2f$dist$2f$es$2f$render$2f$components$2f$motion$2f$proxy$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["motion"].article, {
                            initial: {
                                opacity: 0,
                                x: 35,
                                rotateY: -3
                            },
                            animate: {
                                opacity: 1,
                                x: 0,
                                rotateY: 0
                            },
                            exit: {
                                opacity: 0,
                                x: -35
                            },
                            transition: {
                                duration: .4
                            },
                            className: "paper relative flex h-[82dvh] w-full max-w-[660px] flex-col justify-center overflow-hidden border border-[#b7975d55] px-7 py-10 shadow-2xl md:px-16",
                            children: [
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                    className: "absolute inset-3 border border-[#b7975d55]"
                                }, void 0, false, {
                                    fileName: "[project]/components/invitation/Invitation.tsx",
                                    lineNumber: 14,
                                    columnNumber: 1
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                    className: "relative z-10 text-center",
                                    children: [
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                            className: "mb-5 text-[10px] uppercase tracking-[.35em] text-[#8a7042]",
                                            children: p.eyebrow || `Capítulo ${page}`
                                        }, void 0, false, {
                                            fileName: "[project]/components/invitation/Invitation.tsx",
                                            lineNumber: 14,
                                            columnNumber: 105
                                        }, this),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("h2", {
                                            className: `${p.cover ? "text-5xl md:text-7xl" : "text-4xl md:text-5xl"} leading-[.95]`,
                                            children: p.title
                                        }, void 0, false, {
                                            fileName: "[project]/components/invitation/Invitation.tsx",
                                            lineNumber: 14,
                                            columnNumber: 214
                                        }, this),
                                        p.photo && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                            className: "relative mx-auto my-7 aspect-square w-full max-w-sm overflow-hidden",
                                            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$image$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {
                                                src: "/images/ocomeco.webp",
                                                alt: "O casal",
                                                fill: true,
                                                sizes: "(max-width:768px) 90vw, 400px",
                                                className: "object-cover object-center"
                                            }, void 0, false, {
                                                fileName: "[project]/components/invitation/Invitation.tsx",
                                                lineNumber: 14,
                                                columnNumber: 412
                                            }, this)
                                        }, void 0, false, {
                                            fileName: "[project]/components/invitation/Invitation.tsx",
                                            lineNumber: 14,
                                            columnNumber: 327
                                        }, this),
                                        p.body && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                            className: "mx-auto mt-7 max-w-lg whitespace-pre-line text-sm leading-7 text-[#5d574e] md:text-base",
                                            children: p.body
                                        }, void 0, false, {
                                            fileName: "[project]/components/invitation/Invitation.tsx",
                                            lineNumber: 14,
                                            columnNumber: 559
                                        }, this),
                                        p.signature && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                            className: "serif mt-7 text-2xl",
                                            children: "Maria Eduarda & Luiz Otavio"
                                        }, void 0, false, {
                                            fileName: "[project]/components/invitation/Invitation.tsx",
                                            lineNumber: 14,
                                            columnNumber: 689
                                        }, this),
                                        p.details && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                            className: "mx-auto mt-8 grid max-w-md gap-5 text-left text-sm",
                                            children: [
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(Detail, {
                                                    label: "Data",
                                                    value: __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$config$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["eventConfig"].date
                                                }, void 0, false, {
                                                    fileName: "[project]/components/invitation/Invitation.tsx",
                                                    lineNumber: 14,
                                                    columnNumber: 836
                                                }, this),
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(Detail, {
                                                    label: "Horário",
                                                    value: __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$config$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["eventConfig"].time
                                                }, void 0, false, {
                                                    fileName: "[project]/components/invitation/Invitation.tsx",
                                                    lineNumber: 14,
                                                    columnNumber: 883
                                                }, this),
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(Detail, {
                                                    label: "Local",
                                                    value: __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$config$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["eventConfig"].venue
                                                }, void 0, false, {
                                                    fileName: "[project]/components/invitation/Invitation.tsx",
                                                    lineNumber: 14,
                                                    columnNumber: 933
                                                }, this),
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                                    onClick: ()=>__TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$config$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["eventConfig"].mapsUrl && window.open(__TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$config$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["eventConfig"].mapsUrl, "_blank", "noopener,noreferrer"),
                                                    disabled: !__TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$config$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["eventConfig"].mapsUrl,
                                                    className: "btn disabled:cursor-not-allowed disabled:opacity-40",
                                                    children: [
                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$map$2d$pin$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__MapPin$3e$__["MapPin"], {
                                                            size: 15,
                                                            className: "mr-2"
                                                        }, void 0, false, {
                                                            fileName: "[project]/components/invitation/Invitation.tsx",
                                                            lineNumber: 14,
                                                            columnNumber: 1185
                                                        }, this),
                                                        "Abrir localização"
                                                    ]
                                                }, void 0, true, {
                                                    fileName: "[project]/components/invitation/Invitation.tsx",
                                                    lineNumber: 14,
                                                    columnNumber: 982
                                                }, this),
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("a", {
                                                    href: __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$config$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["eventConfig"].calendarUrl,
                                                    target: "_blank",
                                                    rel: "noreferrer",
                                                    className: "btn",
                                                    children: [
                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$calendar$2d$plus$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__CalendarPlus$3e$__["CalendarPlus"], {
                                                            size: 15,
                                                            className: "mr-2"
                                                        }, void 0, false, {
                                                            fileName: "[project]/components/invitation/Invitation.tsx",
                                                            lineNumber: 14,
                                                            columnNumber: 1330
                                                        }, this),
                                                        "Adicionar à agenda"
                                                    ]
                                                }, void 0, true, {
                                                    fileName: "[project]/components/invitation/Invitation.tsx",
                                                    lineNumber: 14,
                                                    columnNumber: 1247
                                                }, this)
                                            ]
                                        }, void 0, true, {
                                            fileName: "[project]/components/invitation/Invitation.tsx",
                                            lineNumber: 14,
                                            columnNumber: 768
                                        }, this),
                                        p.final && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                            className: "mt-8 flex flex-col justify-center gap-2 sm:flex-row",
                                            children: [
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                                    onClick: ()=>setRsvp(true),
                                                    className: "btn",
                                                    children: "Confirmar presença"
                                                }, void 0, false, {
                                                    fileName: "[project]/components/invitation/Invitation.tsx",
                                                    lineNumber: 14,
                                                    columnNumber: 1480
                                                }, this),
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("a", {
                                                    href: "/presentes",
                                                    className: "btn btn-dark",
                                                    children: "Lista de presentes"
                                                }, void 0, false, {
                                                    fileName: "[project]/components/invitation/Invitation.tsx",
                                                    lineNumber: 14,
                                                    columnNumber: 1559
                                                }, this)
                                            ]
                                        }, void 0, true, {
                                            fileName: "[project]/components/invitation/Invitation.tsx",
                                            lineNumber: 14,
                                            columnNumber: 1411
                                        }, this)
                                    ]
                                }, void 0, true, {
                                    fileName: "[project]/components/invitation/Invitation.tsx",
                                    lineNumber: 14,
                                    columnNumber: 62
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                    className: "absolute bottom-5 left-0 right-0 text-center text-[9px] tracking-[.3em] text-[#8a7042]",
                                    children: [
                                        page + 1,
                                        " / ",
                                        pages.length
                                    ]
                                }, void 0, true, {
                                    fileName: "[project]/components/invitation/Invitation.tsx",
                                    lineNumber: 14,
                                    columnNumber: 1640
                                }, this)
                            ]
                        }, page, true, {
                            fileName: "[project]/components/invitation/Invitation.tsx",
                            lineNumber: 13,
                            columnNumber: 228
                        }, this)
                    }, void 0, false, {
                        fileName: "[project]/components/invitation/Invitation.tsx",
                        lineNumber: 13,
                        columnNumber: 199
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                        onClick: ()=>move(1),
                        disabled: page === pages.length - 1,
                        "aria-label": "Próxima página",
                        className: "absolute right-0 z-20 h-1/2 w-14 text-white disabled:opacity-20",
                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$chevron$2d$right$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__ChevronRight$3e$__["ChevronRight"], {
                            className: "mx-auto"
                        }, void 0, false, {
                            fileName: "[project]/components/invitation/Invitation.tsx",
                            lineNumber: 14,
                            columnNumber: 1973
                        }, this)
                    }, void 0, false, {
                        fileName: "[project]/components/invitation/Invitation.tsx",
                        lineNumber: 14,
                        columnNumber: 1806
                    }, this),
                    hint && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$framer$2d$motion$2f$dist$2f$es$2f$render$2f$components$2f$motion$2f$proxy$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["motion"].div, {
                        initial: {
                            opacity: 0,
                            y: 10
                        },
                        animate: {
                            opacity: 1,
                            y: 0
                        },
                        className: "absolute bottom-5 rounded-full bg-black/70 px-5 py-2 text-xs text-white",
                        children: "Deslize para virar a página"
                    }, void 0, false, {
                        fileName: "[project]/components/invitation/Invitation.tsx",
                        lineNumber: 14,
                        columnNumber: 2024
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/components/invitation/Invitation.tsx",
                lineNumber: 12,
                columnNumber: 11
            }, this),
            rsvp && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(Rsvp, {
                close: ()=>setRsvp(false)
            }, void 0, false, {
                fileName: "[project]/components/invitation/Invitation.tsx",
                lineNumber: 14,
                columnNumber: 2232
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/components/invitation/Invitation.tsx",
        lineNumber: 10,
        columnNumber: 534
    }, this);
}
_s(Invitation, "pbB9vrmXBBYJRgLeAyxMhs+Po3s=");
_c = Invitation;
function Detail({ label, value }) {
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        className: "border-b border-[#b7975d66] pb-3",
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                className: "block text-[9px] uppercase tracking-[.25em] text-[#8a7042]",
                children: label
            }, void 0, false, {
                fileName: "[project]/components/invitation/Invitation.tsx",
                lineNumber: 15,
                columnNumber: 117
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("strong", {
                className: "serif text-xl font-medium",
                children: value
            }, void 0, false, {
                fileName: "[project]/components/invitation/Invitation.tsx",
                lineNumber: 15,
                columnNumber: 208
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/components/invitation/Invitation.tsx",
        lineNumber: 15,
        columnNumber: 67
    }, this);
}
_c1 = Detail;
function Rsvp({ close }) {
    _s1();
    const [count, setCount] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(0), [attending, setAttending] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(true), [sent, setSent] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(false), [busy, setBusy] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(false), [error, setError] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])("");
    async function submit(e) {
        e.preventDefault();
        setBusy(true);
        setError("");
        const form = new FormData(e.currentTarget), attending = form.get("attending") === "true", companions = attending ? Array.from({
            length: count
        }, (_, i)=>({
                name: String(form.get(`companionName_${i}`) || ""),
                phone: String(form.get(`companionPhone_${i}`) || "")
            })) : [];
        const payload = {
            primary: {
                name: String(form.get("name") || ""),
                phone: String(form.get("phone") || "")
            },
            attending,
            companions,
            notes: String(form.get("notes") || "").slice(0, 500),
            website: String(form.get("website") || "")
        };
        const res = await fetch(window.location.hostname === "localhost" ? "/api/local/rsvp" : "/.netlify/functions/rsvp-public", {
            method: "POST",
            headers: {
                "content-type": "application/json"
            },
            body: JSON.stringify(payload)
        }), data = await res.json();
        setBusy(false);
        if (res.ok) setSent(true);
        else setError(data.message || "Revise os dados informados.");
    }
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        role: "dialog",
        "aria-modal": "true",
        "aria-labelledby": "rsvp-title",
        className: "fixed inset-0 z-[60] overflow-y-auto bg-[#171612] p-5 text-[#171612]",
        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            className: "paper mx-auto min-h-full max-w-2xl p-6 md:p-12",
            children: [
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                    onClick: close,
                    "aria-label": "Fechar",
                    className: "float-right grid size-11 place-items-center",
                    children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$x$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__X$3e$__["X"], {}, void 0, false, {
                        fileName: "[project]/components/invitation/Invitation.tsx",
                        lineNumber: 16,
                        columnNumber: 1406
                    }, this)
                }, void 0, false, {
                    fileName: "[project]/components/invitation/Invitation.tsx",
                    lineNumber: 16,
                    columnNumber: 1306
                }, this),
                sent ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                    className: "flex min-h-[70vh] flex-col items-center justify-center text-center",
                    children: [
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("h2", {
                            className: "text-5xl",
                            children: "Presença confirmada!"
                        }, void 0, false, {
                            fileName: "[project]/components/invitation/Invitation.tsx",
                            lineNumber: 16,
                            columnNumber: 1509
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                            className: "mt-6 max-w-md leading-7",
                            children: "Ficamos muito felizes em saber que você estará conosco. Estamos preparando tudo com muito carinho."
                        }, void 0, false, {
                            fileName: "[project]/components/invitation/Invitation.tsx",
                            lineNumber: 16,
                            columnNumber: 1559
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                            onClick: close,
                            className: "btn btn-dark mt-8",
                            children: "Voltar ao convite"
                        }, void 0, false, {
                            fileName: "[project]/components/invitation/Invitation.tsx",
                            lineNumber: 16,
                            columnNumber: 1700
                        }, this)
                    ]
                }, void 0, true, {
                    fileName: "[project]/components/invitation/Invitation.tsx",
                    lineNumber: 16,
                    columnNumber: 1425
                }, this) : /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Fragment"], {
                    children: [
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                            className: "text-xs uppercase tracking-[.3em] text-[#8a7042]",
                            children: "RSVP"
                        }, void 0, false, {
                            fileName: "[project]/components/invitation/Invitation.tsx",
                            lineNumber: 16,
                            columnNumber: 1789
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("h2", {
                            id: "rsvp-title",
                            className: "mt-3 text-5xl",
                            children: "Confirme sua presença"
                        }, void 0, false, {
                            fileName: "[project]/components/invitation/Invitation.tsx",
                            lineNumber: 16,
                            columnNumber: 1861
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("form", {
                            onSubmit: submit,
                            className: "mt-9 grid gap-5",
                            children: [
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("label", {
                                    children: [
                                        "Nome completo",
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("input", {
                                            name: "name",
                                            required: true,
                                            maxLength: 100,
                                            autoComplete: "name",
                                            className: "field mt-2"
                                        }, void 0, false, {
                                            fileName: "[project]/components/invitation/Invitation.tsx",
                                            lineNumber: 16,
                                            columnNumber: 2005
                                        }, this)
                                    ]
                                }, void 0, true, {
                                    fileName: "[project]/components/invitation/Invitation.tsx",
                                    lineNumber: 16,
                                    columnNumber: 1985
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("label", {
                                    children: [
                                        "Telefone",
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("input", {
                                            name: "phone",
                                            required: true,
                                            inputMode: "tel",
                                            autoComplete: "tel",
                                            placeholder: "(00) 00000-0000",
                                            className: "field mt-2"
                                        }, void 0, false, {
                                            fileName: "[project]/components/invitation/Invitation.tsx",
                                            lineNumber: 16,
                                            columnNumber: 2116
                                        }, this)
                                    ]
                                }, void 0, true, {
                                    fileName: "[project]/components/invitation/Invitation.tsx",
                                    lineNumber: 16,
                                    columnNumber: 2101
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("label", {
                                    children: [
                                        "Você poderá comparecer?",
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("select", {
                                            name: "attending",
                                            className: "field mt-2",
                                            onChange: (e)=>{
                                                const value = e.target.value === "true";
                                                setAttending(value);
                                                if (!value) setCount(0);
                                            },
                                            children: [
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("option", {
                                                    value: "true",
                                                    children: "Sim, estarei presente"
                                                }, void 0, false, {
                                                    fileName: "[project]/components/invitation/Invitation.tsx",
                                                    lineNumber: 16,
                                                    columnNumber: 2414
                                                }, this),
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("option", {
                                                    value: "false",
                                                    children: "Não poderei comparecer"
                                                }, void 0, false, {
                                                    fileName: "[project]/components/invitation/Invitation.tsx",
                                                    lineNumber: 16,
                                                    columnNumber: 2465
                                                }, this)
                                            ]
                                        }, void 0, true, {
                                            fileName: "[project]/components/invitation/Invitation.tsx",
                                            lineNumber: 16,
                                            columnNumber: 2272
                                        }, this)
                                    ]
                                }, void 0, true, {
                                    fileName: "[project]/components/invitation/Invitation.tsx",
                                    lineNumber: 16,
                                    columnNumber: 2242
                                }, this),
                                attending && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Fragment"], {
                                    children: [
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("label", {
                                            children: [
                                                "Quantidade de acompanhantes",
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("input", {
                                                    name: "companionsCount",
                                                    type: "number",
                                                    min: "0",
                                                    max: __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$config$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["eventConfig"].maxCompanions,
                                                    value: count,
                                                    onChange: (e)=>setCount(Math.max(0, Math.min(__TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$config$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["eventConfig"].maxCompanions, +e.target.value))),
                                                    className: "field mt-2"
                                                }, void 0, false, {
                                                    fileName: "[project]/components/invitation/Invitation.tsx",
                                                    lineNumber: 16,
                                                    columnNumber: 2583
                                                }, this)
                                            ]
                                        }, void 0, true, {
                                            fileName: "[project]/components/invitation/Invitation.tsx",
                                            lineNumber: 16,
                                            columnNumber: 2549
                                        }, this),
                                        Array.from({
                                            length: count
                                        }, (_, i)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("fieldset", {
                                                className: "grid gap-4 border border-[#b7975d55] p-4",
                                                children: [
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("legend", {
                                                        className: "serif px-2 text-2xl",
                                                        children: [
                                                            "Acompanhante ",
                                                            i + 1
                                                        ]
                                                    }, void 0, true, {
                                                        fileName: "[project]/components/invitation/Invitation.tsx",
                                                        lineNumber: 16,
                                                        columnNumber: 2906
                                                    }, this),
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("label", {
                                                        children: [
                                                            "Nome completo",
                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("input", {
                                                                required: true,
                                                                name: `companionName_${i}`,
                                                                minLength: 5,
                                                                autoComplete: "off",
                                                                className: "field mt-2"
                                                            }, void 0, false, {
                                                                fileName: "[project]/components/invitation/Invitation.tsx",
                                                                lineNumber: 16,
                                                                columnNumber: 2993
                                                            }, this)
                                                        ]
                                                    }, void 0, true, {
                                                        fileName: "[project]/components/invitation/Invitation.tsx",
                                                        lineNumber: 16,
                                                        columnNumber: 2973
                                                    }, this),
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("label", {
                                                        children: [
                                                            "Telefone",
                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("input", {
                                                                name: `companionPhone_${i}`,
                                                                inputMode: "tel",
                                                                autoComplete: "off",
                                                                placeholder: "(00) 00000-0000",
                                                                className: "field mt-2"
                                                            }, void 0, false, {
                                                                fileName: "[project]/components/invitation/Invitation.tsx",
                                                                lineNumber: 16,
                                                                columnNumber: 3117
                                                            }, this)
                                                        ]
                                                    }, void 0, true, {
                                                        fileName: "[project]/components/invitation/Invitation.tsx",
                                                        lineNumber: 16,
                                                        columnNumber: 3102
                                                    }, this)
                                                ]
                                            }, i, true, {
                                                fileName: "[project]/components/invitation/Invitation.tsx",
                                                lineNumber: 16,
                                                columnNumber: 2835
                                            }, this))
                                    ]
                                }, void 0, true, {
                                    fileName: "[project]/components/invitation/Invitation.tsx",
                                    lineNumber: 16,
                                    columnNumber: 2547
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("label", {
                                    children: [
                                        "Observação (opcional)",
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("textarea", {
                                            name: "notes",
                                            maxLength: 500,
                                            className: "field mt-2 min-h-24"
                                        }, void 0, false, {
                                            fileName: "[project]/components/invitation/Invitation.tsx",
                                            lineNumber: 16,
                                            columnNumber: 3295
                                        }, this)
                                    ]
                                }, void 0, true, {
                                    fileName: "[project]/components/invitation/Invitation.tsx",
                                    lineNumber: 16,
                                    columnNumber: 3267
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("input", {
                                    name: "website",
                                    tabIndex: -1,
                                    autoComplete: "off",
                                    className: "hidden"
                                }, void 0, false, {
                                    fileName: "[project]/components/invitation/Invitation.tsx",
                                    lineNumber: 16,
                                    columnNumber: 3375
                                }, this),
                                error ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                    role: "alert",
                                    className: "border border-red-800/30 bg-red-50 p-3 text-sm text-red-900",
                                    children: error
                                }, void 0, false, {
                                    fileName: "[project]/components/invitation/Invitation.tsx",
                                    lineNumber: 16,
                                    columnNumber: 3457
                                }, this) : null,
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                    disabled: busy,
                                    className: "btn btn-dark",
                                    children: busy ? "Enviando..." : "Enviar confirmação"
                                }, void 0, false, {
                                    fileName: "[project]/components/invitation/Invitation.tsx",
                                    lineNumber: 16,
                                    columnNumber: 3562
                                }, this)
                            ]
                        }, void 0, true, {
                            fileName: "[project]/components/invitation/Invitation.tsx",
                            lineNumber: 16,
                            columnNumber: 1933
                        }, this)
                    ]
                }, void 0, true, {
                    fileName: "[project]/components/invitation/Invitation.tsx",
                    lineNumber: 16,
                    columnNumber: 1787
                }, this)
            ]
        }, void 0, true, {
            fileName: "[project]/components/invitation/Invitation.tsx",
            lineNumber: 16,
            columnNumber: 1242
        }, this)
    }, void 0, false, {
        fileName: "[project]/components/invitation/Invitation.tsx",
        lineNumber: 16,
        columnNumber: 1095
    }, this);
}
_s1(Rsvp, "ANLNMQAUshOZgbYXafbvZet/qMg=");
_c2 = Rsvp;
var _c, _c1, _c2;
__turbopack_context__.k.register(_c, "Invitation");
__turbopack_context__.k.register(_c1, "Detail");
__turbopack_context__.k.register(_c2, "Rsvp");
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
]);

//# sourceMappingURL=_00o1qz5._.js.map