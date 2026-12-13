import * as React from 'react'
import {
  IconCheckOutlineRegular,
  IconLoadingOutlineRegular,
  IconSearchOutlineRegular,
  IconWarningOutlineRegular,
} from './common/Icons.ts'
import { useI18n } from '../i18n.ts'
import type { ConfigNotice } from '../settings/useConfigDraft.ts'

const e = React.createElement

export interface FooterBarProps {
  onSave: () => void
  saving: boolean
  onOpenTestSearch: () => void
  notice?: ConfigNotice | null
  enabledCount: number
  totalCount?: number
}

export function FooterBar({
  onSave,
  saving,
  onOpenTestSearch,
  notice,
  enabledCount,
  totalCount,
}: FooterBarProps): React.ReactElement {
  const { t } = useI18n()

  const noticeClass = notice?.kind ?? 'success'
  const NoticeIcon =
    notice?.kind === 'error' || notice?.kind === 'warning'
      ? IconWarningOutlineRegular
      : IconCheckOutlineRegular

  const countText =
    totalCount !== undefined
      ? t('footer.enabledCountRatio', {
          enabled: enabledCount,
          total: totalCount,
        })
      : t('footer.enabledCount', { count: enabledCount })

  return e(
    'div',
    { className: 'dsh-cs-footer' },
    // Left side: Status message or enabled count
    e(
      'div',
      { className: 'dsh-cs-footer-left' },
      notice
        ? e(
            'div',
            { className: `dsh-cs-footer-notice ${noticeClass}` },
            e(NoticeIcon, { size: 14 }),
            e('span', null, notice.text),
          )
        : e('span', { className: 'dsh-cs-footer-count' }, countText),
    ),
    // Right side: Action buttons
    e(
      'div',
      { className: 'dsh-cs-footer-right' },
      e(
        'button',
        {
          type: 'button',
          className: 'dsh-cs-btn secondary',
          onClick: onOpenTestSearch,
          title: t('footer.testSearch'),
        },
        e(IconSearchOutlineRegular, { size: 14 }),
        e('span', null, t('footer.testSearch')),
      ),
      e(
        'button',
        {
          type: 'button',
          className: 'dsh-cs-btn primary',
          onClick: onSave,
          disabled: saving,
        },
        saving
          ? e(IconLoadingOutlineRegular, { size: 14, className: 'dsh-cs-spin' })
          : null,
        e('span', null, saving ? t('footer.saving') : t('footer.save')),
      ),
    ),
  )
}
