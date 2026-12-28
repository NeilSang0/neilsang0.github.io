import Header from './components/Header'
import HeroSection from './sections/HeroSection'
import MarqueeSection from './sections/MarqueeSection'
import AboutSection from './sections/AboutSection'
import WorkSection from './sections/WorkSection'
import ResearchSection from './sections/ResearchSection'
import PathSection from './sections/PathSection'
import TrainingSection from './sections/TrainingSection'
import AthleteSection from './sections/AthleteSection'
import RecognitionSection from './sections/RecognitionSection'
import Tape from './components/Tape'
import DubaiSection from './sections/DubaiSection'
import FaqSection from './sections/FaqSection'
import ContactSection from './sections/ContactSection'

// Eight blocks, read top to bottom: who, proof, what I do, what I built,
// the research, where I have been, the record behind it, and how to reach me.
export default function App() {
  return (
    <>
      <Header />
      <main style={{ background: '#0C0C0C', overflowX: 'clip' }}>
        <HeroSection />
        <Tape />
        <MarqueeSection />
        <AboutSection />
        <WorkSection />
        <ResearchSection />
        <PathSection />
        <TrainingSection />
        <AthleteSection />
        <RecognitionSection />
        <FaqSection />
        <DubaiSection />
        <ContactSection />
      </main>
    </>
  )
}
