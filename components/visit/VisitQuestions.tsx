'use client'

import { useEffect, useState } from 'react'
import Image from 'next/image'
import { visit } from '@/lib/after-hours'
import { EMAIL, enquiryLink } from '@/lib/site'
import Icon from '../Icon'

export default function VisitQuestions() {
  const [ready, setReady] = useState(false)
  useEffect(() => setReady(true), [])
  const [chosen, setChosen] = useState<string[]>([])
  const message = [
    'Hi Donna, I’m thinking of coming to After Hours.',
    '',
    ...(chosen.length ? chosen : ['Could you tell me what to expect on my first visit?']),
    '',
    'Thank you.',
  ].join('\r\n')

  return (
    <>
      <ol className="divide-y divide-primary/25">
        {visit.map(({ title, question, fact, photoLabel, photo, streetView }, index) => (
          <li key={title} className="visit-stop">
            <div>
              <h2 className="flex items-center gap-3 font-bold text-xl sm:text-2xl">
                <span aria-hidden="true" className="step-number">{index + 1}</span>{title}
              </h2>
              <p className="text-gray-700 mt-4">{fact || 'Details to be confirmed with the venue.'}</p>
              <label className="visit-choice">
                <input disabled={!ready} type="checkbox" checked={chosen.includes(question)}
                  onChange={e => setChosen(e.target.checked ? [...chosen, question] : chosen.filter(q => q !== question))} />
                <span>{question}</span>
              </label>
            </div>
            {photo ? (
              <Image alt={photo.alt} src={photo.src} width={photo.width} height={photo.height}
                sizes="(max-width: 767px) 94vw, 284px" className="w-full rounded-xl" />
            ) : (
              <div className="photo-slot flex-wrap md:flex-nowrap">
                <Icon name="photo" size={26} />
                <span>{photoLabel} <span className="text-gray-700 font-normal">· Photo pending</span></span>
                {streetView?.map(view => (
                  <a key={view.label} className="text-link basis-full print:hidden" href={view.href} target="_blank" rel="noopener noreferrer">
                    {view.label}
                  </a>
                ))}
              </div>
            )}
          </li>
        ))}
      </ol>
      <section className="bg-mist rounded-2xl p-5 sm:p-8 mt-4" id="ask">
        <h2 className="font-semibold text-2xl">Ask Donna before you go</h2>
        <p className="mt-3 print:hidden" role="status">
          {chosen.length === 0 ? 'No questions selected. You can still send a general enquiry.'
            : `${chosen.length} ${chosen.length === 1 ? 'question' : 'questions'} selected.`}
        </p>
        <p className="mt-3 print:hidden">Open the draft in your email app. Edit it if you like, then choose whether to send it.</p>
        <div className="flex flex-wrap gap-x-6 gap-y-2 mt-5 print:hidden">
          <a className="primary-button" href={enquiryLink('My first After Hours event', message)}>
            <Icon name="mail" />Open email draft
          </a>
          {ready && <button type="button" className="text-link" onClick={() => window.print()}><Icon name="print" />Print this guide</button>}
        </div>
        <p className="mt-4">You can also copy your questions and email <strong>{EMAIL}</strong>.</p>
        {chosen.length > 0 && (
          <ul className="mt-3 space-y-2 list-disc pl-5 print:hidden">
            {chosen.map(q => <li key={q}>{q}</li>)}
          </ul>
        )}
      </section>
    </>
  )
}
