// Appearance / behaviour of the viewer. Edit freely – no other file needs to change.
window.TANK_CONFIG = {
  team: 'Alex West Survey Team',
  title: 'Alex West – Aeration Tank',
  subtitle: 'Preliminary model – verify against the signed drawings before setting out',
  defaults: { scaleToSurvey: true, zExag: 2, cutOn: false, view: '3d', ortho: false },
  // one entry per layer id used by build_data.py. color = base colour, visible = initial state
  layers: {
    raft:     { name: 'Raft (top +1.15)',          color: '#b8bec6', visible: true },
    pcc:      { name: 'PCC (blinding)',            color: '#6f7780', visible: true },
    baffles:  { name: 'Baffle walls',              color: '#5b8fbf', visible: true },
    columns:  { name: 'Columns C3 (baffles)',      color: '#c9a66b', visible: true },
    inlet:    { name: 'Inlet channels (north, west leg, T2 troughs, north end wall)', color: '#2f9e8f', visible: true },
    outlet:   { name: 'Outlet channels (south, T1 troughs, south end wall)',          color: '#7b61c9', visible: true },
    chamber:  { name: 'Distribution chamber (plan walls; top level assumed)', color: '#c9a227', visible: true },
    handrail: { name: 'Handrail (plan position; height assumed)', color: '#d6336c', visible: true },
    stairs:   { name: 'Stairs 1-3 (plan from DD-001-02; levels adopted, confirm)', color: '#8d99a6', visible: true },
    supports: { name: 'Channel supports',          color: '#d98c5f', visible: true }
  },
  grids:   { color: '#d8334a', visible: true },    // axes 1..10 and A..F (from the drawing)
  control: { color: '#ffd400', visible: true },    // survey control points P01, P21, P36, P49
  decimals: { en: 3, z: 3, ll: 7 }
};
