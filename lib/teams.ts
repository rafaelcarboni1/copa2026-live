// 48 seleções da Copa do Mundo 2026 (FIFA)
// Dados: ranking FIFA aproximado + bandeira (emoji) + código ISO
// Status em 01/jul/2026: Copa tá no Round of 32

export type Team = {
  id: string;          // ISO-2 (ex: "BR", "DE")
  name: string;        // Nome em inglês
  namePt: string;      // Nome em PT-BR
  flag: string;        // Emoji bandeira
  group: string;       // "A"..."L"
  fifaRank: number;    // Ranking FIFA (1 = melhor)
  confederation: "UEFA" | "CONMEBOL" | "CONCACAF" | "CAF" | "AFC" | "OFC";
  // Status atual (Round of 32)
  status: "qualified_r32" | "qualified_r16" | "qualified_qf" | "qualified_sf" | "finalist" | "champion" | "eliminated";
};

export const TEAMS: Team[] = [
  // Grupo A
  { id: "MX", name: "Mexico",         namePt: "México",         flag: "🇲🇽", group: "A", fifaRank: 16, confederation: "CONCACAF", status: "qualified_r16" },
  { id: "ZA", name: "South Africa",   namePt: "África do Sul",  flag: "🇿🇦", group: "A", fifaRank: 60, confederation: "CAF",      status: "eliminated" },
  { id: "KR", name: "South Korea",    namePt: "Coreia do Sul",  flag: "🇰🇷", group: "A", fifaRank: 23, confederation: "AFC",      status: "eliminated" },
  { id: "CZ", name: "Czechia",        namePt: "Tchéquia",       flag: "🇨🇿", group: "A", fifaRank: 36, confederation: "UEFA",     status: "eliminated" },
  // Grupo B
  { id: "CA", name: "Canada",         namePt: "Canadá",         flag: "🇨🇦", group: "B", fifaRank: 27, confederation: "CONCACAF", status: "qualified_r16" },
  { id: "CH", name: "Switzerland",    namePt: "Suíça",          flag: "🇨🇭", group: "B", fifaRank: 19, confederation: "UEFA",     status: "qualified_r32" },
  { id: "QA", name: "Qatar",          namePt: "Catar",          flag: "🇶🇦", group: "B", fifaRank: 37, confederation: "AFC",      status: "eliminated" },
  { id: "BA", name: "Bosnia & Herzegovina", namePt: "Bósnia",    flag: "🇧🇦", group: "B", fifaRank: 71, confederation: "UEFA",     status: "eliminated" },
  // Grupo C
  { id: "BR", name: "Brazil",         namePt: "Brasil",         flag: "🇧🇷", group: "C", fifaRank: 5,  confederation: "CONMEBOL", status: "qualified_r16" },
  { id: "MA", name: "Morocco",        namePt: "Marrocos",       flag: "🇲🇦", group: "C", fifaRank: 14, confederation: "CAF",      status: "qualified_r16" },
  { id: "HT", name: "Haiti",          namePt: "Haiti",          flag: "🇭🇹", group: "C", fifaRank: 86, confederation: "CONCACAF", status: "eliminated" },
  { id: "SC", name: "Scotland",       namePt: "Escócia",        flag: "🏴󠁧󠁢󠁳󠁣󠁴󠁿", group: "C", fifaRank: 38, confederation: "UEFA",     status: "eliminated" },
  // Grupo D
  { id: "US", name: "United States",  namePt: "EUA",            flag: "🇺🇸", group: "D", fifaRank: 16, confederation: "CONCACAF", status: "qualified_r32" },
  { id: "PY", name: "Paraguay",       namePt: "Paraguai",       flag: "🇵🇾", group: "D", fifaRank: 40, confederation: "CONMEBOL", status: "qualified_r16" },
  { id: "AU", name: "Australia",      namePt: "Austrália",      flag: "🇦🇺", group: "D", fifaRank: 24, confederation: "AFC",      status: "qualified_r32" },
  { id: "TR", name: "Türkiye",        namePt: "Turquia",        flag: "🇹🇷", group: "D", fifaRank: 26, confederation: "UEFA",     status: "eliminated" },
  // Grupo E
  { id: "DE", name: "Germany",        namePt: "Alemanha",       flag: "🇩🇪", group: "E", fifaRank: 9,  confederation: "UEFA",     status: "eliminated" },
  { id: "CW", name: "Curaçao",        namePt: "Curaçao",        flag: "🇨🇼", group: "E", fifaRank: 82, confederation: "CONCACAF", status: "eliminated" },
  { id: "CI", name: "Ivory Coast",    namePt: "Costa do Marfim", flag: "🇨🇮", group: "E", fifaRank: 43, confederation: "CAF",      status: "eliminated" },
  { id: "EC", name: "Ecuador",        namePt: "Equador",        flag: "🇪🇨", group: "E", fifaRank: 30, confederation: "CONMEBOL", status: "eliminated" },
  // Grupo F
  { id: "NL", name: "Netherlands",    namePt: "Holanda",        flag: "🇳🇱", group: "F", fifaRank: 7,  confederation: "UEFA",     status: "eliminated" },
  { id: "JP", name: "Japan",          namePt: "Japão",          flag: "🇯🇵", group: "F", fifaRank: 17, confederation: "AFC",      status: "eliminated" },
  { id: "TN", name: "Tunisia",        namePt: "Tunísia",        flag: "🇹🇳", group: "F", fifaRank: 41, confederation: "CAF",      status: "eliminated" },
  { id: "SE", name: "Sweden",         namePt: "Suécia",         flag: "🇸🇪", group: "F", fifaRank: 28, confederation: "UEFA",     status: "eliminated" },
  // Grupo G
  { id: "BE", name: "Belgium",        namePt: "Bélgica",        flag: "🇧🇪", group: "G", fifaRank: 8,  confederation: "UEFA",     status: "qualified_r16" },
  { id: "EG", name: "Egypt",          namePt: "Egito",          flag: "🇪🇬", group: "G", fifaRank: 34, confederation: "CAF",      status: "qualified_r32" },
  { id: "IR", name: "Iran",           namePt: "Irã",            flag: "🇮🇷", group: "G", fifaRank: 22, confederation: "AFC",      status: "eliminated" },
  { id: "NZ", name: "New Zealand",    namePt: "Nova Zelândia",  flag: "🇳🇿", group: "G", fifaRank: 95, confederation: "OFC",      status: "eliminated" },
  // Grupo H
  { id: "ES", name: "Spain",          namePt: "Espanha",        flag: "🇪🇸", group: "H", fifaRank: 1,  confederation: "UEFA",     status: "qualified_r32" },
  { id: "CV", name: "Cape Verde",     namePt: "Cabo Verde",     flag: "🇨🇻", group: "H", fifaRank: 64, confederation: "CAF",      status: "qualified_r32" },
  { id: "SA", name: "Saudi Arabia",   namePt: "Arábia Saudita", flag: "🇸🇦", group: "H", fifaRank: 56, confederation: "AFC",      status: "eliminated" },
  { id: "UY", name: "Uruguay",        namePt: "Uruguai",        flag: "🇺🇾", group: "H", fifaRank: 11, confederation: "CONMEBOL", status: "eliminated" },
  // Grupo I
  { id: "FR", name: "France",         namePt: "França",         flag: "🇫🇷", group: "I", fifaRank: 2,  confederation: "UEFA",     status: "qualified_r16" },
  { id: "SN", name: "Senegal",        namePt: "Senegal",        flag: "🇸🇳", group: "I", fifaRank: 21, confederation: "CAF",      status: "eliminated" },
  { id: "NO", name: "Norway",         namePt: "Noruega",        flag: "🇳🇴", group: "I", fifaRank: 33, confederation: "UEFA",     status: "qualified_r16" },
  { id: "IQ", name: "Iraq",           namePt: "Iraque",         flag: "🇮🇶", group: "I", fifaRank: 58, confederation: "AFC",      status: "eliminated" },
  // Grupo J
  { id: "AR", name: "Argentina",      namePt: "Argentina",      flag: "🇦🇷", group: "J", fifaRank: 3,  confederation: "CONMEBOL", status: "qualified_r32" },
  { id: "DZ", name: "Algeria",        namePt: "Argélia",        flag: "🇩🇿", group: "J", fifaRank: 35, confederation: "CAF",      status: "eliminated" },
  { id: "AT", name: "Austria",        namePt: "Áustria",        flag: "🇦🇹", group: "J", fifaRank: 25, confederation: "UEFA",     status: "qualified_r32" },
  { id: "JO", name: "Jordan",         namePt: "Jordânia",       flag: "🇯🇴", group: "J", fifaRank: 64, confederation: "AFC",      status: "eliminated" },
  // Grupo K
  { id: "PT", name: "Portugal",       namePt: "Portugal",       flag: "🇵🇹", group: "K", fifaRank: 6,  confederation: "UEFA",     status: "qualified_r32" },
  { id: "UZ", name: "Uzbekistan",     namePt: "Uzbequistão",    flag: "🇺🇿", group: "K", fifaRank: 50, confederation: "AFC",      status: "eliminated" },
  { id: "CO", name: "Colombia",       namePt: "Colômbia",       flag: "🇨🇴", group: "K", fifaRank: 12, confederation: "CONMEBOL", status: "qualified_r32" },
  { id: "CD", name: "DR Congo",       namePt: "RD Congo",       flag: "🇨🇩", group: "K", fifaRank: 61, confederation: "CAF",      status: "eliminated" },
  // Grupo L
  { id: "EN", name: "England",        namePt: "Inglaterra",     flag: "🏴", group: "L", fifaRank: 4,  confederation: "UEFA",     status: "qualified_r16" },
  { id: "HR", name: "Croatia",        namePt: "Croácia",        flag: "🇭🇷", group: "L", fifaRank: 10, confederation: "UEFA",     status: "qualified_r32" },
  { id: "GH", name: "Ghana",          namePt: "Gana",           flag: "🇬🇭", group: "L", fifaRank: 67, confederation: "CAF",      status: "qualified_r32" },
  { id: "PA", name: "Panama",         namePt: "Panamá",         flag: "🇵🇦", group: "L", fifaRank: 31, confederation: "CONCACAF", status: "eliminated" },
];

export function getTeamById(id: string): Team | undefined {
  return TEAMS.find(t => t.id === id);
}

export function getTeamsByGroup(group: string): Team[] {
  return TEAMS.filter(t => t.group === group);
}

export const GROUPS = ["A", "B", "C", "D", "E", "F", "G", "H", "I", "J", "K", "L"];