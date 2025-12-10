const mongoose = require("mongoose")

const applicationSchema = new mongoose.Schema(
  {
    applicantId: {
      type: String,
      required: true,
      unique: true,
    },
    applicantName: {
      type: String,
      required: true,
    },
    email: {
      type: String,
      required: true,
    },
    phoneNumber: {
      type: String,
      required: true,
    },
    businessName: {
      type: String,
      required: true,
    },
    industry: {
      type: String,
      enum: ["Services", "Trading", "Manufacturing", "Retail", "Technology", "Other"],
      required: true,
    },
    loanAmount: {
      type: Number,
      required: true,
    },
    category: {
      type: String,
      enum: ["Micro", "Small", "Medium", "Large"],
      required: true,
    },
    documents: {
      kyc: {
        submitted: { type: Boolean, default: false },
        submittedDate: Date,
        fileName: String,
      },
      incomeProof: {
        submitted: { type: Boolean, default: false },
        submittedDate: Date,
        fileName: String,
      },
      businessProof: {
        submitted: { type: Boolean, default: false },
        submittedDate: Date,
        fileName: String,
      },
    },
    status: {
      type: String,
      enum: ["ready-for-appraisal", "conditional-approval", "on-hold", "rejected"],
      default: "on-hold",
    },
    assessmentNotes: String,
    createdAt: {
      type: Date,
      default: Date.now,
    },
    updatedAt: {
      type: Date,
      default: Date.now,
    },
  },
  { timestamps: true },
)

module.exports = mongoose.model("Application", applicationSchema)
