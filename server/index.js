import express from 'express'
import dotenv from 'dotenv'
import { connectDB } from './config/db.js'
import authRouter from './routes/auth.routes.js'
import monitorRouter from './routes/monitor.routes.js'
dotenv.config()

const app = express()
app.use(express.json())
connectDB()

const PORT = process.env.PORT

app.use('/api/v1/auth', authRouter)
app.use('/api/v1/monitor', monitorRouter)

app.listen(PORT, () => {
    console.log(`Server is running on http://localhost:${PORT}`)
})