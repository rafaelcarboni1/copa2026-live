"use client";

import { motion } from "framer-motion";
import AnimatedBracket from "@/components/AnimatedBracket";
import GroupsGrid from "@/components/GroupsGrid";
import PredictionsView from "@/components/PredictionsView";
import HostMap from "@/components/HostMap";
import { TEAMS } from "@/lib/teams";
import { TOURNAMENT_DATES } from "@/lib/cities";
import { useState, useEffect } from "react";

export default function Home() {
  // Time destaque: Brasil (preferência do Rafael)
  const [highlight, setHighlight] = useState("BR");
  
  // Data atual
  const [now, setNow] = useState<string>("");
  useEffect(() => {
    setNow(new Date().toLocaleString("pt-BR", { 
      day: "2-digit", 
      month: "short", 
      year: "numeric",
      hour: "2-digit",
      minute: "2-digit"
    }));
  }, []);
  
  // Countdown até a final
  const finalDate = new Date(TOURNAMENT_DATES.final + "T18:00:00-03:00").getTime();
  const [countdown, setCountdown] = useState({ days: 0, hours: 0, minutes: 0 });
  
  useEffect(() => {
    const tick = () => {
      const diff = finalDate - Date.now();
      if (diff <= 0) {
        setCountdown({ days: 0, hours: 0, minutes: 0 });
        return;
      }
      setCountdown({
        days: Math.floor(diff / 86400000),
        hours: Math.floor((diff % 86400000) / 3600000),
        minutes: Math.floor((diff % 3600000) / 60000),
      });
    };
    tick();
    const id = setInterval(tick, 60000);
    return () => clearInterval(id);
  }, [finalDate]);
  
  return (
    <main className="min-h-screen bg-gradient-to-b from-[#0A0A0F] via-[#0a0a12] to-[#0A0A0F] text-zinc-100">
      {/* HERO */}
      <section className="relative min-h-screen flex flex-col items-center justify-center px-4 overflow-hidden">
        {/* Animated background */}
        <div className="absolute inset-0 overflow-hidden">
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,_rgba(212,175,55,0.08)_0%,_transparent_60%)]" />
          <motion.div
            className="absolute top-1/4 left-1/4 w-96 h-96 bg-amber-500/5 rounded-full blur-3xl"
            animate={{ scale: [1, 1.2, 1], opacity: [0.3, 0.6, 0.3] }}
            transition={{ duration: 6, repeat: Infinity }}
          />
          <motion.div
            className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-emerald-500/5 rounded-full blur-3xl"
            animate={{ scale: [1, 1.3, 1], opacity: [0.3, 0.5, 0.3] }}
            transition={{ duration: 8, repeat: Infinity, delay: 1 }}
          />
        </div>
        
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1 }}
          className="relative z-10 text-center max-w-4xl mx-auto"
        >
          {/* Live indicator */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.3 }}
            className="inline-flex items-center gap-2 mb-6 px-3 py-1.5 bg-emerald-500/10 border border-emerald-500/30 rounded-full"
          >
            <motion.span
              className="w-2 h-2 bg-emerald-400 rounded-full"
              animate={{ opacity: [1, 0.3, 1] }}
              transition={{ duration: 1.5, repeat: Infinity }}
            />
            <span className="text-[10px] font-mono uppercase tracking-widest text-emerald-300">
              AO VIVO · Round of 32
            </span>
          </motion.div>
          
          {/* Title */}
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5, duration: 0.8 }}
            className="text-5xl md:text-8xl font-black tracking-tighter mb-3"
            style={{
              background: "linear-gradient(135deg, #D4AF37 0%, #FFD700 50%, #D4AF37 100%)",
              WebkitBackgroundClip: "text",
              WebkitTextFillColor: "transparent",
              backgroundClip: "text",
            }}
          >
            COPA 2026
          </motion.h1>
          
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.8 }}
            className="text-lg md:text-xl text-zinc-400 mb-2 font-light tracking-wide"
          >
            EUA · México · Canadá
          </motion.p>
          
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1 }}
            className="text-xs font-mono text-zinc-600 mb-12"
          >
            48 seleções · 104 jogos · 39 dias · {now}
          </motion.p>
          
          {/* Countdown */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 1.2 }}
            className="flex items-center justify-center gap-4 mb-12"
          >
            <CountdownBlock value={countdown.days} label="dias" />
            <span className="text-3xl text-amber-500/40 font-light">:</span>
            <CountdownBlock value={countdown.hours} label="horas" />
            <span className="text-3xl text-amber-500/40 font-light">:</span>
            <CountdownBlock value={countdown.minutes} label="min" />
          </motion.div>
          
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1.5 }}
            className="text-[10px] font-mono uppercase tracking-widest text-zinc-600"
          >
            até a grande final · 19 jul 2026
          </motion.div>
        </motion.div>
        
        {/* Scroll hint */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1, y: [0, 8, 0] }}
          transition={{ delay: 2, duration: 1.5, repeat: Infinity }}
          className="absolute bottom-8 left-1/2 -translate-x-1/2 text-zinc-600 text-xs"
        >
          ↓ role pra ver o chaveamento
        </motion.div>
      </section>
      
      {/* BRACKET ANIMADO */}
      <section className="py-20 px-4">
        <div className="max-w-6xl mx-auto">
          <SectionHeader 
            number="01" 
            title="Chaveamento" 
            subtitle="Visualização circular das 48 seleções · classificados pulsam, eliminados ficam opacos"
          />
          <AnimatedBracket highlightTeam={highlight} />
          <p className="text-center text-[10px] font-mono text-zinc-600 mt-4">
            ⭐ = seleção destaque (Brasil) · Verde = ainda na Copa · Cinza = eliminado
          </p>
        </div>
      </section>
      
      {/* GRUPOS */}
      <section className="py-20 px-4 bg-gradient-to-b from-transparent via-zinc-900/20 to-transparent">
        <div className="max-w-6xl mx-auto">
          <SectionHeader 
            number="02" 
            title="Os 12 Grupos" 
            subtitle="Classificação por ranking FIFA · status atual no torneio"
          />
          <GroupsGrid highlightTeam={highlight} />
        </div>
      </section>
      
      {/* PREDIÇÕES */}
      <section className="py-20 px-4">
        <div className="max-w-6xl mx-auto">
          <SectionHeader 
            number="03" 
            title="Predições IA" 
            subtitle="Monte Carlo · 1000 simulações por Copa · heurística de força por ranking + fase atual"
          />
          <PredictionsView highlightTeam={highlight} />
          
          {/* Team selector */}
          <div className="mt-8 pt-8 border-t border-zinc-800">
            <p className="text-[10px] font-mono uppercase tracking-widest text-zinc-500 mb-3 text-center">
              Trocar seleção destaque
            </p>
            <div className="flex flex-wrap justify-center gap-2">
              {TEAMS.filter(t => t.status !== "eliminated").slice(0, 16).map(t => (
                <button
                  key={t.id}
                  onClick={() => setHighlight(t.id)}
                  className={`
                    px-3 py-1.5 rounded-full border text-xs transition-all
                    ${highlight === t.id 
                      ? "bg-amber-500/20 border-amber-500/50 text-amber-300" 
                      : "bg-zinc-900/60 border-zinc-800 text-zinc-400 hover:border-zinc-700"
                    }
                  `}
                >
                  {t.flag} {t.id}
                </button>
              ))}
            </div>
          </div>
        </div>
      </section>
      
      {/* MAPA */}
      <section className="py-20 px-4 bg-gradient-to-b from-transparent via-zinc-900/20 to-transparent">
        <div className="max-w-6xl mx-auto">
          <SectionHeader 
            number="04" 
            title="Cidades-Sede" 
            subtitle="16 estádios em 3 países · México (Estadio Azteca) abre · MetLife fecha"
          />
          <HostMap />
          
          {/* Timeline */}
          <div className="mt-12">
            <h3 className="text-sm font-mono uppercase tracking-widest text-amber-500/80 mb-6 text-center">
              Linha do tempo do torneio
            </h3>
            <div className="space-y-3">
              <Timeline date="11 jun" title="Abertura" desc="México x África do Sul · Estadio Azteca" />
              <Timeline date="11-27 jun" title="Fase de Grupos" desc="48 seleções → 32 classificadas" />
              <Timeline date="28 jun - 03 jul" title="Round of 32" desc="Novo formato · 16 jogos" />
              <Timeline date="04-07 jul" title="Oitavas (R16)" desc="8 jogos eliminatórios" highlight />
              <Timeline date="09-12 jul" title="Quartas (QF)" desc="8 → 4 seleções" />
              <Timeline date="14-15 jul" title="Semis" desc="4 → 2 seleções" />
              <Timeline date="18 jul" title="3º lugar" desc="Miami · Hard Rock Stadium" />
              <Timeline date="19 jul" title="🏆 FINAL" desc="Nova York/NJ · MetLife Stadium" highlight />
            </div>
          </div>
        </div>
      </section>
      
      {/* FOOTER */}
      <footer className="py-12 px-4 border-t border-zinc-900">
        <div className="max-w-6xl mx-auto text-center space-y-2">
          <p className="text-[10px] font-mono uppercase tracking-widest text-zinc-600">
            Dados de 01/07/2026 · Round of 32 em andamento
          </p>
          <p className="text-[10px] text-zinc-700">
            Site construído como teste de Fable 5 (Claude 5) · Predições via Monte Carlo heurístico · Não usa dados oficiais FIFA em tempo real
          </p>
        </div>
      </footer>
    </main>
  );
}

