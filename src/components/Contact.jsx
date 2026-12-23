import { useState } from 'react'

export default function Contact({ t, links }) {
  const [copied, setCopied] = useState(false)
  const copy = async () => {
    try {
      await navigator.clipboard.writeText(links.email)
      setCopied(true)
      setTimeout(() => setCopied(false), 2500)
    } catch {
      // the address is on screen as text, so it can still be selected by hand
    }
  }
  return (
    <div className="contact" id="contact">
      <div className="contact-main">
        <h3>{t.heading}</h3>
        <p>{t.body}</p>
        <p className="address" dir="ltr">{links.email}</p>
        <div className="contact-actions">
          {links.whatsapp && (
            <a className="button" href={`https://wa.me/${links.whatsapp}?text=${encodeURIComponent(t.message)}`} target="_blank" rel="noreferrer">{t.whatsapp}</a>
          )}
          <a className="button" href={`mailto:${links.email}?subject=${encodeURIComponent(t.subject)}&body=${encodeURIComponent(t.message)}`}>{t.write}</a>
          <button type="button" className="button plain" onClick={copy}>{copied ? t.copied : t.copy}</button>
        </div>
      </div>
      <ul className="places">
        {t.places.map(([key, name, note]) => (
          <li key={key}>
            <a href={links[key]} target="_blank" rel="noreferrer">
              <strong>{name}</strong>
              <span>{note}</span>
            </a>
          </li>
        ))}
      </ul>
    </div>
  )
}
