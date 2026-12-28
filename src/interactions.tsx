import { useEffect, useRef } from 'react'
import './interactions.css'
import { LanguageToggle } from './i18n'

/**
 * Ambient interactions layer (added 2026-12-25).
 * - Stardust trail follows the pointer.
 * - The explorer illustration parallaxes gently with the pointer.
 * Navigation guidance (hint text, floating planets) lives in interactions.css.
 * This component renders only a fixed overlay and never alters page content.
 */
export function Interactions() {
  const canvasRef = useRef<HTMLCanvasElement>(null)

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return
    const ctx = canvas.getContext('2d')
    if (!ctx) return

    let raf = 0
    type Particle = { x: number; y: number; vx: number; vy: number; life: number; size: number }
    const particles: Particle[] = []

    const resize = () => {
      canvas.width = window.innerWidth
      canvas.height = window.innerHeight
    }
    resize()
    window.addEventListener('resize', resize)

    const onMove = (e: PointerEvent) => {
      for (let i = 0; i < 2; i++) {
        particles.push({
          x: e.clientX + (Math.random() - 0.5) * 14,
          y: e.clientY + (Math.random() - 0.5) * 14,
          vx: (Math.random() - 0.5) * 0.6,
          vy: Math.random() * 0.7 + 0.2,
          life: 1,
          size: Math.random() * 2 + 0.6,
        })
      }
      if (particles.length > 220) particles.splice(0, particles.length - 220)

      const explorer = document.querySelector<HTMLElement>('.explorer')
      if (explorer) {
        const dx = (e.clientX / window.innerWidth - 0.5) * 14
        const dy = (e.clientY / window.innerHeight - 0.5) * 10
        explorer.style.transform = `translate(${dx}px, ${dy}px)`
      }
    }
    window.addEventListener('pointermove', onMove)

    const tick = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height)
      for (let i = particles.length - 1; i >= 0; i--) {
        const p = particles[i]
        p.x += p.vx
        p.y += p.vy
        p.life -= 0.016
        if (p.life <= 0) {
          particles.splice(i, 1)
          continue
        }
        ctx.beginPath()
        ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2)
        ctx.fillStyle = `rgba(255, 224, 150, ${p.life * 0.85})`
        ctx.fill()
      }
      raf = requestAnimationFrame(tick)
    }
    raf = requestAnimationFrame(tick)

    return () => {
      cancelAnimationFrame(raf)
      window.removeEventListener('resize', resize)
      window.removeEventListener('pointermove', onMove)
    }
  }, [])

  return (
    <>
      <canvas ref={canvasRef} className="stardust-canvas" aria-hidden="true" />
      <LanguageToggle />
    </>
  )
}
