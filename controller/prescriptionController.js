const Prescription = require("../models/prescription");

// Create Prescription
exports.createPrescription = async (req, res) => {
    const prescription = await Prescription.create({
        ...req.body,
        doctorId: req.user._id,
    });

    res.status(201).json(prescription);
};

// Get Patient Prescriptions
exports.getPatientPrescriptions = async (req, res) => {
    const prescriptions = await Prescription.find({
        patientId: req.params.patientId,
    });

    res.json(prescriptions);
};