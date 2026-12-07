import { useState } from 'react'
import type { Slide } from '../data/consoles'

interface ImageCarouselProps {
  slides: Slide[]
}

function ImageCarousel({ slides }: ImageCarouselProps) {
  const [index, setIndex] = useState<number>(0)

  const showPrev = (): void => setIndex((i) => (i - 1 + slides.length) % slides.length)
  const showNext = (): void => setIndex((i) => (i + 1) % slides.length)

  const slide = slides[index]

  return (
    <div className="carousel">
      <div className="carousel-frame">
        <img src={slide.src} alt={slide.alt} />
      </div>
      <p className="carousel-caption">{slide.caption}</p>
      {slides.length > 1 && (
        <div className="carousel-controls">
          <button className="ps-btn" onClick={showPrev}>
            <span className="circle">○</span> Prev
          </button>
          <span className="carousel-count">
            {index + 1} / {slides.length}
          </span>
          <button className="ps-btn" onClick={showNext}>
            Next <span className="cross">✕</span>
          </button>
        </div>
      )}
    </div>
  )
}

export default ImageCarousel
