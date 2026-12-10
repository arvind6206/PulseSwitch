import express from 'express'
import dotenv from 'dotenv'
import { connectDB } from './config/db.js'
import authRouter from './routes/auth.routes.js'
dotenv.config()

const app = express()
app.use(express.json())
connectDB()

const PORT = process.env.PORT

app.use('/api/v1/auth', authRouter)

app.listen(PORT, () => {
    console.log(`Server is running on http://localhost:${PORT}`)
})