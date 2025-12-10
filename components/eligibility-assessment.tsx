"use client"

import { type Application, getApplicationStatus } from "@/lib/application-data"
import { Card } from "@/components/ui/card"
import { AlertCircle, CheckCircle2, Clock, XCircle } from "lucide-react"

interface EligibilityAssessmentProps {
  application: Application
}

export default function EligibilityAssessment({ application }: EligibilityAssessmentProps) {
  const status = getApplicationStatus(application)

  const getAssessmentDetails = () => {
    if (!application.kycSubmitted) {
      return {
        title: "Missing KYC Documents",
        description: "KYC is mandatory for all loan applications",
        icon: XCircle,
        color: "text-destructive",
        bgColor: "bg-destructive/5",
        action: "Request KYC documents from applicant",
      }
    }

    if (application.incomeDocumentSubmitted && application.businessProofSubmitted) {
      return {
        title: "Ready for Appraisal",
        description: "All required documents are submitted. Proceed to formal appraisal.",
        icon: CheckCircle2,
        color: "text-success",
        bgColor: "bg-success/5",
        action: "Forward to appraisal team",
      }
    }

    if (application.incomeDocumentSubmitted && !application.businessProofSubmitted) {
      return {
        title: "Conditional Approval",
        description: "Income documents received. Awaiting business proof.",
        icon: Clock,
        color: "text-accent",
        bgColor: "bg-accent/5",
        action: "Follow-up for business proof submission",
      }
    }

    if (!application.incomeDocumentSubmitted && application.businessProofSubmitted) {
      return {
        title: "On Hold",
        description: "Business proof received. Missing income documents.",
        icon: AlertCircle,
        color: "text-warning",
        bgColor: "bg-warning/5",
        action: "Follow-up for income document submission",
      }
    }

    return {
      title: "On Hold",
      description: "Awaiting document submission to proceed.",
      icon: Clock,
      color: "text-warning",
      bgColor: "bg-warning/5",
      action: "Send reminder to applicant for document submission",
    }
  }

  const assessment = getAssessmentDetails()
  const IconComponent = assessment.icon

  return (
    <Card className={`p-4 border-l-4 border-border ${assessment.bgColor}`}>
      <div className="flex gap-3">
        <IconComponent className={`w-5 h-5 flex-shrink-0 mt-0.5 ${assessment.color}`} />
        <div className="flex-1">
          <h3 className={`text-sm font-semibold ${assessment.color}`}>{assessment.title}</h3>
          <p className="text-xs text-muted-foreground mt-1">{assessment.description}</p>
          <p className="text-xs font-medium text-foreground mt-2">→ {assessment.action}</p>
        </div>
      </div>
    </Card>
  )
}
