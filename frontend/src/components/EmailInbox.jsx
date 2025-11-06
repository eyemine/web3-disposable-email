import { useEffect } from 'react'
import { useEmails } from '../hooks/useEmails.js'

export default function EmailInbox({ onSelect, selectedId }) {
  const { emails, loading, error, refresh, deleteEmail, reportSpam } = useEmails()

  useEffect(() => { refresh() }, [])

  return (
    <div className="card">
      <div className="row" style={{ justifyContent: 'space-between', marginBottom: 8 }}>
        <div style={{ fontWeight: 600 }}>Inbox ({emails.length})</div>
        <button onClick={refresh} disabled={loading}>{loading ? 'Refreshing…' : 'Refresh'}</button>
      </div>
      {error && <div style={{ color: '#ef4444', marginBottom: 8 }}>{error}</div>}
      <div style={{ overflowX: 'auto' }}>
        <table style={{ width: '100%', borderCollapse: 'collapse' }}>
          <thead>
            <tr style={{ textAlign: 'left', opacity: 0.8 }}>
              <th style={{ padding: '8px 6px' }}>From</th>
              <th style={{ padding: '8px 6px' }}>Subject</th>
              <th style={{ padding: '8px 6px' }}>Date</th>
              <th style={{ padding: '8px 6px' }}>Actions</th>
            </tr>
          </thead>
          <tbody>
            {emails.map((e) => (
              <tr key={e._id} style={{ background: selectedId === e._id ? '#111827' : 'transparent' }}>
                <td style={{ padding: '8px 6px', maxWidth: 280, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>{e.from}</td>
                <td style={{ padding: '8px 6px', maxWidth: 380, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>{e.subject}</td>
                <td style={{ padding: '8px 6px' }}>{new Date(e.createdAt).toLocaleString()}</td>
                <td style={{ padding: '8px 6px' }}>
                  <div className="row">
                    <button onClick={() => onSelect?.(e)}>View</button>
                    <button onClick={() => deleteEmail(e._id)} style={{ background: '#374151' }}>Delete</button>
                    <button onClick={() => reportSpam(e._id)} style={{ background: '#b91c1c' }}>Spam</button>
                  </div>
                </td>
              </tr>
            ))}
            {!emails.length && !loading && (
              <tr>
                <td colSpan="4" style={{ padding: '12px 6px', opacity: 0.7 }}>No emails yet.</td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  )
}

