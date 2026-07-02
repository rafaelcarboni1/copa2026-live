"use client";

import { motion } from "framer-motion";
import { useState } from "react";
import { CITIES, City } from "@/lib/cities";

const COUNTRY_COLOR = {
  USA: "#3C3B6E", // deep blue
  MEX: "#006847", // green
  CAN: "#FF0000", // red
};

export default function HostMap() {
  const [hovered, setHovered] = useState<City | null>(null);
  
  const byCountry = {
    USA: CITIES.filter(c => c.country === "USA"),
    MEX: CITIES.filter(c => c.country === "MEX"),
    CAN: CITIES.filter(c => c.country === "CAN"),
  };
  
  return (
    <div className="space-y-6">
      <div className="relative w-full aspect-[5/3] bg-zinc-900/40 rounded-2xl border border-zinc-800 overflow-hidden">
        <svg viewBox="0 0 1000 600" className="w-full h-full">
          {/* Background grid */}
          <defs>
            <pattern id="grid" width="40" height="40" patternUnits="userSpaceOnUse">
              <path d="M 40 0 L 0 0 0 40" fill="none" stroke="#27272a" strokeWidth="0.5" />
            </pattern>
            <radialGradient id="pulse-grad">
              <stop offset="0%" stopColor="#D4AF37" stopOpacity="0.6" />
              <stop offset="100%" stopColor="#D4AF37" stopOpacity="0" />
            </radialGradient>
          </defs>
          <rect width="1000" height="600" fill="url(#grid)" />
          
          {/* América do Norte - silhueta simplificada */}
          <g opacity="0.15">
            {/* EUA continental */}
            <path
              d="M 100 200 L 200 180 L 350 200 L 500 220 L 650 240 L 850 250 L 900 300 L 880 380 L 800 450 L 600 480 L 400 460 L 200 420 L 100 350 Z"
              fill={COUNTRY_COLOR.USA}
              stroke="#3C3B6E"
              strokeWidth="1"
            />
            {/* México */}
            <path
              d="M 350 450 L 450 460 L 550 480 L 500 550 L 420 580 L 360 540 Z"
              fill={COUNTRY_COLOR.MEX}
              stroke="#006847"
              strokeWidth="1"
            />
            {/* Canadá */}
            <path
              d="M 100 100 L 300 80 L 500 70 L 700 80 L 900 100 L 880 180 L 700 200 L 500 210 L 300 200 L 100 180 Z"
              fill={COUNTRY_COLOR.CAN}
              stroke="#FF0000"
              strokeWidth="1"
            />
          </g>
          
          {/* Cidades */}
          {CITIES.map((city, i) => {
            const cx = city.x * 1000;
            const cy = city.y * 600;
            const isFinal = city.role === "final";
            const isOpening = city.role === "opening";
            const isSpecial = isFinal || isOpening;
            
            return (
              <motion.g
                key={city.id}
                initial={{ scale: 0, opacity: 0 }}
                whileInView={{ scale: 1, opacity: 1 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.05, type: "spring" }}
                onMouseEnter={() => setHovered(city)}
                onMouseLeave={() => setHovered(null)}
                style={{ cursor: "pointer" }}
              >
                {/* Pulse ring */}
                {(isFinal || isOpening) && (
                  <motion.circle
                    cx={cx}
                    cy={cy}
                    r={12}
                    fill="none"
                    stroke="#D4AF37"
                    strokeWidth="2"
                    animate={{ r: [10, 30, 10], opacity: [0.6, 0, 0.6] }}
                    transition={{ duration: 2, repeat: Infinity }}
                  />
                )}
                
                {/* City dot */}
                <circle
                  cx={cx}
                  cy={cy}
                  r={isSpecial ? 7 : 5}
                  fill={isFinal ? "#FFD700" : isOpening ? "#10B981" : "#D4AF37"}
                  stroke="#0a0a0f"
                  strokeWidth="2"
                />
                
                {/* Label */}
                <text
                  x={cx}
                  y={cy - 12}
                  textAnchor="middle"
                  fontSize="10"
                  fill="#e5e5e5"
                  fontWeight={isSpecial ? "bold" : "normal"}
                  style={{ pointerEvents: "none", textShadow: "0 0 4px black" }}
                >
                  {city.name}
                </text>
              </motion.g>
            );
          })}
        </svg>
        
        {/* Tooltip overlay */}
        {hovered && (
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className="absolute top-4 left-4 bg-zinc-900/95 backdrop-blur border border-amber-500/30 rounded-lg p-3 max-w-xs"
          >
            <div className="text-xs font-bold text-amber-400 mb-1">
              {hovered.name} {hovered.country === "USA" ? "🇺🇸" : hovered.country === "MEX" ? "🇲🇽" : "🇨🇦"}
            </div>
            <div className="text-[10px] text-zinc-400 mb-1">
              {hovered.stadium}
            </div>
            <div className="text-[10px] text-zinc-500">
              Capacidade: {hovered.capacity.toLocaleString()} · {hovered.matches} jogos
            </div>
            {hovered.role === "final" && (
              <div className="text-[10px] text-yellow-400 mt-1">⭐ FINAL DA COPA</div>
            )}
            {hovered.role === "opening" && (
              <div className="text-[10px] text-emerald-400 mt-1">🏁 JOGO DE ABERTURA</div>
            )}
            {hovered.role === "third_place" && (
              <div className="text-[10px] text-zinc-300 mt-1">🥉 DISPUTA DE 3º LUGAR</div>
            )}
          </motion.div>
        )}
      </div>
      
      {/* Contadores */}
      <div className="grid grid-cols-3 gap-3">
        <Counter 
          country="USA" 
          flag="🇺🇸" 
          count={byCountry.USA.length} 
          label="cidades" 
          color={COUNTRY_COLOR.USA} 
        />
        <Counter 
          country="MEX" 
          flag="🇲🇽" 
          count={byCountry.MEX.length} 
          label="cidades" 
          color={COUNTRY_COLOR.MEX} 
        />
        <Counter 
          country="CAN" 
          flag="🇨🇦" 
          count={byCountry.CAN.length} 
          label="cidades" 
          color={COUNTRY_COLOR.CAN} 
        />
      </div>
    </div>
  );
}

function Counter({ country, flag, count, label, color }: { country: string; flag: string; count: number; label: string; color: string; }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      className="bg-zinc-900/60 border border-zinc-800 rounded-xl p-4 flex items-center gap-3"
    >
      <div 
        className="w-10 h-10 rounded-full flex items-center justify-center text-xl"
        style={{ background: `${color}33`, border: `2px solid ${color}` }}
      >
        {flag}
      </div>
      <div>
        <div className="text-2xl font-bold text-zinc-100 font-mono">{count}</div>
        <div className="text-[10px] text-zinc-500 uppercase tracking-wider">{label} · {country}</div>
      </div>
    </motion.div>
  );
}