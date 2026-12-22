export const links = {
  email: 'rileyblackwell5@gmail.com',
  github: 'https://github.com/rileyblackwell',
  linkedin: 'https://linkedin.com/in/rileyblackwell5',
  imagi: 'https://imagi.up.railway.app',
  imagiCode: 'https://github.com/rileyblackwell/Imagi',
  predictor: 'https://fantasy-football-score-predictor.up.railway.app/',
  predictorCode: 'https://github.com/rileyblackwell/Fantasy-Football-AI-Score-Predictor',
  benEater: 'https://eater.net/8bit',
}

const background =
  'foundations across databases, distributed computing, security, and AI. Built Imagi, an AI app builder tested with 5 early users, owning product vision, architecture, and production deployment. Seeking to bring that same end-to-end ownership to a team building AI products.'

/** The profile from Riley's resume, word for word. */
export const profile = `Full-stack software engineer with a product mindset and deep ${background}`

/** The same profile without its opening, which the home page already has as its title. */
export const heroIntro = `Deep ${background}`

/** The projects in the menu, in order. Each one has its own page in src/pages and a 768 by 480 picture in public. */
export const projects = [
  {
    path: '/projects/imagi',
    name: 'Imagi',
    summary: 'AI app builder',
    picture: '/menu-imagi.webp',
  },
  {
    path: '/projects/fantasy-football',
    name: 'AI Fantasy Football Score Predictor',
    summary: 'Weekly NFL projections',
    picture: '/menu-predictor.webp',
  },
  {
    path: '/projects/breadboard-computer',
    name: '8-bit breadboard computer',
    summary: 'A CPU built from logic chips',
    picture: '/menu-breadboard.webp',
  },
]

export const predictorStats = [
  {
    value: '7 in 10',
    label: 'projections land within 5 points of the real score, across 5,400+ graded player-games in 2026',
  },
  {
    value: '4.18 points',
    label: 'of average miss, 11% better than a player’s last-three-game average',
  },
  {
    value: '65,000+',
    label: 'player-games behind the LightGBM models, which retrain every day',
  },
]

export const computerParts = [
  { name: 'Clock', text: 'Sets the pace. It runs at an adjustable speed, or one tick per button press.' },
  { name: 'Program counter', text: 'Four bits that hold the address of the next instruction, or jump to a new one.' },
  { name: 'RAM', text: 'Sixteen bytes for the program and its data, entered by hand on switches.' },
  { name: 'Registers', text: 'A and B hold the two numbers being worked on, with a light for every bit.' },
  { name: 'ALU', text: 'Adds and subtracts, and flags a carry or a zero so programs can branch.' },
  { name: 'Control logic', text: 'Turns each instruction into the signals that tell every other part when to act.' },
]

/** Captions for breadboard-running.webp. x and y are the part's position in the photo, in pixels. */
export const computerLabels = [
  { name: 'Clock', text: 'Sets the pace', side: 'left', x: 148, y: 235 },
  { name: 'Memory address', text: 'Picks a byte of RAM', side: 'left', x: 355, y: 385 },
  { name: 'RAM', text: 'Holds the program', side: 'left', x: 280, y: 555 },
  { name: 'Bus', text: 'Links every part', side: 'left', x: 685, y: 745 },
  { name: 'Instruction register', text: 'The current instruction', side: 'left', x: 285, y: 905 },
  { name: 'Control logic', text: 'Directs the other parts', side: 'left', x: 235, y: 1180 },
  { name: 'Program counter', text: 'Tracks the next address', side: 'right', x: 985, y: 220 },
  { name: 'A register', text: 'Holding 189', side: 'right', x: 1145, y: 368 },
  { name: 'ALU', text: 'Adding A and B: 190', side: 'right', x: 1125, y: 500 },
  { name: 'B register', text: 'Holding 1', side: 'right', x: 1212, y: 667 },
  { name: 'Output display', text: 'Showing 189', side: 'right', x: 1390, y: 770 },
  { name: 'Control signals', text: 'A light for each one', side: 'right', x: 1250, y: 1085 },
]
