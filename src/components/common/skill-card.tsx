'use client'

import { useTranslations } from 'next-intl'
import type { Skill } from '@/types'

interface SkillCardProps {
  skill: Skill
}

/** Iniciais para tecnologias sem ícone próprio no bundle. */
const monogram = (name: string) =>
  name
    .replace(/[^\p{L}\p{N} ]/gu, '')
    .split(' ')
    .filter(Boolean)
    .slice(0, 2)
    .map((word) => word[0])
    .join('')
    .toUpperCase()

export function SkillCard({ skill }: SkillCardProps) {
  const t = useTranslations('skills')

  const iconSrc = skill.icon
    ? skill.icon.startsWith('/')
      ? skill.icon
      : `/${skill.icon}`
    : undefined

  const title = skill.focus ? `${skill.name} — ${t('focusLabel')}` : skill.name

  return (
    <div
      className="group relative inline-flex w-20 flex-col items-center gap-2"
      title={title}
    >
      <div
        className={`liquid-card bg-card/80 shadow-background/40 group-hover:border-primary/40 group-hover:shadow-primary/20 flex h-14 w-14 items-center justify-center rounded-xl border shadow-[0_10px_24px_-16px] transition-all duration-200 group-hover:-translate-y-1 group-hover:scale-105 motion-reduce:transform-none motion-reduce:transition-none ${
          skill.focus
            ? 'border-primary/45 ring-primary/15 ring-2'
            : 'border-border/60 opacity-80'
        }`}
      >
        {iconSrc ? (
          /* eslint-disable-next-line @next/next/no-img-element */
          <img
            src={iconSrc}
            alt=""
            width={48}
            height={48}
            className="h-9 w-9 object-contain drop-shadow-[0_2px_6px_rgba(0,0,0,0.5)]"
            loading="lazy"
          />
        ) : (
          <span
            aria-hidden="true"
            className="text-foreground/75 text-sm font-bold tracking-tight"
          >
            {monogram(skill.name)}
          </span>
        )}
      </div>

      <div
        className={`text-center text-[11px] leading-tight font-medium transition-colors ${
          skill.focus
            ? 'text-foreground'
            : 'text-muted-foreground group-hover:text-foreground'
        }`}
      >
        {skill.name}
        {skill.focus && <span className="sr-only"> — {t('focusLabel')}</span>}
      </div>
    </div>
  )
}
