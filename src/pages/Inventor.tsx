import ContentSection from '../components/ContentSection'
import { inventorSlides } from '../data/consoles'

function Inventor() {
  return (
    <ContentSection
      title="The Inventor"
      subtitle="Ken Kutaragi, the Father of the PlayStation"
      slides={inventorSlides}
    >
      <p>
        Ken Kutaragi was a Sony engineer who first worked with Nintendo, designing the sound chip
        for the Super Nintendo. That led to a deal for Sony to build a CD-ROM add-on for the
        SNES, known as the "Play Station."
      </p>
      <p>
        In 1991, Nintendo surprised Sony by announcing a partnership with Philips instead. Rather
        than drop the project, Kutaragi convinced Sony to build its own console. Only a few
        prototypes of the Nintendo PlayStation were ever made.
      </p>
      <p>
        Kutaragi led the team that created the original PlayStation, then oversaw the PlayStation
        2 and PlayStation 3 as head of Sony Computer Entertainment before retiring in 2007.
      </p>
    </ContentSection>
  )
}

export default Inventor
