import {
  useEffect,
  useId,
  useLayoutEffect,
  useRef,
  type ReactNode,
  type RefObject,
} from 'react'
import { IconButton } from './IconButton.tsx'
import { IconClose } from './Icons.tsx'
import { useDocumentPortalComponent } from './PortalContext.tsx'
import { Z_INDEX } from './z-index.ts'

export interface ModalProps {
  open: boolean
  onClose: () => void
  title?: ReactNode
  titleIcon?: ReactNode
  closeLabel: string
  children: ReactNode
  footer?: ReactNode
  maxWidth?: number
  zIndex?: number
  dismissible?: boolean
  initialFocusRef?: RefObject<HTMLElement | null>
  className?: string
}

const FOCUSABLE_SELECTOR =
  'button:not([disabled]), [href], input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])'

const handledKeyEvents = new WeakSet<KeyboardEvent>()

function getFocusableElements(root: HTMLElement): HTMLElement[] {
  return Array.from(
    root.querySelectorAll<HTMLElement>(FOCUSABLE_SELECTOR),
  ).filter(
    (el) =>
      el.closest('[hidden]') === null &&
      el.getAttribute('aria-hidden') !== 'true',
  )
}

export function Modal({
  open,
  onClose,
  title,
  titleIcon,
  closeLabel,
  children,
  footer,
  maxWidth,
  zIndex = Z_INDEX.MODAL,
  dismissible = true,
  initialFocusRef,
  className,
}: ModalProps) {
  const titleId = useId()
  const dialogRef = useRef<HTMLDivElement | null>(null)
  const previousFocusRef = useRef<HTMLElement | null>(null)
  const wasOpenRef = useRef(false)
  const onCloseRef = useRef(onClose)
  onCloseRef.current = onClose
  const dismissibleRef = useRef(dismissible)
  dismissibleRef.current = dismissible
  const openRef = useRef(open)
  openRef.current = open

  const Portal = useDocumentPortalComponent()

  const handleDocumentKeyDown = useRef((event: KeyboardEvent): void => {
    if (!openRef.current || handledKeyEvents.has(event)) return
    handledKeyEvents.add(event)

    if (event.key === 'Escape') {
      if (dismissibleRef.current) {
        event.preventDefault()
        onCloseRef.current()
      }
      return
    }

    if (event.key !== 'Tab') return
    const root = dialogRef.current
    if (root === null) return
    const focusable = getFocusableElements(root)
    if (focusable.length === 0) {
      event.preventDefault()
      root.focus()
      return
    }
    const first = focusable[0]
    const last = focusable[focusable.length - 1]
    if (first === undefined || last === undefined) return
    const active = document.activeElement
    if (event.shiftKey) {
      if (
        active === first ||
        active === root ||
        active === null ||
        !root.contains(active)
      ) {
        event.preventDefault()
        last.focus()
      }
    } else if (active === last || active === null || !root.contains(active)) {
      event.preventDefault()
      first.focus()
    }
  }).current

  useLayoutEffect(() => {
    if (open && !wasOpenRef.current) {
      previousFocusRef.current =
        document.activeElement instanceof HTMLElement
          ? document.activeElement
          : null
      wasOpenRef.current = true
      const preferred = initialFocusRef?.current
      if (preferred && preferred.isConnected) {
        preferred.focus()
      } else if (dialogRef.current) {
        const focusable = getFocusableElements(dialogRef.current)
        if (focusable[0]) focusable[0].focus()
        else dialogRef.current.focus()
      }
      return
    }
    if (!open && wasOpenRef.current) {
      wasOpenRef.current = false
      const prev = previousFocusRef.current
      previousFocusRef.current = null
      if (prev && prev.isConnected) prev.focus()
    }
  }, [open, initialFocusRef])

  useEffect(() => {
    return () => {
      if (wasOpenRef.current) {
        wasOpenRef.current = false
        const prev = previousFocusRef.current
        previousFocusRef.current = null
        if (prev && prev.isConnected) prev.focus()
      }
    }
  }, [])

  if (!open) return null

  const dialogClasses = ['dsh-cs-modal-dialog', className]
    .filter(Boolean)
    .join(' ')

  const hasHeader = title !== undefined || titleIcon !== undefined

  return (
    <Portal onKeyDown={handleDocumentKeyDown}>
      <div
        className="dsh-cs-modal-root"
        role="presentation"
        style={zIndex !== Z_INDEX.MODAL ? { zIndex } : undefined}
        onKeyDown={(event) => {
          handleDocumentKeyDown(event.nativeEvent)
        }}
      >
        <div
          className="dsh-cs-modal-mask"
          aria-hidden="true"
          onClick={() => {
            if (dismissible) onClose()
          }}
        />
        <div
          ref={dialogRef}
          tabIndex={-1}
          className={dialogClasses}
          role="dialog"
          aria-modal="true"
          aria-labelledby={title !== undefined ? titleId : undefined}
          style={
            maxWidth !== undefined
              ? { width: `min(${maxWidth}px, 100%)` }
              : undefined
          }
        >
          {hasHeader ? (
            <div className="dsh-cs-modal-header">
              <h2 className="dsh-cs-modal-title" id={titleId}>
                {titleIcon !== undefined && titleIcon !== null ? (
                  <span className="dsh-cs-modal-title-icon" aria-hidden="true">
                    {titleIcon}
                  </span>
                ) : null}
                <span>{title}</span>
              </h2>
              <IconButton
                aria-label={closeLabel}
                disabled={!dismissible}
                onClick={() => {
                  if (dismissible) onClose()
                }}
                icon={<IconClose />}
              />
            </div>
          ) : null}
          <div className="dsh-cs-modal-body">{children}</div>
          {footer !== undefined && footer !== null ? (
            <div className="dsh-cs-modal-footer">{footer}</div>
          ) : null}
        </div>
      </div>
    </Portal>
  )
}

