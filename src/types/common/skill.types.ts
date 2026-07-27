/**
 * Tipos relacionados a habilidades/skills
 */

export type SkillLevel = 'beginner' | 'intermediate' | 'advanced' | 'expert'

export type SkillCategory =
  | 'frontend'
  | 'backend'
  | 'mobile'
  | 'database'
  | 'tools'
  | 'soft-skills'
  | 'other'

export interface Skill {
  id: string
  name: string
  category: SkillCategory
  level: SkillLevel
  icon?: string
  color?: string
  description?: string
  yearsOfExperience?: number
  /** Stack em uso ativo hoje — destacada visualmente e ordenada primeiro. */
  focus?: boolean
}

export interface SkillGroup {
  category: SkillCategory
  label: string
  icon: string
  skills: Skill[]
}
