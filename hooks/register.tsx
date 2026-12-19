import type { Register, ThemeMessageRule, ThemeSetArgs } from 'claude-code'

import { makeColors } from './make-colors.js'

// The app around the conversation: a starlit night in an old kingdom.
const { theme, problems } = makeColors({
  label: 'Enchanted night',
  only: 'dark',
  roles: { accent: '#d4a843', danger: '#c4485a', success: '#6fa86a', warning: '#d99a3a', pro: '#9a7ad0' },
  dark: {
    gray: {
      anchors: {
        'surface-0': '#120e22',
        'surface-1': '#19142d',
        'surface-2': '#1f1937',
        'surface-3': '#241d3e',
        'text-primary': '#f3e9cc',
        'text-secondary': '#d6c9a6',
        'text-muted': '#b2a68a',
      },
    },
  },
})

// ---- The scene: moonlit sky, stars, mountains, a castle, rising sparks ----

function rand(seed: number): () => number {
  let s = seed
  return () => {
    s = (s * 16807) % 2147483647
    return s / 2147483647
  }
}

function stars(): string {
  const r = rand(11)
  let out = ''
  for (let i = 0; i < 150; i++) {
    const x = (r() * 1600).toFixed(0)
    const y = (r() * 560).toFixed(0)
    const size = (0.6 + r() * 1.6).toFixed(1)
    const tw = i % 3 === 0 ? ` class="tw t${i % 4}"` : ''
    out += `<circle cx="${x}" cy="${y}" r="${size}" fill="#fff6dc"${tw} opacity="0.8"/>`
  }
  return out
}

function sparks(): string {
  const r = rand(29)
  let out = ''
  for (let i = 0; i < 26; i++) {
    const x = (r() * 1600).toFixed(0)
    const y = (760 + r() * 240).toFixed(0)
    const size = (1.2 + r() * 2).toFixed(1)
    const delay = (r() * 24).toFixed(1)
    out += `<circle cx="${x}" cy="${y}" r="${size}" fill="#ffd77a" class="sp s${i % 3}" style="animation-delay:-${delay}s" opacity="0.7"/>`
  }
  return out
}

const WINDOWS = [
  [192, 640],
  [362, 625],
  [281, 515],
  [250, 600],
  [312, 600],
  [376, 668],
  [206, 690],
]
  .map(
    ([x, y]) =>
      `<circle cx="${(x ?? 0) + 3}" cy="${(y ?? 0) + 6}" r="16" fill="url(#winGlow)"/>` +
      `<rect x="${x}" y="${y}" width="7" height="12" rx="3.5" fill="#ffc766" class="win"/>`,
  )
  .join('')

