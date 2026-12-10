import express from 'express'
import { signupController } from '../controllers/auth.conroller.js'
const authRouter = express()

authRouter.post('/signup', signupController)

export default authRouter