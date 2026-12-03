// webview/editor/components/SourceToggle.tsx
import { useCallback } from 'react'
import { Code2 } from 'lucide'
import { LucideIcon } from './LucideIcon'

/** Opens the current file as markdown source beside the editor. */
export function SourceToggle() {
  const onClick = useCallback(() => {
    window.vscode?.postMessage({ type: 'openSourceView' })
  }, [])

  return (
    <button
      type="button"
      className="editor-floating-btn"
      onClick={onClick}
      title="View markdown source (opens beside)"
      aria-label="View markdown source"
    >
      <LucideIcon icon={Code2} size={14} strokeWidth={2} />
    </button>
  )
}