const SCENE = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1600 1000" preserveAspectRatio="xMidYMid slice">
<style>
.tw { animation: tw 7s ease-in-out infinite alternate; }
.t1 { animation-duration: 9s; }
.t2 { animation-duration: 6s; animation-delay: -3s; }
.t3 { animation-duration: 11s; animation-delay: -5s; }
@keyframes tw { from { opacity: 0.35; } to { opacity: 0.95; } }
.sp { animation: rise 26s linear infinite; }
.s1 { animation-duration: 32s; }
.s2 { animation-duration: 21s; }
@keyframes rise { 0% { transform: translateY(0); opacity: 0; } 15% { opacity: 0.8; } 85% { opacity: 0.5; } 100% { transform: translateY(-620px); opacity: 0; } }
.win { animation: win 6s ease-in-out infinite alternate; }
@keyframes win { from { opacity: 0.75; } to { opacity: 1; } }
.mist { animation: drift 40s ease-in-out infinite alternate; }
@keyframes drift { from { transform: translateX(-40px); } to { transform: translateX(60px); } }
.halo { animation: halo 9s ease-in-out infinite alternate; }
@keyframes halo { from { opacity: 0.55; } to { opacity: 0.8; } }
</style>
<defs>
<linearGradient id="sky" x1="0" y1="0" x2="0" y2="1">
<stop offset="0" stop-color="#07061a"/>
<stop offset="0.45" stop-color="#171038"/>
<stop offset="0.75" stop-color="#2f1b4d"/>
<stop offset="1" stop-color="#3d2352"/>
</linearGradient>
<radialGradient id="moonGlow" cx="0.5" cy="0.5" r="0.5">
<stop offset="0" stop-color="#ffeec2" stop-opacity="0.55"/>
<stop offset="0.4" stop-color="#c9a6ff" stop-opacity="0.14"/>
<stop offset="1" stop-color="#000000" stop-opacity="0"/>
</radialGradient>
<radialGradient id="moon" cx="0.42" cy="0.4" r="0.6">
<stop offset="0" stop-color="#fff8e2"/>
<stop offset="1" stop-color="#e8d29c"/>
</radialGradient>
<radialGradient id="winGlow" cx="0.5" cy="0.5" r="0.5">
<stop offset="0" stop-color="#ffb84d" stop-opacity="0.45"/>
<stop offset="1" stop-color="#ffb84d" stop-opacity="0"/>
</radialGradient>
<radialGradient id="vig" cx="0.5" cy="0.45" r="0.8">
<stop offset="0.6" stop-color="#000000" stop-opacity="0"/>
<stop offset="1" stop-color="#000000" stop-opacity="0.6"/>
</radialGradient>
</defs>
<rect width="1600" height="1000" fill="url(#sky)"/>
${stars()}
<circle class="halo" cx="430" cy="190" r="260" fill="url(#moonGlow)"/>
<circle cx="430" cy="190" r="68" fill="url(#moon)"/>
<circle cx="408" cy="172" r="11" fill="#dcc48c" opacity="0.5"/>
<circle cx="452" cy="214" r="7" fill="#dcc48c" opacity="0.45"/>
<circle cx="446" cy="160" r="5" fill="#dcc48c" opacity="0.4"/>
<path d="M0 640L120 560L220 610L360 520L470 600L600 540L760 620L900 555L1040 630L1180 565L1320 640L1460 575L1600 630V1000H0Z" fill="#251a42"/>
<path d="M0 690L160 630L300 665L460 610L640 680L820 640L1000 700L1180 650L1380 705L1600 660V1000H0Z" fill="#1b1433"/>
<g class="mist" opacity="0.5">
<ellipse cx="500" cy="700" rx="420" ry="34" fill="#9c86d6" opacity="0.12"/>
<ellipse cx="1150" cy="725" rx="480" ry="30" fill="#9c86d6" opacity="0.1"/>
</g>
<path d="M0 770C150 700 300 690 480 735S800 800 1000 785S1400 745 1600 775V1000H0Z" fill="#110c22"/>
<g fill="#0c0919">
<rect x="140" y="660" width="300" height="90"/>
<rect x="230" y="560" width="110" height="190"/>
<rect x="180" y="600" width="45" height="150"/>
<path d="M172 602L202 528L232 602Z"/>
<rect x="345" y="590" width="45" height="160"/>
<path d="M337 592L367 512L397 592Z"/>
<rect x="268" y="480" width="34" height="100"/>
<path d="M260 482L285 396L310 482Z"/>
<rect x="232" y="546" width="12" height="16"/>
<rect x="326" y="546" width="12" height="16"/>
<rect x="140" y="648" width="14" height="14"/>
<rect x="170" y="648" width="14" height="14"/>
<rect x="400" y="648" width="14" height="14"/>
<rect x="426" y="648" width="14" height="14"/>
</g>
<path d="M285 396V366" stroke="#0c0919" stroke-width="2"/>
<path d="M285 366L312 373L285 380Z" fill="#7a1f2a"/>
${WINDOWS}
${sparks()}
<rect width="1600" height="1000" fill="url(#vig)"/>
</svg>`

// ---- The scrolls ----

const INK = '#2b1608'
const PARCHMENT = '#f2e4c0'

// An illuminated manuscript page: rough edge, a double gold frame, gold corners with a ruby.
const MANUSCRIPT: ThemeMessageRule = {
  color: INK,
  backgroundColor: PARCHMENT,
  padding: 28,
  shadow: { x: 0, y: 8, blur: 24, color: '#000000b0' },
  fill: {
    vector: {
      viewBox: 112,
      slice: 30,
      paths: [
        { d: 'M2 4C30 1 80 5 110 3C111 40 109 75 110 109C80 111 30 108 3 110C1 75 4 40 2 4Z', color: '#9c7240' },
        { d: 'M5 7C30 5 80 8 107 6C108 40 106 75 107 106C80 108 30 105 6 107C4 75 7 40 5 7Z', color: PARCHMENT },
        { d: 'M13 13H99V99H13Z', strokeWidth: 1.6, color: '#b8892e' },
        { d: 'M17 17H95V95H17Z', strokeWidth: 0.7, color: '#c9a24a' },
        { d: 'M13 5L21 13L13 21L5 13Z M99 5L107 13L99 21L91 13Z M99 91L107 99L99 107L91 99Z M13 91L21 99L13 107L5 99Z', color: '#c69a36' },
        { d: 'M13 10.5A2.5 2.5 0 1 0 13 15.5A2.5 2.5 0 1 0 13 10.5Z M99 10.5A2.5 2.5 0 1 0 99 15.5A2.5 2.5 0 1 0 99 10.5Z M99 96.5A2.5 2.5 0 1 0 99 101.5A2.5 2.5 0 1 0 99 96.5Z M13 96.5A2.5 2.5 0 1 0 13 101.5A2.5 2.5 0 1 0 13 96.5Z', color: '#8e1d2a' },
      ],
    },
  },
}

// The person's words: a royal decree, a crimson frame and a wax seal.
const DECREE_BG = '#ecd9ad'
const DECREE: ThemeMessageRule = {
  color: INK,
  backgroundColor: DECREE_BG,
  padding: 24,
  paddingTop: 28,
  shadow: { x: 0, y: 6, blur: 18, color: '#000000a0' },
  fill: {
    vector: {
      viewBox: 112,
      slice: 30,
      paths: [
        { d: 'M3 5C30 2 80 6 109 4C110 40 108 75 109 108C80 110 30 107 4 109C2 75 5 40 3 5Z', color: '#8a5f34' },
        { d: 'M6 8C30 6 80 9 106 7C107 40 105 75 106 105C80 107 30 104 7 106C5 75 8 40 6 8Z', color: DECREE_BG },
        { d: 'M14 14H98V98H14Z', strokeWidth: 1.4, color: '#8e1d2a' },
        { d: 'M96 2C102 1 107 5 108 10C111 13 110 19 107 22C107 28 101 31 96 30C91 33 84 31 83 26C79 23 79 16 82 13C83 7 90 3 96 2Z', color: '#8e1d1a' },
        { d: 'M95 9C100 9 104 12 104 16S100 23 95 23S86 20 86 16S90 9 95 9Z', color: '#b0302a' },
        { d: 'M95 12V20M91 16H99', strokeWidth: 1.2, color: '#6e1210' },
      ],
    },
  },
}

const LOOK: ThemeSetArgs = {
  colors: theme,
  backdrop: { scene: 'kingdom', glass: { blur: 2, tint: '#120e22', opacity: 0.15 } },
  style: {
    Text: { fontFamily: ['serif'], fontSize: 19, lineHeight: 31, letterSpacing: 0.3 },
    Heading: { fontFamily: ['serif'], fontWeight: 'bold', color: '#7a1f1f' },
    AssistantMessage: [MANUSCRIPT, { ...MANUSCRIPT, rotate: 0.3 }, { ...MANUSCRIPT, rotate: -0.3 }],
    UserMessage: [DECREE, { ...DECREE, rotate: -0.4 }],
    ToolUse: {
      color: '#f0dfb4',
      fontFamily: ['serif'],
      backgroundColor: '#241a3a',
      radius: 4,
      paddingX: 12,
      borderColor: '#b8892e',
      borderWidth: 1,
    },
  },
}

const SOUND: ThemeSetArgs['sound'] = {
  ambience: {
    layers: [
      { wave: 'sine', drone: true, notes: ['D3', 'A3'], gain: 0.05, tremolo: { hz: 0.1, depth: 0.4 } },
      { wave: 'bell', scatter: 0.08, notes: ['D5', 'F#5', 'A5', 'E6'], gain: 0.06, release: 2.5 },
    ],
    reverb: 0.5,
  },
  cues: {
    send: { layers: [{ wave: 'bell', notes: ['A5', 'D6'], step: 0.09, gain: 0.18, release: 1.2 }] },
    done: { layers: [{ wave: 'bell', notes: ['D5', 'F#5', 'A5'], step: 0.12, gain: 0.2, release: 1.6 }] },
  },
}

export const register: Register = on => {
  on('session.start', async ($, e, next) => {
    const unpainted = problems.find(line => line.startsWith("Desktop won't paint"))
    if (unpainted !== undefined) {
      $.ui.log(unpainted)
    }
    try {
      await $.theme.set({ ...LOOK, sound: SOUND })
    } catch (error) {
      $.ui.log(String(error))
      try {
        await $.theme.set(LOOK)
      } catch (error2) {
        $.ui.log(String(error2))
        await $.theme.set({ colors: theme, backdrop: LOOK.backdrop })
      }
    }
    return next(e)
  })

  on('ui.render', { component: 'Backdrop' }, ($, e, next) => {
    if (e.surface !== 'desktop' && e.surface !== 'mobile') {
      return next(e)
    }
    const { Svg } = $.ui.resolve(e)
    return <Svg source={SCENE} alt="A starlit night over a castle on a hill, golden sparks rising" />
  })
}
