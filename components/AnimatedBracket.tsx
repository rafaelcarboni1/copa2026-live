"use client";

import { motion } from "framer-motion";
import { TEAMS, Team } from "@/lib/teams";

type Props = {
  highlightTeam?: string;
};

// Bracket horizontal: 48 → 32 → 16 → 8 → 4 → 2
// Estilo: cada time é um nó, conectados por linhas curvas
// Times classificados pulsam, eliminados ficam cinzas com opacidade baixa

export default function AnimatedBracket({ highlightTeam = "BR" }: Props) {
  const alive = TEAMS.filter(t => t.status !== "eliminated");
  const eliminated = TEAMS.filter(t => t.status === "eliminated");
  
  const totalW = 1000;
  const totalH = 600;
  const cx = totalW / 2;
  const cy = totalH / 2;
  
  // Distribui os times em círculo
  const radius = 230;
  const positions = [...alive, ...eliminated].map((team, i, arr) => {
    const angle = (i / arr.length) * 2 * Math.PI - Math.PI / 2;
    return {
      team,
      x: cx + Math.cos(angle) * radius,
      y: cy + Math.sin(angle) * radius,
    };
  });
  
  return (
    <div className="relative w-full aspect-[5/3] max-w-5xl mx-auto">
      <svg viewBox={`0 0 ${totalW} ${totalH}`} className="w-full h-full">
        {/* Fundo escuro gradiente */}
        <defs>
          <radialGradient id="bg-grad" cx="50%" cy="50%" r="60%">
            <stop offset="0%" stopColor="#1a1a2e" stopOpacity="0.4" />
            <stop offset="100%" stopColor="#0a0a0f" stopOpacity="0" />
          </radialGradient>
          <linearGradient id="line-grad" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#D4AF37" stopOpacity="0.2" />
            <stop offset="50%" stopColor="#D4AF37" stopOpacity="0.8" />
            <stop offset="100%" stopColor="#D4AF37" stopOpacity="0.2" />
          </linearGradient>
        </defs>
        <rect width={totalW} height={totalH} fill="url(#bg-grad)" />
        
        {/* Linhas conectando cada time ao centro */}
        {positions.map((p, i) => (
          <motion.line
            key={`line-${p.team.id}`}
            x1={cx}
            y1={cy}
            x2={p.x}
            y2={p.y}
            stroke={p.team.id === highlightTeam ? "#D4AF37" : "url(#line-grad)"}
            strokeWidth={p.team.id === highlightTeam ? 1.5 : 0.5}
            initial={{ pathLength: 0, opacity: 0 }}
            animate={{ pathLength: 1, opacity: p.team.status === "eliminated" ? 0.15 : 0.6 }}
            transition={{ duration: 1.5, delay: i * 0.02 }}
          />
        ))}
        
        {/* Troféu central */}
        <motion.g
          initial={{ scale: 0, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ delay: 0.5, duration: 0.8, type: "spring" }}
        >
          <circle cx={cx} cy={cy} r={45} fill="#D4AF37" opacity="0.1" />
          <circle cx={cx} cy={cy} r={35} fill="#D4AF37" opacity="0.2" />
          <text
            x={cx}
            y={cy + 8}
            textAnchor="middle"
            fontSize="48"
            fill="#D4AF37"
          >
            🏆
          </text>
        </motion.g>
        
        {/* Cada time como nó */}
        {positions.map((p, i) => {
          const isAlive = p.team.status !== "eliminated";
          const isHighlight = p.team.id === highlightTeam;
          return (
            <motion.g
              key={`team-${p.team.id}`}
              initial={{ scale: 0, opacity: 0 }}
              animate={{ 
                scale: isAlive ? 1 : 0.7, 
                opacity: isAlive ? 1 : 0.3 
              }}
              transition={{ 
                delay: 1 + i * 0.015, 
                duration: 0.4,
                type: "spring",
                stiffness: 200,
              }}
              style={{ cursor: "pointer" }}
            >
              {/* Halo pra highlight */}
              {isHighlight && (
                <motion.circle
                  cx={p.x}
                  cy={p.y}
                  r={20}
                  fill="#D4AF37"
                  animate={{ 
                    r: [18, 26, 18],
                    opacity: [0.3, 0.6, 0.3]
                  }}
                  transition={{ 
                    duration: 2, 
                    repeat: Infinity,
                    ease: "easeInOut"
                  }}
                />
              )}
              
              {/* Pulsação contínua pra classificados */}
              {isAlive && (
                <motion.circle
                  cx={p.x}
                  cy={p.y}
                  r={12}
                  fill={isHighlight ? "#D4AF37" : "#10B981"}
                  animate={{ 
                    opacity: [0.4, 0.8, 0.4]
                  }}
                  transition={{ 
                    duration: 2 + Math.random(), 
                    repeat: Infinity,
                    ease: "easeInOut",
                    delay: Math.random() * 2
                  }}
                />
              )}
              
              {/* Flag emoji */}
              <text
                x={p.x}
                y={p.y + 4}
                textAnchor="middle"
                fontSize={isAlive ? "22" : "16"}
                style={{ 
                  filter: isAlive ? "none" : "grayscale(1)",
                  pointerEvents: "none"
                }}
              >
                {p.team.flag}
              </text>
              
              {/* Nome (sempre visível se vivo) */}
              {isAlive && (
                <text
                  x={p.x}
                  y={p.y + 28}
                  textAnchor="middle"
                  fontSize="10"
                  fill={isHighlight ? "#D4AF37" : "#e5e5e5"}
                  fontWeight={isHighlight ? "bold" : "normal"}
                  style={{ pointerEvents: "none" }}
                >
                  {p.team.id}
                </text>
              )}
            </motion.g>
          );
        })}
      </svg>
    </div>
  );
}