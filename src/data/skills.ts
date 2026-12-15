import type { Skill, SkillCategory, SkillGroup } from '@/types'

/**
 * Stack técnica.
 *
 * `focus: true` marca o que está em uso ativo hoje — é o que aparece primeiro em
 * cada grupo e recebe destaque visual. O restante é ferramenta conhecida e já
 * usada em produção, mas fora da rotação atual. A distinção existe porque uma
 * lista plana de dezenas de tecnologias não comunica onde está a profundidade.
 */
export const skills: Skill[] = [
  // ==================== Frontend ====================
  {
    id: 'typescript',
    name: 'TypeScript',
    category: 'frontend',
    level: 'expert',
    icon: '/assets/images/skills/typescript.svg',
    focus: true,
  },
  {
    id: 'javascript',
    name: 'JavaScript',
    category: 'frontend',
    level: 'expert',
    icon: '/assets/images/skills/javascript.svg',
    focus: true,
  },
  {
    id: 'react',
    name: 'React',
    category: 'frontend',
    level: 'expert',
    icon: '/assets/images/skills/react.svg',
    focus: true,
  },
  {
    id: 'nextjs',
    name: 'Next.js',
    category: 'frontend',
    level: 'expert',
    icon: '/assets/images/skills/nextjs.svg',
    focus: true,
  },
  {
    id: 'tailwind',
    name: 'Tailwind CSS',
    category: 'frontend',
    level: 'expert',
    icon: '/assets/images/skills/tailwind.svg',
    focus: true,
  },
  {
    id: 'html5',
    name: 'HTML5',
    category: 'frontend',
    level: 'expert',
    icon: '/assets/images/skills/html5.svg',
  },
  {
    id: 'css3',
    name: 'CSS3',
    category: 'frontend',
    level: 'expert',
    icon: '/assets/images/skills/css3.svg',
  },
  {
    id: 'sass',
    name: 'SASS',
    category: 'frontend',
    level: 'advanced',
    icon: '/assets/images/skills/sass.svg',
  },
  {
    id: 'angular',
    name: 'Angular',
    category: 'frontend',
    level: 'advanced',
    icon: '/assets/images/skills/angular.svg',
  },
  {
    id: 'vuejs',
    name: 'Vue.js',
    category: 'frontend',
    level: 'intermediate',
    icon: '/assets/images/skills/vuejs.svg',
  },

  // ==================== Backend ====================
  {
    id: 'csharp',
    name: 'C#',
    category: 'backend',
    level: 'expert',
    icon: '/assets/images/skills/csharp.svg',
    focus: true,
  },
  {
    id: 'dotnet',
    name: '.NET',
    category: 'backend',
    level: 'expert',
    icon: '/assets/images/skills/dotnet.svg',
    focus: true,
  },
  {
    id: 'java',
    name: 'Java',
    category: 'backend',
    level: 'advanced',
  },
  {
    id: 'rust',
    name: 'Rust',
    category: 'backend',
    level: 'advanced',
    icon: '/assets/images/skills/rust.svg',
    focus: true,
  },
  {
    id: 'nodejs',
    name: 'Node.js',
    category: 'backend',
    level: 'expert',
    icon: '/assets/images/skills/nodejs.svg',
    focus: true,
  },
  {
    id: 'nestjs',
    name: 'NestJS',
    category: 'backend',
    level: 'advanced',
    icon: '/assets/images/skills/nestjs.svg',
    focus: true,
  },
  {
    id: 'python',
    name: 'Python',
    category: 'backend',
    level: 'advanced',
    icon: '/assets/images/skills/python.svg',
    focus: true,
  },
  {
    id: 'fastapi',
    name: 'FastAPI',
    category: 'backend',
    level: 'advanced',
    icon: '/assets/images/skills/fastapi.svg',
    focus: true,
  },
  {
    id: 'go',
    name: 'Go',
    category: 'backend',
    level: 'intermediate',
    icon: '/assets/images/skills/go.svg',
    focus: true,
  },
  {
    id: 'cpp',
    name: 'C++',
    category: 'backend',
    level: 'intermediate',
    icon: '/assets/images/skills/cpp.svg',
  },
  {
    id: 'php',
    name: 'PHP',
    category: 'backend',
    level: 'intermediate',
    icon: '/assets/images/skills/php.svg',
  },

  // ==================== Mobile ====================
  {
    id: 'react-native',
    name: 'React Native',
    category: 'mobile',
    level: 'expert',
    icon: '/assets/images/skills/react.svg',
    focus: true,
  },
  {
    id: 'expo',
    name: 'Expo',
    category: 'mobile',
    level: 'advanced',
    focus: true,
  },
  {
    id: 'kotlin',
    name: 'Kotlin',
    category: 'mobile',
    level: 'advanced',
    icon: '/assets/images/skills/kotlin.svg',
  },
  {
    id: 'swift',
    name: 'Swift',
    category: 'mobile',
    level: 'intermediate',
  },
  {
    id: 'flutter',
    name: 'Flutter',
    category: 'mobile',
    level: 'advanced',
    icon: '/assets/images/skills/flutter.svg',
  },
  {
    id: 'dart',
    name: 'Dart',
    category: 'mobile',
    level: 'advanced',
    icon: '/assets/images/skills/dart.svg',
  },

  // ==================== Database & Cloud ====================
  {
    id: 'postgresql',
    name: 'PostgreSQL',
    category: 'database',
    level: 'expert',
    icon: '/assets/images/skills/postgresql.svg',
    focus: true,
  },
  {
    id: 'docker',
    name: 'Docker',
    category: 'database',
    level: 'advanced',
    icon: '/assets/images/skills/docker.svg',
    focus: true,
  },
  {
    id: 'redis',
    name: 'Redis',
    category: 'database',
    level: 'advanced',
    icon: '/assets/images/skills/redis.svg',
    focus: true,
  },
  {
    id: 'timescaledb',
    name: 'TimescaleDB',
    category: 'database',
    level: 'intermediate',
  },
  {
    id: 'mysql',
    name: 'MySQL',
    category: 'database',
    level: 'advanced',
    icon: '/assets/images/skills/mysql.svg',
  },
  {
    id: 'firebase',
    name: 'Firebase',
    category: 'database',
    level: 'advanced',
    icon: '/assets/images/skills/firebase.svg',
  },
  {
    id: 'supabase',
    name: 'Supabase',
    category: 'database',
    level: 'advanced',
    icon: '/assets/images/skills/supabase.svg',
    focus: true,
  },
  {
    id: 'gcp',
    name: 'Google Cloud',
    category: 'database',
    level: 'intermediate',
    icon: '/assets/images/skills/gcp.svg',
  },
  {
    id: 'vercel',
    name: 'Vercel',
    category: 'database',
    level: 'expert',
    icon: '/assets/images/skills/vercel.svg',
  },

  // ==================== Tools ====================
  {
    id: 'git',
    name: 'Git',
    category: 'tools',
    level: 'expert',
    icon: '/assets/images/skills/git.svg',
    focus: true,
  },
  {
    id: 'linux',
    name: 'Linux',
    category: 'tools',
    level: 'advanced',
    icon: '/assets/images/skills/linux.svg',
    focus: true,
  },
  {
    id: 'github-actions',
    name: 'GitHub Actions',
    category: 'tools',
    level: 'advanced',
    focus: true,
  },
  {
    id: 'playwright',
    name: 'Playwright',
    category: 'tools',
    level: 'advanced',
    focus: true,
  },
  {
    id: 'n8n',
    name: 'n8n',
    category: 'tools',
    level: 'advanced',
    focus: true,
  },
  {
    id: 'claude-api',
    name: 'Claude API',
    category: 'tools',
    level: 'advanced',
    focus: true,
  },
  {
    id: 'openai-api',
    name: 'OpenAI API',
    category: 'tools',
    level: 'advanced',
    focus: true,
  },
  {
    id: 'figma',
    name: 'Figma',
    category: 'tools',
    level: 'advanced',
    icon: '/assets/images/skills/figma.svg',
  },
]

