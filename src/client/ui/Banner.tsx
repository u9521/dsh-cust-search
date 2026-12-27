import type { ReactNode } from 'react'
import {
  IconCheckCircle,
  IconInfo,
  IconWarning,
  IconWarningTriangle,
} from './Icons.tsx'

export type BannerVariant = 'info' | 'warn' | 'error' | 'success'

export interface BannerProps {
  variant?: BannerVariant
  title: ReactNode
  description?: ReactNode
  actions?: ReactNode
  children?: ReactNode
  icon?: ReactNode
  className?: string
}

function defaultBannerIcon(variant: BannerVariant): ReactNode {
  switch (variant) {
    case 'error':
      return <IconWarning />
    case 'warn':
      return <IconWarningTriangle />
    case 'success':
      return <IconCheckCircle />
    case 'info':
    default:
      return <IconInfo />
  }
}

export function Banner({
  variant = 'info',
  title,
  description,
  actions,
  children,
  icon,
  className,
}: BannerProps) {
  const classes = ['dsh-cs-banner', `dsh-cs-banner--${variant}`, className]
    .filter(Boolean)
    .join(' ')
  const role = variant === 'error' ? 'alert' : 'status'

  return (
    <div className={classes} role={role}>
      <span className="dsh-cs-banner-icon" aria-hidden="true">
        {icon ?? defaultBannerIcon(variant)}
      </span>
      <div className="dsh-cs-banner-body">
        <div className="dsh-cs-banner-head">
          <span className="dsh-cs-banner-title">{title}</span>
          {actions !== undefined && actions !== null ? (
            <div className="dsh-cs-banner-actions">{actions}</div>
          ) : null}
        </div>
        {description !== undefined &&
        description !== null &&
        description !== '' ? (
          <p className="dsh-cs-banner-desc">{description}</p>
        ) : null}
        {children}
      </div>
    </div>
  )
}

export const bannerStyles = `
.dsh-cs-banner {
  display: flex;
  align-items: flex-start;
  gap: 8px;
  padding: 12px 16px;
  border: 0.5px solid var(--dsw-alias-border-l3);
  border-radius: var(--dsw-radius-lg);
  background: var(--dsw-alias-bg-layer-1);
  font-size: 13px;
  line-height: 20px;
  color: var(--dsw-alias-label-primary);
}

.dsh-cs-banner-icon {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  flex: none;
  width: 16px;
  height: 20px;
}

.dsh-cs-banner-body {
  flex: 1 1 auto;
  min-width: 0;
  display: flex;
  flex-direction: column;
  gap: 4px;
}

.dsh-cs-banner-head {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: 8px 12px;
}

.dsh-cs-banner-title {
  font-size: 13px;
  line-height: 20px;
  font-weight: 500;
  color: var(--dsw-alias-label-primary);
}

.dsh-cs-banner-actions {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  flex: none;
}

.dsh-cs-banner-desc {
  margin: 0;
  font-size: 13px;
  line-height: 20px;
  color: var(--dsw-alias-label-secondary);
}

.dsh-cs-banner--error {
  border-color: color-mix(in srgb, var(--dsw-alias-state-error-primary) 24%, transparent);
  background: var(--dsw-alias-interactive-bg-hover-danger);
}

.dsh-cs-banner--error .dsh-cs-banner-icon {
  color: var(--dsw-alias-state-error-primary);
}

.dsh-cs-banner--warn {
  border-color: color-mix(in srgb, var(--dsw-alias-state-warn-primary) 28%, transparent);
  background: color-mix(in srgb, var(--dsw-alias-state-warn-primary) 8%, transparent);
}

.dsh-cs-banner--warn .dsh-cs-banner-icon {
  color: var(--dsw-alias-state-warn-primary);
}

.dsh-cs-banner--info .dsh-cs-banner-icon {
  color: var(--dsw-alias-state-business-primary);
}

.dsh-cs-banner--success .dsh-cs-banner-icon {
  color: var(--dsw-alias-state-success-primary);
}
`
