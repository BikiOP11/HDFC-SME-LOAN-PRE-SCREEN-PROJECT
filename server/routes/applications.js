const express = require("express")
const router = express.Router()
const applicationController = require("../controllers/applicationController")
const auth = require("../middleware/auth")

// Get all applications
router.get("/", auth, applicationController.getApplications)

// Get statistics
router.get("/stats", auth, applicationController.getStatistics)

// Get single application
router.get("/:id", auth, applicationController.getApplication)

// Create new application
router.post("/", auth, applicationController.createApplication)

// Update application
router.put("/:id", auth, applicationController.updateApplication)

// Update document status
router.put("/:id/document", auth, applicationController.updateDocumentStatus)

module.exports = router
