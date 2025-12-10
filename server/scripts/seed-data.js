const mongoose = require("mongoose")
const dotenv = require("dotenv")

dotenv.config()

const Application = require("../models/Application")

const sampleApplications = [
  {
    applicantId: "APP001",
    applicantName: "Rajesh Kumar",
    email: "rajesh@example.com",
    phoneNumber: "+91-9876543210",
    businessName: "Kumar Services Ltd",
    industry: "Services",
    loanAmount: 1000000,
    category: "Small",
    documents: {
      kyc: { submitted: true, submittedDate: new Date() },
      incomeProof: { submitted: true, submittedDate: new Date() },
      businessProof: { submitted: true, submittedDate: new Date() },
    },
    status: "ready-for-appraisal",
  },
  {
    applicantId: "APP002",
    applicantName: "Priya Singh",
    email: "priya@example.com",
    phoneNumber: "+91-9876543211",
    businessName: "Singh Trading Co",
    industry: "Trading",
    loanAmount: 4500000,
    category: "Medium",
    documents: {
      kyc: { submitted: true, submittedDate: new Date() },
      incomeProof: { submitted: false },
      businessProof: { submitted: false },
    },
    status: "on-hold",
    assessmentNotes: "Waiting for income and business proof documents",
  },
  {
    applicantId: "APP003",
    applicantName: "Amit Patel",
    email: "amit@example.com",
    phoneNumber: "+91-9876543212",
    businessName: "Patel Manufacturing",
    industry: "Manufacturing",
    loanAmount: 3100000,
    category: "Large",
    documents: {
      kyc: { submitted: true, submittedDate: new Date() },
      incomeProof: { submitted: true, submittedDate: new Date() },
      businessProof: { submitted: false },
    },
    status: "conditional-approval",
    assessmentNotes: "Business proof pending, otherwise eligible for appraisal",
  },
  {
    applicantId: "APP004",
    applicantName: "Sneha Gupta",
    email: "sneha@example.com",
    phoneNumber: "+91-9876543213",
    businessName: "Gupta Services",
    industry: "Services",
    loanAmount: 500000,
    category: "Micro",
    documents: {
      kyc: { submitted: false },
      incomeProof: { submitted: false },
      businessProof: { submitted: false },
    },
    status: "rejected",
    assessmentNotes: "Minimum KYC documentation required",
  },
]

const seedDatabase = async () => {
  try {
    await mongoose.connect(process.env.MONGODB_URI)
    console.log("Connected to MongoDB")

    // Clear existing data
    await Application.deleteMany({})
    console.log("Cleared existing applications")

    // Insert sample data
    await Application.insertMany(sampleApplications)
    console.log("Seeded database with sample applications")

    console.log("\nSample data:")
    const apps = await Application.find()
    apps.forEach((app) => {
      console.log(`- ${app.applicantId}: ${app.businessName} (${app.status})`)
    })

    await mongoose.connection.close()
    console.log("\nDatabase connection closed")
  } catch (error) {
    console.error("Error seeding database:", error)
    process.exit(1)
  }
}

seedDatabase()
