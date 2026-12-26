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
    'A math student with a curious mind and a soft spot for little adventures.',
    'I like figuring out why things work, turning equations into code, and occasionally breaking everything in the process.',
    "Beyond math, you'll probably find me reading a book, wandering around with my camera, practicing Chinese calligraphy, or dreaming about my next trip.",
    'This little universe is where I collect the things I make, the questions I explore, and the moments I want to remember.',
  ],
  journeyHeading: 'My journey so far',
  signOff: 'Still learning. Still exploring. Still curious.',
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
          'Studying Mathematics and Applied Mathematics, getting lost in equations, and discovering the joy of connecting mathematics with the real world.',
        ],
      },
      {
        title: '2027 onwards · Beihang University',
        paragraphs: [
          "My next adventure awaits at the School of Artificial Intelligence, where I'll continue my journey in mathematics and explore the possibilities at the intersection of math and AI.",
        ],
      },
    ],
  },
  {
    id: 'research',
    label: 'Research',
    heading: 'How models read molecules',
    intro: 'How much can a model learn about the way two drugs behave together? Here are two ways I’ve tried to answer that question.',
    entries: [
      {
        title: 'CIDR-DDI',
        detail: 'Co-first author · Sep 2025 to present · Submitted to ICASSP 2027, under review',
        figures: [
          { value: '79.2%', label: 'Benchmark 1 · standard AUROC' },
          { value: '95.5%', label: 'Benchmark 2 · standard AUROC' },
        ],
        paragraphs: [
          'We built a two-branch model that uses molecular graphs, BioBERT text embeddings, and drug targets to predict drug–drug interactions. I helped connect the branches and designed a drug-target feature using Jaccard similarity.',
          'I reimplemented seven baselines, ran standard and cold-start evaluations, and led the interpretability experiments. In cold-start tests, the model outperformed the baselines we compared.',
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
          'This project looked at drug synergy. I set up runs on ALMANAC and DrugCombDB, trained baselines in 10-epoch steps up to 100 epochs, and tracked both training time and performance.',
          'I compiled 11 classification and regression metrics across COMBO_SCORE, Loewe, and Bliss to help compare the models.',
        ],
      },
    ],
  },
  {
    id: 'projects',
    label: 'Projects',
    heading: 'Things I’ve built',
    intro: 'Small experiments in making computers do something I can actually use.',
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
    heading: 'Little moons around me',
    intro: "When I'm not chasing equations, six small worlds keep me company. Pick a moon and land on it for a while — each one holds a different version of me.",
    entries: [
      {
        title: 'Photography',
        slug: 'photography',
        detail: 'Memories behind the lens',
        paragraphs: [
          "I enjoy taking photos of beautiful views and little moments that catch my eye. For me, photography is not just about capturing what's in front of me, but also keeping a memory of that moment. Whenever I look back at my photos, familiar scenes bring back the feelings and memories of those days. It's always a lovely feeling to revisit them.",
        ],
      },
      {
        title: 'Calligraphy',
        slug: 'calligraphy',
        detail: 'Finding focus, one stroke at a time',
        paragraphs: [
          "When I practise calligraphy, my mind becomes quiet. I can put aside all the little distractions and focus entirely on the brush, the characters, and each tiny movement at its tip. For a while, there's nothing else to think about — just me and the piece of paper in front of me.",
        ],
      },
      {
        title: 'Travelling',
        slug: 'travelling',
        detail: 'A glimpse into different ways of life',
        paragraphs: [
          'What I enjoy most about travelling is experiencing the local culture and seeing how people live in different places. I love wandering through unfamiliar streets, discovering local traditions, and trying the food that belongs to each place. To me, getting to know a place is just as much about its everyday life as its famous sights.',
        ],
      },
      {
        title: 'Reading',
        slug: 'reading',
        detail: 'A little escape in everyday life',
        paragraphs: [
          "I enjoy reading whenever I have some free time. Sometimes, I'll head out to a café, find a comfortable seat, and spend a leisurely afternoon with a book. Other times, I'll simply curl up in bed and read after a long day of studying. No matter where I am, it's one of my favourite ways to slow down and unwind.",
        ],
      },
      {
        title: 'Piano',
        slug: 'piano',
        detail: 'A lifelong companion',
        paragraphs: [
          "I've been learning piano since the first grade of primary school. What started as a skill to learn has gradually become something much more personal to me. After all these years, playing the piano is no longer about learning something new or getting every note right. It's become a familiar way for me to relax, unwind, and spend some time with myself. I guess the piano has been part of my life for so long that it's hard to imagine life without it.",
        ],
      },
      {
        title: 'Music',
        slug: 'music',
        detail: 'Somewhere beyond the everyday',
        paragraphs: [
          "Music gives me a little escape from the world around me. Whether it's rock, jazz, pop, or something entirely different, I enjoy exploring all kinds of music. Different songs bring out different emotions, and sometimes I find myself drawn not only to the melody, but also to the stories and feelings behind the music. There's always something new to discover in a song.",
        ],
      },
    ],
  },
]
