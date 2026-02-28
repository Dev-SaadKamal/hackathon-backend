const mongoose = require("mongoose");

const doctorSchema = new mongoose.Schema(
    {
        userId: {
            type: mongoose.Schema.Types.ObjectId,
            ref: "User",
            required: true,
        },

        specialization: {
            type: String,
            required: true,
        },

        experienceYears: {
            type: Number,
            default: 0,
        },

        consultationFee: {
            type: Number,
            required: true,
        },

        qualifications: {
            type: String,
        },

        clinicAddress: {
            type: String,
        },

        availability: [
            {
                day: String,
                startTime: String,
                endTime: String,
            },
        ],

        isActive: {
            type: Boolean,
            default: true,
        },
    },
    { timestamps: true }
);

module.exports = mongoose.model("Doctor", doctorSchema);