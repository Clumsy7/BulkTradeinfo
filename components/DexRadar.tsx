"use client";

import React, { useState, useEffect } from "react";
import {
    Radar,
    RadarChart,
    PolarGrid,
    PolarAngleAxis,
    PolarRadiusAxis,
    ResponsiveContainer,
} from "recharts";
import { motion, AnimatePresence } from "framer-motion";
import {
    Zap,
    Shield,
    Lock,
    Wallet,
    MousePointerClick,
    Activity,
    Server,
    Triangle,
    Hexagon
} from "lucide-react";
import { clsx } from "clsx";
import { twMerge } from "tailwind-merge";

// --- Data & Config ---

type CompetitorKey = "BINANCE" | "OKX" | "KRAKEN" | "UNISWAP" | "DYDX" | "JUPITER" | "BULK_TRADE";

interface DexData {
    speed: number;
    decentralization: number;
    custody: number;
    fees: number;
    ux: number;
}

const COMPETITORS: Record<CompetitorKey, DexData> = {
    BINANCE: { speed: 100, decentralization: 0, custody: 0, fees: 80, ux: 90 },
    OKX: { speed: 95, decentralization: 5, custody: 0, fees: 70, ux: 92 },
    KRAKEN: { speed: 85, decentralization: 10, custody: 0, fees: 60, ux: 85 },
    UNISWAP: { speed: 20, decentralization: 100, custody: 100, fees: 40, ux: 60 },
    DYDX: { speed: 70, decentralization: 50, custody: 100, fees: 60, ux: 75 },
    JUPITER: { speed: 90, decentralization: 40, custody: 90, fees: 85, ux: 95 },
    BULK_TRADE: {
        speed: 98,
        decentralization: 100,
        custody: 100,
        fees: 95,
        ux: 98,
    },
};

const VERDICTS: Record<CompetitorKey, { title: string; subtitle: string; description: string }> = {
    BINANCE: {
        title: "BINANCE",
        subtitle: "Centralized Behemoth",
        description: "Industry-leading speed and liquidity, but at the cost of zero custody. You do not own your assets here.",
    },
    OKX: {
        title: "OKX",
        subtitle: "Sleek CEX",
        description: "Great UX and Web3 wallet integration, but ultimately a centralized black box. Trust is required.",
    },
    KRAKEN: {
        title: "KRAKEN",
        subtitle: "Security First",
        description: "High security standards for a CEX, but slower execution and higher fees than modern competitors.",
    },
    UNISWAP: {
        title: "UNISWAP",
        subtitle: "The DeFi Standard",
        description: "Maximum security and decentralization, but suffers from mainnet latency and gas costs. Not for HFT.",
    },
    DYDX: {
        title: "DYDX",
        subtitle: "App-Chain Hybrid",
        description: "Offers a CEX-like experience on-chain, but centralization trade-offs exist in the orderbook matching.",
    },
    JUPITER: {
        title: "JUPITER",
        subtitle: "Solana Aggregator",
        description: "Incredible UX and speed on Solana, but relies on underlying liquidity pools. Complexity is hidden.",
    },
    BULK_TRADE: {
        title: "BULK TRADE",
        subtitle: "The Holy Grail",
        description: "Institutional-grade CEX speed with absolute DEX self-custody. The only platform offering no compromises.",
    },
};

const LABELS = [
    { key: "speed", label: "Speed / Latency", icon: Zap },
    { key: "decentralization", label: "Decentralization", icon: Server },
    { key: "custody", label: "Self-Custody", icon: Lock },
    { key: "fees", label: "Low Fees", icon: Wallet },
    { key: "ux", label: "UX / Usability", icon: MousePointerClick },
];

