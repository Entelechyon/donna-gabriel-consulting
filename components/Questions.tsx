import Funding from './Funding'

export default function Questions() {
  return (
    <section className="container-custom max-w-3xl pb-12" aria-labelledby="questions">
      <h2 id="questions" className="section-title mb-6">Common questions</h2>
      <details>
        <summary>What happens on a discovery call?</summary>
        <p>It’s a free 30-minute phone call with Donna. Choose a time on Calendly to ask about training, coaching or events. For an event place, ask about that event separately.</p>
      </details>
      <details>
        <summary>Can I ask a question without a phone call?</summary>
        <p>Yes. You can email Donna. You don’t need to explain a diagnosis to ask about an event.</p>
        <a className="text-link" href="#contact">Find Donna’s email address</a>
      </details>
      <details>
        <summary>Can a family member or support worker help?</summary>
        <p>Yes. With your permission they can ask about attending, the cost and access. They can use their own contact details.</p>
        <a className="text-link" href="/after-hours">Plan a first visit to After Hours</a>
      </details>
      <details>
        <summary>Does the NDIS cover event entry?</summary>
        <Funding />
      </details>
    </section>
  )
}
