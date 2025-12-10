const Application = require("../models/Application")

// Get all applications with filters
exports.getApplications = async (req, res) => {
  try {
    const { status, industry, category } = req.query
    const query = {}

    if (status) query.status = status
    if (industry) query.industry = industry
    if (category) query.category = category

    const applications = await Application.find(query).sort({ createdAt: -1 })
    res.json(applications)
  } catch (error) {
    res.status(500).json({ message: error.message })
  }
}

// Get single application
exports.getApplication = async (req, res) => {
  try {
    const application = await Application.findById(req.params.id)
    if (!application) {
      return res.status(404).json({ message: "Application not found" })
    }
    res.json(application)
  } catch (error) {
    res.status(500).json({ message: error.message })
  }
}

// Create new application
exports.createApplication = async (req, res) => {
  const application = new Application(req.body)

  try {
    const newApplication = await application.save()
    res.status(201).json(newApplication)
  } catch (error) {
    res.status(400).json({ message: error.message })
  }
}

// Update application
exports.updateApplication = async (req, res) => {
  try {
    const application = await Application.findById(req.params.id)
    if (!application) {
      return res.status(404).json({ message: "Application not found" })
    }

    Object.assign(application, req.body)
    application.updatedAt = Date.now()

    const updatedApplication = await application.save()
    res.json(updatedApplication)
  } catch (error) {
    res.status(400).json({ message: error.message })
  }
}

// Update document status
exports.updateDocumentStatus = async (req, res) => {
  try {
    const { documentType, submitted } = req.body
    const application = await Application.findById(req.params.id)

    if (!application) {
      return res.status(404).json({ message: "Application not found" })
    }

    // Update document status
    if (documentType === "kyc") {
      application.documents.kyc.submitted = submitted
      if (submitted) application.documents.kyc.submittedDate = Date.now()
    } else if (documentType === "incomeProof") {
      application.documents.incomeProof.submitted = submitted
      if (submitted) application.documents.incomeProof.submittedDate = Date.now()
    } else if (documentType === "businessProof") {
      application.documents.businessProof.submitted = submitted
      if (submitted) application.documents.businessProof.submittedDate = Date.now()
    }

    // Recalculate status
    application.status = calculateApplicationStatus(application)

    const updatedApplication = await application.save()
    res.json(updatedApplication)
  } catch (error) {
    res.status(400).json({ message: error.message })
  }
}

// Calculate application status based on document submission
const calculateApplicationStatus = (application) => {
  const { kyc, incomeProof, businessProof } = application.documents

  if (!kyc.submitted) return "rejected"
  if (incomeProof.submitted && businessProof.submitted) return "ready-for-appraisal"
  if (incomeProof.submitted && !businessProof.submitted) return "conditional-approval"
  if (!incomeProof.submitted && businessProof.submitted) return "on-hold"
  return "on-hold"
}

// Get application statistics
exports.getStatistics = async (req, res) => {
  try {
    const totalApplications = await Application.countDocuments()
    const statusBreakdown = await Application.aggregate([
      {
        $group: {
          _id: "$status",
          count: { $sum: 1 },
        },
      },
    ])

    const categoryBreakdown = await Application.aggregate([
      {
        $group: {
          _id: "$category",
          count: { $sum: 1 },
        },
      },
    ])

    res.json({
      totalApplications,
      statusBreakdown,
      categoryBreakdown,
    })
  } catch (error) {
    res.status(500).json({ message: error.message })
  }
}
