import { MotionConfig } from 'framer-motion'
import { LanguageProvider } from '../context/LanguageContext'
import { InvitationPage } from './InvitationPage'

export function App() {
  return (
    <MotionConfig reducedMotion="user">
      <LanguageProvider>
        <InvitationPage />
      </LanguageProvider>
    </MotionConfig>
  )
}

export default App
