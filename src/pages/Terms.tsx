import { termsSections } from '@/content/legal'
import { LegalPage } from './LegalPage'

export default function Terms() {
  return <LegalPage title="Terms of service" sections={termsSections} />
}
