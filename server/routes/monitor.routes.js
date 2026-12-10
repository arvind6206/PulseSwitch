import express from 'express'
import { createMonitorController } from '../controllers/monitor.controller.js'
const monitorRouter = express()

monitorRouter.post('/create', createMonitorController)

export default monitorRouter