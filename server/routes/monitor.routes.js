import express from 'express'
import { createMonitorController, getAllMonitor, getMonitor, updateMonitor } from '../controllers/monitor.controller.js'
import { authMiddleware } from '../middleware/authMiddleware.js'
const monitorRouter = express()

monitorRouter.post('/create', authMiddleware, createMonitorController)
monitorRouter.get('/all', authMiddleware, getAllMonitor)
monitorRouter.get('/:monitorId', authMiddleware, getMonitor)
monitorRouter.put('/:monitorId', authMiddleware, updateMonitor)

export default monitorRouter