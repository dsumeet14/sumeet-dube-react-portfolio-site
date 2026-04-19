import PageTransition from '../components/layout/PageTransition'
import HeroBrief from './sections/hero/HeroBrief'
import OperationalStatus from './sections/hero/OperationalStatus'
import PrioritySystems from './sections/hero/PrioritySystems'
import RecommendationCarousel from './sections/recommendations/RecommendationCard'

export default function HomePage() {
  return (
    <PageTransition>
      <div className="container" style={{ padding: '2rem 1rem 4rem' }}>
        <HeroBrief />
        <OperationalStatus />
        <PrioritySystems />
        <RecommendationCarousel />
      </div>
    </PageTransition>
  )
}
