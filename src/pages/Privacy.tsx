import { privacySections } from '@/content/legal'
import { LegalPage } from './LegalPage'

export default function Privacy() {
  return <LegalPage title="Privacy policy" sections={privacySections} />
}
