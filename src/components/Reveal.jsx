import { useInView } from '../hooks/useInView'

// Wraps children in a quiet fade + 8px lift when scrolled into view.
// `delay` (ms) staggers sibling reveals. Reduced motion is handled globally.
export default function Reveal({ children, delay = 0, className = '', as: Tag = 'div' }) {
  const [ref, inView] = useInView()

  return (
    <Tag
      ref={ref}
      style={{ transitionDelay: `${delay}ms` }}
      className={[
        'transition duration-300 ease-out motion-reduce:transition-none',
        inView ? 'translate-y-0 opacity-100' : 'translate-y-2 opacity-0',
        className,
      ].join(' ')}
    >
      {children}
    </Tag>
  )
}
