import {
  forwardRef,
  useRef,
  type InputHTMLAttributes,
  type KeyboardEvent as ReactKeyboardEvent,
} from 'react'
import { IconClose, IconSearch } from './Icons.tsx'

export interface SearchInputProps extends Omit<
  InputHTMLAttributes<HTMLInputElement>,
  'value' | 'onChange' | 'size'
> {
  value: string
  onChange: (value: string) => void
  clearLabel: string
  size?: 'sm' | 'md' | 'lg'
  onClear?: () => void
  onSubmit?: () => void
  wrapperClassName?: string
}

export const SearchInput = forwardRef<HTMLInputElement, SearchInputProps>(
  function SearchInput(
    {
      value,
      onChange,
      clearLabel,
      size = 'lg',
      onClear,
      onSubmit,
      wrapperClassName,
      className,
      disabled,
      onKeyDown,
      ...rest
    },
    ref,
  ) {
    const localRef = useRef<HTMLInputElement | null>(null)
    const setRefs = (node: HTMLInputElement | null): void => {
      localRef.current = node
      if (typeof ref === 'function') ref(node)
      else if (ref !== null) ref.current = node
    }

    const handleKeyDown = (
      event: ReactKeyboardEvent<HTMLInputElement>,
    ): void => {
      onKeyDown?.(event)
      if (event.defaultPrevented) return
      if (event.key === 'Escape') {
        event.preventDefault()
        if (value.length > 0) {
          onChange('')
          onClear?.()
        } else {
          localRef.current?.blur()
        }
      } else if (event.key === 'Enter' && onSubmit) {
        event.preventDefault()
        onSubmit()
      }
    }

    const wrapperClasses = [
      'dsh-cs-search-box',
      size === 'sm'
        ? 'dsh-cs-search-box--sm'
        : size === 'md'
          ? 'dsh-cs-search-box--md'
          : 'dsh-cs-search-box--lg',
      wrapperClassName,
    ]
      .filter(Boolean)
      .join(' ')

    const inputClasses = ['dsh-cs-input', 'dsh-cs-search-input', className]
      .filter(Boolean)
      .join(' ')

    return (
      <div className={wrapperClasses}>
        <span className="dsh-cs-search-icon" aria-hidden="true">
          <IconSearch size={16} />
        </span>
        <input
          ref={setRefs}
          type="text"
          className={inputClasses}
          value={value}
          disabled={disabled}
          onChange={(event) => {
            onChange(event.target.value)
          }}
          onKeyDown={handleKeyDown}
          {...rest}
        />
        {value.length > 0 && !disabled ? (
          <button
            type="button"
            className="dsh-cs-search-clear"
            aria-label={clearLabel}
            onClick={() => {
              onChange('')
              onClear?.()
              localRef.current?.focus()
            }}
          >
            <IconClose size={12} strokeWidth={1.5} />
          </button>
        ) : null}
      </div>
    )
  },
)

export const searchInputStyles = `
.dsh-cs-input {
  box-sizing: border-box;
  width: 100%;
  height: 32px;
  padding: 0 12px;
  border: 0.5px solid var(--dsw-alias-border-l4);
  border-radius: var(--dsw-radius-md);
  background: var(--dsw-alias-bg-layer-1);
  color: var(--dsw-alias-label-primary);
  font-family: inherit;
  font-size: 13px;
  line-height: 20px;
  outline: none;
  transition: border-color var(--ds-transition-duration-fast) var(--ds-ease-in-out);
}

.dsh-cs-input::placeholder {
  color: var(--dsw-alias-label-tertiary);
}

.dsh-cs-input:focus-visible {
  outline: var(--dsw-focus-ring-width) solid var(--dsw-focus-ring-color, var(--dsw-alias-state-business-primary));
  outline-offset: 0px;
}

.dsh-cs-input:disabled {
  opacity: 0.5;
  cursor: not-allowed;
}

.dsh-cs-input--sm {
  height: 28px;
  padding: 0 8px;
  font-size: 12px;
  line-height: 18px;
  border-radius: var(--dsw-radius-sm);
}

.dsh-cs-input--invalid {
  border-color: var(--dsw-alias-state-error-primary);
}

.dsh-cs-search-box {
  position: relative;
  display: inline-flex;
  align-items: center;
  flex: 1 1 280px;
  min-width: 0;
}

.dsh-cs-search-icon {
  position: absolute;
  left: 12px;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  color: var(--dsw-alias-label-tertiary);
  pointer-events: none;
}

.dsh-cs-search-input {
  padding-left: 36px;
  padding-right: 32px;
}

.dsh-cs-search-box--sm .dsh-cs-search-input {
  height: 28px;
  font-size: 12px;
  line-height: 18px;
  border-radius: var(--dsw-radius-sm);
}

.dsh-cs-search-box--md .dsh-cs-search-input {
  height: 32px;
}

.dsh-cs-search-box--lg .dsh-cs-search-input {
  height: 40px;
  font-size: 14px;
  line-height: 20px;
  border-radius: var(--dsw-radius-lg);
}

.dsh-cs-search-clear {
  position: absolute;
  right: 8px;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 20px;
  height: 20px;
  padding: 0;
  border: 0;
  border-radius: 999px;
  background: transparent;
  color: var(--dsw-alias-label-tertiary);
  cursor: pointer;
}

@media (hover: hover) {
  .dsh-cs-search-clear:hover {
    background: var(--dsw-alias-interactive-bg-hover);
    color: var(--dsw-alias-label-primary);
  }
}

.dsh-cs-search-clear:focus-visible {
  outline: var(--dsw-focus-ring-width) solid var(--dsw-focus-ring-color, var(--dsw-alias-state-business-primary));
  outline-offset: 1px;
}

@container cust-search (max-width: 500px) {
  .dsh-cs-search-box {
    width: 100%;
    flex-basis: auto;
  }
}

@media (pointer: coarse) {
  .dsh-cs-input {
    font-size: 16px;
  }
}

@media (prefers-reduced-motion: reduce) {
  .dsh-cs-input {
    transition: none;
  }
}
`
