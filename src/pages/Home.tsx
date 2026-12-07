import ContentSection from '../components/ContentSection'
import { homeSlides } from '../data/consoles'
import { yearsSince } from '../utils'

function Home() {
  return (
    <ContentSection
      title="The PlayStation"
      subtitle={`Released ${yearsSince(1994)} years ago and still shaping gaming today`}
      slides={homeSlides}
    >
      <p>
        The Sony PlayStation launched in Japan on December 3, 1994, and in North America on
        September 9, 1995. It was Sony's first video game console and one of the first to use
        CDs instead of cartridges, which let games hold far more data, music and full-motion
        video.
      </p>
      <p>
        Inside was a 32-bit MIPS R3000A processor running at about 33.9 MHz, 2 MB of RAM and a
        dedicated chip for 3D graphics. That hardware made polygon-based 3D games like
        <em> Crash Bandicoot</em>, <em>Gran Turismo</em> and <em>Final Fantasy VII</em> possible
        on a home console.
      </p>
      <p>
        The PlayStation went on to sell more than 100 million units, making it the first home
        console ever to reach that mark.
      </p>
    </ContentSection>
  )
}

export default Home
