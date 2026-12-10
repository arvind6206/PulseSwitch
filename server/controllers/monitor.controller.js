import Monitor from "../models/Monitor.js"

export const createMonitorController = async (req, res) => {
    try {
        const userId = req.userId
        if(!userId){
            return res.status(401).json({
                msg: "Unauthorized"
            })
        }

        const {name, url, method, interval, timeout, status, isActive, lastCheckedAt, responseTime, statusCode} = req.body
        if(!name || !url){
            return res.status(400).json({
                msg: "name and url are required fields"
            })
        }

        const monitor = await Monitor.create({
            name,
            url,
            method,
            interval,
            timeout,
            status,
            isActive,
            lastCheckedAt,
            responseTime,
            statusCode
        })

        return res.status(201).json({
            msg: "monitor created successfully",
            monitor
        })
    } catch (error) {
        return res.status(500).json({
            msg: `Error while creating monitor: ${error}`
        })
    }
}