export interface SwitchProps {
  checked: boolean
  onChange: (next: boolean) => void
  /** Required localized accessible name for the toggle control. */
  label: string
  disabled?: boolean
  title?: string
  className?: string
}

/**
 * Two-state toggle styled strictly after DSH's native Switch primitive.
 */
export function Switch({
  checked,
  onChange,
  label,
  disabled = false,
  title,
  className,
}: SwitchProps) {
  const classes = ['dsh-cs-switch', className].filter(Boolean).join(' ')
  return (
    <button
      type="button"
      role="switch"
      aria-checked={checked}
      aria-label={label}
      title={title}
      disabled={disabled}
      className={classes}
      onClick={(event) => {
        event.stopPropagation()
        if (!disabled) onChange(!checked)
      }}
    >
      <span className="dsh-cs-switch-thumb" aria-hidden="true" />
    </button>
  )
}

export const switchStyles = `
.dsh-cs-switch {
  box-sizing: border-box;
  position: relative;
  flex: 0 0 auto;
  width: 36px;
  height: 20px;
  padding: 2px;
  border: 0;
  border-radius: 999px;
  corner-shape: round;
  background: var(--dsw-alias-border-l3);
  cursor: pointer;
}

.dsh-cs-switch[aria-checked='true'] {
  background: var(--dsw-alias-brand-primary);
}

.dsh-cs-switch:disabled {
  cursor: default;
  opacity: 0.5;
}

.dsh-cs-switch:focus-visible {
  outline: var(--dsw-focus-ring-width) solid var(--dsw-focus-ring-color, var(--dsw-alias-state-business-primary));
  outline-offset: 2px;
}

.dsh-cs-switch-thumb {
  display: block;
  width: 16px;
  height: 16px;
  border-radius: 50%;
  corner-shape: round;
  background: var(--dsw-alias-label-primary-foreground);
  transition: transform 120ms ease;
}

.dsh-cs-switch[aria-checked='false'] .dsh-cs-switch-thumb {
  background: var(--dsw-alias-switch-thumb);
}

.dsh-cs-switch[aria-checked='true'] .dsh-cs-switch-thumb {
  transform: translateX(16px);
}

@media (prefers-reduced-motion: reduce) {
  .dsh-cs-switch-thumb {
    transition: none;
  }
}
`
