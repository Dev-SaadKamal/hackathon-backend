const mongoose = require("mongoose");

const diagnosisLogSchema = new mongoose.Schema(
    {
        doctorId: {
            type: mongoose.Schema.Types.ObjectId,
            ref: "User",
        },

        patientId: {
            type: mongoose.Schema.Types.ObjectId,
            ref: "Patient",
        },

        symptoms: String,

        age: Number,
        gender: String,
        history: String,

        aiResponse: String,

        riskLevel: {
            type: String,
            enum: ["low", "medium", "high"],
        },
    },
    { timestamps: true }
);

module.exports = mongoose.model("DiagnosisLog", diagnosisLogSchema);