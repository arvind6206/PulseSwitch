import express from "express";
import {
  createMonitorController,
  getAllMonitor,
  getMonitor,
  updateMonitor,
  deleteMonitor,
  toggleMonitor,
} from "../controllers/monitor.controller.js";
import { authMiddleware } from "../middleware/authMiddleware.js";
const monitorRouter = express();

monitorRouter.post("/create", authMiddleware, createMonitorController);
monitorRouter.get("/all", authMiddleware, getAllMonitor);
monitorRouter.get("/:monitorId", authMiddleware, getMonitor);
monitorRouter.put("/:monitorId", authMiddleware, updateMonitor);
monitorRouter.delete("/:monitorId", authMiddleware, deleteMonitor);
monitorRouter.patch("/:monitorId/toggle", authMiddleware, toggleMonitor);

export default monitorRouter;
