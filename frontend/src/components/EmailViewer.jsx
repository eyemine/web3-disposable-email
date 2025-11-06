import { useEmails } from '../hooks/useEmails.js'

export default function EmailViewer({ email, onClose }) {
  const { deleteEmail, reportSpam } = useEmails()
  if (!email) return <div className="card">Select an email to view</div>

  return (
    <div className="card">
      <div className="row" style={{ justifyContent: 'space-between', marginBottom: 8 }}>
        <button style={{ background: '#374151' }} onClick={onClose}>{'< Back'}</button>
        <div className="row">
          <button onClick={() => { /* Reply could open compose */ }} style={{ background: '#2563eb' }}>Reply</button>
          <button onClick={() => deleteEmail(email._id)} style={{ background: '#374151' }}>Delete</button>
          <button onClick={() => reportSpam(email._id)} style={{ background: '#b91c1c' }}>Report Spam</button>
        </div>
      </div>
      <div style={{ opacity: 0.85, marginBottom: 6 }}>From: {email.from}</div>
      <div style={{ fontSize: 18, fontWeight: 600, marginBottom: 6 }}>Subject: {email.subject}</div>
      <div style={{ opacity: 0.7, marginBottom: 12 }}>Date: {new Date(email.createdAt).toLocaleString()}</div>
      <div style={{ whiteSpace: 'pre-wrap', lineHeight: 1.6 }}>{email.body}</div>
    </div>
  )
}

