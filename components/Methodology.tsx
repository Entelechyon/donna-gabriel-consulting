export default function Methodology() {
  const steps = [
    ['Self-Regulation', 'Finding your rhythm', 'Notice how you feel. What helps you pause and decide how to respond?'],
    ['Self-Liberation', 'Breaking the limits', 'Think about a habit or expectation that gets in your way. Which choices would you like to make for yourself?'],
    ['Self-Reimagination', 'Expanding possibility', 'Picture a change you would like to make. What is one small step you could try?'],
  ]

  return (
    <section id="methodology" className="container-custom pb-12 lg:pb-20">
      <div className="border-t border-primary/30 pt-10 grid md:grid-cols-[1fr_2fr] gap-7 lg:gap-16">
        <div>
          <p className="eyebrow">Donna’s approach</p>
          <h2 className="section-title mt-3">Find Your Flourish</h2>
        </div>
        <ol className="space-y-7">
          {steps.map(([name, title, prompt], index) => (
            <li key={name} className="flex items-start gap-4">
              <span className="step-number" aria-hidden="true">{index + 1}</span>
              <div>
                <h3 className="text-xl font-bold">{title}</h3>
                <p className="text-primary-dark font-medium">{name}</p>
                <p className="text-gray-700 mt-2">{prompt}</p>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}
