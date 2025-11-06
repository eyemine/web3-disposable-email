import { useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import WalletConnect from '../components/WalletConnect.jsx'
import { useWallet } from '../hooks/useWallet.js'

export default function LoginPage() {
  const { isAuthenticated } = useWallet()
  const navigate = useNavigate()

  useEffect(() => {
    if (isAuthenticated) navigate('/dashboard')
  }, [isAuthenticated, navigate])

  return (
    <div style={{ maxWidth: 520, margin: '80px auto', textAlign: 'center' }}>
      <h1>web3-disposable-email</h1>
      <div className="space" />
      <div className="card" style={{ padding: 24 }}>
        <p>Connect your wallet to continue.</p>
        <div className="space" />
        <WalletConnect />
      </div>
    </div>
  )
}

