export interface TeamBadge {
  name: string
  short: string
  gradient: string
}

export const season = {
  name: 'Temporada 2026',
  tag: '2026',
  phase: 'Fase regular',
  week: 12,
  totalWeeks: 16,
  progress: 75,
  games: { played: 192, total: 256 },
  teams: 32,
  rounds: { played: 24, total: 32 },
  champion: { name: 'Tigres de Mota', short: 'TIG', gradient: 'from-emerald-400 to-teal-600' },
}

export const user = {
  firstName: 'Mota',
  fullName: 'Mota Admin',
}

export const stats = [
  {
    title: 'Carreras anotadas',
    value: '1,284',
    delta: '+12.4%',
    trend: 'up' as const,
    spark: [12, 18, 14, 22, 20, 28, 24, 34],
  },
  {
    title: 'Partidos jugados',
    value: '192',
    delta: 'de 256',
    trend: 'up' as const,
    spark: [8, 16, 20, 24, 26, 30, 31, 34],
  },
  {
    title: 'Promedio de juego',
    value: '68.4%',
    delta: '+5.1%',
    trend: 'up' as const,
    spark: [14, 16, 18, 15, 21, 20, 25, 30],
  },
  {
    title: 'Asistencia',
    value: '24.6k',
    delta: '-2.3%',
    trend: 'down' as const,
    spark: [30, 28, 30, 26, 24, 25, 22, 21],
  },
]

export const nextMatch = {
  title: 'Semifinal',
  home: { name: 'Tigres de Mota', short: 'TIG', gradient: 'from-emerald-400 to-teal-600' },
  away: { name: 'Halcones Dorados', short: 'HAL', gradient: 'from-amber-400 to-orange-600' },
  date: 'Vie, 08 Ago',
  time: '19:00',
  venue: 'Estadio del Parque Central',
  countdown: 'En 2 días',
}

export const recentResults: Array<{
  home: TeamBadge
  away: TeamBadge
  homeScore: number
  awayScore: number
  date: string
  status: string
}> = [
  {
    home: { name: 'Halcones Dorados', short: 'HAL', gradient: 'from-amber-400 to-orange-600' },
    away: { name: 'Panteras Negras', short: 'PAN', gradient: 'from-violet-400 to-purple-600' },
    homeScore: 7,
    awayScore: 5,
    date: '04 Ago',
    status: 'Final',
  },
  {
    home: { name: 'Tigres de Mota', short: 'TIG', gradient: 'from-emerald-400 to-teal-600' },
    away: { name: 'Toros Rojos', short: 'TOR', gradient: 'from-red-400 to-rose-600' },
    homeScore: 9,
    awayScore: 2,
    date: '03 Ago',
    status: 'Final',
  },
  {
    home: { name: 'Águilas del Norte', short: 'AGU', gradient: 'from-sky-400 to-blue-600' },
    away: { name: 'Zorros de la Vega', short: 'ZOR', gradient: 'from-orange-400 to-red-600' },
    homeScore: 3,
    awayScore: 1,
    date: '02 Ago',
    status: 'Final',
  },
  {
    home: { name: 'Cóndores FC', short: 'CON', gradient: 'from-cyan-400 to-teal-600' },
    away: { name: 'Rayos del Valle', short: 'RAY', gradient: 'from-yellow-400 to-amber-600' },
    homeScore: 4,
    awayScore: 6,
    date: '01 Ago',
    status: 'Final',
  },
]

export const standings: Array<{
  pos: number
  name: string
  short: string
  gradient: string
  w: number
  l: number
  pct: string
  streak: string
}> = [
  {
    pos: 1,
    name: 'Tigres de Mota',
    short: 'TIG',
    gradient: 'from-emerald-400 to-teal-600',
    w: 22,
    l: 6,
    pct: '.786',
    streak: '7V',
  },
  {
    pos: 2,
    name: 'Halcones Dorados',
    short: 'HAL',
    gradient: 'from-amber-400 to-orange-600',
    w: 20,
    l: 8,
    pct: '.714',
    streak: '3V',
  },
  {
    pos: 3,
    name: 'Águilas del Norte',
    short: 'AGU',
    gradient: 'from-sky-400 to-blue-600',
    w: 18,
    l: 10,
    pct: '.643',
    streak: '1V',
  },
  {
    pos: 4,
    name: 'Zorros de la Vega',
    short: 'ZOR',
    gradient: 'from-orange-400 to-red-600',
    w: 17,
    l: 11,
    pct: '.607',
    streak: '1D',
  },
  {
    pos: 5,
    name: 'Panteras Negras',
    short: 'PAN',
    gradient: 'from-violet-400 to-purple-600',
    w: 16,
    l: 12,
    pct: '.571',
    streak: '2D',
  },
  {
    pos: 6,
    name: 'Toros Rojos',
    short: 'TOR',
    gradient: 'from-red-400 to-rose-600',
    w: 15,
    l: 13,
    pct: '.536',
    streak: '1V',
  },
]

