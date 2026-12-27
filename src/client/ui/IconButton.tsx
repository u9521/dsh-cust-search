import { forwardRef, type ButtonHTMLAttributes, type ReactNode } from 'react'

export interface IconButtonProps extends Omit<
  ButtonHTMLAttributes<HTMLButtonElement>,
  'aria-label'
> {
  'aria-label': string
  danger?: boolean
  icon?: ReactNode
}

export const IconButton = forwardRef<HTMLButtonElement, IconButtonProps>(
  function IconButton(
    { danger = false, icon, children, type = 'button', className, ...rest },
    ref,
  ) {
    const classes = [
      'dsh-cs-icon-btn',
      danger ? 'dsh-cs-icon-btn--danger' : undefined,
      className,
    ]
      .filter(Boolean)
      .join(' ')

    return (
      <button ref={ref} type={type} className={classes} {...rest}>
        {icon ?? children}
      </button>
    )
  },
)

export const iconButtonStyles = `
.dsh-cs-icon-btn {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  flex: none;
  width: 28px;
  height: 28px;
  padding: 0;
  border: 0;
  border-radius: var(--dsw-radius-sm);
  background: transparent;
  color: var(--dsw-alias-label-secondary);
  cursor: pointer;
  transition: background-color var(--ds-transition-duration-fast) var(--ds-ease-in-out),
    color var(--ds-transition-duration-fast) var(--ds-ease-in-out);
}

@media (hover: hover) {
  .dsh-cs-icon-btn:hover:not(:disabled) {
    background: var(--dsw-alias-interactive-bg-hover);
    color: var(--dsw-alias-label-primary);
  }
}

.dsh-cs-icon-btn:active:not(:disabled) {
  background: var(--dsw-alias-interactive-bg-active);
}

.dsh-cs-icon-btn--danger {
  color: var(--dsw-alias-state-error-primary);
}

@media (hover: hover) {
  .dsh-cs-icon-btn--danger:hover:not(:disabled) {
    background: var(--dsw-alias-interactive-bg-hover-danger);
    color: var(--dsw-alias-state-error-primary);
  }
}

.dsh-cs-icon-btn:disabled {
  opacity: 0.4;
  cursor: not-allowed;
}

.dsh-cs-icon-btn:focus-visible {
  outline: var(--dsw-focus-ring-width) solid var(--dsw-focus-ring-color, var(--dsw-alias-state-business-primary));
  outline-offset: 1px;
}

@media (prefers-reduced-motion: reduce) {
  .dsh-cs-icon-btn {
    transition: none;
  }
}
`
