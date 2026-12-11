import mongoose from "mongoose";
import Monitor from "../models/Monitor.js";

export const createMonitorController = async (req, res) => {
    try {
        const userId = req.userId;

        if (!userId) {
            return res.status(401).json({
                msg: "Unauthorized"
            });
        }

        const { name, url, method, interval, timeout } = req.body;

        if (!name || !url) {
            return res.status(400).json({
                msg: "Name and URL are required fields"
            });
        }

        const monitor = await Monitor.create({
            userId,
            name,
            url,
            method,
            interval,
            timeout
        });

        return res.status(201).json({
            msg: "Monitor created successfully",
            monitor
        });

    } catch (error) {
        if (error.name === "ValidationError") {
            return res.status(400).json({
                msg: error.message
            });
        }

        console.error("Error while creating monitor:", error);

        return res.status(500).json({
            msg: "Internal server error"
        });
    }
};

export const getAllMonitor = async (req, res) => {
    try {
        const userId = req.userId
        if(!userId){
            return res.status(401).json({
                msg: "Unauthorized"
            })
        }

        const findMonitors = await Monitor.find({userId})
        .sort({createdAt: -1})
        if(!findMonitors){
            return res.status(400).json({
                msg: "No monitors found"
            })
        }

        return res.status(200).json({
            msg: "Monitors fetched successfully",
            findMonitors
        })
    } catch (error) {
        return res.status(500).json({
            msg: `Error while fetching the monitors: ${error}`
        })
    }
}

export const getMonitor = async (req, res) => {
    try {
        const userId = req.userId
        if(!userId){
            return res.status(401).json({
                msg: "Unauthorized"
            })
        }

        const {monitorId} = req.params;
        if(!monitorId){
            return res.status(404).json({
                msg: "monitorId not found"
            })
        }

        const findMonitor = await Monitor.findOne({
            _id: monitorId,
            userId
        })

        if(!findMonitor){
            return res.status(400).json({
                msg: "monitor not found"
            })
        }

        return res.status(200).json({
            msg: "monitor fetched successfully",
            findMonitor
        })
    } catch (error) {
        console.log("Error while fetching a monitor: ", error)
        return res.status(500).json({
            msg: "Internal Server error"
        })
    }
}


export const updateMonitor = async (req, res) => {
    try {
        const userId = req.userId;

        if (!userId) {
            return res.status(401).json({
                msg: "Unauthorized"
            });
        }

        const { monitorId } = req.params;

        if (!mongoose.isValidObjectId(monitorId)) {
            return res.status(400).json({
                msg: "Invalid monitor ID"
            });
        }

        const { name, url, method, interval, timeout } = req.body;

        const updatedMonitor = await Monitor.findOneAndUpdate(
            { _id: monitorId, userId },
            {
                $set: {
                    name,
                    url,
                    method,
                    interval,
                    timeout
                }
            },
            {
                new: true,
                runValidators: true
            }
        );

        if (!updatedMonitor) {
            return res.status(404).json({
                msg: "Monitor not found"
            });
        }

        return res.status(200).json({
            msg: "Monitor updated successfully",
            updatedMonitor
        });

    } catch (error) {
        if (error.name === "ValidationError") {
            return res.status(400).json({
                msg: error.message
            });
        }

        console.log("Error while updating monitor:", error);

        return res.status(500).json({
            msg: "Internal server error"
        });
    }
};

export const deleteMonitor = async (req, res) => {
    try {
        const userId = req.userId;
        if(!userId){
            return res.status(401).json({
                msg: "Unauthorized"
            })
        }

        const {monitorId} = req.params;
        if(!monitorId){
            return res.status(404).json({
                msg: "monitorId not found"
            })
        }

        const deleteMonitor = await Monitor.findOneAndDelete({
            _id: monitorId,
            userId
        })

        if(!deleteMonitor){
            return res.status(404).json({
                msg: "monitor not found"
            })
        }

        return res.status(200).json({
            msg: "monitor deleted successfully",
            deleteMonitor
        })
    } catch (error) {
        console.log("Error while deleting the monitor: ", error)
        return res.status(500).json({
            msg: "Internal Server Error"
        })
    }
}

export const toggleMonitor = async (req, res) => {
    try {
        const userId = req.userId
        if(!userId){
            return res.status(401).json({
                msg: "Unauthorized"
            })
        }

        const {monitorId} = req.params;
        if(!mongoose.isValidObjectId(monitorId)){
            return res.status(400).json({
                msg: "Invalid monitor ID"
            })
        }

        const {isActive} = req.body
        if(typeof isActive !== "boolean"){
            return res.status(400).json({
                msg: "isActive must be a boolean"
            })
        }

       const updatedMonitor = await Monitor.findOneAndUpdate(
            { _id: monitorId, userId },
            { $set: { isActive } },
            { new: true, runValidators: true }
        );

        if(!updatedMonitor){
            return res.status(404).json({
                msg: "Monitor not found"
            })
        }

        return res.status(200).json({
            msg: isActive
                ? "Monitor resumed successfully"
                : "Monitor paused successfully",
            updatedMonitor
        })

    } catch (error) {
        console.log("Error while toggling monitor: ", error)
        return res.status(500).json({
            msg: "Internal Server Error"
        })
    }
}