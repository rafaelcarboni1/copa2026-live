"use client";

import { motion } from "framer-motion";
import { useMemo } from "react";
import { TEAMS, getTeamById } from "@/lib/teams";
import { calculatePredictions, Prediction } from "@/lib/predict";

type Props = {
  highlightTeam?: string;
};

export default function PredictionsView({ highlightTeam = "BR" }: Props) {
  // Roda Monte Carlo (1000 simulações) no client-side
  const predictions = useMemo(() => calculatePredictions(1000), []);
  
  const top10 = predictions.slice(0, 10);
  const allProbs = top10.map(p => p.winCup);
  const maxProb = Math.max(...allProbs, 0.001);
  
  // Pega predição do time destaque
  const highlightPred = predictions.find(p => p.teamId === highlightTeam);
  const highlightTeamData = getTeamById(highlightTeam);
  
  return (
    <div className="space-y-8">
      {/* Top 10 favoritos */}
      <div>
        <h3 className="text-sm font-mono uppercase tracking-widest text-amber-500/80 mb-4">
          🏆 Top 10 Favoritos ao Título
        </h3>
        <div className="space-y-2">
          {top10.map((p, i) => {
            const team = getTeamById(p.teamId);
            if (!team) return null;
            const isHighlight = team.id === highlightTeam;
            const pct = (p.winCup * 100).toFixed(1);
            const widthPct = (p.winCup / maxProb) * 100;
            
            return (
              <motion.div
                key={p.teamId}
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.05 }}
                className={`
                  relative overflow-hidden rounded-lg border p-3
                  ${isHighlight 
                    ? "bg-amber-500/5 border-amber-500/40 ring-1 ring-amber-500/30" 
                    : "bg-zinc-900/60 border-zinc-800"
                  }
                `}
              >
                <div className="flex items-center gap-3">
                  <span className="text-xs font-mono text-zinc-500 w-6">
                    #{i + 1}
                  </span>
                  <span className="text-2xl">{team.flag}</span>
                  <div className="flex-1 min-w-0">
                    <div className="text-sm font-semibold text-zinc-100 truncate">
                      {team.namePt}
                      {isHighlight && <span className="ml-2 text-[10px] text-amber-400">⭐ DESTAQUE</span>}
                    </div>
                    <div className="text-[10px] text-zinc-500 font-mono">
                      #{team.fifaRank} · {team.confederation} · Grupo {team.group}
                    </div>
                  </div>
                  <div className="text-right">
                    <div className={`text-lg font-bold font-mono ${isHighlight ? "text-amber-400" : "text-zinc-200"}`}>
                      {pct}%
                    </div>
                    <div className="text-[10px] text-zinc-500">
                      chega QF: {Math.round(p.reachQF * 100)}%
                    </div>
                  </div>
                </div>
                {/* Barra de progresso animada */}
                <motion.div
                  className={`absolute bottom-0 left-0 h-0.5 ${isHighlight ? "bg-amber-500" : "bg-emerald-500"}`}
                  initial={{ width: 0 }}
                  whileInView={{ width: `${widthPct}%` }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.2 + i * 0.05, duration: 0.8 }}
                />
              </motion.div>
            );
          })}
        </div>
      </div>
      
      {/* Card especial do destaque */}
      {highlightPred && highlightTeamData && (
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          className="bg-gradient-to-br from-amber-500/10 via-zinc-900/60 to-zinc-900/60 border border-amber-500/30 rounded-2xl p-6"
        >
          <div className="flex items-center gap-2 mb-3">
            <span className="text-[10px] font-mono uppercase tracking-widest text-amber-400">
              ⭐ SELEÇÃO DESTAQUE
            </span>
          </div>
          <div className="flex items-center gap-4 mb-6">
            <span className="text-5xl">{highlightTeamData.flag}</span>
            <div>
              <h3 className="text-2xl font-bold text-zinc-100">
                {highlightTeamData.namePt}
              </h3>
              <p className="text-xs text-zinc-400 font-mono">
                Grupo {highlightTeamData.group} · #{highlightTeamData.fifaRank} FIFA · {highlightTeamData.confederation}
              </p>
            </div>
          </div>
          
          <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
            <Stat label="Vence Copa" value={highlightPred.winCup * 100} suffix="%" highlight />
            <Stat label="Final" value={highlightPred.reachFinal * 100} suffix="%" />
            <Stat label="Semi" value={highlightPred.reachSF * 100} suffix="%" />
            <Stat label="Quartas" value={highlightPred.reachQF * 100} suffix="%" />
          </div>
          
          <p className="text-[11px] text-zinc-500 mt-4 leading-relaxed">
            Baseado em <strong className="text-zinc-400">1000 simulações Monte Carlo</strong> usando 
            heurística de ranking FIFA (50%), fase atual (40%) e ajuste por confederação.
            Atualizado em 01/07/2026 (Round of 32).
          </p>
        </motion.div>
      )}
    </div>
  );
}

function Stat({ label, value, suffix, highlight }: { label: string; value: number; suffix: string; highlight?: boolean }) {
  const displayValue = Math.max(0, Math.min(100, value));
  return (
    <div className={`
      rounded-lg p-3 border
      ${highlight 
        ? "bg-amber-500/5 border-amber-500/30" 
        : "bg-zinc-900/40 border-zinc-800"
      }
    `}>
      <div className="text-[10px] font-mono uppercase tracking-wider text-zinc-500 mb-1">
        {label}
      </div>
      <div className={`text-2xl font-bold font-mono ${highlight ? "text-amber-400" : "text-zinc-200"}`}>
        <CountUp value={displayValue} />{suffix}
      </div>
    </div>
  );
}

import { useEffect, useState } from "react";

function CountUp({ value }: { value: number }) {
  const [display, setDisplay] = useState(0);
  useEffect(() => {
    const start = performance.now();
    const duration = 1200;
    const tick = (now: number) => {
      const elapsed = now - start;
      const t = Math.min(1, elapsed / duration);
      const eased = 1 - Math.pow(1 - t, 3); // ease-out cubic
      setDisplay(value * eased);
      if (t < 1) requestAnimationFrame(tick);
    };
    requestAnimationFrame(tick);
  }, [value]);
  return <>{display.toFixed(1)}</>;
}