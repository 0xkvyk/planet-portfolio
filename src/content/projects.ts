export interface Project {
  title: string
  description: string
  technologies: string[]
  status: string
  repository?: string
  demo?: string
}

export const projects: Project[] = [
  {
    title: 'Planet Portfolio',
    description:
      'An interactive pixel-art portfolio featuring four biomes, animated wildlife and explorable landmarks.',
    technologies: [
      'TypeScript',
      'JavaScript',
      'Vite',
      'Canvas API',
      'Pixel art rendering'
    ],
    status: 'In development',
    repository:
      'https://github.com/0xkvyk/planet-portfolio'
  }
]
