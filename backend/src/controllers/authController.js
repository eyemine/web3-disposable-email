import jwt from 'jsonwebtoken'
import { verifyMessage } from 'ethers'
import User from '../models/User.js'

function generateTempEmailAddress() {
  const rand = Math.random().toString(36).slice(2, 8)
  return `temp-${rand}@clone.com`
}

export async function verifyWallet(req, res) {
  try {
    const { address, message, signature } = req.body || {}
    if (!address || !signature) return res.status(400).json({ error: 'address and signature are required' })
    const recovered = verifyMessage(message || 'Login', signature)
    if (recovered.toLowerCase() !== String(address).toLowerCase()) {
      return res.status(401).json({ error: 'Signature verification failed' })
    }
    const walletAddress = String(address).toLowerCase()
    let user = await User.findOne({ walletAddress })
    if (!user) {
      user = await User.create({ walletAddress, tempEmailAddress: generateTempEmailAddress() })
    } else if (!user.tempEmailAddress) {
      user.tempEmailAddress = generateTempEmailAddress()
      await user.save()
    }
    const token = jwt.sign({ sub: user._id.toString(), addr: user.walletAddress }, process.env.JWT_SECRET, { expiresIn: '7d' })
    return res.json({
      token,
      user: {
        _id: user._id,
        walletAddress: user.walletAddress,
        tempEmailAddress: user.tempEmailAddress,
      },
    })
  } catch (e) {
    console.error(e)
    return res.status(500).json({ error: 'Internal server error' })
  }
}

export async function getCurrentUser(req, res) {
  try {
    const user = await User.findById(req.userId)
    if (!user) return res.status(404).json({ error: 'User not found' })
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

