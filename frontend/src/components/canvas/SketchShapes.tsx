import { useEffect, useRef } from 'react'
import rough from 'roughjs'

type Props = {
  width: number
  height: number
  color?: string
  fill?: string
  seed?: number
}

/**
 * Renders a hand-drawn rectangle using rough.js
 */
export function SketchRect({ width, height, color = '#928374', fill, seed = 1 }: Props) {
  const svgRef = useRef<SVGSVGElement>(null)

  useEffect(() => {
    const svg = svgRef.current
    if (!svg) return

    // Clear previous
    while (svg.firstChild) svg.removeChild(svg.firstChild)

    const rc = rough.svg(svg)
    const node = rc.rectangle(2, 2, width - 4, height - 4, {
      roughness: 1.5,
      stroke: color,
      strokeWidth: 2,
      fill: fill || 'transparent',
      fillStyle: fill ? 'cross-hatch' : 'solid',
      fillWeight: 0.5,
      seed,
    })
    svg.appendChild(node)
  }, [width, height, color, fill, seed])

  return (
    <svg
      ref={svgRef}
      width={width}
      height={height}
      style={{ position: 'absolute', top: 0, left: 0, pointerEvents: 'none' }}
    />
  )
}

/**
 * Renders a hand-drawn circle/ellipse using rough.js
 */
export function SketchEllipse({ width, height, color = '#928374', fill, seed = 1 }: Props) {
  const svgRef = useRef<SVGSVGElement>(null)

  useEffect(() => {
    const svg = svgRef.current
    if (!svg) return

    while (svg.firstChild) svg.removeChild(svg.firstChild)

    const rc = rough.svg(svg)
    const node = rc.ellipse(width / 2, height / 2, width - 8, height - 8, {
      roughness: 1.5,
      stroke: color,
      strokeWidth: 2,
      fill: fill || 'transparent',
      fillStyle: fill ? 'cross-hatch' : 'solid',
      fillWeight: 0.5,
      seed,
    })
    svg.appendChild(node)
  }, [width, height, color, fill, seed])

  return (
    <svg
      ref={svgRef}
      width={width}
      height={height}
      style={{ position: 'absolute', top: 0, left: 0, pointerEvents: 'none' }}
    />
  )
}

/**
 * Renders a hand-drawn diamond using rough.js
 */
export function SketchDiamond({ width, height, color = '#928374', fill, seed = 1 }: Props) {
  const svgRef = useRef<SVGSVGElement>(null)

  useEffect(() => {
    const svg = svgRef.current
    if (!svg) return

    while (svg.firstChild) svg.removeChild(svg.firstChild)

    const rc = rough.svg(svg)
    const cx = width / 2
    const cy = height / 2
    const node = rc.polygon(
      [
        [cx, 4],
        [width - 4, cy],
        [cx, height - 4],
        [4, cy],
      ],
      {
        roughness: 1.5,
        stroke: color,
        strokeWidth: 2,
        fill: fill || 'transparent',
        fillStyle: fill ? 'cross-hatch' : 'solid',
        fillWeight: 0.5,
        seed,
      }
    )
    svg.appendChild(node)
  }, [width, height, color, fill, seed])

  return (
    <svg
      ref={svgRef}
      width={width}
      height={height}
      style={{ position: 'absolute', top: 0, left: 0, pointerEvents: 'none' }}
    />
  )
}
