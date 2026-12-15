// Digital twin – part health per crane.
// ALL VALUES ARE DUMMY for the pilot. Sizes (span, lift height) are TO BE CONFIRMED
// from each crane's GA drawing; limits come later from the PR6 inspection sheets.
import { getCrane } from './cranes.js'

// Main parts shown in the 3D model. Order = order in the parts list.
export const PARTS = ['girder', 'wheels', 'trolley', 'hoist', 'brake', 'rope', 'device', 'cabin']

// Lifting device drawn under the hook block, from the crane's lifting method.
export function deviceType(crane) {
  const m = crane.method.toLowerCase()
  if (m.includes('bucket')) return 'bucket'
  if (m.includes('magnetic')) return 'magnet'
  if (m.includes('lifting beam')) return 'beam'
  return 'hook'
}

// Rough geometry until real sizes are read from the drawings (to be confirmed).
export function geometry(crane) {
  const cap = crane.capacity.main
  return {
    span: Math.round(16 + cap * 0.4), // m
    liftHeight: 10, // m
    semiGantry: crane.method.toLowerCase().includes('semi gantry'),
    hasAux: !!crane.capacity.aux,
    device: deviceType(crane),
  }
}

// Small deterministic hash so each crane always shows the same dummy values.
function seed(str) {
  let h = 2166136261
  for (const ch of str) h = Math.imul(h ^ ch.charCodeAt(0), 16777619)
  return () => ((h = Math.imul(h ^ (h >>> 15), 2246822507) >>> 0) % 1000) / 1000
}

// Returns { part: { health: 'ok'|'warn'|'bad', reading: {ar,en} } }
export function partHealth(id) {
  const crane = getCrane(id)
  const r = seed(id)
  const pick = () => { const x = r(); return x < 0.7 ? 'ok' : x < 0.92 ? 'warn' : 'bad' }
  const h = Object.fromEntries(PARTS.map((p) => [p, pick()]))
  // Make the dummy health agree with the crane's status.
  if (crane.status === 'down') h.hoist = 'bad'
  if (crane.status === 'under_repair') h.wheels = 'bad'
  if (crane.status === 'in_service') for (const p of PARTS) if (h[p] === 'bad') h[p] = 'warn'

  const ropeStd = 26, ropeAct = (ropeStd - (h.rope === 'ok' ? 0.4 : h.rope === 'warn' ? 1.6 : 2.8)).toFixed(1)
  const flangeStd = 26, flangeMin = 13, flange = h.wheels === 'ok' ? 22 : h.wheels === 'warn' ? 15 : 13
  const days = (x) => (x === 'ok' ? 3 : x === 'warn' ? 12 : 35)
  const read = {
    girder: { ar: `آخر فحص إنشائي: منذ ${days(h.girder) * 4} يوم`, en: `Last structure check: ${days(h.girder) * 4} days ago` },
    wheels: { ar: `أقل سُمك فلانشة: ${flange} مم (قياسي ${flangeStd} / أدنى ${flangeMin})`, en: `Thinnest wheel flange: ${flange} mm (std ${flangeStd} / min ${flangeMin})` },
    trolley: { ar: `آخر فحص للعربة: منذ ${days(h.trolley)} يوم`, en: `Last trolley check: ${days(h.trolley)} days ago` },
    hoist: { ar: crane.status === 'down' ? 'عطل مفتوح في الرافعة الرئيسية' : `ساعات التشغيل هذا الشهر: ${Math.round(300 + r() * 250)} س`, en: crane.status === 'down' ? 'Open breakdown on main hoist' : `Running hours this month: ${Math.round(300 + r() * 250)} h` },
    brake: { ar: `آخر تزييت للفرامل: منذ ${days(h.brake) * 2} يوم`, en: `Last brake oiling: ${days(h.brake) * 2} days ago` },
    rope: { ar: `قطر الحبل: ${ropeAct} مم (قياسي ${ropeStd} مم)`, en: `Rope diameter: ${ropeAct} mm (std ${ropeStd} mm)` },
    device: { ar: `آخر فحص لأداة الرفع: منذ ${days(h.device)} يوم`, en: `Last lifting device check: ${days(h.device)} days ago` },
    cabin: { ar: `آخر فحص يومي (13 بند): منذ ${days(h.cabin) === 3 ? 0 : days(h.cabin)} يوم`, en: `Last daily checklist (13 items): ${days(h.cabin) === 3 ? 0 : days(h.cabin)} days ago` },
  }
  return Object.fromEntries(PARTS.map((p) => [p, { health: h[p], reading: read[p] }]))
}

export function overallHealth(parts) {
  const v = Object.values(parts).map((x) => x.health)
  return v.includes('bad') ? 'bad' : v.includes('warn') ? 'warn' : 'ok'
}
