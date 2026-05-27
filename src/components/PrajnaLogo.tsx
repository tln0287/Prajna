/**
 * PrajnaLogo
 *
 * Always renders the real /public/plogo.png at its original colours.
 *
 * variant="color"  → bare image, for white/light backgrounds
 * variant="white"  → image inside a white pill, for dark backgrounds
 *                    (keeps brand orange crisp instead of inverting)
 *
 * Sizing: pass a Tailwind height class string, e.g. "h-9" or "h-8 sm:h-10".
 * Width is always `w-auto` so aspect ratio is preserved.
 */

interface Props {
  /** Tailwind height string, e.g. "h-9" or "h-8 sm:h-10" */
  h?: string
  className?: string
  variant?: 'color' | 'white'
}

export default function PrajnaLogo({
  h = 'h-10',
  className = '',
  variant = 'color',
}: Props) {
  const img = (
    <img
      src="/plogo.png"
      alt="Prajna Resources Pvt LTD"
      className={`${h} w-auto object-contain select-none block`}
      draggable={false}
    />
  )

  if (variant === 'white') {
    /* White rounded pill so the original orange logo stays legible on dark bgs */
    return (
      <span
        className={`inline-flex items-center justify-center bg-white rounded-xl px-2 py-1 shadow-sm flex-shrink-0 ${className}`}
      >
        {img}
      </span>
    )
  }

  return (
    <span className={`inline-flex items-center flex-shrink-0 ${className}`}>
      {img}
    </span>
  )
}
