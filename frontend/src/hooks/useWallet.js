import { createContext, useContext, useEffect, useMemo, useState } from 'react'
import { ethers } from 'ethers'
import { verifyWallet, getCurrentUser } from '../services/walletService.js'

const WalletContext = createContext(null)

export function WalletProvider({ children }) {
  const [address, setAddress] = useState(null)
  const [token, setToken] = useState(null)
  const [user, setUser] = useState(null)
  const [connecting, setConnecting] = useState(false)

  const isAuthenticated = Boolean(token)

  useEffect(() => {
    const existing = localStorage.getItem('jwt')
    if (existing) {
      setToken(existing)
      ;(async () => {
        try {
          const u = await getCurrentUser(existing)
          setUser(u)
          setAddress(u?.walletAddress || null)
        } catch {
          // invalid token
          localStorage.removeItem('jwt')
          setToken(null)
        }
      })()
    }
  }, [])

  async function connectWallet() {
    if (!window.ethereum) throw new Error('No injected wallet detected (MetaMask)')
    setConnecting(true)
    try {
      const provider = new ethers.BrowserProvider(window.ethereum)
      await provider.send('eth_requestAccounts', [])
      const signer = await provider.getSigner()
      const addr = await signer.getAddress()
      const message = `Login to web3-disposable-email at ${new Date().toISOString()}`
      const signature = await signer.signMessage(message)
      const result = await verifyWallet({ address: addr, message, signature })
      localStorage.setItem('jwt', result.token)
      setToken(result.token)
      setUser(result.user)
      setAddress(result.user?.walletAddress || addr)
      return result
    } finally {
      setConnecting(false)
    }
  }

  function logout() {
    localStorage.removeItem('jwt')
    setToken(null)
    setUser(null)
    setAddress(null)
  }

  const value = useMemo(() => ({
    address,
    token,
    user,
    isAuthenticated,
    connecting,
    connectWallet,
    logout,
  }), [address, token, user, isAuthenticated, connecting])

  return <WalletContext.Provider value={value}>{children}</WalletContext.Provider>
}

export function useWallet() {
  const ctx = useContext(WalletContext)
  if (!ctx) throw new Error('useWallet must be used within WalletProvider')
  return ctx
}

