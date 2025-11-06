import axios from 'axios'

const API_BASE = import.meta?.env?.VITE_API_BASE || '/api'

export async function verifyWallet({ address, message, signature }) {
  const res = await axios.post(`${API_BASE}/auth/verify-wallet`, { address, message, signature })
  return res.data
}

export async function getCurrentUser(token) {
  const res = await axios.get(`${API_BASE}/auth/user`, { headers: { Authorization: `Bearer ${token}` } })
  return res.data
}

