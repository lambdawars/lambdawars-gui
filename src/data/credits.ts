export type Credited = { name: string; role?: string }

export const credits: { title: string; people: Credited[] }[] = [
  {
    title: 'Team',
    people: [
      { name: 'Sandern', role: 'Programming, level design' },
      { name: 'Arietta/JJ', role: 'Level design' },
      { name: 'ProgSys', role: 'Models, HUD, particle effects' },
      { name: 'Sbeast64', role: 'Music, sounds' },
      { name: 'Mr. Darkness', role: 'Level design, particle effects' },
      { name: 'YIA/BarraBarraTiger', role: 'Music' },
      { name: 'Carbongo', role: 'Website, design' },
      { name: 'Wesley van Velsen', role: 'Management, community' },
    ],
  },
  {
    title: 'Contributors',
    people: [
      { name: 'ChromeAngel', role: 'Models' },
      { name: 'Lt_Commander', role: 'Textures' },
      { name: 'Sergeant Toni', role: 'Sounds' },
      { name: 'AntiViper', role: 'Level design' },
      { name: 'Nqss[RUS]', role: 'Level design' },
      { name: 'BiotecVirus', role: 'Art' },
      { name: 'Garrador', role: 'Art, HUD' },
      { name: 'Steve', role: 'Model conversion' },
      { name: 'Neyus', role: 'Main menu music' },
      { name: 'HevCrab', role: 'Balance' },
      { name: 'Revvylo', role: 'Loading background' },
      { name: 'Ennui', role: 'Management, website' },
      { name: 'Pandango', role: 'Level design' },
      { name: 'Natural Born Keeper', role: 'Swarm Keeper’s heart' },
    ],
  },
  {
    title: 'Translators',
    people: [
      { name: 'ProgSys', role: 'German' },
      { name: 'HevCrab', role: 'Russian' },
      { name: 'JLMCYT', role: 'Spanish' },
    ],
  },
  {
    title: 'Beta testers',
    people: ['Dave', 'Fromagon', 'Discrate', 'Sao', 'HellSpawn', 'Omi', 'Warbrand', 'Masked Death'].map(name => ({ name })),
  },
]

export const everyone = new Set(credits.flatMap(g => g.people.map(p => p.name))).size
