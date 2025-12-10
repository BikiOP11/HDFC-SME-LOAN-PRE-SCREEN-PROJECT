"use client"

import { type Application, getStatusLabel, getStatusColor } from "@/lib/application-data"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import DocumentChecklist from "@/components/document-checklist"
import EligibilityAssessment from "@/components/eligibility-assessment"

interface ApplicationDetailsPanelProps {
  application: Application
  onClose: () => void
}

export default function ApplicationDetailsPanel({ application, onClose }: ApplicationDetailsPanelProps) {
  return (
    <div className="flex flex-col gap-4 h-full">
      {/* Header with close button */}
      <div className="flex items-start justify-between gap-4">
        <div className="flex-1">
          <h2 className="text-xl font-bold text-foreground">{application.applicantId}</h2>
          <span
            className={`inline-block mt-2 px-3 py-1 rounded-full text-xs font-medium border ${getStatusColor(application.status!)}`}
          >
            {getStatusLabel(application.status!)}
          </span>
        </div>
        <Button variant="ghost" size="sm" onClick={onClose} className="text-muted-foreground">
          ✕
        </Button>
      </div>

      {/* Application Info */}
      <Card className="p-4 bg-card border-border">
        <div className="space-y-3">
          <div>
            <p className="text-xs font-medium text-muted-foreground uppercase">Industry</p>
            <p className="text-sm font-semibold text-foreground">{application.industry}</p>
          </div>
          <div>
            <p className="text-xs font-medium text-muted-foreground uppercase">Category</p>
            <p className="text-sm font-semibold text-foreground">{application.category}</p>
          </div>
          <div>
            <p className="text-xs font-medium text-muted-foreground uppercase">Loan Amount</p>
            <p className="text-sm font-semibold text-foreground">₹{(application.loanAmount / 100000).toFixed(1)}L</p>
          </div>
        </div>
      </Card>

      {/* Eligibility Assessment */}
      <EligibilityAssessment application={application} />

      {/* Document Checklist */}
      <div className="flex-1 overflow-y-auto">
        <DocumentChecklist application={application} />
      </div>
    </div>
  )
}
