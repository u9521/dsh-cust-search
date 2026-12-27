export interface SkeletonListProps {
  rows?: number
  ariaLabel: string
  className?: string
}

export function SkeletonList({
  rows = 5,
  ariaLabel,
  className,
}: SkeletonListProps) {
  const classes = ['dsh-cs-list-shell', className].filter(Boolean).join(' ')
  return (
    <div className={classes} aria-busy="true" aria-label={ariaLabel}>
      <div className="dsh-cs-skeleton-head">
        <span className="dsh-cs-skeleton-fill dsh-cs-sk-head-sm" />
        <span className="dsh-cs-skeleton-fill dsh-cs-sk-head-md" />
        <span className="dsh-cs-skeleton-fill dsh-cs-sk-head-sm dsh-cs-sk-end" />
      </div>
      {Array.from({ length: Math.max(1, rows) }, (_, index) => {
        const short = index % 2 === 1
        return (
          <div key={index} className="dsh-cs-skeleton-row">
            <span className="dsh-cs-skeleton-fill dsh-cs-sk-order" />
            <div className="dsh-cs-sk-main">
              <div className="dsh-cs-sk-line">
                <span
                  className={
                    short
                      ? 'dsh-cs-skeleton-fill dsh-cs-sk-name dsh-cs-sk-name--short'
                      : 'dsh-cs-skeleton-fill dsh-cs-sk-name'
                  }
                />
                <span className="dsh-cs-skeleton-fill dsh-cs-sk-badge" />
              </div>
              <span className="dsh-cs-skeleton-fill dsh-cs-sk-meta" />
            </div>
            <span className="dsh-cs-skeleton-fill dsh-cs-sk-actions dsh-cs-sk-end" />
          </div>
        )
      })}
    </div>
  )
}

export const skeletonStyles = `
.dsh-cs-skeleton-fill {
  display: block;
  border-radius: var(--dsw-radius-xs);
  background: var(--dsw-alias-bg-skeleton);
  animation: dsh-cs-skeleton-pulse 2s cubic-bezier(0.36, 0, 0.64, 1) infinite;
}

@keyframes dsh-cs-skeleton-pulse {
  0% { opacity: 1; }
  40% { opacity: 0.55; }
  80%, 100% { opacity: 1; }
}

.dsh-cs-skeleton-head {
  display: grid;
  grid-template-columns: 52px minmax(0, 1fr) auto;
  align-items: center;
  gap: 10px;
  height: 32px;
  padding: 0 12px;
  background: var(--dsw-alias-bg-layer-1);
  border-bottom: 0.5px solid var(--dsw-alias-border-l3);
}

.dsh-cs-skeleton-row {
  display: grid;
  grid-template-columns: 52px minmax(0, 1fr) auto;
  align-items: center;
  gap: 10px;
  min-height: 52px;
  padding: 8px 12px;
}

.dsh-cs-skeleton-row + .dsh-cs-skeleton-row {
  border-top: 0.5px solid var(--dsw-alias-border-l3);
}

.dsh-cs-sk-main {
  display: flex;
  flex-direction: column;
  gap: 6px;
  min-width: 0;
}

.dsh-cs-sk-line {
  display: flex;
  align-items: center;
  gap: 8px;
  min-width: 0;
}

.dsh-cs-sk-head-sm { width: 32px; height: 12px; }
.dsh-cs-sk-head-md { width: 52px; height: 12px; }
.dsh-cs-sk-order { width: 38px; height: 14px; }
.dsh-cs-sk-name { width: 48%; height: 14px; }
.dsh-cs-sk-name--short { width: 34%; }
.dsh-cs-sk-badge { width: 52px; height: 18px; border-radius: 999px; flex: none; }
.dsh-cs-sk-meta { width: 136px; max-width: 80%; height: 12px; }
.dsh-cs-sk-actions { width: 120px; height: 22px; }
.dsh-cs-sk-end { justify-self: end; }

@media (prefers-reduced-motion: reduce) {
  .dsh-cs-skeleton-fill {
    animation: none;
  }
}
`