export const modalStyles = `
.dsh-cs-modal-root {
  pointer-events: auto;
  position: fixed;
  inset: 0;
  z-index: 1000;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: max(24px, var(--dsh-frame-overlay-top, 24px)) 24px;
}

.dsh-cs-modal-mask {
  position: absolute;
  inset: 0;
  backdrop-filter: var(--dsw-mask-blur);
}

.dsh-cs-modal-mask::after {
  content: '';
  position: absolute;
  inset: 0;
  background: var(--dsw-alias-bg-mask-1);
  animation: dsh-cs-modal-enter var(--ds-transition-duration) var(--ds-ease-in-out);
}

.dsh-cs-modal-dialog {
  position: relative;
  z-index: 1;
  display: flex;
  flex-direction: column;
  gap: 20px;
  width: min(480px, 100%);
  max-height: calc(100dvh - 48px);
  padding: 0 0 24px;
  overflow: hidden;
  border: 0;
  border-radius: var(--dsw-radius-panel);
  background: var(--dsw-alias-bg-layer-2);
  box-shadow: var(--dsw-elevation-prominent);
  animation: dsh-cs-modal-enter var(--ds-transition-duration) var(--ds-ease-in-out);
  font-family: var(--dsw-font-family, inherit);
  color: var(--dsw-alias-label-primary);
}

@keyframes dsh-cs-modal-enter {
  from { opacity: 0; }
  to { opacity: 1; }
}

.dsh-cs-modal-dialog:focus-visible {
  outline: none;
}

.dsh-cs-modal-header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
  flex: none;
  padding: 20px 24px 0;
}

.dsh-cs-modal-title {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  margin: 0;
  font-size: 16px;
  font-weight: 500;
  line-height: 24px;
  color: var(--dsw-alias-label-primary);
}

.dsh-cs-modal-title-icon {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  flex: none;
  color: var(--dsw-alias-state-warn-primary);
}

.dsh-cs-modal-body {
  display: flex;
  flex-direction: column;
  gap: 12px;
  flex: 1 1 auto;
  min-height: 0;
  padding: 0 24px;
  overflow-y: auto;
  overscroll-behavior: contain;
  --dsh-scrollbar-thumb: var(--dsw-alias-scrollbar-bg-l2);
  --dsh-scrollbar-thumb-hover: var(--dsw-alias-scrollbar-hover-l2);
}

.dsh-cs-modal-desc {
  margin: 0;
  font-size: 14px;
  line-height: 22px;
  color: var(--dsw-alias-label-secondary);
}

.dsh-cs-modal-footer {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: flex-end;
  gap: 8px;
  flex: none;
  padding: 0 24px;
}

@media (prefers-reduced-motion: reduce) {
  .dsh-cs-modal-mask::after,
  .dsh-cs-modal-dialog {
    animation: none;
  }
}
`
