import type { Register, ThemeColor, ThemeMessageRule, ThemeSetArgs } from 'claude-code'

import { makeColors } from './make-colors.js'

// The app around the conversation: a black console, red systems, green readouts.
const { theme, problems } = makeColors({
  label: 'Red HUD',
  only: 'dark',
  roles: { accent: '#ff3b3b', danger: '#ff5a5a', success: '#33ff66', warning: '#ffb02e', pro: '#ff6fae' },
  dark: {
    gray: {
      anchors: {
        'surface-0': '#050505',
        'surface-1': '#0c0909',
        'surface-2': '#120c0c',
        'surface-3': '#160f0f',
        'text-primary': '#5cff85',
        'text-secondary': '#3fd96a',
        'text-muted': '#2fb257',
      },
    },
  },
})

// ---- The scene: a red heads-up display on black ----

function rand(seed: number): () => number {
  let s = seed
  return () => {
    s = (s * 16807) % 2147483647
    return s / 2147483647
  }
}

// Tick marks around a ring.
function ticks(cx: number, cy: number, r: number, n: number, len: number): string {
  let d = ''
  for (let i = 0; i < n; i++) {
    const a = (i / n) * Math.PI * 2
    const c = Math.cos(a)
    const s = Math.sin(a)
    const l = i % 5 === 0 ? len * 1.8 : len
    d += `M${(cx + c * r).toFixed(1)} ${(cy + s * r).toFixed(1)}L${(cx + c * (r + l)).toFixed(1)} ${(cy + s * (r + l)).toFixed(1)}`
  }
  return d
}

// Equalizer bars, bottom right.
function bars(): string {
  const r = rand(5)
  let out = ''
  for (let i = 0; i < 18; i++) {
    const h = (20 + r() * 60).toFixed(0)
    const dur = (2.5 + r() * 3).toFixed(1)
    out += `<rect x="${1300 + i * 14}" y="${900 - Number(h)}" width="8" height="${h}" fill="#ff2a2a" opacity="0.45" class="bar" style="animation-duration:${dur}s;transform-origin:${1304 + i * 14}px 900px"/>`
  }
  return out
}

// Radar blips.
function blips(): string {
  const r = rand(17)
  let out = ''
  for (let i = 0; i < 7; i++) {
    const a = r() * Math.PI * 2
    const d = 40 + r() * 190
    out += `<circle cx="${(330 + Math.cos(a) * d).toFixed(0)}" cy="${(470 + Math.sin(a) * d).toFixed(0)}" r="3" fill="#ff4a4a" opacity="0.7"/>`
  }
  return out
}

const CX = 330
const CY = 470

