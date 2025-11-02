import { useEffect, useRef } from 'react'

export function CoherenceGraph() {
  const canvasRef = useRef<HTMLCanvasElement>(null)

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return

    const ctx = canvas.getContext('2d')
    if (!ctx) return

    const resize = () => {
      canvas.width = canvas.offsetWidth * window.devicePixelRatio
      canvas.height = canvas.offsetHeight * window.devicePixelRatio
      ctx.scale(window.devicePixelRatio, window.devicePixelRatio)
    }
    resize()
    window.addEventListener('resize', resize)

    let offset = 0
    const bars = 40
    const barWidth = canvas.offsetWidth / bars

    const animate = () => {
      ctx.clearRect(0, 0, canvas.offsetWidth, canvas.offsetHeight)
      
      offset += 0.5
      if (offset > canvas.offsetHeight) offset = 0

      for (let i = 0; i < bars; i++) {
        const x = i * barWidth
        const noise = Math.sin((i * 0.3) + (Date.now() * 0.001)) * 0.3 + 0.7
        const height = (Math.sin((i * 0.1) + (offset * 0.01)) * 0.5 + 0.5) * canvas.offsetHeight * 0.4 * noise
        
        const gradient = ctx.createLinearGradient(x, canvas.offsetHeight - height, x, canvas.offsetHeight)
        gradient.addColorStop(0, 'oklch(0.75 0.15 200 / 0.15)')
        gradient.addColorStop(1, 'oklch(0.75 0.15 200 / 0.02)')
        
        ctx.fillStyle = gradient
        ctx.fillRect(x, canvas.offsetHeight - height, barWidth - 2, height)
      }

      requestAnimationFrame(animate)
    }
    animate()

    return () => {
      window.removeEventListener('resize', resize)
    }
  }, [])

  return (
    <canvas
      ref={canvasRef}
      className="absolute inset-0 w-full h-full"
    />
  )
}
