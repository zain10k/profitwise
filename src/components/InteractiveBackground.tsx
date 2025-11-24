import { useEffect, useRef, useState } from 'react'

interface Pointer {
  x: number
  y: number
}

export default function InteractiveBackground() {
  const [pointer, setPointer] = useState<Pointer>({ x: 0, y: 0 })
  const [viewport, setViewport] = useState({ w: 0, h: 0 })
  const rafRef = useRef<number>()

  useEffect(() => {
    const syncViewport = () =>
      setViewport({
        w: window.innerWidth,
        h: window.innerHeight,
      })

    syncViewport()
    window.addEventListener('resize', syncViewport)

    const handleMove = (event: MouseEvent) => {
      const { clientX, clientY } = event
      if (rafRef.current) cancelAnimationFrame(rafRef.current)
      rafRef.current = requestAnimationFrame(() => {
        setPointer({ x: clientX, y: clientY })
      })
    }

    window.addEventListener('mousemove', handleMove)

    return () => {
      window.removeEventListener('resize', syncViewport)
      window.removeEventListener('mousemove', handleMove)
      if (rafRef.current) cancelAnimationFrame(rafRef.current)
    }
  }, [])

  const centerX = viewport.w * 0.5 || 0
  const centerY = viewport.h * 0.4 || 0
  const parallaxX = (pointer.x - centerX) * 0.05
  const parallaxY = (pointer.y - centerY) * 0.05

  return (
    <div className="pointer-events-none absolute inset-0 -z-10 overflow-hidden">
      <div className="noise-overlay" />
      <div
        className="orb-gradient"
        style={{
          transform: `translate3d(${pointer.x - 280}px, ${pointer.y - 280}px, 0)`,
        }}
      />
      <div
        className="cursor-orb"
        style={{
          transform: `translate3d(${pointer.x - 15}px, ${pointer.y - 15}px, 0)`,
        }}
      />
      <div
        className="saturn-wrap"
        style={{
          transform: `translate3d(calc(50vw - 200px + ${parallaxX}px), calc(35vh - 200px + ${parallaxY}px), 0)`,
        }}
      >
        <div className="saturn-core" />
        <div className="saturn-ring" />
      </div>
    </div>
  )
}



