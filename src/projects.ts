export interface Project {
  slug: string
  title: string
  kind: string
  format: string
  image: string
  alt: string
  summary: string
  description: string
  titleScreen?: { image: string, alt: string }
  notes: [string, string][]
  links: [string, string][]
  credit?: string
  video?: string
  featuredVideo?: string
}

export const projects: Project[] = [
  {
    slug: 'cityscape-visionary', title: 'CityScape Visionary', kind: 'Unity', format: 'City management',
    image: 'city2', alt: 'An isometric town with building plots, roads, and three city indicators.',
    summary: 'Plan a city around competing demands for mobility, happiness, and pollution control.',
    description: 'As mayor, you have a limited budget to meet a new set of randomized goals each round. Every building changes the balance between pollution, mobility, and happiness. A structure that brings one indicator closer to its target can push another further away, so the same building can be a good choice in one round and a liability in the next.',
    titleScreen: { image: 'city-title', alt: 'CityScape Visionary title artwork with a blue skyline against black.' },
    video: '/media/cityscape.mp4', featuredVideo: '/media/cityscape-feature.mp4',
    notes: [
      ['Building Placement', 'Players select a building and drag it toward an open plot. My placement system checks the building’s position in Unity’s Update method. When the building collides with an available slot’s invisible snap target, it aligns with the plot. The system then reads the building’s tag and applies that type’s changes to pollution, mobility, and happiness.'],
      ['Isometric Animation', 'Unity’s Animator moves cars and pedestrians between points on the map. Because the streets run diagonally across the screen, the sprites could drift out of their lanes between endpoints. I shaped their paths with custom animation curves so they follow the isometric lanes all the way through each movement.'],
      ['Game Balance', 'A teammate and I mapped each building to the changes it made across all three indicators. We compared reliable gains with larger rewards that carried steeper costs, then used those trade-offs to set the round objectives. That gave players different ways to reach a target within budget, depending on which costs their city could absorb.']
    ],
    credit: 'Four-person project by Nguyen Tuan Khai, Nguyen Duc Thang, To Khanh Duy, and Vuong Quang Duy.',
    links: [['Play CityScape Visionary', 'https://blueskyvl123.itch.io/cityscape-visionary'], ['Read the game design document', 'https://docs.google.com/document/d/1QuebXSK-Uhk4gULrorcvFGb92zs0RGay/edit']]
  },
  {
    slug: 'four-kingdoms', title: 'Four Kingdoms', kind: 'Unity', format: 'Real-time strategy',
    image: 'kingdoms', alt: 'Four color-coded kingdoms occupy the corners of a parchment battlefield.',
    summary: 'Capture villages and rebuild your army against rivals that know when to retreat.',
    description: 'Four Kingdoms is my solo Unity real-time strategy project exploring enemy AI. You start with a kingdom and an army of fixed strength. Your objective is to capture the major settlements in the four corners of the map. In battle, the stronger army destroys the weaker one and loses the same number of power points the defeated army had. Villages can cost you units during capture, but once they belong to you, they help rebuild your army for the next advance.',
    titleScreen: { image: 'kingdoms-title', alt: 'The Four Kingdoms title and Play button on a parchment background.' },
    notes: [
      ['Settlement Capture and Resupply', 'My team system changes a settlement’s team tag and appearance when an army captures it. The visual change tells the player who controls the settlement. The tag lets the settlement recognize friendly armies and supply them with units, so taking a village creates a place to recover after a costly battle.'],
      ['Army Detection and Enemy Decisions', 'Each enemy checks the power points of armies within detection range and compares them with its own strength. I connected those checks to a behavior tree with three actions. An enemy attacks a weaker force, retreats from a stronger one, or resupplies at a friendly settlement to rebuild its strength. Because even a victory costs units, the army that pursued you earlier can be the one that retreats after a battle.']
    ],
    links: [['Play Four Kingdoms', 'https://blueskyvl123.itch.io/four-kingdoms']]
  },
  {
    slug: 'before-bed', title: 'Before Bed', kind: 'Blender', format: '3D animation',
    image: 'bed', alt: 'A lamp casts a pool of light across books and a tissue box in a dark bedroom.',
    summary: 'A bedtime routine seen through the eyes of the person winding down.',
    description: 'Created in Blender, Before Bed follows one person’s nightly routine in a bedroom. I linked nine camera movements to give the sequence a first-person perspective, as though the viewer were looking around the room before going to sleep. A bright desk lamp picks out books and other objects nearby while the rest of the room stays dim, giving an ordinary routine a gloomy atmosphere.',
    notes: [],
    video: '/media/before-bed.mp4', links: []
  },
  {
    slug: 'character-expressions', title: 'Textual Analysis of Character Expressions', kind: 'Research', format: 'Game writing',
    image: 'expressions', alt: 'Research poster about character expressions in Undertale, illustrated with the Delta Rune.',
    summary: 'How the presentation of dialogue conveys emotion in Undertale.',
    description: 'How can a player tell what a character feels from text on a screen? This study looks at Undertale’s dialogue, groups examples by the way the text is presented, and examines how each format helps players read the emotion behind a line.',
    notes: [], links: [['Open character expression research', 'https://drive.google.com/drive/folders/11iHqrP1ZYKJdqmfSRIzuJca0W2FG_g3o']]
  },
  {
    slug: 'internet-cafes-vietnam', title: 'Internet Cafés in Vietnam Since 2020', kind: 'Research', format: 'Game culture',
    image: 'cafes', alt: 'Research cover showing a row of gaming stations in a Vietnamese internet café.',
    summary: 'How Vietnamese internet cafés adapted during the pandemic and pursued recovery.',
    description: 'Since 2020, internet cafés in Vietnam have faced two related problems: how to stay in business through the disruption of COVID-19 and how to recover afterward. This research traces that change through the strategies café operators adopted during the pandemic and the challenges they faced as business resumed.',
    notes: [], links: [['Open internet café research', 'https://drive.google.com/drive/folders/1j37mUXABYQVKHvurOny8X38T6TO4RdYR']]
  }
]
