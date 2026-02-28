const mongoose = require("mongoose");

const patientSchema = new mongoose.Schema(
    {
        name: {
            type: String,
            required: true,
        },

        age: Number,

        gender: {
            type: String,
            enum: ["male", "female", "other"],
        },

        contact: String,

        address: String,

        createdBy: {
            type: mongoose.Schema.Types.ObjectId,
            ref: "User", // receptionist
        },

        userId: {
            type: mongoose.Schema.Types.ObjectId,
            ref: "User", // if patient login account exists
        },
    },
    { timestamps: true }
);

module.exports = mongoose.model("Patient", patientSchema);