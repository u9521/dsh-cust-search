import { useRef, type ReactNode } from 'react'
import { Button } from './Button.tsx'
import { IconWarningTriangle } from './Icons.tsx'
import { Modal } from './Modal.tsx'

export interface ConfirmDialogProps {
  open: boolean
  title: ReactNode
  description?: ReactNode
  children?: ReactNode
  cancelLabel: string
  confirmLabel: string
  closeLabel: string
  busy?: boolean
  onCancel: () => void
  onConfirm: () => void
  maxWidth?: number
}

/**
 * L2 confirmation dialog built on {@link Modal}.
 * Initial focus lands on Cancel so accidental Enter/Space cannot confirm.
 */
export function ConfirmDialog({
  open,
  title,
  description,
  children,
  cancelLabel,
  confirmLabel,
  closeLabel,
  busy = false,
  onCancel,
  onConfirm,
  maxWidth = 480,
}: ConfirmDialogProps) {
  const cancelButtonRef = useRef<HTMLButtonElement | null>(null)

  return (
    <Modal
      open={open}
      onClose={onCancel}
      title={title}
      titleIcon={<IconWarningTriangle />}
      closeLabel={closeLabel}
      dismissible={!busy}
      initialFocusRef={cancelButtonRef}
      maxWidth={maxWidth}
      footer={
        <>
          <Button
            ref={cancelButtonRef}
            variant="secondary"
            size="md"
            disabled={busy}
            onClick={onCancel}
          >
            {cancelLabel}
          </Button>
          <Button variant="danger" size="md" loading={busy} onClick={onConfirm}>
            {confirmLabel}
          </Button>
        </>
      }
    >
      {description !== undefined && description !== null ? (
        <p className="dsh-cs-modal-desc">{description}</p>
      ) : null}
      {children}
    </Modal>
  )
}

export const confirmDialogStyles = `
.dsh-cs-confirm-list {
  margin: 0;
  padding: 0;
  list-style: none;
  border: 0.5px solid var(--dsw-alias-border-l3);
  border-radius: var(--dsw-radius-md);
  background: var(--dsw-alias-bg-layer-1);
}

.dsh-cs-confirm-item {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
  padding: 8px 12px;
  font-size: 13px;
  line-height: 20px;
}

.dsh-cs-confirm-item + .dsh-cs-confirm-item {
  border-top: 0.5px solid var(--dsw-alias-border-l3);
}

.dsh-cs-confirm-engine {
  font-weight: 500;
  color: var(--dsw-alias-label-primary);
}

.dsh-cs-confirm-keyref {
  font-family: var(--ds-font-family-code);
  font-size: 12px;
  line-height: 18px;
  color: var(--dsw-alias-label-secondary);
}

.dsh-cs-confirm-note {
  margin: 0;
  padding: 8px 12px;
  border: 0.5px solid color-mix(in srgb, var(--dsw-alias-state-warn-primary) 28%, transparent);
  border-radius: var(--dsw-radius-md);
  background: color-mix(in srgb, var(--dsw-alias-state-warn-primary) 8%, transparent);
  font-size: 12px;
  line-height: 18px;
  color: var(--dsw-alias-label-secondary);
}
`
