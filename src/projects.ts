export interface Project {
  slug: string
  title: string
  kind: string
  format: string
  image: string
  alt: string
  summary: string
  description: string
  notes: [string, string][]
  links: [string, string][]
  credit?: string
  video?: string
}

export const projects: Project[] = [
  {
    slug: 'cityscape-visionary', title: 'CityScape Visionary', kind: 'Unity', format: 'City management',
    image: 'city2', alt: 'An isometric town with building plots, roads, and three city indicators.',
    summary: 'Plan a city around competing demands for mobility, happiness, and pollution control.',
    description: 'You’re the mayor of a small town with a limited budget. Each round gives you a new set of goals. A building that helps you meet one goal can put another out of reach.',
    notes: [
      ['Building placement', 'I built the drag-and-drop system that snaps buildings into open plots. Each building’s type determines how placement changes the city’s statistics.'],
      ['Traffic and pedestrians', 'I animated cars and pedestrians in Unity. Custom animation curves keep the sprites in their lanes as they cross the isometric map.'],
      ['Game balance', 'A teammate and I mapped out the costs and effects of each building. We used those trade-offs to design round goals with more than one viable approach.']
    ],
    credit: 'Four-person project by Nguyen Tuan Khai, Nguyen Duc Thang, To Khanh Duy, and Vuong Quang Duy.',
    links: [['Play CityScape Visionary', 'https://blueskyvl123.itch.io/cityscape-visionary'], ['Read the game design document', 'https://docs.google.com/document/d/1QuebXSK-Uhk4gULrorcvFGb92zs0RGay/edit']]
  },
  {
    slug: 'four-kingdoms', title: 'Four Kingdoms', kind: 'Unity', format: 'Real-time strategy',
    image: 'kingdoms', alt: 'Four color-coded kingdoms occupy the corners of a parchment battlefield.',
    summary: 'Capture villages and rebuild your army against rivals that know when to retreat.',
    description: 'I built this solo Unity project to explore enemy AI in real-time strategy games. The stronger army wins each battle, but it loses strength equal to the defeated force. A victory can leave your army too weak to take the next settlement.',
    notes: [
      ['Enemy decisions', 'I built a behavior tree with three actions: attack, retreat, and resupply. It lets an enemy pursue a weaker army or withdraw when outmatched.'],
      ['Strength detection', 'I made enemies compare the power of nearby armies with their own. Those comparisons guide their next action.'],
      ['Capture and resupply', 'I built the team system that changes a captured settlement’s allegiance and appearance. Friendly villages then supply units to rebuild an army’s strength.']
    ],
    links: [['Play Four Kingdoms', 'https://blueskyvl123.itch.io/four-kingdoms']]
  },
  {
    slug: 'before-bed', title: 'Before Bed', kind: 'Blender', format: '3D animation',
    image: 'bed', alt: 'A lamp casts a pool of light across books and a tissue box in a dark bedroom.',
    summary: 'A bedtime routine seen through the eyes of the person winding down.',
    description: 'Created in Blender, this short follows a person’s nightly routine from a first-person perspective. A desk lamp picks out small details while the rest of the bedroom stays in shadow.',
    notes: [['Camera movement', 'I used nine camera movements to guide the viewer through the room from eye level.'], ['Lighting', 'I kept the room dim and used the desk lamp as the brightest point to give the scene its subdued mood.']],
    video: '/media/before-bed.mp4', links: []
  },
  {
    slug: 'character-expressions', title: 'Textual Analysis of Character Expressions', kind: 'Research', format: 'Game writing',
    image: 'expressions', alt: 'Research poster about character expressions in Undertale, illustrated with the Delta Rune.',
    summary: 'How the presentation of dialogue conveys emotion in Undertale.',
    description: 'This study looks at how Undertale uses on-screen text to express what a character feels. It groups examples by text format and examines how each format shapes the player’s reading of a line.',
    notes: [], links: [['Open character expression research', 'https://drive.google.com/drive/folders/11iHqrP1ZYKJdqmfSRIzuJca0W2FG_g3o']]
  },
  {
    slug: 'internet-cafes-vietnam', title: 'Internet Cafés in Vietnam Since 2020', kind: 'Research', format: 'Game culture',
    image: 'cafes', alt: 'Research cover showing a row of gaming stations in a Vietnamese internet café.',
    summary: 'How Vietnamese internet cafés adapted during the pandemic and pursued recovery.',
    description: 'This research examines how internet cafés in Vietnam responded to COVID-19. It asks what operators did to stay in business during the disruption and how they approached recovery afterward.',
    notes: [], links: [['Open internet café research', 'https://drive.google.com/drive/folders/1j37mUXABYQVKHvurOny8X38T6TO4RdYR']]
  }
]
