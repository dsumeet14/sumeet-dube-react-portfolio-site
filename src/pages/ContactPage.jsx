import PageTransition from '../components/layout/PageTransition'
import ContactSection from './sections/contact/ContactSection'

export default function ContactPage() {
  return (
    <PageTransition>
      <div className="container" style={{ padding: '4rem 1rem' }}>
        <ContactSection />
      </div>
    </PageTransition>
  )
}
