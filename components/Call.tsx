const lines: [who: 'Caller' | 'Agent', text: string][] = [
  ['Agent', 'Thanks for calling. This is the clinic’s AI assistant. How can I help?'],
  ['Caller', 'Hi, my back went out. Do you have anything tomorrow?'],
  ['Agent', 'Sorry to hear that. Have you been in to see us before?'],
  ['Caller', 'No, first time.'],
  ['Agent', 'First visits take an hour. I have 10:15 or 2:30 tomorrow.'],
  ['Caller', '10:15 works.'],
]

export function Call() {
  return (
    <figure className="call">
      <figcaption>
        <span>Example call</span>
        <span>9:42 PM, clinic closed</span>
      </figcaption>
      <dl>
        {lines.map(([who, text], i) => (
          <div key={i} className={who === 'Agent' ? 'agent' : undefined}>
            <dt>{who}</dt>
            <dd>{text}</dd>
          </div>
        ))}
      </dl>
      <p className="outcome">Booked for 10:15 AM. Confirmation text sent.</p>
    </figure>
  )
}
