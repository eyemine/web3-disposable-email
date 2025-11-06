import { Router } from 'express'
import { verifyWallet, getCurrentUser } from '../controllers/authController.js'
import { authMiddleware } from '../middleware/authMiddleware.js'

const router = Router()

router.post('/verify-wallet', verifyWallet)
router.get('/user', authMiddleware, getCurrentUser)

export default router

