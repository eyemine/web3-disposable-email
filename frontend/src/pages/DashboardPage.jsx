import { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useWallet } from '../hooks/useWallet.js'
import { getCurrentUser } from '../services/walletService.js'
import EmailInbox from '../components/EmailInbox.jsx'
import EmailViewer from '../components/EmailViewer.jsx'
import { generateTempEmail } from '../services/emailService.js'

export default function DashboardPage() {
  const navigate = useNavigate()
  const { address, token, isAuthenticated, logout } = useWallet()
  const [user, setUser] = useState(null)
  const [selected, setSelected] = useState(null)
  const [generating, setGenerating] = useState(false)

  useEffect(() => {
    if (!isAuthenticated) navigate('/login')
  }, [isAuthenticated, navigate])

  useEffect(() => {
    async function load() {
      if (!token) return
      const u = await getCurrentUser(token)
      setUser(u)
    }
    load()
  }, [token])

  async function handleGenerate() {
    if (!token) return
    setGenerating(true)
    try {
      const updated = await generateTempEmail(token)
      setUser(updated)
    } finally {
      setGenerating(false)
    }
  }

  return (
    <div style={{ maxWidth: 1000, margin: '40px auto' }}>
      <div className="row" style={{ justifyContent: 'space-between' }}>
        <h2>web3-disposable-email</h2>
        <div className="row">
          <div className="card">Wallet: {address?.slice(0, 6)}...{address?.slice(-4)}</div>
          <button onClick={logout}>Logout</button>
        </div>
      </div>
      <div className="space" />
      <div className="card">
        <div className="row" style={{ justifyContent: 'space-between' }}>
          <div>
            <div style={{ opacity: 0.7 }}>Your Email</div>
            <div style={{ fontSize: 18, fontWeight: 600 }}>
              {user?.tempEmailAddress || 'Not generated yet'}
            </div>
          </div>
          <div className="row">
            <button
              onClick={() => navigator.clipboard.writeText(user?.tempEmailAddress || '')}
              disabled={!user?.tempEmailAddress}
            >
              Copy
            </button>
            <button onClick={handleGenerate} disabled={generating}>
              {generating ? 'Generating...' : (user?.tempEmailAddress ? 'Refresh' : 'Generate')}
            </button>
          </div>
        </div>
      </div>

      <div className="space" />
      <div className="row" style={{ alignItems: 'flex-start' }}>
        <div style={{ flex: 1 }}>
          <EmailInbox onSelect={setSelected} selectedId={selected?._id} />
        </div>
        <div style={{ width: 24 }} />
        <div style={{ flex: 1 }}>
          <EmailViewer email={selected} onClose={() => setSelected(null)} />
        </div>
      </div>
    </div>
  )
}

