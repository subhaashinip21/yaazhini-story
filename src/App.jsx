import { useState } from 'react'
import { ThemeProvider } from './hooks/useTheme'
import LoadingScreen from './components/LoadingScreen'
import CustomCursor from './components/CustomCursor'
import ScrollProgress from './components/ScrollProgress'
import BackToTop from './components/BackToTop'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import FamilySection from './components/FamilySection'
import ChildhoodSection from './components/ChildhoodSection'
import SchoolSection from './components/SchoolSection'
import DreamSection from './components/DreamSection'
import NewBeginningSection from './components/NewBeginningSection'
import HardWorkSection from './components/HardWorkSection'
import PlacementSection from './components/PlacementSection'
import GoldMedalSection from './components/GoldMedalSection'
import ChennaiSection from './components/ChennaiSection'
import NatWestSection from './components/NatWestSection'
import MehendiSection from './components/MehendiSection'
import MySisterSection from './components/MySisterSection'
import LifeLessonsSection from './components/LifeLessonsSection'
import TimelineSection from './components/TimelineSection'
import GallerySection from './components/GallerySection'
import QuotesSection from './components/QuotesSection'
import EndingSection from './components/EndingSection'
import MessagesSection from './components/MessagesSection'
import Footer from './components/Footer'

export default function App() {
  const [loaded, setLoaded] = useState(false)

  return (
    <ThemeProvider>
      <LoadingScreen onDone={() => setLoaded(true)} />
      <CustomCursor />
      <ScrollProgress />

      <div style={{ opacity: loaded ? 1 : 0, transition: 'opacity 0.6s ease' }}>
        <Navbar />
        <main>
          <Hero />
          <FamilySection />
          <ChildhoodSection />
          <SchoolSection />
          <DreamSection />
          <NewBeginningSection />
          <HardWorkSection />
          <PlacementSection />
          <GoldMedalSection />
          <ChennaiSection />
          <NatWestSection />
          <MehendiSection />
          <MySisterSection />
          <LifeLessonsSection />
          <TimelineSection />
          <GallerySection />
          <QuotesSection />
          <EndingSection />
          <MessagesSection />
        </main>
        <Footer />
        <BackToTop />
      </div>
    </ThemeProvider>
  )
}
