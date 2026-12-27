import type { ReactNode } from 'react'
import { StateDot } from './Badge.tsx'

export interface ChangeBarProps {
  visible: boolean
  regionLabel: string
  summaryText: ReactNode
  hasWarning?: boolean
  actions: ReactNode
  className?: string
}

/**
 * Inline unsaved-changes strip modeled on Session Manager's BatchBar.
 * Positioned above the engine list instead of floating over content.
 */
export function ChangeBar({
  visible,
  regionLabel,
  summaryText,
  hasWarning = false,
  actions,
  className,
}: ChangeBarProps) {
  if (!visible) return null
  const classes = ['dsh-cs-change-bar', className].filter(Boolean).join(' ')
  return (
    <div className={classes} role="region" aria-label={regionLabel}>
      <div className="dsh-cs-change-left">
        <StateDot variant={hasWarning ? 'danger' : 'warn'} />
        <span className="dsh-cs-change-text">{summaryText}</span>
      </div>
      <div className="dsh-cs-change-actions">{actions}</div>
    </div>
  )
}

export const changeBarStyles = `
.dsh-cs-change-bar {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: 8px 16px;
  min-height: 40px;
  padding: 6px 12px;
  border: 0.5px solid var(--dsw-alias-border-l4);
  border-radius: var(--dsw-radius-md);
  background: var(--dsw-alias-bg-layer-2);
}

.dsh-cs-change-left {
  display: flex;
  align-items: center;
  gap: 8px;
  min-width: 0;
  flex: 1 1 200px;
}

.dsh-cs-change-text {
  font-size: 13px;
  font-weight: 500;
  line-height: 20px;
  color: var(--dsw-alias-label-primary);
}

.dsh-cs-change-actions {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 8px;
  flex: none;
}
`
