import type { Register, ThemeMessageRule, ThemeSetArgs } from 'claude-code'

import { makeColors } from './make-colors.js'

// The app around the conversation: dark walnut, lamp-lit.
const { theme, problems } = makeColors({
  label: 'Parchment desk',
  only: 'dark',
  roles: { accent: '#c8963e', danger: '#c0533f', success: '#7f9a4e', warning: '#d09a3a', pro: '#a47ab8' },
  dark: {
    gray: {
      anchors: {
        'surface-0': '#1e140c',
        'surface-1': '#271a10',
        'surface-2': '#2f2014',
        'surface-3': '#352517',
        'text-primary': '#f3e6cc',
        'text-secondary': '#d6c4a2',
        'text-muted': '#b09d7c',
      },
    },
  },
})

// ---- The desk: planks, grain, knots, a candle's glow, an inkwell and quill ----

function grain(): string {
  // Deterministic pseudo-random, so the desk is the same every time.
  let seed = 7
  const rnd = (): number => {
    seed = (seed * 16807) % 2147483647
    return seed / 2147483647
  }
  const planks = [0, 210, 400, 620, 830]
  const heights = [210, 190, 220, 210, 190]
  const tones = ['#3a2314', '#33200f', '#3d2616', '#311e10', '#392314']
  let out = ''
  for (let p = 0; p < planks.length; p++) {
    const y0 = planks[p] ?? 0
    const h = heights[p] ?? 200
    out += `<rect x="0" y="${y0}" width="1600" height="${h}" fill="${tones[p] ?? '#3a2314'}"/>`
    let lines = ''
    for (let i = 0; i < 14; i++) {
      const y = y0 + 8 + rnd() * (h - 16)
      const a = (rnd() - 0.5) * 14
      const b = (rnd() - 0.5) * 14
      lines += `M0 ${y.toFixed(0)}C400 ${(y + a).toFixed(0)} 800 ${(y - b).toFixed(0)} 1200 ${(y + b).toFixed(0)}S1600 ${(y - a).toFixed(0)} 1600 ${y.toFixed(0)}`
    }
    out += `<path d="${lines}" fill="none" stroke="#1a0e06" stroke-opacity="0.35" stroke-width="1.6"/>`
    out += `<path d="${lines}" fill="none" stroke="#6b4426" stroke-opacity="0.18" stroke-width="0.8" transform="translate(0 3)"/>`
    out += `<rect x="0" y="${y0 + h - 4}" width="1600" height="4" fill="#120904" opacity="0.8"/>`
    out += `<rect x="0" y="${y0}" width="1600" height="2" fill="#5a3a20" opacity="0.35"/>`
  }
  return out
}

const KNOTS = [
  [260, 300],
  [1340, 520],
  [720, 900],
  [1480, 110],
]
  .map(
    ([x, y]) =>
      `<g transform="translate(${x} ${y})" fill="none" stroke="#1a0d05">` +
      `<ellipse rx="22" ry="9" fill="#24140a" stroke-opacity="0.6"/>` +
      `<ellipse rx="40" ry="15" stroke-opacity="0.35"/>` +
      `<ellipse rx="62" ry="21" stroke-opacity="0.2"/></g>`,
  )
  .join('')

