export interface Application {
  id: string
  applicantId: string
  industry: string
  loanAmount: number
  category: "Micro" | "Small" | "Medium" | "Large"
  businessProofSubmitted: boolean
  incomeDocumentSubmitted: boolean
  kycSubmitted: boolean
  status?: "ready-for-appraisal" | "conditional-approval" | "on-hold" | "rejected"
}

const mockApplications = [
  {
    id: "1",
    applicantId: "SMEServ1",
    industry: "Services",
    loanAmount: 1000000,
    category: "Small" as const,
    businessProofSubmitted: true,
    incomeDocumentSubmitted: true,
    kycSubmitted: true,
  },
  {
    id: "2",
    applicantId: "SMETrad2",
    industry: "Trading",
    loanAmount: 4500000,
    category: "Medium" as const,
    businessProofSubmitted: false,
    incomeDocumentSubmitted: false,
    kycSubmitted: false,
  },
  {
    id: "3",
    applicantId: "SMETrad3",
    industry: "Trading",
    loanAmount: 3100000,
    category: "Large" as const,
    businessProofSubmitted: false,
    incomeDocumentSubmitted: false,
    kycSubmitted: true,
  },
  {
    id: "4",
    applicantId: "SMEServ4",
    industry: "Services",
    loanAmount: 100000,
    category: "Medium" as const,
    businessProofSubmitted: false,
    incomeDocumentSubmitted: true,
    kycSubmitted: true,
  },
  {
    id: "5",
    applicantId: "SMEServ5",
    industry: "Services",
    loanAmount: 1800000,
    category: "Large" as const,
    businessProofSubmitted: true,
    incomeDocumentSubmitted: true,
    kycSubmitted: true,
  },
  {
    id: "6",
    applicantId: "SMEServ6",
    industry: "Services",
    loanAmount: 1000000,
    category: "Small" as const,
    businessProofSubmitted: false,
    incomeDocumentSubmitted: false,
    kycSubmitted: true,
  },
  {
    id: "7",
    applicantId: "SMEServ7",
    industry: "Services",
    loanAmount: 2400000,
    category: "Small" as const,
    businessProofSubmitted: true,
    incomeDocumentSubmitted: false,
    kycSubmitted: true,
  },
  {
    id: "8",
    applicantId: "SMEServ8",
    industry: "Services",
    loanAmount: 400000,
    category: "Small" as const,
    businessProofSubmitted: true,
    incomeDocumentSubmitted: true,
    kycSubmitted: false,
  },
  {
    id: "9",
    applicantId: "SMEServ9",
    industry: "Services",
    loanAmount: 4600000,
    category: "Large" as const,
    businessProofSubmitted: true,
    incomeDocumentSubmitted: true,
    kycSubmitted: true,
  },
  {
    id: "10",
    applicantId: "SMEManu10",
    industry: "Manufacturing",
    loanAmount: 3700000,
    category: "Medium" as const,
    businessProofSubmitted: true,
    incomeDocumentSubmitted: true,
    kycSubmitted: false,
  },
]

export function getApplicationStatus(app: Application): Application["status"] {
  if (!app.kycSubmitted) {
    return "rejected"
  }
  if (app.incomeDocumentSubmitted && app.businessProofSubmitted) {
    return "ready-for-appraisal"
  }
  if (app.incomeDocumentSubmitted && !app.businessProofSubmitted) {
    return "conditional-approval"
  }
  if (!app.incomeDocumentSubmitted && app.businessProofSubmitted) {
    return "on-hold"
  }
  return "on-hold"
}

export function getApplications(): Application[] {
  return mockApplications.map((app) => ({
    ...app,
    status: getApplicationStatus(app),
  }))
}

export function getStatusColor(status: Application["status"]): string {
  switch (status) {
    case "ready-for-appraisal":
      return "bg-success/10 text-success border-success/30"
    case "conditional-approval":
      return "bg-accent/10 text-accent border-accent/30"
    case "on-hold":
      return "bg-warning/10 text-warning border-warning/30"
    case "rejected":
      return "bg-destructive/10 text-destructive border-destructive/30"
    default:
      return "bg-muted/10 text-muted-foreground border-muted/30"
  }
}

export function getStatusLabel(status: Application["status"]): string {
  switch (status) {
    case "ready-for-appraisal":
      return "Ready for Appraisal"
    case "conditional-approval":
      return "Conditional Approval"
    case "on-hold":
      return "On Hold"
    case "rejected":
      return "Rejected"
    default:
      return "Pending"
  }
}
