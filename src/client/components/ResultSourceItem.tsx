import { useState } from 'react'
import type { WebSearchSource } from '../../types.ts'
import { useI18n } from '../i18n.ts'
import { Button } from '../ui/Button.tsx'
import { IconExternalLink } from '../ui/Icons.tsx'

export interface ResultSourceItemProps {
  source: WebSearchSource
}

const LONG_TEXT_THRESHOLD = 180

export function ResultSourceItem({ source }: ResultSourceItemProps) {
  const { t } = useI18n()
  const [expanded, setExpanded] = useState(false)

  const summary = source.summary?.trim() || ''
  const snippet = source.snippet?.trim() || ''
  const primaryText = summary || snippet
  const hasDistinctSecondary =
    Boolean(summary && snippet) && summary !== snippet
  const isLong = primaryText.length > LONG_TEXT_THRESHOLD
  const canToggle = isLong || hasDistinctSecondary

  return (
    <li className="dsh-cs-source-item">
      <div className="dsh-cs-source-head">
        <a
          href={source.url}
          target="_blank"
          rel="noopener noreferrer"
          className="dsh-cs-source-title"
        >
          <span>{source.title || source.url}</span>
          <IconExternalLink size={12} />
        </a>
        {source.publishedAt ? (
          <span className="dsh-cs-source-date">{source.publishedAt}</span>
        ) : null}
      </div>

      <div className="dsh-cs-source-url" title={source.url}>
        {source.url}
      </div>

      {primaryText ? (
        <p
          className={
            !expanded && isLong
              ? 'dsh-cs-source-text dsh-cs-source-text--clamped'
              : 'dsh-cs-source-text'
          }
        >
          {primaryText}
        </p>
      ) : null}

      {expanded && hasDistinctSecondary ? (
        <div className="dsh-cs-source-secondary">
          <span className="dsh-cs-source-secondary-label">
            {t('test.snippetLabel')}
          </span>
          <p className="dsh-cs-source-text">{snippet}</p>
        </div>
      ) : null}

      {canToggle ? (
        <Button
          variant="ghost"
          size="sm"
          className="dsh-cs-source-toggle"
          aria-expanded={expanded}
          onClick={() => setExpanded((prev) => !prev)}
        >
          {expanded ? t('test.collapseText') : t('test.expandText')}
        </Button>
      ) : null}
    </li>
  )
}
