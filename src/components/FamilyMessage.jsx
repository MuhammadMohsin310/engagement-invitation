import { invitationData as d } from '../data/invitationData'
import { Corners, Divider, FloralSpray } from './Ornaments'
import Reveal from './Reveal'

export default function FamilyMessage({ reduced }) {
  return (
    <section className="section family-section" id="family">
      <Reveal reduced={reduced} className="family-card">
        <Corners />
        <FloralSpray className="spray-tl" />
        <FloralSpray className="spray-br" flip />
        <p className="eyebrow" data-reveal>From our family to yours</p>
        <h2 className="section-title" data-reveal>WITH LOVE &amp; BLESSINGS</h2>
        <Divider />
        <blockquote className="family-quote" data-reveal>
          “{d.familyMessage}”
        </blockquote>
        <p className="family-sign" data-reveal>
          {d.brideParents[0]} &amp; {d.brideParents[1]}
        </p>
      </Reveal>
    </section>
  )
}
