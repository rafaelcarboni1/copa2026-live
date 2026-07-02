// 16 cidades-sede da Copa do Mundo 2026 (FIFA)
// EUA (11), México (3), Canadá (2)

export type City = {
  id: string;
  name: string;
  country: "USA" | "MEX" | "CAN";
  stadium: string;
  capacity: number;
  // Posição aproximada no mapa (x,y normalizado 0-1 sobre SVG 1000x600)
  // Mapa mercator simplificado
  x: number;
  y: number;
  role?: "opening" | "final" | "third_place" | "most_matches";
  matches: number;
};

export const CITIES: City[] = [
  // EUA (11)
  { id: "atl", name: "Atlanta",          country: "USA", stadium: "Mercedes-Benz Stadium",     capacity: 71000,  x: 0.74, y: 0.55, matches: 8 },
  { id: "bos", name: "Boston",           country: "USA", stadium: "Gillette Stadium",         capacity: 65878,  x: 0.86, y: 0.36, matches: 7 },
  { id: "dal", name: "Dallas",           country: "USA", stadium: "AT&T Stadium",             capacity: 80000,  x: 0.50, y: 0.58, role: "most_matches", matches: 9 },
  { id: "hou", name: "Houston",          country: "USA", stadium: "NRG Stadium",              capacity: 72220,  x: 0.52, y: 0.66, matches: 7 },
  { id: "kc",  name: "Kansas City",      country: "USA", stadium: "Arrowhead Stadium",        capacity: 76416,  x: 0.52, y: 0.48, matches: 6 },
  { id: "la",  name: "Los Angeles",      country: "USA", stadium: "SoFi Stadium",             capacity: 70240,  x: 0.20, y: 0.55, matches: 8 },
  { id: "mia", name: "Miami",            country: "USA", stadium: "Hard Rock Stadium",        capacity: 65326,  x: 0.82, y: 0.74, role: "third_place", matches: 7 },
  { id: "ny",  name: "New York/NJ",      country: "USA", stadium: "MetLife Stadium",          capacity: 82500,  x: 0.83, y: 0.40, role: "final", matches: 8 },
  { id: "phi", name: "Philadelphia",     country: "USA", stadium: "Lincoln Financial Field",  capacity: 69596,  x: 0.82, y: 0.42, matches: 6 },
  { id: "sf",  name: "San Francisco",    country: "USA", stadium: "Levi's Stadium",           capacity: 68500,  x: 0.16, y: 0.50, matches: 6 },
  { id: "sea", name: "Seattle",          country: "USA", stadium: "Lumen Field",              capacity: 69000,  x: 0.18, y: 0.30, matches: 6 },
  // México (3)
  { id: "gua", name: "Guadalajara",      country: "MEX", stadium: "Estadio Akron",            capacity: 49850,  x: 0.38, y: 0.62, matches: 5 },
  { id: "mxc", name: "Mexico City",      country: "MEX", stadium: "Estadio Azteca",           capacity: 87523,  x: 0.42, y: 0.68, role: "opening", matches: 5 },
  { id: "mty", name: "Monterrey",        country: "MEX", stadium: "Estadio BBVA",             capacity: 53500,  x: 0.46, y: 0.60, matches: 5 },
  // Canadá (2)
  { id: "tor", name: "Toronto",          country: "CAN", stadium: "BMO Field",                capacity: 45500,  x: 0.78, y: 0.34, matches: 6 },
  { id: "van", name: "Vancouver",        country: "CAN", stadium: "BC Place",                 capacity: 54500,  x: 0.18, y: 0.26, matches: 7 },
];

export const TOURNAMENT_DATES = {
  start: "2026-06-11",
  groupEnd: "2026-06-27",
  roundOf32: "2026-06-28 → 2026-07-03",
  roundOf16: "2026-07-04 → 2026-07-07",
  quarter: "2026-07-09 → 2026-07-12",
  semi: "2026-07-14 → 2026-07-15",
  thirdPlace: "2026-07-18",
  final: "2026-07-19",
};