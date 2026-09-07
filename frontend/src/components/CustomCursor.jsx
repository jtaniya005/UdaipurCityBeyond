import { useEffect, useRef, useState } from 'react'
import './CustomCursor.css'

export default function CustomCursor() {
  const dotRef = useRef(null)
  const ringRef = useRef(null)
  const [hovered, setHovered] = useState(false)
  const [isTouch, setIsTouch] = useState(false)

  useEffect(() => {
    if (window.matchMedia('(pointer: coarse)').matches) {
      setIsTouch(true)
      return
    }

    let mouseX = -100
    let mouseY = -100
    let ringX = -100
    let ringY = -100
    let animId = null

    const onMouseMove = (e) => {
      mouseX = e.clientX
      mouseY = e.clientY
      if (dotRef.current) {
        dotRef.current.style.transform = `translate3d(${mouseX}px, ${mouseY}px, 0) translate(-50%, -50%)`
      }
    }

    const render = () => {
      ringX += (mouseX - ringX) * 0.18
      ringY += (mouseY - ringY) * 0.18
      if (ringRef.current) {
        ringRef.current.style.transform = `translate3d(${ringX}px, ${ringY}px, 0) translate(-50%, -50%)`
      }
      animId = requestAnimationFrame(render)
    }

    const onMouseOver = (e) => {
      const target = e.target
      if (
        target.tagName.toLowerCase() === 'a' ||
        target.tagName.toLowerCase() === 'button' ||
        target.closest('a') ||
        target.closest('button') ||
        target.closest('.admin-tab') ||
        target.closest('.highlight-card') ||
        target.closest('.stay-card')
      ) {
        setHovered(true)
      } else {
        setHovered(false)
      }
    }

    window.addEventListener('mousemove', onMouseMove)
    document.addEventListener('mouseover', onMouseOver)
    document.body.classList.add('has-custom-cursor')
    animId = requestAnimationFrame(render)

    return () => {
      window.removeEventListener('mousemove', onMouseMove)
      document.removeEventListener('mouseover', onMouseOver)
      document.body.classList.remove('has-custom-cursor')
      if (animId) cancelAnimationFrame(animId)
    }
  }, [])

  if (isTouch) return null

  return (
    <>
      <div ref={dotRef} className={`cursor-dot ${hovered ? 'cursor-dot--hover' : ''}`} />
      <div ref={ringRef} className={`cursor-ring ${hovered ? 'cursor-ring--hover' : ''}`} />
    </>
  )
}
