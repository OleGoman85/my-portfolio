'use client'
import { useEffect, useRef } from 'react'

type CursorGlowProps = {
  size?: number
  opacity?: number
  follow?: number
}

export default function CursorGlow({
  size = 220,
  opacity = 0.2,
  follow = 0.15,
}: CursorGlowProps) {
  const ref = useRef<HTMLDivElement | null>(null)

  useEffect(() => {
    const el = ref.current
    if (!el) return

    const isTouch = window.matchMedia('(pointer: coarse)').matches
    if (isTouch) {
      el.style.display = 'none'
      return
    }

    let x = window.innerWidth / 2
    let y = window.innerHeight / 2
    let tx = x,
      ty = y
    let raf = 0

    const onMove = (e: MouseEvent) => {
      tx = e.clientX
      ty = e.clientY
      if (!raf) raf = requestAnimationFrame(tick)
    }

    const tick = () => {
      x += (tx - x) * follow
      y += (ty - y) * follow

      const halfW = el.offsetWidth / 2
      const halfH = el.offsetHeight / 2

      el.style.transform = `translate3d(${x - halfW}px, ${y - halfH}px, 0)`
      raf = requestAnimationFrame(tick)

      if (Math.abs(tx - x) < 0.05 && Math.abs(ty - y) < 0.05) {
        cancelAnimationFrame(raf)
        raf = 0
      }
    }

    window.addEventListener('mousemove', onMove, { passive: true })
    return () => {
      window.removeEventListener('mousemove', onMove)
      if (raf) cancelAnimationFrame(raf)
    }
  }, [follow])

  const style: React.CSSProperties = {
    width: size,
    height: size,
    opacity,
  }

  return (
    <div
      aria-hidden
      ref={ref}
      style={style}
      className="
        fixed top-0 left-0 z-20 pointer-events-none
        rounded-full will-change-transform
        mix-blend-screen
        transition-opacity duration-300
        bg-[radial-gradient(circle,rgba(125,211,252,0.55)_0%,rgba(59,130,246,0.22)_26%,transparent_56%)]
      "
    />
  )
}
