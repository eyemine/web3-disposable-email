import { useCallback, useState } from 'react'
import { useWallet } from './useWallet.js'
import { listEmails as apiList, deleteEmail as apiDelete, reportSpam as apiReport } from '../services/emailService.js'

export function useEmails() {
  const { token } = useWallet()
  const [emails, setEmails] = useState([])
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')

  const refresh = useCallback(async () => {
    if (!token) return
    setLoading(true)
    setError('')
    try {
      const list = await apiList(token)
      setEmails(list)
    } catch (e) {
      setError(e?.message || 'Failed to load emails')
    } finally {
      setLoading(false)
    }
  }, [token])

  const deleteEmail = useCallback(async (id) => {
    if (!token) return
    await apiDelete(token, id)
    setEmails((prev) => prev.filter((e) => e._id !== id))
  }, [token])

  const reportSpam = useCallback(async (id) => {
    if (!token) return
    await apiReport(token, id)
    setEmails((prev) => prev.map((e) => e._id === id ? { ...e, isSpam: true } : e))
  }, [token])

  return { emails, loading, error, refresh, deleteEmail, reportSpam }
}

