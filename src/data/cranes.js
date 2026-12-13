// Pilot crane register: 16 Rebars cranes (Billet Yard, Bar Mill 1, Bar Mill 2).
// Source: "Cranes DB fields - Phase 0.xlsx", sheet "Crane register".
// Codes, area groups and standby flags are proposals – TO BE CONFIRMED.
// Status values are DUMMY data for the pilot.
export const PLANTS = {
  'Billet Yard': { ar: 'ساحة البليت', en: 'Billet Yard' },
  'Bar Mill 1': { ar: 'مصنع الأسياخ 1', en: 'Bar Mill 1' },
  'Bar Mill 2': { ar: 'مصنع الأسياخ 2', en: 'Bar Mill 2' },
}

const c = (id, en, ar, plant, main, aux, load, method, ag, team, standby, status = 'in_service') => ({
  id, name: { en, ar }, plant, capacity: { main, aux }, load, method,
  areaGroup: ag, maintenanceTeam: team, hasStandby: standby, status,
})

export const CRANES = [
  c('BLT1', 'Billet Handling Crane No.1', 'ونش البليت 1', 'Billet Yard', 17, null, 'Billets', 'Beam with magnetic pots', 'AG1', 'BM1 team', true),
  c('BLT2', 'Billet Handling Crane No.2', 'ونش البليت 2', 'Billet Yard', 17.6, 5, 'Billets', 'Beam with magnetic pots + aux hook', 'AG1', 'BM1 team', true),
  c('BLT3', 'Billet Handling Crane No.3', 'ونش البليت 3', 'Billet Yard', 17.6, 5, 'Billets', 'Beam with magnetic pots + aux hook', 'AG1', 'ROD team', true, 'down'),
  c('BLT4', 'Billet Handling Crane No.4', 'ونش البليت 4', 'Billet Yard', 17, 5, 'Billets', 'Beam with magnetic pots', 'AG1', 'ROD team', true),
  c('BM1-ADD', 'Additional 10 T Crane', 'الونش الإضافي 10 طن', 'Bar Mill 1', 10, null, 'Plant equipment', 'Main hoist', 'AG1', 'BM1 team', false),
  c('BM1-MILL', 'Mill Yard Crane 25/5 T', 'ونش ساحة المصنع 25/5 طن', 'Bar Mill 1', 25, 5, 'Plant equipment', 'Main + aux hoist', 'AG1', 'BM1 team', false),
  c('BM1-IND', 'Indoor Crane', 'الونش الداخلي', 'Bar Mill 1', 10, null, 'Rebar bundles', 'Lifting beam', 'AG1', 'BM1 team', false),
  c('BM1-OUT1', 'Outdoor Crane No.1', 'الونش الخارجي 1', 'Bar Mill 1', 10, null, 'Rebar bundles', 'Beam with magnetic pots', 'AG1', 'BM1 team', true),
  c('BM1-OUT2', 'Outdoor Crane No.2', 'الونش الخارجي 2', 'Bar Mill 1', 10, null, 'Rebar bundles', 'Beam with magnetic pots', 'AG1', 'BM1 team', true, 'under_repair'),
  c('BM1-5T', '5 Ton Crane', 'ونش 5 طن', 'Bar Mill 1', 5, null, 'General / maintenance', 'Main hoist', 'AG1', 'BM1 team', false),
  c('BM1-SCL', 'Scale Crane', 'ونش القشور', 'Bar Mill 1', 5, null, 'Mill scale', 'Semi gantry with bucket', 'AG1', 'BM1 team', false),
  c('BM2-15T', '15 Ton Crane', 'ونش 15 طن', 'Bar Mill 2', 15, null, 'Plant equipment', 'Main hoist', 'AG2', 'BM2 team', true),
  c('BM2-10T', '10 Ton Crane', 'ونش 10 طن', 'Bar Mill 2', 10, null, 'Rebar bundles', 'Main hoist', 'AG2', 'BM2 team', true),
  c('BM2-OUT1', 'Outdoor Crane No.1', 'الونش الخارجي 1', 'Bar Mill 2', 9, null, 'Rebar bundles', 'Beam with magnetic pots', 'AG2', 'BM2 team', true),
  c('BM2-OUT2', 'Outdoor Crane No.2', 'الونش الخارجي 2', 'Bar Mill 2', 9, null, 'Rebar bundles', 'Beam with magnetic pots', 'AG2', 'BM2 team', true),
  c('BM2-SCL', 'Scale Crane', 'ونش القشور', 'Bar Mill 2', 2.8, null, 'Mill scale', 'Semi gantry with bucket', 'AG2', 'BM2 team', false),
]

export const getCrane = (id) => CRANES.find((x) => x.id === id)
