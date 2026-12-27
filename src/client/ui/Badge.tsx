import type { HTMLAttributes, ReactNode } from 'react'

export type BadgeVariant =
  'neutral' | 'outline' | 'info' | 'warn' | 'danger' | 'success'

export type StateDotVariant =
  'active' | 'warn' | 'success' | 'danger' | 'neutral'

export interface StateDotProps extends HTMLAttributes<HTMLSpanElement> {
  variant?: StateDotVariant
}

export function StateDot({
  variant = 'active',
  className,
  ...rest
}: StateDotProps) {
  const classes = ['dsh-cs-dot', `dsh-cs-dot--${variant}`, className]
    .filter(Boolean)
    .join(' ')
  return <span className={classes} aria-hidden="true" {...rest} />
}

export interface BadgeProps extends HTMLAttributes<HTMLSpanElement> {
  variant?: BadgeVariant
  dot?: StateDotVariant
  children: ReactNode
}

export function Badge({
  variant = 'neutral',
  dot,
  className,
  children,
  ...rest
}: BadgeProps) {
  const classes = ['dsh-cs-badge', `dsh-cs-badge--${variant}`, className]
    .filter(Boolean)
    .join(' ')
  return (
    <span className={classes} {...rest}>
      {dot !== undefined ? <StateDot variant={dot} /> : null}
      {children}
    </span>
  )
}

export const badgeStyles = `
.dsh-cs-badge {
  display: inline-flex;
  align-items: center;
  gap: 4px;
  padding: 1px 8px;
  border-radius: 999px;
  font-size: 12px;
  font-weight: 500;
  line-height: 18px;
  white-space: nowrap;
}

.dsh-cs-badge--neutral {
  background: var(--dsw-alias-bg-module-platform);
  color: var(--dsw-alias-label-secondary);
}

.dsh-cs-badge--outline {
  box-shadow: inset 0 0 0 0.5px var(--dsw-alias-border-l4);
  color: var(--dsw-alias-label-tertiary);
}

.dsh-cs-badge--info {
  background: color-mix(in srgb, var(--dsw-alias-state-business-primary) 12%, transparent);
  color: var(--dsw-alias-state-business-primary);
}

.dsh-cs-badge--warn {
  background: color-mix(in srgb, var(--dsw-alias-state-warn-primary) 14%, transparent);
  color: color-mix(in srgb, var(--dsw-alias-state-warn-label) 45%, var(--dsw-alias-label-primary));
}

.dsh-cs-badge--danger {
  background: color-mix(in srgb, var(--dsw-alias-state-error-primary) 12%, transparent);
  color: var(--dsw-alias-state-error-primary);
}

.dsh-cs-badge--success {
  background: color-mix(in srgb, var(--dsw-alias-state-success-primary) 12%, transparent);
  color: color-mix(in srgb, var(--dsw-alias-state-success-primary) 65%, var(--dsw-alias-label-primary));
}

.dsh-cs-dot {
  display: inline-block;
  flex: none;
  width: 6px;
  height: 6px;
  border-radius: 50%;
}

.dsh-cs-dot--active {
  background: var(--dsw-alias-state-business-primary);
  animation: dsh-cs-pulse 1.8s ease-in-out infinite;
}

.dsh-cs-dot--warn {
  background: var(--dsw-alias-state-warn-primary);
}

.dsh-cs-dot--success {
  background: var(--dsw-alias-state-success-primary);
}

.dsh-cs-dot--danger {
  background: var(--dsw-alias-state-error-primary);
}

.dsh-cs-dot--neutral {
  background: var(--dsw-alias-border-l4);
}

@keyframes dsh-cs-pulse {
  0%, 100% { opacity: 1; }
  50% { opacity: 0.4; }
}

@media (prefers-reduced-motion: reduce) {
  .dsh-cs-dot--active {
    animation: none;
  }
}
`
