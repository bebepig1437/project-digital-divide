import { useEffect, useRef, useState } from 'react'
import { Check, Copy } from 'lucide-react'

async function copyText(text) {
  if (navigator.clipboard?.writeText) {
    await navigator.clipboard.writeText(text)
    return
  }
  const area = document.createElement('textarea')
  area.value = text
  area.setAttribute('readonly', '')
  area.style.position = 'fixed'
  area.style.top = '-9999px'
  document.body.appendChild(area)
  area.select()
  const ok = document.execCommand('copy')
  document.body.removeChild(area)
  if (!ok) throw new Error('Copy failed')
}

export default function CodeBlock({ label, source }) {
  const [status, setStatus] = useState('idle')
  const timerRef = useRef(null)

  useEffect(() => () => clearTimeout(timerRef.current), [])

  async function handleCopy() {
    clearTimeout(timerRef.current)
    try {
      await copyText(source)
      setStatus('copied')
      timerRef.current = setTimeout(() => setStatus('idle'), 1600)
    } catch {
      setStatus('failed')
      timerRef.current = setTimeout(() => setStatus('idle'), 1600)
    }
  }

  const copied = status === 'copied'

  return (
    <figure className="mt-3 min-w-0 max-w-full overflow-hidden rounded-[10px] border border-line bg-heading text-canvas dark:bg-canvas dark:text-heading">
      <figcaption className="flex min-w-0 items-center justify-between gap-3 border-b border-canvas/15 px-4 dark:border-heading/15">
        <span className="min-w-0 truncate py-2 font-mono text-[11px] font-medium text-canvas/70 dark:text-heading/65">
          {label}
        </span>
        <button
          type="button"
          onClick={handleCopy}
          aria-label={copied ? `${label} copied to clipboard` : `Copy ${label} code`}
          className="inline-flex min-h-[44px] flex-none items-center gap-1.5 rounded-lg px-2.5 text-xs font-semibold text-canvas/85 transition duration-150 hover:bg-canvas/10 hover:text-canvas active:scale-95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-canvas motion-reduce:transform-none dark:text-heading/85 dark:hover:bg-heading/10 dark:hover:text-heading dark:focus-visible:ring-heading"
        >
          {copied ? <Check size={14} aria-hidden="true" /> : <Copy size={14} aria-hidden="true" />}
          {copied ? 'Copied' : status === 'failed' ? 'Try again' : 'Copy'}
        </button>
      </figcaption>

      <div className="max-w-full overflow-x-auto">
        <pre className="px-4 py-4 text-left">
          <code className="block font-mono text-[12.5px] leading-relaxed sm:text-[13px]">
            {source}
          </code>
        </pre>
      </div>

      <span role="status" aria-live="polite" className="sr-only">
        {copied
          ? 'Code copied to clipboard.'
          : status === 'failed'
            ? 'Copy failed. Select the code and copy it manually.'
            : ''}
      </span>
    </figure>
  )
}
