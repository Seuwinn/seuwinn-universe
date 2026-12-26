import { useEffect, useRef } from 'react'

const width = 1600
const height = 900
const constellations = [
  [[827, 257], [855, 228], [887, 220], [910, 198], [945, 210], [988, 176]],
  [[1210, 105], [1250, 131], [1290, 127], [1334, 153], [1377, 132]],
] as const

function drawSky(context: CanvasRenderingContext2D) {
  context.clearRect(0, 0, width, height)
  context.strokeStyle = '#ded5ef4d'
  context.fillStyle = '#ded5ef85'
  context.lineWidth = 1.2

  for (const stars of constellations) {
    const [[firstX, firstY], ...remaining] = stars

    context.beginPath()
    context.moveTo(firstX, firstY)
    for (const [x, y] of remaining) context.lineTo(x, y)
    context.stroke()

    for (const [x, y] of stars) {
      context.beginPath()
      context.arc(x, y, 2.35, 0, Math.PI * 2)
      context.fill()
    }
  }
}

export function SkyDrawings() {
  const canvas = useRef<HTMLCanvasElement>(null)

  useEffect(() => {
    const context = canvas.current?.getContext('2d')
    if (context) drawSky(context)
  }, [])

  return <canvas className="sky-drawings" ref={canvas} width={width} height={height} aria-hidden="true" />
}
