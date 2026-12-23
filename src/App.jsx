import { useCallback, useEffect, useRef, useState } from 'react'
import { invitationData as d } from './data/invitationData'
import { usePrefersReducedMotion } from './hooks/useMotion'
import { GoldDefs } from './components/Ornaments'
import Atmosphere from './components/Atmosphere'
import InvitationBook from './components/InvitationBook'
import TasselReveal from './components/TasselReveal'
import FamilyMessage from './components/FamilyMessage'
import EventDetails from './components/EventDetails'
import FinalInvitation from './components/FinalInvitation'
import MusicController from './components/MusicController'

export default function App() {
  const reduced = usePrefersReducedMotion()
  const [opened, setOpened] = useState(false)
  const [dateRevealed, setDateRevealed] = useState(false)
  const musicRef = useRef(null)

  useEffect(() => {
    document.title = `${d.bride} & ${d.groom} — Engagement Invitation`
  }, [])

  // Lock scrolling until the book has been opened
  useEffect(() => {
    document.documentElement.classList.toggle('locked', !opened)
  }, [opened])

  const handleFirstTap = useCallback(() => {
    musicRef.current?.start() // inside the tap gesture, so browsers allow it
    setOpened(true)
  }, [])

  return (
    <>
      <GoldDefs />
      <Atmosphere reduced={reduced} />
      <main>
        <section className="hero" aria-label="Invitation book">
          <InvitationBook reduced={reduced} onFirstTap={handleFirstTap} />
        </section>
        {opened && (
          <>
            <TasselReveal reduced={reduced} onRevealed={() => setDateRevealed(true)} unlocked={dateRevealed} />
            {/* the rest of the invitation unlocks only after the tassel reveal */}
            {dateRevealed && (
              <>
                <FamilyMessage reduced={reduced} />
                <EventDetails reduced={reduced} />
                <FinalInvitation reduced={reduced} />
              </>
            )}
          </>
        )}
      </main>
      <MusicController ref={musicRef} visible={opened} />
    </>
  )
}
