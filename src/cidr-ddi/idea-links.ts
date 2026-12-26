const storyUrl = import.meta.env.BASE_URL + 'research/cidr-ddi/'

export const questionUrl = storyUrl + '#question'
export const roleUrl = storyUrl + '#my-role'
export const ideaUrl = storyUrl + 'idea/'
export const notesUrl = storyUrl + 'notes/'

export const ideaScenes = [
  { id: 'workshop', label: 'Workshop' },
  { id: 'pretraining', label: 'Pretraining' },
  { id: 'refinement', label: 'Refinement' },
  { id: 'alignment', label: 'Alignment' },
  { id: 'architecture', label: 'Architecture' },
] as const

export type IdeaScene = typeof ideaScenes[number]['id']

export function ideaSceneUrl(scene: IdeaScene) {
  return scene === 'workshop' ? ideaUrl : `${ideaUrl}?view=${scene}`
}
