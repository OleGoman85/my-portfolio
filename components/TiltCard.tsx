'use client'
import { HTMLAttributes, PropsWithChildren, useRef } from 'react'

type Props = PropsWithChildren<
  HTMLAttributes<HTMLDivElement> & { maxTilt?: number; glare?: boolean }
>

export default function TiltCard({
  children,
  className = '',
  maxTilt = 10,
  glare = true,
  ...rest
}: Props) {
  const ref = useRef<HTMLDivElement | null>(null)

  const onMouseMove = (e: React.MouseEvent) => {
    const el = ref.current!
    const rect = el.getBoundingClientRect()
    const px = (e.clientX - rect.left) / rect.width
    const py = (e.clientY - rect.top) / rect.height
    const rx = (py - 0.5) * (maxTilt * 4)
    const ry = (0.5 - px) * (maxTilt * 4)
    el.style.transform = `perspective(800px) 
							rotateX(${rx}deg) 
							rotateY(${ry}deg) 
							translateZ(0)`
    if (glare) {
      const glareEl = el.querySelector<HTMLDivElement>('[data-glare]')
      if (glareEl) {
        const angle =
          (Math.atan2(
            e.clientY - (rect.top + rect.height / 2),
            e.clientX - (rect.left + rect.width / 2)
          ) *
            180) /
            Math.PI +
          180
        glareEl.style.background = `conic-gradient(from ${angle}deg, 
									rgba(255,255,255,0.25), 
									transparent 30%)`
      }
    }
  }

  const onLeave = () => {
    const el = ref.current!
    el.style.transform =
      'perspective(800px) rotateX(0deg) rotateY(0deg) translateZ(0)'
    if (glare) {
      const glareEl = el.querySelector<HTMLDivElement>('[data-glare]')
      if (glareEl) glareEl.style.background = 'transparent'
    }
  }

  return (
    <div
      ref={ref}
      onMouseMove={onMouseMove}
      onMouseLeave={onLeave}
      className={[
        		`relative 
				will-change-transform 
				transition-transform 
				duration-200 
				ease-out`,
        className,
      ].join(' ')}
      {...rest}
    >
      {glare && (
        <div
          data-glare
          className="pointer-events-none 
		  			absolute 
					inset-0 
					rounded-2xl 
					opacity-60 
					mix-blend-soft-light"
          style={{ background: 'transparent' }}
        />
      )}
      {children}
    </div>
  )
}
