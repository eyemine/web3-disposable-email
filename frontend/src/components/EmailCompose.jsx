import { useState } from 'react'

export default function EmailCompose() {
  const [to, setTo] = useState('')
  const [subject, setSubject] = useState('')
  const [body, setBody] = useState('')

  function handleSend(e) {
    e.preventDefault()
    // Placeholder only
    alert('Sending is not implemented in this scaffold.')
  }

  return (
    <div className="card">
      <h3>Compose</h3>
      <form onSubmit={handleSend}>
        <div className="space" />
        <input placeholder="To" value={to} onChange={(e) => setTo(e.target.value)} style={{ width: '100%' }} />
        <div className="space" />
        <input placeholder="Subject" value={subject} onChange={(e) => setSubject(e.target.value)} style={{ width: '100%' }} />
        <div className="space" />
        <textarea rows={8} placeholder="Body" value={body} onChange={(e) => setBody(e.target.value)} style={{ width: '100%' }} />
        <div className="space" />
        <button type="submit">Send</button>
      </form>
    </div>
  )
}

