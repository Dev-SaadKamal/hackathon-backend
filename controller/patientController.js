const Patient = require("../models/patient");

// Add Patient
exports.addPatient = async (req, res) => {
    try {
        const patient = await Patient.create({
            ...req.body,
            createdBy: req.user._id,
        });

        res.status(201).json(patient);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// Get All Patients
exports.getPatients = async (req, res) => {
    const patients = await Patient.find().populate("createdBy", "name");
    res.json(patients);
};

// Get Single Patient
exports.getPatient = async (req, res) => {
    const patient = await Patient.findById(req.params.id);
    res.json(patient);
};

// Update Patient
exports.updatePatient = async (req, res) => {
    const updated = await Patient.findByIdAndUpdate(
        req.params.id,
        req.body,
        { new: true }
    );
    res.json(updated);
};