const Appointment = require("../models/appointment");

// Create Appointment
exports.createAppointment = async (req, res) => {
    const appointment = await Appointment.create(req.body);
    res.status(201).json(appointment);
};

// Get All
exports.getAppointments = async (req, res) => {
    const appointments = await Appointment.find()
        .populate("patientId")
        .populate("doctorId", "name");

    res.json(appointments);
};

// Update Status
exports.updateStatus = async (req, res) => {
    const updated = await Appointment.findByIdAndUpdate(
        req.params.id,
        { status: req.body.status },
        { new: true }
    );
    res.json(updated);
};