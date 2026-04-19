import PageTransition from '../components/layout/PageTransition'
import BioSection from './sections/about/BioSection'
import ProofPoints from './sections/about/ProofPoints'
import EducationTimeline from './sections/about/EducationTimeline'
import LeadershipSection from './sections/about/LeadershipSection'
import PhilosophyCards from './sections/about/PhilosophyCards'
import SkillsGrid from './sections/about/SkillsGrid'

export default function AboutPage() {
  return (
    <PageTransition>
      <div className="container" style={{ padding: '2rem 1rem 4rem' }}>
        <BioSection />
        <ProofPoints />
        <EducationTimeline />
        <LeadershipSection />
        <SkillsGrid />
        <PhilosophyCards />
      </div>
    </PageTransition>
  )
}
