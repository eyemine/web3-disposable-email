import { Router } from 'express'
import { authMiddleware } from '../middleware/authMiddleware.js'
import { getEmails, generateEmail, deleteEmail, reportEmail } from '../controllers/emailController.js'

const router = Router()

router.use(authMiddleware)

router.get('/', getEmails)
router.post('/generate', generateEmail)
router.delete('/:id', deleteEmail)
router.post('/:id/report', reportEmail)

export default router

