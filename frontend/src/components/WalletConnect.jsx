import { useState } from 'react'
import { useWallet } from '../hooks/useWallet.js'

export default function WalletConnect() {
  const { address, isAuthenticated, connecting, connectWallet, logout } = useWallet()
  const [error, setError] = useState('')

  async function handleConnect() {
    setError('')
    try {
      await connectWallet()
    } catch (e) {
      setError(e?.message || 'Failed to connect')
    }
  }

  if (isAuthenticated) {
    return (
      <div className="row" style={{ justifyContent: 'space-between' }}>
        <div className="card">Connected: {address?.slice(0, 6)}...{address?.slice(-4)}</div>
        <button onClick={logout}>Disconnect</button>
      </div>
    )
  }

  return (
    <div style={{ textAlign: 'center' }}>
      <button onClick={handleConnect} disabled={connecting}>
        {connecting ? 'Connecting…' : 'Connect Wallet'}
      </button>
      {error && <div style={{ color: '#ef4444', marginTop: 10 }}>{error}</div>}
      <div style={{ marginTop: 10, opacity: 0.7, fontSize: 12 }}>
        MetaMask supported. WalletConnect integration can be added later.
      </div>
    </div>
  )
}

