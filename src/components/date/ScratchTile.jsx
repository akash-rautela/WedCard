import { useCallback, useEffect, useRef, useState } from 'react'

const REVEAL_THRESHOLD = 0.42
const BRUSH_RADIUS = 14

function checkCanvasSupport() {
  if (typeof document === 'undefined') return true
  try {
    return Boolean(document.createElement('canvas').getContext('2d'))
  } catch {
    return false
  }
}

/**
 * Single square scratch-to-reveal tile using HTML Canvas over accessible DOM text.
 * Supports finger touch (Android/iOS) and desktop mouse, plus force-reveal fallback.
 */
export function ScratchTile({
  label,
  value,
  scratchHint = 'SCRATCH',
  forceRevealed,
  onReveal,
}) {
  const canvasRef = useRef(null)
  const isDrawingRef = useRef(false)
  const lastPointRef = useRef(null)
  const moveCounterRef = useRef(0)
  const [isScratched, setIsScratched] = useState(false)
  const [canvasSupported] = useState(checkCanvasSupport)

  const isRevealed = isScratched || forceRevealed

  const markScratched = useCallback(() => {
    setIsScratched((prev) => {
      if (prev) return prev
      onReveal?.()
      return true
    })
  }, [onReveal])

  // Paint brushed antique-gold foil surface onto the canvas
  useEffect(() => {
    if (!canvasSupported) return
    const canvas = canvasRef.current
    if (!canvas) return

    const ctx = canvas.getContext('2d', { willReadFrequently: true })
    if (!ctx) return

    const rect = canvas.getBoundingClientRect()
    const size = Math.max(Math.round(rect.width || 110), 96)
    const dpr = Math.min(window.devicePixelRatio || 1, 2)

    canvas.width = size * dpr
    canvas.height = size * dpr
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0)

    // Metallic champagne/antique gold gradient
    const foil = ctx.createLinearGradient(0, 0, size, size)
    foil.addColorStop(0, '#9c7d44')
    foil.addColorStop(0.28, '#e6c886')
    foil.addColorStop(0.55, '#c89f55')
    foil.addColorStop(0.8, '#efd497')
    foil.addColorStop(1, '#8c6d38')
    ctx.fillStyle = foil
    ctx.fillRect(0, 0, size, size)

    // Subtle brushed foil sheen lines
    ctx.strokeStyle = 'rgba(255, 248, 224, 0.16)'
    ctx.lineWidth = 1
    for (let i = -size; i < size * 2; i += 8) {
      ctx.beginPath()
      ctx.moveTo(i, 0)
      ctx.lineTo(i + size * 0.45, size)
      ctx.stroke()
    }

    // Inner ornamental hairline border
    ctx.strokeStyle = 'rgba(24, 18, 10, 0.35)'
    ctx.lineWidth = 1.2
    ctx.strokeRect(6, 6, size - 12, size - 12)

    // Subtle "SCRATCH" micro-caption on foil
    ctx.fillStyle = 'rgba(22, 16, 8, 0.65)'
    ctx.font = '600 10px "Cormorant Garamond", "Noto Serif Devanagari", Georgia, serif'
    ctx.textAlign = 'center'
    ctx.textBaseline = 'middle'
    ctx.fillText(scratchHint, size / 2, size / 2)
  }, [canvasSupported, scratchHint])

  const getLocalPoint = (event) => {
    const canvas = canvasRef.current
    if (!canvas) return null
    const rect = canvas.getBoundingClientRect()
    return {
      x: event.clientX - rect.left,
      y: event.clientY - rect.top,
    }
  }

  const eraseStroke = (from, to) => {
    const canvas = canvasRef.current
    if (!canvas) return
    const ctx = canvas.getContext('2d', { willReadFrequently: true })
    if (!ctx) return

    ctx.save()
    ctx.globalCompositeOperation = 'destination-out'
    ctx.lineCap = 'round'
    ctx.lineJoin = 'round'
    ctx.lineWidth = BRUSH_RADIUS * 2

    ctx.beginPath()
    if (from) {
      ctx.moveTo(from.x, from.y)
      ctx.lineTo(to.x, to.y)
    } else {
      ctx.arc(to.x, to.y, BRUSH_RADIUS, 0, Math.PI * 2)
      ctx.fill()
    }
    ctx.stroke()
    ctx.restore()
  }

  const evaluateScratchProgress = () => {
    const canvas = canvasRef.current
    if (!canvas) return
    const ctx = canvas.getContext('2d', { willReadFrequently: true })
    if (!ctx) return

    const { width, height } = canvas
    if (width === 0 || height === 0) return

    const pixels = ctx.getImageData(0, 0, width, height).data
    let transparent = 0
    let sampled = 0
    // Sample every 16th pixel for fast mid-range Android performance
    for (let i = 3; i < pixels.length; i += 64) {
      sampled += 1
      if (pixels[i] < 40) {
        transparent += 1
      }
    }

    if (sampled > 0 && transparent / sampled >= REVEAL_THRESHOLD) {
      markScratched()
    }
  }

  const handlePointerDown = (event) => {
    if (isRevealed) return
    const canvas = canvasRef.current
    if (canvas && event.pointerId !== undefined) {
      try {
        canvas.setPointerCapture(event.pointerId)
      } catch {
        // Ignore if pointer capture is unsupported
      }
    }
    isDrawingRef.current = true
    const pt = getLocalPoint(event)
    if (pt) {
      eraseStroke(null, pt)
      lastPointRef.current = pt
    }
  }

  const handlePointerMove = (event) => {
    if (!isDrawingRef.current || isRevealed) return
    const pt = getLocalPoint(event)
    if (!pt) return

    eraseStroke(lastPointRef.current, pt)
    lastPointRef.current = pt
    moveCounterRef.current += 1

    if (moveCounterRef.current % 6 === 0) {
      evaluateScratchProgress()
    }
  }

  const handlePointerEnd = () => {
    if (!isDrawingRef.current) return
    isDrawingRef.current = false
    lastPointRef.current = null
    evaluateScratchProgress()
  }

  const valueTextSize =
    String(value).length > 6
      ? 'text-[1.15rem] sm:text-xl'
      : 'text-2xl sm:text-[1.7rem]'

  return (
    <div className="relative aspect-square w-full overflow-hidden rounded-sm border border-[var(--color-gold-border)] bg-[radial-gradient(circle_at_center,rgba(212,175,106,0.14)_0%,var(--color-panel)_75%)] shadow-[var(--shadow-gold-glow)] select-none">
      {/* Revealed accessible DOM date underneath foil */}
      <div className="flex h-full w-full flex-col items-center justify-center px-2 text-center">
        <span className="tracked-caps text-[0.62rem] text-[var(--color-gold)]">
          {label}
        </span>
        <span
          className={`mt-1 font-serif-editorial font-semibold leading-tight text-[var(--color-gold-bright)] ${valueTextSize}`}
        >
          {value}
        </span>
      </div>

      {/* Interactive gold scratch-off foil */}
      {canvasSupported && (
        <canvas
          ref={canvasRef}
          onPointerDown={handlePointerDown}
          onPointerMove={handlePointerMove}
          onPointerUp={handlePointerEnd}
          onPointerCancel={handlePointerEnd}
          aria-label={`Scratch card for wedding ${label.toLowerCase()}`}
          style={{ touchAction: 'none' }}
          className={`absolute inset-0 h-full w-full cursor-grab transition-opacity duration-500 active:cursor-grabbing ${
            isRevealed ? 'pointer-events-none opacity-0' : 'opacity-100'
          }`}
        />
      )}
    </div>
  )
}
