import { I18nProvider } from './i18n/I18nContext'
import { LanguageSwitcher } from './components/LanguageSwitcher'
import { Hero } from './components/Hero'
import { Countdown } from './components/Countdown'
import { LoveStory } from './components/LoveStory'
import { Schedule } from './components/Schedule'
import { DressCode } from './components/DressCode'
import { MapDirections } from './components/MapDirections'
import { AddToCalendar } from './components/AddToCalendar'
import { Rsvp } from './components/Rsvp'
import { Gift } from './components/Gift'
import { Footer } from './components/Footer'

function App() {
  return (
    <I18nProvider>
      <LanguageSwitcher />
      <Hero />
      <Countdown />
      <LoveStory />
      <Schedule />
      <DressCode />
      <MapDirections />
      <AddToCalendar />
      <Rsvp />
      <Gift />
      <Footer />
    </I18nProvider>
  )
}

export default App
