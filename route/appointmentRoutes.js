const express = require("express");
const router = express.Router();
const {
    createAppointment,
    getAppointments,
    updateStatus,
} = require("../controllers/appointmentController");

const { protect } = require("../middleware/authmiddleware");

router.post("/", protect, createAppointment);
router.get("/", protect, getAppointments);
router.put("/:id/status", protect, updateStatus);

module.exports = router;
