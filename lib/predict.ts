// Predição IA - Heurística baseada em ranking FIFA + status atual
// + Simulação Monte Carlo pra calcular probabilidade de vencer a Copa

import { TEAMS, Team } from "./teams";

export type Prediction = {
  teamId: string;
  winCup: number;        // 0-1, probabilidade de vencer a Copa
  reachQF: number;       // 0-1
  reachSF: number;
  reachFinal: number;
  expectedFinish: number; // 1-32 (posição esperada)
};

// Score de força do time (0-1)
// 40% ranking FIFA + 30% fase atual + 20% posição no grupo + 10% ajuste confederation
function teamStrength(team: Team): number {
  // Ranking: 1º FIFA = 1.0, decresce. ln(rank+1) invert
  const rankScore = Math.max(0, 1 - Math.log(team.fifaRank + 1) / Math.log(150));
  
  // Fase: 0=eliminado, 0.3=grupo, 0.4=R32, 0.5=R16, 0.6=QF, 0.7=SF, 0.85=Final, 1=Campeão
  const phaseScore = (() => {
    switch (team.status) {
      case "champion": return 1.0;
      case "finalist": return 0.85;
      case "qualified_sf": return 0.7;
      case "qualified_qf": return 0.6;
      case "qualified_r16": return 0.5;
      case "qualified_r32": return 0.4;
      case "eliminated": return 0;
    }
  })();
  
  // Bonus confederation (Sul-Americano e UEFA ligeiramente mais fortes historicamente)
  const confBonus = (() => {
    if (team.confederation === "CONMEBOL") return 0.08;
    if (team.confederation === "UEFA") return 0.05;
    if (team.confederation === "CONCACAF") return -0.05;
    if (team.confederation === "CAF") return -0.02;
    if (team.confederation === "AFC") return -0.02;
    return 0;
  })();
  
  return Math.max(0, Math.min(1, rankScore * 0.5 + phaseScore * 0.4 + confBonus + 0.05));
}

// Compara 2 times e retorna probabilidade de "a" vencer (0-1)
function matchupProb(a: Team, b: Team): number {
  const sa = teamStrength(a);
  const sb = teamStrength(b);
  // Sigmoid pra converter diferença em probabilidade
  const diff = sa - sb;
  return 1 / (1 + Math.exp(-diff * 6));
}

// Simula 1 Copa inteira (round of 32 → final) usando Monte Carlo
// Considera o estado atual: times eliminados não voltam
function simulateOneCup(): string {
  // Round of 32: pega times classificados
  let alive = TEAMS.filter(t => 
    t.status === "qualified_r32" || 
    t.status === "qualified_r16" || 
    t.status === "qualified_qf" || 
    t.status === "qualified_sf" || 
    t.status === "finalist"
  );
  
  // Embaralha pra simular chaveamento (não realista, mas é simulação)
  // Em produção: usar bracket fixo
  const shuffled = [...alive].sort(() => Math.random() - 0.5);
  
  // Elimina até sobrar 1
  while (shuffled.length > 1) {
    const next: Team[] = [];
    for (let i = 0; i < shuffled.length; i += 2) {
      if (i + 1 >= shuffled.length) {
        next.push(shuffled[i]); // bye
        continue;
      }
      const winner = matchupProb(shuffled[i], shuffled[i+1]) > Math.random() 
        ? shuffled[i] 
        : shuffled[i+1];
      next.push(winner);
    }
    shuffled.length = 0;
    shuffled.push(...next);
  }
  
  return shuffled[0]?.id || "BR";
}

// Calcula predições via Monte Carlo
export function calculatePredictions(simulations = 1000): Prediction[] {
  const winCounts = new Map<string, number>();
  const qfCounts = new Map<string, number>();
  const sfCounts = new Map<string, number>();
  const finalCounts = new Map<string, number>();
  const finishSum = new Map<string, number>();
  
  TEAMS.forEach(t => {
    winCounts.set(t.id, 0);
    qfCounts.set(t.id, 0);
    sfCounts.set(t.id, 0);
    finalCounts.set(t.id, 0);
    finishSum.set(t.id, 0);
  });
  
  // Simula N vezes
  for (let s = 0; s < simulations; s++) {
    // Cada simulação: simular fases até winner
    const alive = TEAMS.filter(t => t.status !== "eliminated" && t.status !== "champion");
    const champ = simulateOneCup();
    winCounts.set(champ, (winCounts.get(champ) || 0) + 1);
    
    // Para simplificar, vamos estimar reach* baseado no strength:
    // Quanto maior o strength, mais provável de chegar longe
    alive.forEach(t => {
      const strength = teamStrength(t);
      const qfProb = Math.min(1, strength * 1.4);
      const sfProb = Math.min(1, strength * 1.1);
      const finProb = Math.min(1, strength * 0.8);
      
      if (Math.random() < qfProb) qfCounts.set(t.id, (qfCounts.get(t.id) || 0) + 1);
      if (Math.random() < sfProb) sfCounts.set(t.id, (sfCounts.get(t.id) || 0) + 1);
      if (Math.random() < finProb) finalCounts.set(t.id, (finalCounts.get(t.id) || 0) + 1);
      
      // Expected finish: 1 = ganha, 32 = eliminado em R32
      const expFinish = Math.max(1, Math.round(33 - strength * 32));
      finishSum.set(t.id, (finishSum.get(t.id) || 0) + expFinish);
    });
  }
  
  return TEAMS.map(t => {
    const alive = t.status !== "eliminated" && t.status !== "champion";
    return {
      teamId: t.id,
      winCup: alive ? (winCounts.get(t.id) || 0) / simulations : (t.status === "champion" ? 1 : 0),
      reachQF: alive ? (qfCounts.get(t.id) || 0) / simulations : 0,
      reachSF: alive ? (sfCounts.get(t.id) || 0) / simulations : 0,
      reachFinal: alive ? (finalCounts.get(t.id) || 0) / simulations : 0,
      expectedFinish: alive ? Math.round((finishSum.get(t.id) || 32) / simulations) : 32,
    };
  }).sort((a, b) => b.winCup - a.winCup);
}

export { teamStrength, matchupProb };