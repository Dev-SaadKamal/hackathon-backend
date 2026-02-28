const express = require("express");
const router = express.Router();

const {
    createDoctor,
    getDoctors,
    getDoctor,
    updateDoctor,
} = require("../controllers/doctorController");

const { protect } = require("../middleware/authmiddleware");
const { authorizeRoles } = require("../middleware/rolemiddleware");

router.post("/", protect, authorizeRoles("admin"), createDoctor);

router.get("/", protect, getDoctors);

router.get("/:id", protect, getDoctor);

router.put("/:id", protect, authorizeRoles("admin", "doctor"), updateDoctor);

module.exports = router;