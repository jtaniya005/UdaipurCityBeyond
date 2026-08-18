import { useEffect, useState } from 'react'
import './Preloader.css'

export default function Preloader() {
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    // Simulate a brief minimum loading time for cinematic effect
    const timer = setTimeout(() => {
      setLoading(false)
    }, 2000)
    return () => clearTimeout(timer)
  }, [])

  return (
    <div className={`preloader ${!loading ? 'preloader--hidden' : ''}`}>
      <div className="preloader__content">
        <span className="preloader__mark">U</span>
      </div>
      <div className="preloader__bg preloader__bg--left"></div>
      <div className="preloader__bg preloader__bg--right"></div>
    </div>
  )
}
