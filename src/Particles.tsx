import { useEffect, useRef } from 'react'

export function Particles() {
  const ref = useRef<HTMLCanvasElement>(null)
  useEffect(() => {
    const canvas = ref.current!
    const ctx = canvas.getContext('2d')
    if (!ctx) return
    const motion = matchMedia('(prefers-reduced-motion: reduce), (pointer: coarse), (hover: none)')
    let dots: {x:number, y:number, drift:number, radius:number, vx:number, vy:number}[] = []
    let frame = 0, previous = 0
    let pointer: {x:number,y:number} | null = null
    function size() {
      const ratio = Math.min(devicePixelRatio, 2)
      canvas.width = innerWidth * ratio
      canvas.height = innerHeight * ratio
      ctx!.setTransform(ratio, 0, 0, ratio, 0, 0)
      dots = Array.from({length: Math.min(600, Math.ceil(innerWidth * innerHeight / 2400))}, () =>
        ({x: Math.random()*innerWidth, y: Math.random()*innerHeight, radius: 1.5 + Math.random() + Math.random(), drift: Math.random()*0.15+0.1, vx:0, vy:0}))
    }
    function draw(time: number) {
      const dt = Math.min(2, (time - previous)/16.67)
      previous = time
      ctx!.clearRect(0,0,innerWidth,innerHeight)
      ctx!.fillStyle = 'rgba(255,255,255,.68)'
      for (const dot of dots) {
        if (pointer) {
          const dx = dot.x-pointer.x, dy = dot.y-pointer.y
          const distance = Math.hypot(dx,dy)
          if (distance < 95 && distance > 0) {
            const force = (1-distance/95)*0.85*dt
            dot.vx += dx/distance*force
            dot.vy += dy/distance*force
          }
        }
        dot.vx *= 0.91**dt
        dot.vy *= 0.91**dt
        dot.x = (dot.x + (dot.vx+dot.drift)*dt + innerWidth)%innerWidth
        dot.y = (dot.y + (dot.vy-dot.drift/2)*dt + innerHeight)%innerHeight
        ctx!.beginPath()
        ctx!.arc(dot.x,dot.y,dot.radius,0,Math.PI*2)
        ctx!.fill()
      }
      if (!motion.matches) frame = requestAnimationFrame(draw)
    }
    function restart() {
      cancelAnimationFrame(frame)
      pointer = null
      size()
      if (!document.hidden) {
        previous = performance.now()
        draw(previous)
      }
    }
    function move(e: PointerEvent) { pointer = e.pointerType === 'mouse' ? {x:e.clientX,y:e.clientY} : null }
    function leave() { pointer = null }
    function tapZone(event: PointerEvent) {
      if (event.pointerType !== 'touch' || !(event.target instanceof Element)) return
      if (!event.target.closest('#test-zone') || matchMedia('(prefers-reduced-motion: reduce)').matches) return
      for (const dot of dots) {
        const dx = dot.x - event.clientX, dy = dot.y - event.clientY
        const distance = Math.hypot(dx, dy)
        if (distance > 0 && distance < 95) {
          const offset = 30 * (1 - distance / 95) / distance
          dot.x += dx * offset
          dot.y += dy * offset
        }
      }
      if (motion.matches) draw(previous)
    }
    restart()
    window.addEventListener('resize', restart)
    window.addEventListener('pointermove', move)
    window.addEventListener('pointerup', tapZone)
    document.addEventListener('pointerleave', leave)
    document.addEventListener('visibilitychange', restart)
    motion.addEventListener('change', restart)
    return () => {
      cancelAnimationFrame(frame)
      window.removeEventListener('resize', restart)
      window.removeEventListener('pointermove', move)
      window.removeEventListener('pointerup', tapZone)
      document.removeEventListener('pointerleave', leave)
      document.removeEventListener('visibilitychange', restart)
      motion.removeEventListener('change', restart)
    }
  }, [])
  return <canvas className="particles" ref={ref} aria-hidden="true"/>
}