const SCENE = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1600 1000" preserveAspectRatio="xMidYMid slice">
<style>
.spin { animation: spin 40s linear infinite; transform-origin: ${CX}px ${CY}px; }
.spinr { animation: spin 60s linear infinite reverse; transform-origin: ${CX}px ${CY}px; }
.sweep { animation: spin 8s linear infinite; transform-origin: ${CX}px ${CY}px; }
@keyframes spin { from { transform: rotate(0deg); } to { transform: rotate(360deg); } }
.bar { animation-name: eq; animation-timing-function: ease-in-out; animation-iteration-count: infinite; animation-direction: alternate; }
@keyframes eq { from { transform: scaleY(0.35); } to { transform: scaleY(1); } }
.scan { animation: scan 12s linear infinite; }
@keyframes scan { from { transform: translateY(-120px); } to { transform: translateY(1100px); } }
.core { animation: core 5s ease-in-out infinite alternate; }
@keyframes core { from { opacity: 0.55; } to { opacity: 0.85; } }
</style>
<defs>
<pattern id="grid" width="40" height="40" patternUnits="userSpaceOnUse">
<path d="M40 0H0V40" fill="none" stroke="#ff2020" stroke-opacity="0.07" stroke-width="1"/>
</pattern>
<radialGradient id="glow" cx="0.5" cy="0.5" r="0.5">
<stop offset="0" stop-color="#ff2a2a" stop-opacity="0.35"/>
<stop offset="0.5" stop-color="#ff2a2a" stop-opacity="0.08"/>
<stop offset="1" stop-color="#ff2a2a" stop-opacity="0"/>
</radialGradient>
<linearGradient id="sweepG" x1="0" y1="0" x2="1" y2="0">
<stop offset="0" stop-color="#ff2a2a" stop-opacity="0"/>
<stop offset="1" stop-color="#ff2a2a" stop-opacity="0.35"/>
</linearGradient>
<linearGradient id="scanG" x1="0" y1="0" x2="0" y2="1">
<stop offset="0" stop-color="#ff2a2a" stop-opacity="0"/>
<stop offset="0.5" stop-color="#ff2a2a" stop-opacity="0.06"/>
<stop offset="1" stop-color="#ff2a2a" stop-opacity="0"/>
</linearGradient>
<radialGradient id="vig" cx="0.5" cy="0.5" r="0.75">
<stop offset="0.55" stop-color="#000000" stop-opacity="0"/>
<stop offset="1" stop-color="#000000" stop-opacity="0.85"/>
</radialGradient>
</defs>
<rect width="1600" height="1000" fill="#050303"/>
<rect width="1600" height="1000" fill="url(#grid)"/>
<circle class="core" cx="${CX}" cy="${CY}" r="330" fill="url(#glow)"/>
<g fill="none" stroke="#ff2a2a">
<circle cx="${CX}" cy="${CY}" r="250" stroke-opacity="0.35" stroke-width="1"/>
<circle cx="${CX}" cy="${CY}" r="170" stroke-opacity="0.25" stroke-width="1"/>
<circle cx="${CX}" cy="${CY}" r="90" stroke-opacity="0.3" stroke-width="1"/>
<path d="M${CX - 260} ${CY}H${CX + 260}M${CX} ${CY - 260}V${CY + 260}" stroke-opacity="0.15"/>
</g>
<g class="spin" fill="none" stroke="#ff2a2a">
<path d="${ticks(CX, CY, 262, 72, 8)}" stroke-opacity="0.5" stroke-width="1.5"/>
<circle cx="${CX}" cy="${CY}" r="215" stroke-opacity="0.55" stroke-width="6" stroke-dasharray="120 40 20 40"/>
</g>
<g class="spinr" fill="none" stroke="#ff2a2a">
<circle cx="${CX}" cy="${CY}" r="130" stroke-opacity="0.5" stroke-width="3" stroke-dasharray="6 10"/>
<circle cx="${CX}" cy="${CY}" r="300" stroke-opacity="0.25" stroke-width="2" stroke-dasharray="200 60"/>
</g>
<g class="sweep"><path d="M${CX} ${CY}L${CX + 250} ${CY}A250 250 0 0 0 ${CX + 216} ${CY - 125}Z" fill="url(#sweepG)"/></g>
${blips()}
<circle cx="${CX}" cy="${CY}" r="34" fill="#1a0404" stroke="#ff2a2a" stroke-width="2"/>
<circle class="core" cx="${CX}" cy="${CY}" r="16" fill="#ff3b3b"/>
<g fill="none" stroke="#ff2a2a" stroke-opacity="0.6" stroke-width="2">
<path d="M30 70V30H90M1510 30H1570V70M30 930V970H90M1510 970H1570V930"/>
</g>
<g fill="#ff2a2a" opacity="0.35">
<rect x="1300" y="60" width="240" height="3"/>
<rect x="1300" y="76" width="160" height="3"/>
<rect x="1300" y="92" width="200" height="3"/>
<rect x="1300" y="108" width="110" height="3"/>
</g>
<path d="M1300 160h40l12 -20l16 40l14 -30l10 10h120" fill="none" stroke="#ff2a2a" stroke-opacity="0.5" stroke-width="2"/>
${bars()}
<rect class="scan" x="0" y="0" width="1600" height="120" fill="url(#scanG)"/>
<rect width="1600" height="1000" fill="url(#vig)"/>
</svg>`

// ---- The panels ----

const GREEN = '#4dff7a'
const PANEL: ThemeColor = '#090606'

// A HUD panel: thin red frame, heavy red corner brackets.
function hud(bg: ThemeColor, frame: ThemeColor, bracket: ThemeColor): ThemeMessageRule['fill'] {
  return {
    vector: {
      viewBox: 96,
      slice: 22,
      paths: [
        { d: 'M0 0H96V96H0Z', color: bg },
        { d: 'M3 3H93V93H3Z', strokeWidth: 1, color: frame },
        { d: 'M1 1H20V5H5V20H1Z M95 1H76V5H91V20H95Z M95 95H76V91H91V76H95Z M1 95H20V91H5V76H1Z', color: bracket },
      ],
    },
  }
}

const ASSISTANT: ThemeMessageRule = {
  color: GREEN,
  backgroundColor: PANEL,
  padding: 24,
  shadow: { x: 0, y: 0, blur: 22, color: '#ff1e1e55' },
  fill: hud(PANEL, '#7a1414', '#ff2a2a'),
}

const USER_BG: ThemeColor = '#160707'
const USER: ThemeMessageRule = {
  color: '#8dffaa',
  backgroundColor: USER_BG,
  padding: 20,
  shadow: { x: 0, y: 0, blur: 16, color: '#ff1e1e44' },
  fill: hud(USER_BG, '#a01c1c', '#ff4a4a'),
}

const LOOK: ThemeSetArgs = {
  colors: theme,
  backdrop: { scene: 'hud', glass: { blur: 0, tint: '#050303', opacity: 0.1 } },
  style: {
    Text: { fontFamily: ['mono'], fontSize: 16, lineHeight: 26, letterSpacing: 0.4 },
    Heading: { fontFamily: ['mono'], fontWeight: 'bold', color: '#9dffb5', letterSpacing: 1 },
    AssistantMessage: ASSISTANT,
    UserMessage: USER,
    ToolUse: {
      color: GREEN,
      fontFamily: ['mono'],
      backgroundColor: '#0c0606',
      radius: 0,
      paddingX: 10,
      borderColor: '#ff2a2a',
      borderWidth: 1,
    },
  },
}

const SOUND: ThemeSetArgs['sound'] = {
  ambience: {
    layers: [{ wave: 'sine', drone: true, notes: ['A1', 'E2'], gain: 0.05, filter: { type: 'lowpass', hz: 300 } }],
  },
  cues: {
    send: { layers: [{ wave: 'square', notes: ['E6', 'A6'], step: 0.05, gain: 0.08, release: 0.08, filter: { type: 'lowpass', hz: 3000 } }] },
    done: { layers: [{ wave: 'sine', notes: ['A5', 'E6'], step: 0.08, gain: 0.15, release: 0.3 }] },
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
    return <Svg source={SCENE} alt="A red heads-up display on black, rings turning slowly around a glowing core" />
  })
}
