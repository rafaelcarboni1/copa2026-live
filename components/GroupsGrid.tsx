"use client";

import { motion } from "framer-motion";
import { TEAMS, GROUPS, getTeamsByGroup, Team } from "@/lib/teams";

type Props = {
  highlightTeam?: string;
};

const STATUS_LABEL: Record<Team["status"], string> = {
  qualified_r32: "R32",
  qualified_r16: "R16",
  qualified_qf: "QF",
  qualified_sf: "SF",
  finalist: "Final",
  champion: "🏆",
  eliminated: "Elim.",
};

const STATUS_COLOR: Record<Team["status"], string> = {
  qualified_r32: "bg-blue-500/20 text-blue-300 border-blue-500/30",
  qualified_r16: "bg-emerald-500/20 text-emerald-300 border-emerald-500/30",
  qualified_qf: "bg-emerald-500/30 text-emerald-200 border-emerald-500/40",
  qualified_sf: "bg-amber-500/20 text-amber-300 border-amber-500/30",
  finalist: "bg-yellow-500/20 text-yellow-300 border-yellow-500/30",
  champion: "bg-yellow-500/40 text-yellow-200 border-yellow-500/50",
  eliminated: "bg-zinc-800/40 text-zinc-500 border-zinc-700/30",
};

export default function GroupsGrid({ highlightTeam = "BR" }: Props) {
  return (
    <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3">
      {GROUPS.map((g, idx) => {
        const teams = getTeamsByGroup(g);
        // Ordena: vivos primeiro, depois por ranking FIFA
        const sorted = [...teams].sort((a, b) => {
          const aAlive = a.status !== "eliminated" ? 0 : 1;
          const bAlive = b.status !== "eliminated" ? 0 : 1;
          if (aAlive !== bAlive) return aAlive - bAlive;
          return a.fifaRank - b.fifaRank;
        });
        
        return (
          <motion.div
            key={g}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{ duration: 0.4, delay: idx * 0.05 }}
            className="bg-zinc-900/60 backdrop-blur border border-zinc-800 rounded-xl p-3"
          >
            <div className="flex items-center justify-between mb-2">
              <span className="text-xs font-mono font-bold text-amber-500/80">
                GRUPO {g}
              </span>
              <span className="text-[10px] text-zinc-500">{teams.length} seleções</span>
            </div>
            <div className="space-y-1.5">
              {sorted.map((t) => (
                <div
                  key={t.id}
                  className={`
                    flex items-center gap-2 p-2 rounded-lg border
                    ${t.id === highlightTeam 
                      ? "bg-amber-500/10 border-amber-500/40 ring-1 ring-amber-500/30" 
                      : "bg-zinc-900/40 border-zinc-800/50"
                    }
                    ${t.status === "eliminated" ? "opacity-50" : ""}
                    transition-all
                  `}
                >
                  <span className="text-xl">{t.flag}</span>
                  <div className="flex-1 min-w-0">
                    <div className="text-xs font-medium text-zinc-100 truncate">
                      {t.namePt}
                    </div>
                    <div className="text-[10px] text-zinc-500 font-mono">
                      #{t.fifaRank} · {t.confederation}
                    </div>
                  </div>
                  <span className={`text-[9px] px-1.5 py-0.5 rounded border font-mono uppercase ${STATUS_COLOR[t.status]}`}>
                    {STATUS_LABEL[t.status]}
                  </span>
                </div>
              ))}
            </div>
          </motion.div>
        );
      })}
    </div>
  );
}