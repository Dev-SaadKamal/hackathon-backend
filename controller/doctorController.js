const Doctor = require("../models/Doctor");

// Create Doctor Profile
exports.createDoctor = async (req, res) => {
    try {
        const doctor = await Doctor.create({
            ...req.body,
            userId: req.user._id,
        });

        res.status(201).json(doctor);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// Get All Doctors
exports.getDoctors = async (req, res) => {
    const doctors = await Doctor.find()
        .populate("userId", "name email");

    res.json(doctors);
};

// Get Single Doctor
exports.getDoctor = async (req, res) => {
    const doctor = await Doctor.findById(req.params.id)
        .populate("userId", "name email");

    res.json(doctor);
};

// Update Doctor
exports.updateDoctor = async (req, res) => {
    const updated = await Doctor.findByIdAndUpdate(
        req.params.id,
        req.body,
        { new: true }
    );

    res.json(updated);
};