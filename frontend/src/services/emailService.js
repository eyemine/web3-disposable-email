import axios from 'axios'

const API_BASE = import.meta?.env?.VITE_API_BASE || '/api'

export async function listEmails(token) {
  const res = await axios.get(`${API_BASE}/emails`, { headers: { Authorization: `Bearer ${token}` } })
  return res.data
}

export async function generateTempEmail(token) {
  const res = await axios.post(`${API_BASE}/emails/generate`, {}, { headers: { Authorization: `Bearer ${token}` } })
  return res.data
}

export async function deleteEmail(token, id) {
  await axios.delete(`${API_BASE}/emails/${id}`, { headers: { Authorization: `Bearer ${token}` } })
}

export async function reportSpam(token, id) {
  await axios.post(`${API_BASE}/emails/${id}/report`, {}, { headers: { Authorization: `Bearer ${token}` } })
}

