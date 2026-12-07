import type { ReactNode } from 'react'
import ImageCarousel from './ImageCarousel'
import type { Slide } from '../data/consoles'

interface ContentSectionProps {
  title: string
  subtitle: string
  slides: Slide[]
  children: ReactNode
}

function ContentSection({ title, subtitle, slides, children }: ContentSectionProps) {
  return (
    <section className="content-section">
      <h1 className="page-title">{title}</h1>
      <p className="page-subtitle">{subtitle}</p>
      <div className="content-grid">
        <ImageCarousel slides={slides} />
        <div className="content-text">{children}</div>
      </div>
    </section>
  )
}

export default ContentSection