export default function DexRadar() {
    const [active, setActive] = useState<CompetitorKey>("BULK_TRADE");
    const [mounted, setMounted] = useState(false);

    useEffect(() => {
        setMounted(true);
    }, []);

    const chartData = LABELS.map((item) => ({
        subject: item.label,
        fullMark: 100,
        value: COMPETITORS[active][item.key as keyof DexData],
    }));

    const isHero = active === "BULK_TRADE";

    if (!mounted) return null;

    return (
        <div className="w-full h-screen flex flex-col md:flex-row bg-[#0a0a0a] text-white font-sans overflow-hidden">

            {/* === LEFT SIDEBAR: CONTROL PANEL === */}
            <div className="w-full md:w-80 h-full bg-[#050505] flex flex-col border-r border-white/5 relative z-20 shadow-2xl">
                {/* Logo Header */}
                <div className="p-8 border-b border-white/5">
                    <div className="mb-2">
                        <svg width="220" height="40" viewBox="0 0 220 40" fill="none" xmlns="http://www.w3.org/2000/svg" className="drop-shadow-[0_0_8px_rgba(34,197,94,0.5)]">
                            {/* Logo Mark: The Bulk Star */}
                            <path d="M20 0L24 14L38 20L24 26L20 40L16 26L2 20L16 14L20 0Z" fill="#22c55e" />

                            {/* Text: BULK TRADE */}
                            <text x="48" y="28" fill="#22c55e" fontSize="24" fontFamily="Arial, sans-serif" fontWeight="900" letterSpacing="-0.5">BULKTRADE</text>
                        </svg>
                    </div>
                    <p className="text-[10px] text-slate-500 font-mono tracking-widest uppercase pl-1">
                        COMMUNITY EDITION
                    </p>
                </div>

                {/* Exchange List */}
                <div className="flex-1 overflow-y-auto p-4 space-y-2 custom-scrollbar">
                    <h3 className="text-xs font-bold text-slate-600 px-4 py-2 uppercase tracking-widest">Select Exchange</h3>

                    {(Object.keys(COMPETITORS) as CompetitorKey[]).map((key) => {
                        const isActive = active === key;
                        const isKeyHero = key === "BULK_TRADE";

                        return (
                            <button
                                key={key}
                                onClick={() => setActive(key)}
                                className={clsx(
                                    "w-full text-left px-4 py-4 rounded-lg flex items-center justify-between transition-all duration-300 group relative overflow-hidden",
                                    isActive
                                        ? isKeyHero
                                            ? "bg-[#22c55e]/10 border border-[#22c55e] shadow-[0_0_15px_rgba(34,197,94,0.3)]"
                                            : "bg-slate-800 border border-slate-600"
                                        : "bg-transparent border border-transparent hover:bg-white/5 hover:border-white/5"
                                )}
                            >
                                {/* Hover Overlay */}
                                <div className="absolute inset-0 bg-gradient-to-r from-white/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none" />

                                <div className="flex items-center gap-3 relative z-10">
                                    <div className={clsx(
                                        "w-2 h-2 rounded-full shadow-[0_0_10px_currentColor] transition-colors duration-300",
                                        isActive
                                            ? isKeyHero ? "bg-[#22c55e] text-[#22c55e]" : "bg-blue-400 text-blue-400"
                                            : "bg-slate-800 text-transparent"
                                    )} />
                                    <span className={clsx(
                                        "text-sm font-bold tracking-wider uppercase",
                                        isActive ? "text-white" : "text-slate-400 group-hover:text-slate-200"
                                    )}>
                                        {key.replace("_", " ")}
                                    </span>
                                </div>

                                {isActive && (
                                    <Activity className={clsx("w-4 h-4 relative z-10", isKeyHero ? "text-[#22c55e]" : "text-blue-400")} />
                                )}
                            </button>
                        )
                    })}
                </div>

                {/* Footer */}
                <div className="p-6 border-t border-white/5">
                    <div className="flex items-center gap-2 text-xs text-slate-600 font-mono">
                        <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse" />
                        SYSTEM ONLINE
                    </div>
                </div>
            </div>


            {/* === RIGHT MAIN PANEL: DATA VISUALIZATION === */}
            <div className="flex-1 h-full relative flex flex-col p-6 md:p-12 overflow-hidden">

                {/* Background Grid Pattern */}
                <div className="absolute inset-0 bg-grid-pattern opacity-20 pointer-events-none" />

                {/* Top: Dynamic Radar Chart */}
                <div className="flex-1 relative flex flex-col items-center justify-center min-h-[400px]">
                    {isHero && (
                        <div className="absolute inset-0 bg-gradient-radial from-[#22c55e]/10 to-transparent blur-3xl pointer-events-none" />
                    )}

                    <motion.div
                        initial={{ scale: 0.9, opacity: 0 }}
                        animate={{ scale: 1, opacity: 1 }}
                        transition={{ duration: 0.5 }}
                        className="w-full h-full max-w-2xl max-h-[600px] relative z-10"
                    >
                        <ResponsiveContainer width="100%" height="100%">
                            <RadarChart cx="50%" cy="50%" outerRadius="70%" data={chartData}>
                                <PolarGrid stroke="#334155" strokeOpacity={0.5} />
                                <PolarAngleAxis
                                    dataKey="subject"
                                    tick={{ fill: "#94a3b8", fontSize: 12, fontWeight: 700, fontFamily: "monospace" }}
                                />
                                <PolarRadiusAxis domain={[0, 100]} tick={false} axisLine={false} />
                                <Radar
                                    name={active}
                                    dataKey="value"
                                    stroke={isHero ? "#22c55e" : "#60a5fa"}
                                    strokeWidth={isHero ? 4 : 2}
                                    fill={isHero ? "#22c55e" : "#3b82f6"}
                                    fillOpacity={isHero ? 0.3 : 0.15}
                                    isAnimationActive={true}
                                    animationDuration={400}
                                    animationEasing="ease-out"
                                />
                            </RadarChart>
                        </ResponsiveContainer>
                    </motion.div>
                </div>

                {/* Bottom: Analysis & Stats */}
                <div className="h-auto min-h-[250px] w-full max-w-6xl mx-auto rounded-2xl border border-white/10 bg-black/40 backdrop-blur-md p-8 flex flex-col md:flex-row gap-8 relative z-20">

                    {/* Verdict Text */}
                    <div className="w-full md:w-1/3 flex flex-col gap-2 border-b md:border-b-0 md:border-r border-white/10 pb-6 md:pb-0 md:pr-6">
                        <AnimatePresence mode="wait">
                            <motion.div
                                key={active}
                                initial={{ opacity: 0, y: 10 }}
                                animate={{ opacity: 1, y: 0 }}
                                exit={{ opacity: 0, y: -10 }}
                                transition={{ duration: 0.3 }}
                            >
                                <h2 className={clsx(
                                    "text-3xl font-black uppercase tracking-tighter mb-2",
                                    isHero ? "text-[#22c55e] drop-shadow-[0_0_8px_rgba(34,197,94,0.5)]" : "text-white"
                                )}>
                                    {VERDICTS[active].title}
                                </h2>
                                <div className="text-xs font-mono text-slate-500 mb-4">{VERDICTS[active].subtitle}</div>
                                <p className="text-sm text-slate-300 leading-relaxed">
                                    {VERDICTS[active].description}
                                </p>
                            </motion.div>
                        </AnimatePresence>
                    </div>

                    {/* Segmented Progress Bars */}
                    <div className="w-full md:w-2/3 grid grid-cols-1 md:grid-cols-2 gap-x-12 gap-y-6">
                        {LABELS.map((item, idx) => {
                            const value = COMPETITORS[active][item.key as keyof DexData];
                            const segments = 10;
                            const filledSegments = Math.round((value / 100) * segments);

                            return (
                                <div key={item.key} className="flex flex-col gap-2">
                                    <div className="flex items-center justify-between text-xs font-bold uppercase tracking-wider text-slate-500">
                                        <div className="flex items-center gap-2">
                                            <item.icon className="w-4 h-4" />
                                            <span>{item.label}</span>
                                        </div>
                                        <span className={clsx("font-mono", isHero ? "text-[#22c55e]" : "text-blue-400")}>
                                            {value}/100
                                        </span>
                                    </div>

                                    {/* Segmented Bar */}
                                    <div className="flex gap-1 h-3 w-full">
                                        {Array.from({ length: segments }).map((_, i) => (
                                            <motion.div
                                                key={i}
                                                initial={{ opacity: 0.2 }}
                                                animate={{
                                                    opacity: i < filledSegments ? 1 : 0.2,
                                                    backgroundColor: i < filledSegments
                                                        ? (isHero ? "#22c55e" : "#3b82f6")
                                                        : "#334155"
                                                }}
                                                transition={{ duration: 0.3, delay: i * 0.03 }}
                                                className={clsx(
                                                    "flex-1 rounded-sm shadow-[0_0_5px_rgba(0,0,0,0.5)]",
                                                    i < filledSegments && isHero && "shadow-[0_0_8px_rgba(34,197,94,0.4)]"
                                                )}
                                            />
                                        ))}
                                    </div>
                                </div>
                            )
                        })}
                    </div>
                </div>

            </div>
        </div >
    );
}
