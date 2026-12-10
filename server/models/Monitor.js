import mongoose from "mongoose";

const monitorSchema = new mongoose.Schema(
    {
        userId: {
            type: mongoose.Schema.Types.ObjectId,
            ref: "User",
            required: true,
            index: true
        },

        name: {
            type: String,
            required: true,
            trim: true,
            maxlength: 100
        },

        url: {
            type: String,
            required: true,
            trim: true
        },

        method: {
            type: String,
            enum: ["GET", "HEAD"],
            default: "GET"
        },

        interval: {
            type: Number,
            default: 60,
            min: 30,
            max: 86400
        },

        timeout: {
            type: Number,
            default: 5000,
            min: 1000,
            max: 30000
        },

        status: {
            type: String,
            enum: ["UP", "DOWN", "PENDING"],
            default: "PENDING"
        },

        isActive: {
            type: Boolean,
            default: true
        },

        lastCheckedAt: {
            type: Date,
            default: null
        },

        responseTime: {
            type: Number,
            default: null,
            min: 0
        },

        statusCode: {
            type: Number,
            default: null
        }
    },
    {
        timestamps: true
    }
);

const Monitor = mongoose.model("Monitor", monitorSchema);

export default Monitor;