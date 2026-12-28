export type PlanetEntry = {
  title: string
  slug?: string
  detail?: string
  shortLabel?: string
  paragraphs: readonly string[]
  figures?: readonly { value: string; label: string }[]
  tools?: readonly string[]
}

export type Planet = {
  id: 'about' | 'research' | 'projects' | 'interests'
  label: string
  heading: string
  intro: string
  entries: readonly PlanetEntry[]
}

export function planetHref(id: Planet['id']) {
  return `${import.meta.env.BASE_URL}${id}/`
}

export const profile = {
  heading: "Hey, I'm Shiyun!",
  paragraphs: [
    'A math student who enjoys figuring things out and is always curious to try something new.',
    'I enjoy understanding how things work and turning mathematical ideas into code. There is something especially satisfying about seeing an idea take shape and actually work.',
    "Outside of my studies, I enjoy reading, taking photos, practicing calligraphy, and planning my next trip.",
    'This is where I share the projects I have worked on, the questions I have been curious about, and the moments I want to remember.',
  ],
  journeyHeading: 'My academic path',
  signOff: 'Still learning, still exploring, still curious.',
} as const

export const planets: readonly Planet[] = [
  {
    id: 'about',
    label: 'About',
    heading: profile.heading,
    intro: profile.paragraphs[0],
    entries: [
      {
        title: '2023–2027 · China Agricultural University',
        paragraphs: [
          'Studying Mathematics and Applied Mathematics, while finding ways to connect what I learn with real-world questions.',
        ],
      },
      {
        title: '2027 onwards · Beihang University',
        paragraphs: [
          "In 2027, I'll join Beihang University's School of Artificial Intelligence to continue studying mathematics and explore its connections with AI.",
        ],
      },
    ],
  },
  {
    id: 'research',
    label: 'Research',
    heading: 'Predicting Drug–Drug Interactions',
    intro: 'Can we predict when two drugs may interact—even when their molecular structures tell only part of the story?',
    entries: [
      {
        title: 'CIDR-DDI',
        detail: 'Co-first author · Sep 2025 to present · Submitted to ICASSP 2027, under review',
        figures: [
          { value: '79.2%', label: 'DCBD2.0 · Standard AUROC' },
          { value: '95.5%', label: 'TWOSIDES · Standard AUROC' },
        ],
        paragraphs: [
          'We developed CIDR-DDI, a framework for predicting drug–drug interactions by bringing together three complementary sources of information: molecular structure, biological targets, and biomedical text. Rather than relying on one view of a drug, the model learns to connect these different kinds of evidence.',
          'As a co-first author, I contributed throughout the project—from shaping the research question and developing the model to running experiments and interpreting the results. My work included designing a Jaccard-based target representation, developing the alignment and fusion pipeline, reproducing seven baseline models, evaluating standard and cold-start settings, and leading the interpretability experiments.',
        ],
      },
      {
        title: 'DiffDDI',
        detail: 'Co-second author · Mar to May 2026 · Manuscript being finalized',
        figures: [
          { value: '2', label: 'Benchmark datasets' },
          { value: '11', label: 'Evaluation metrics' },
        ],
        paragraphs: [
          'This project focused on drug synergy. I ran experiments on ALMANAC and DrugCombDB, training baseline models in 10-epoch increments up to 100 epochs and tracking both runtime and performance.',
          'I compiled 11 classification and regression metrics across COMBO_SCORE, Loewe, and Bliss to help compare the models.',
        ],
      },
    ],
  },
  {
    id: 'projects',
    label: 'Projects',
    heading: 'A project I built',
    intro: 'A practical side project that turns an everyday hassle into a tool I can use.',
    entries: [
      {
        title: 'From scribbles to spreadsheets',
        shortLabel: 'Photo to Excel',
        paragraphs: [
          'I built a web app that turns photos of handwritten lists into Excel files. A multimodal model reads the photo and extracts fields. The app checks the results, handles errors, and exports a workbook with area calculations and summary formulas.',
        ],
      },
      {
        title: 'A chatbot on my own machine',
        shortLabel: 'Local chatbot',
        paragraphs: [
          'I set up a local model environment, loaded a language model, and got a chat running. It was a hands-on way to see what happens between loading a model and getting the first reply.',
        ],
      },
    ],
  },
  {
    id: 'interests',
    label: 'Interests',
    heading: 'Six little worlds I enjoy',
    intro: "Outside of my studies, I make room for six things I enjoy: photography, calligraphy, travel, reading, piano, and music. Pick a planet to explore.",
    entries: [
      {
        title: 'Photography',
        slug: 'photography',
        detail: 'Moments worth remembering',
        paragraphs: [
          "I like photographing beautiful views as well as small details that catch my eye. A photo keeps more than the scene itself; it can bring back the mood and memories of that time. When I look through old photos, I often find myself remembering the days around them, too.",
        ],
      },
      {
        title: 'Calligraphy',
        slug: 'calligraphy',
        detail: 'Finding focus, one stroke at a time',
        paragraphs: [
          "Practicing calligraphy helps me slow down. I put aside the day’s distractions and focus on the brush, the characters, and the movement of each stroke. For a while, my attention is right there on the page.",
        ],
      },
      {
        title: 'Travel',
        slug: 'travelling',
        detail: 'Getting to know a place through everyday life',
        paragraphs: [
          'What I enjoy most about travelling is getting a feel for everyday life in a new place. I like wandering through unfamiliar streets, trying local food, and noticing the customs and routines that make each place different. Famous sights are part of the trip, but the ordinary corners often stay with me just as much.',
        ],
      },
      {
        title: 'Reading',
        slug: 'reading',
        detail: 'A quiet moment to myself',
        paragraphs: [
          "I read whenever I can find a little time. Sometimes I take a book to a café and spend an afternoon there; other times, I read a few pages in bed after a long day. It's one of the ways I slow down and take a break.",
        ],
      },
      {
        title: 'Piano',
        slug: 'piano',
        detail: 'A familiar part of my life',
        paragraphs: [
          "I started learning piano in first grade. Over the years, it has become more than a skill to practice; it's one of the ways I unwind. I don't always sit down to master a new piece or get every note right. Sometimes I just play for a while and enjoy having that time to myself.",
        ],
      },
      {
        title: 'Music',
        slug: 'music',
        detail: 'A break from the everyday',
        paragraphs: [
          "Music lets me step away from everyday life for a while. I listen to all kinds of music, from rock and jazz to pop. Different songs bring out different moods, and I am often drawn to the stories and feelings behind them as much as to the melodies.",
        ],
      },
    ],
  },
]