function SectionHeader({ number, title, subtitle }: { number: string; title: string; subtitle: string }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-100px" }}
      className="mb-12 text-center"
    >
      <div className="text-[10px] font-mono uppercase tracking-widest text-amber-500/60 mb-2">
        ─── {number} ───
      </div>
      <h2 className="text-3xl md:text-5xl font-black tracking-tight text-zinc-100 mb-3">
        {title}
      </h2>
      <p className="text-sm text-zinc-500 max-w-2xl mx-auto">
        {subtitle}
      </p>
    </motion.div>
  );
}

function CountdownBlock({ value, label }: { value: number; label: string }) {
  return (
    <div className="bg-zinc-900/80 backdrop-blur border border-amber-500/20 rounded-xl px-4 py-3 min-w-[80px]">
      <div className="text-3xl md:text-4xl font-bold font-mono text-amber-400">
        {String(value).padStart(2, "0")}
      </div>
      <div className="text-[10px] font-mono uppercase tracking-widest text-zinc-500 mt-1">
        {label}
      </div>
    </div>
  );
}

function Timeline({ date, title, desc, highlight }: { date: string; title: string; desc: string; highlight?: boolean }) {
  return (
    <motion.div
      initial={{ opacity: 0, x: -20 }}
      whileInView={{ opacity: 1, x: 0 }}
      viewport={{ once: true }}
      className={`
        flex items-center gap-4 p-3 rounded-lg border
        ${highlight 
          ? "bg-amber-500/5 border-amber-500/30" 
          : "bg-zinc-900/40 border-zinc-800"
        }
      `}
    >
      <div className={`text-xs font-mono font-bold w-24 flex-shrink-0 ${highlight ? "text-amber-400" : "text-zinc-400"}`}>
        {date}
      </div>
      <div className="flex-1">
        <div className={`text-sm font-semibold ${highlight ? "text-amber-300" : "text-zinc-100"}`}>
          {title}
        </div>
        <div className="text-[11px] text-zinc-500">{desc}</div>
      </div>
    </motion.div>
  );
}