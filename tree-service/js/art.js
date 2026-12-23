// Trees are drawn from their height in feet. One foot is FT pixels, the same scale as the house and the climber.
const FT = 6.1
const BLOBS = [[0, -64, 25], [-22, -55, 17], [22, -57, 18], [-12, -80, 17], [13, -82, 16], [0, -92, 8], [-30, -66, 10], [31, -69, 10]]

function treeArt(kind, ft) {
  const h = ft * FT / 100, w = h * (1.28 - ft / 260)
  if (kind === 'conifer') {
    const tier = [[-96, -66, 15], [-80, -46, 21], [-62, -27, 27], [-44, -10, 32]].reverse()
    return `<g transform="scale(${w} ${h})"><path d="M-3.4 0l1-60h4.8l1 60z" fill="#6b4529"/><path d="M.6 0V-60h1.8l1 60z" fill="#4d301b"/>
      ${tier.map(([top, bot, r]) => `<path d="M0 ${top}Q${r * 0.45} ${bot - 9} ${r} ${bot}Q0 ${bot + 7} ${-r} ${bot}Q${-r * 0.45} ${bot - 9} 0 ${top}z" fill="#1f6b45"/>
      <path d="M0 ${top}Q${r * 0.45} ${bot - 9} ${r} ${bot}Q${r * 0.5} ${bot + 4} ${r * 0.1} ${bot + 3.4}Q${r * 0.2} ${bot - 12} 0 ${top}z" fill="#12492e"/>
      <path d="M0 ${top + 3}Q${-r * 0.4} ${bot - 9} ${-r * 0.86} ${bot - 1}Q${-r * 0.5} ${bot - 3} 0 ${top + 3}z" fill="#46976a"/>`).join('')}</g>`
  }
  const dots = (dx, dy, k, c) => BLOBS.map(([x, y, r]) => `<circle cx="${x + dx * r}" cy="${y + dy * r}" r="${r * k}" fill="${c}"/>`).join('')
  return `<g transform="scale(${w} ${h})"><path d="M-5 0Q-3-6-3-30L-16-54l3-2L-1-42l1-20 3 0 0 24 12-16 3 2L4-30Q4-6 6 0z" fill="#7a5131"/><path d="M6 0Q4-6 4-30L18-52l-3-2L3-38v-6L2-28Q2-6 1 0z" fill="#573720"/>
    ${dots(0, 0, 1, '#1b5e3a')}${dots(-0.13, -0.13, 0.84, '#2c8351')}${dots(-0.3, -0.32, 0.48, '#5fae6d')}</g>`
}

function climberArt(y) {
  return `<g transform="translate(-14 ${y})"><path d="M14 ${-y}L10-44" stroke="#fff" stroke-width="2"/><path d="M10-44Q-8 ${-y * 0.5} -30 ${-y}" stroke="#fff" stroke-width="2" fill="none"/>
    <path d="M6-10l-9 13 3 11M12-10l5 14-2 10" stroke="#26343c" stroke-width="7" fill="none" stroke-linecap="round" stroke-linejoin="round"/>
    <path d="M1-32q8-5 15 0l-1 24H3z" fill="#ff6a13"/><path d="M2-21h13v4H2z" fill="#fff36b"/><path d="M4-29l-12-9M14-29l9-8" stroke="#ff6a13" stroke-width="6" stroke-linecap="round"/>
    <circle cx="8.500" cy="-39" r="5.500" fill="#e5b08c"/><path d="M1.500-41a7 7 0 0 1 14 0z" fill="#fff"/><path d="M0-41.500h17v2H0z" fill="#d8dde0"/></g>`
}

const houseArt = `<g><path d="M-96 0v-84h192V0z" fill="#fff"/><path d="M34 0v-84h62V0z" fill="#d6e2e8"/><path d="M-112-80L-10-150H60l54 70z" fill="#c4472f"/><path d="M60-150l54 70H34L20-150z" fill="#94301d"/><path d="M58-146h20v-28H58z" fill="#e9eef1"/><path d="M70-146h8v-28h-8z" fill="#b9c8d0"/>
  <path d="M-22 0v-54H8V0z" fill="#0f3d2a"/><circle cx="2" cy="-26" r="2.200" fill="#ffd34d"/><path d="M-76-56h38v32h-38zM48-56h32v32H48z" fill="#8cc4e0"/><path d="M-76-56h22l-16 32h-6zM48-56h16l-12 32h-4z" fill="#c9e6f4"/><path d="M-78-24h42v4h-42zM46-24h36v4H46zM-59-56h3v32h-3zM62-56h3v32h-3z" fill="#fff"/><path d="M-30 0h46v5h-46z" fill="#b9c8d0"/></g>`

const truckArt = `<g><path d="M0-14h178v10H0z" fill="#26343c"/><path d="M0-70h112v58H0z" fill="#ff6a13"/><path d="M0-70h112v8H0z" fill="#ffa066"/><path d="M0-24h112v12H0z" fill="#d44f04"/><path d="M118-58h32q8 0 12 10l10 16q8 2 8 10v10h-62z" fill="#fff"/><path d="M118-24h62v12h-62z" fill="#d6e2e8"/><path d="M128-52h20q5 0 8 7l6 12h-34z" fill="#8cc4e0"/>
  <text x="56" y="-42" text-anchor="middle" font-family="Rokkitt,serif" font-weight="800" font-size="21" fill="#fff">Tall Order</text><text x="56" y="-29" text-anchor="middle" font-family="Public Sans,sans-serif" font-weight="600" font-size="9.500" fill="#fff">(555) 0168</text>
  <path d="M6-70q10-14 24-8 8-14 24-6 16-10 28 2 14-6 24 12z" fill="#2c8351"/><g fill="#1a2429"><circle cx="30" cy="-8" r="15"/><circle cx="146" cy="-8" r="15"/></g><g fill="#c9d3d8"><circle cx="30" cy="-8" r="6.500"/><circle cx="146" cy="-8" r="6.500"/></g></g>`

const hills = (y, c1, c2) => `<path d="M-900 ${y + 40}Q-600 ${y - 60}-300 ${y}T200 ${y - 20}T720 ${y - 10}T1200 ${y - 50}T1700 ${y}T2400 ${y - 30}V${y + 300}H-900z" fill="${c1}"/><path d="M-900 ${y + 60}Q-500 ${y + 10}-100 ${y + 50}T600 ${y + 30}T1300 ${y + 40}T2000 ${y + 20}T2500 ${y + 50}V${y + 300}H-900z" fill="${c2}"/>`
const stumpArt = `<g><ellipse cx="0" cy="2" rx="92" ry="12" fill="#0f3d2a" opacity=".25"/><path d="M-52-46q0 34-28 48 20-2 32-6 10 10 24 2 14 10 28 0 16 8 32 4 18 4 36 2-26-14-24-50z" fill="#7a5131"/><path d="M20-46q4 34 12 46 18 4 40 2-26-14-24-50z" fill="#573720"/><ellipse cx="-2" cy="-46" rx="50" ry="15" fill="#e2b985"/><g fill="none" stroke="#b98a55" stroke-width="2"><ellipse cx="-2" cy="-46" rx="38" ry="11"/><ellipse cx="-2" cy="-46" rx="25" ry="7"/><ellipse cx="-2" cy="-46" rx="12" ry="3.500"/></g></g>`
