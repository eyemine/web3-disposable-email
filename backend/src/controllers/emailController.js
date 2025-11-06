import Email from '../models/Email.js'
import User from '../models/User.js'

export async function getEmails(req, res) {
  try {
    const emails = await Email.find({ user: req.userId }).sort({ createdAt: -1 })
    return res.json(emails)
  } catch (e) {
    console.error(e)
    return res.status(500).json({ error: 'Internal server error' })
  }
}

export async function generateEmail(req, res) {
  try {
    const user = await User.findById(req.userId)
    if (!user) return res.status(404).json({ error: 'User not found' })
    const rand = Math.random().toString(36).slice(2, 8)
    user.tempEmailAddress = `temp-${rand}@clone.com`
    await user.save()
    return res.json({
      _id: user._id,
      walletAddress: user.walletAddress,
      tempEmailAddress: user.tempEmailAddress,
    })
  } catch (e) {
    console.error(e)
    return res.status(500).json({ error: 'Internal server error' })
  }
}

export async function deleteEmail(req, res) {
  try {
    const { id } = req.params
    const deleted = await Email.deleteOne({ _id: id, user: req.userId })
    if (!deleted.deletedCount) return res.status(404).json({ error: 'Email not found' })
    return res.json({ ok: true })
  } catch (e) {
    console.error(e)
    return res.status(500).json({ error: 'Internal server error' })
  }
}

export async function reportEmail(req, res) {
  try {
    const { id } = req.params
    const updated = await Email.updateOne({ _id: id, user: req.userId }, { $set: { isSpam: true } })
    if (!updated.modifiedCount) return res.status(404).json({ error: 'Email not found' })
    return res.json({ ok: true })
  } catch (e) {
    console.error(e)
    return res.status(500).json({ error: 'Internal server error' })
  }
}

