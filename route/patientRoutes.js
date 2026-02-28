const express = require("express");
const router = express.Router();
const {
    addPatient,
    getPatients,
    getPatient,
    updatePatient,
} = require("../controllers/patientController");

const { protect } = require("../middleware/authmiddleware");
const { authorizeRoles } = require("../middleware/rolemiddleware");

router.post("/", protect, authorizeRoles("receptionist", "admin"), addPatient);

router.get("/", protect, getPatients);

router.get("/:id", protect, getPatient);

router.put("/:id", protect, updatePatient);

module.exports = router;