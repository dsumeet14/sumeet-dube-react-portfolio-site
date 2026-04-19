import PageTransition from '../components/layout/PageTransition'
import SectionHeader from '../components/shared/SectionHeader'
import TimelineTrack from './sections/experience/TimelineTrack'
import { experience } from '../data/experience'
import { bio } from '../data/skills'

export default function ExperiencePage() {
  return (
    <PageTransition>
      <div className="container" style={{ padding: '2rem 1rem 4rem' }}>
        <SectionHeader
          code="SVC-03"
          title="Service Record"
          subtitle={bio.text}
          meta="9 ENTRIES"
        />
        <TimelineTrack entries={experience} />
      </div>
    </PageTransition>
  )
}