const SCENE = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1600 1000" preserveAspectRatio="xMidYMid slice">
<style>
.flame { animation: glow 5s ease-in-out infinite alternate; }
.tip { animation: sway 3.4s ease-in-out infinite alternate; transform-origin: 1468px 168px; }
@keyframes glow { from { opacity: 0.62; } to { opacity: 0.78; } }
@keyframes sway { from { transform: rotate(-2deg); } to { transform: rotate(2deg); } }
</style>
<defs>
<radialGradient id="lamp" cx="0.92" cy="0.12" r="0.9">
<stop offset="0" stop-color="#ffb45a" stop-opacity="0.45"/>
<stop offset="0.35" stop-color="#d97a2a" stop-opacity="0.16"/>
<stop offset="1" stop-color="#000000" stop-opacity="0"/>
</radialGradient>
<radialGradient id="vig" cx="0.5" cy="0.5" r="0.75">
<stop offset="0.55" stop-color="#000000" stop-opacity="0"/>
<stop offset="1" stop-color="#000000" stop-opacity="0.7"/>
</radialGradient>
<radialGradient id="ink" cx="0.4" cy="0.35" r="0.7">
<stop offset="0" stop-color="#3b4a5c"/>
<stop offset="1" stop-color="#0b0f16"/>
</radialGradient>
</defs>
${grain()}
${KNOTS}
<rect class="flame" width="1600" height="1000" fill="url(#lamp)"/>
<rect width="1600" height="1000" fill="url(#vig)"/>
<svg x="0" y="0" width="1600" height="1000" viewBox="0 0 300 300" preserveAspectRatio="xMaxYMin meet">
<ellipse cx="250" cy="58" rx="32" ry="8" fill="#000000" opacity="0.45"/>
<rect x="236" y="22" width="26" height="36" rx="3" fill="#e9dcc0"/>
<rect x="236" y="22" width="8" height="36" rx="3" fill="#ffffff" opacity="0.25"/>
<path d="M232 56h34l-4 5h-26z" fill="#8a6a3a"/>
<path d="M248 22c-1 -3 2 -6 1 -9" stroke="#2a1a0c" stroke-width="1.4" fill="none"/>
<g class="tip"><path d="M249 13c-5 -6 -3 -14 1 -19c3 6 6 12 -1 19z" fill="#ffd27a"/><path d="M249 11c-2 -3 -1 -7 1 -9c1 3 2 6 -1 9z" fill="#fff4d0"/></g>
</svg>
<svg x="0" y="0" width="1600" height="1000" viewBox="0 0 300 300" preserveAspectRatio="xMinYMax meet">
<ellipse cx="52" cy="284" rx="40" ry="10" fill="#000000" opacity="0.5"/>
<path d="M22 282c-4 -18 2 -34 14 -40h32c12 6 18 22 14 40z" fill="url(#ink)"/>
<rect x="38" y="232" width="28" height="12" rx="3" fill="#1a2028"/>
<path d="M30 262c10 -10 30 -12 44 -4" stroke="#8fa3b8" stroke-opacity="0.35" stroke-width="2" fill="none"/>
<path d="M56 236L118 120" stroke="#2a1d10" stroke-width="2"/>
<path d="M118 120c20 -40 60 -70 98 -86c-14 30 -50 74 -92 92z" fill="#e8dfcf"/>
<path d="M118 120c30 -34 64 -62 98 -86" stroke="#9c8f7a" stroke-width="1.2" fill="none"/>
<path d="M130 112l-6 -14M144 100l-4 -16M160 86l-2 -16M176 72l0 -14" stroke="#c9bda8" stroke-width="1" fill="none"/>
</svg>
</svg>`

// ---- The paper ----

const INK = '#2a1a0c'

// Aged parchment: uneven edges, darker rim, a faint stain in one corner.
const PARCHMENT: ThemeMessageRule = {
  color: INK,
  backgroundColor: '#ecdcb6',
  padding: 22,
  shadow: { x: 0, y: 6, blur: 18, color: '#000000aa' },
  fill: {
    vector: {
      viewBox: 96,
      slice: 24,
      paths: [
        {
          d: 'M3 5C20 2 40 6 60 3S88 5 93 2C95 20 92 40 94 60S92 86 95 93C76 95 56 91 36 94S10 92 2 95C4 76 1 56 3 36S2 12 3 5Z',
          color: '#c9a86a',
        },
        {
          d: 'M6 8C22 5 42 9 60 6S86 8 90 6C92 22 89 42 91 60S89 84 91 90C74 92 56 88 36 91S12 89 6 91C8 74 5 56 7 36S6 14 6 8Z',
          color: '#ecdcb6',
        },
        { d: 'M80 74c6 -2 10 4 8 9c-3 5 -10 4 -11 -1c-1 -4 0 -7 3 -8z', color: '#d9c08e' },
        { d: 'M14 12c3 -1 5 2 3 4c-2 1 -4 0 -3 -4z', color: '#d5b989' },
      ],
    },
  },
}

// The person's note: lighter, newer paper, sealed with red wax.
const NOTE: ThemeMessageRule = {
  color: INK,
  backgroundColor: '#f6ecd4',
  padding: 20,
  paddingTop: 24,
  shadow: { x: 0, y: 5, blur: 14, color: '#00000099' },
  fill: {
    vector: {
      viewBox: 96,
      slice: [26, 26, 22, 22],
      paths: [
        { d: 'M2 4L94 2L95 94L3 95Z', color: '#d8c49a' },
        { d: 'M5 7L91 5L92 91L6 92Z', color: '#f6ecd4' },
        // wax seal, top corner
        {
          d: 'M86 2c5 -1 9 3 10 7c3 2 2 8 -1 10c0 5 -5 8 -9 7c-4 3 -10 1 -11 -3c-4 -2 -4 -8 -1 -10c0 -5 6 -9 12 -11z',
          color: '#8e1d1a',
        },
        { d: 'M85 8c4 0 7 3 7 6s-3 6 -7 6s-7 -3 -7 -6s3 -6 7 -6z', color: '#b0302a' },
        { d: 'M85 11v6M82 14h6', strokeWidth: 1.2, color: '#6e1210' },
      ],
    },
  },
}

const LOOK: ThemeSetArgs = {
  colors: theme,
  backdrop: { scene: 'desk', glass: { blur: 6, tint: '#1e140c', opacity: 0.25 } },
  style: {
    Text: { fontFamily: ['serif'], fontSize: 17, lineHeight: 28 },
    Heading: { fontFamily: ['serif'], fontWeight: 'bold', color: '#5a1e0e' },
    AssistantMessage: [
      { ...PARCHMENT, rotate: -0.6 },
      { ...PARCHMENT, rotate: 0.5 },
      { ...PARCHMENT, rotate: -0.3 },
    ],
    UserMessage: [
      { ...NOTE, rotate: 0.8 },
      { ...NOTE, rotate: -0.7 },
    ],
    ToolUse: { color: '#3a2a18', fontFamily: ['serif'], backgroundColor: '#e2cfa4', radius: 3, paddingX: 10, borderColor: '#a9864f', borderWidth: 1 },
  },
}

const SOUND: ThemeSetArgs['sound'] = {
  ambience: {
    layers: [
      { wave: 'brown', drone: true, gain: 0.06, filter: { type: 'lowpass', hz: 400 } },
      { wave: 'crackle', scatter: 0.4, gain: 0.08, release: 0.15, filter: { type: 'bandpass', hz: 2200 } },
    ],
  },
  cues: {
    // a quill's scratch
    send: { layers: [{ wave: 'white', gain: 0.18, attack: 0.02, release: 0.25, filter: { type: 'bandpass', hz: 3500, to: 5500 } }] },
    // a soft knock on wood
    done: { layers: [{ wave: 'triangle', notes: ['G3', 'D4'], step: 0.12, gain: 0.25, release: 0.5 }] },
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
    return <Svg source={SCENE} alt="An old wooden desk by candlelight, with an inkwell and a quill" />
  })
}
