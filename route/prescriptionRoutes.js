const express = require("express");
const router = express.Router();
const {
    createPrescription,
    getPatientPrescriptions,
} = require("../controllers/prescriptionController");

const { protect } = require("../middleware/authmiddleware");

router.post("/", protect, createPrescription);
router.get("/:patientId", protect, getPatientPrescriptions);

module.exports = router;