const mongoose = require("mongoose");

const prescriptionSchema = new mongoose.Schema(
    {
        patientId: {
            type: mongoose.Schema.Types.ObjectId,
            ref: "Patient",
            required: true,
        },

        doctorId: {
            type: mongoose.Schema.Types.ObjectId,
            ref: "User",
            required: true,
        },

        appointmentId: {
            type: mongoose.Schema.Types.ObjectId,
            ref: "Appointment",
        },

        medicines: [
            {
                name: String,
                dosage: String,
                duration: String,
            },
        ],

        instructions: String,

        pdfUrl: String, // Cloudinary URL

        aiExplanation: String,

        createdAt: {
            type: Date,
            default: Date.now,
        },
    }
);

module.exports = mongoose.model("Prescription", prescriptionSchema);