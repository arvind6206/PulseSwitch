import express from 'express'
import { signupController, loginController, meController } from '../controllers/auth.conroller.js'
import { authMiddleware } from '../middleware/authMiddleware.js'
const authRouter = express()

authRouter.post('/signup', signupController)
authRouter.post('/login', loginController)
authRouter.get('/me', authMiddleware, meController)

export default authRouter