export const leadingTeam = {
  name: 'Tigres de Mota',
  short: 'TIG',
  gradient: 'from-emerald-400 to-teal-600',
  record: { w: 22, l: 6 },
  pct: '78.6%',
  winRate: 78.6,
  streak: '7 victorias consecutivas',
  stats: { hr: 48, avg: '.312', era: '2.38' },
}

export const featuredPlayer = {
  name: 'Daniel Rojas',
  nickname: 'El Cañón',
  position: 'Campocorto',
  number: 27,
  team: 'Tigres de Mota',
  gradient: 'from-emerald-400 to-teal-600',
  highlight: 'Jugador de la semana',
  photo: 'DR',
  stats: { avg: '.412', hr: 8, rbi: 34, ops: '1.124' },
}

export const battingLeaders: Array<{
  name: string
  team: string
  short: string
  gradient: string
  avg: string
  hr: number
  rbi: number
}> = [
  {
    name: 'Daniel Rojas',
    team: 'Tigres de Mota',
    short: 'TIG',
    gradient: 'from-emerald-400 to-teal-600',
    avg: '.412',
    hr: 8,
    rbi: 34,
  },
  {
    name: 'Miguel Torres',
    team: 'Halcones Dorados',
    short: 'HAL',
    gradient: 'from-amber-400 to-orange-600',
    avg: '.398',
    hr: 6,
    rbi: 29,
  },
  {
    name: 'Alejandro Luna',
    team: 'Águilas del Norte',
    short: 'AGU',
    gradient: 'from-sky-400 to-blue-600',
    avg: '.377',
    hr: 5,
    rbi: 27,
  },
]

export const pitchingLeaders: Array<{
  name: string
  team: string
  short: string
  gradient: string
  era: string
  so: number
  w: number
}> = [
  {
    name: 'Carlos Méndez',
    team: 'Tigres de Mota',
    short: 'TIG',
    gradient: 'from-emerald-400 to-teal-600',
    era: '1.85',
    so: 96,
    w: 9,
  },
  {
    name: 'Pedro Guzmán',
    team: 'Halcones Dorados',
    short: 'HAL',
    gradient: 'from-amber-400 to-orange-600',
    era: '2.11',
    so: 88,
    w: 8,
  },
  {
    name: 'Rubén Salas',
    team: 'Águilas del Norte',
    short: 'AGU',
    gradient: 'from-sky-400 to-blue-600',
    era: '2.47',
    so: 82,
    w: 7,
  },
]

export interface NewsItem {
  id: string
  tag: string
  tagTone: 'default' | 'info' | 'warning' | 'danger'
  title: string
  excerpt: string
  date: string
  emoji: string
}

export const news: NewsItem[] = [
  {
    id: '1',
    tag: 'Playoffs',
    tagTone: 'default',
    title: 'Tigres de Mota asegura el primer lugar de la fase regular',
    excerpt: 'El equipo cerró la semana con una ventaja de tres juegos sobre Halcones.',
    date: 'Hoy · 10:24',
    emoji: '🏆',
  },
  {
    id: '2',
    tag: 'Jugador',
    tagTone: 'info',
    title: 'Daniel Rojas es elegido Jugador de la Semana',
    excerpt: 'Batea para .500 con 3 cuadrangulares en los últimos siete días.',
    date: 'Ayer · 18:40',
    emoji: '🔥',
  },
  {
    id: '3',
    tag: 'Torneo',
    tagTone: 'warning',
    title: 'Se confirma el calendario de playoffs 2026',
    excerpt: 'La fase de postemporada iniciará el próximo viernes en el Estadio Central.',
    date: '02 Ago',
    emoji: '📅',
  },
]