/** Stack em foco primeiro, preservando a ordem declarada dentro de cada bloco. */
const byFocusFirst = (category: SkillCategory): Skill[] => {
  const inCategory = skills.filter((skill) => skill.category === category)
  return [
    ...inCategory.filter((skill) => skill.focus),
    ...inCategory.filter((skill) => !skill.focus),
  ]
}

/**
 * Grupos de skills por categoria
 */
export const skillGroups: SkillGroup[] = [
  {
    category: 'frontend',
    label: 'Frontend Development',
    icon: 'Code2', // Lucide icon name
    skills: byFocusFirst('frontend'),
  },
  {
    category: 'backend',
    label: 'Backend Development',
    icon: 'Server', // Lucide icon name
    skills: byFocusFirst('backend'),
  },
  {
    category: 'mobile',
    label: 'Mobile Development',
    icon: 'Smartphone', // Lucide icon name
    skills: byFocusFirst('mobile'),
  },
  {
    category: 'database',
    label: 'Database & Cloud',
    icon: 'Cloud', // Lucide icon name
    skills: byFocusFirst('database'),
  },
  {
    category: 'tools',
    label: 'Tools',
    icon: 'Wrench', // Lucide icon name
    skills: byFocusFirst('tools'),
  },
]

/**
 * Helper: Obter skills por categoria
 */
export function getSkillsByCategory(category: SkillCategory): Skill[] {
  return skills.filter((skill) => skill.category === category)
}

/**
 * Helper: Obter skills por nível
 */
export function getSkillsByLevel(level: Skill['level']): Skill[] {
  return skills.filter((skill) => skill.level === level)
}

/**
 * Helper: Obter a stack em uso ativo
 */
export function getFocusSkills(): Skill[] {
  return skills.filter((skill) => skill.focus)
}

/**
 * Helper: Obter top skills (expert level primeiro)
 */
export function getTopSkills(limit = 6): Skill[] {
  const levelOrder = { expert: 4, advanced: 3, intermediate: 2, beginner: 1 }
  return [...skills]
    .sort((a, b) => levelOrder[b.level] - levelOrder[a.level])
    .slice(0, limit)
}
