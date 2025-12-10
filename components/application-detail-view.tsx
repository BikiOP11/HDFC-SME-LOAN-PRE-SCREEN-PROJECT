"use client"

import { useApplication } from "@/lib/hooks/use-applications"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { CheckCircle2, XCircle } from "lucide-react"

interface ApplicationDetailViewProps {
  applicationId: string
}

export function ApplicationDetailView({ applicationId }: ApplicationDetailViewProps) {
  const { application, loading } = useApplication(applicationId)

  if (loading) {
    return <div>Loading application details...</div>
  }

  if (!application) {
    return <div>Application not found</div>
  }

  const app: any = application

  const DocumentStatus = ({ submitted, label }: { submitted: boolean; label: string }) => {
    return (
      <div className="flex items-center justify-between p-3 bg-background rounded-lg border">
        <span className="font-medium">{label}</span>
        {submitted ? <CheckCircle2 className="w-5 h-5 text-green-600" /> : <XCircle className="w-5 h-5 text-red-600" />}
      </div>
    )
  }

  return (
    <div className="space-y-6">
      <Card>
        <CardHeader>
          <CardTitle>{app.businessName}</CardTitle>
          <CardDescription>Application ID: {app.applicantId}</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="text-sm text-muted-foreground">Applicant Name</label>
              <p className="font-medium">{app.applicantName}</p>
            </div>
            <div>
              <label className="text-sm text-muted-foreground">Email</label>
              <p className="font-medium">{app.email}</p>
            </div>
            <div>
              <label className="text-sm text-muted-foreground">Industry</label>
              <p className="font-medium">{app.industry}</p>
            </div>
            <div>
              <label className="text-sm text-muted-foreground">Loan Category</label>
              <p className="font-medium">{app.category}</p>
            </div>
            <div>
              <label className="text-sm text-muted-foreground">Requested Amount</label>
              <p className="font-medium">₹{app.loanAmount.toLocaleString()}</p>
            </div>
            <div>
              <label className="text-sm text-muted-foreground">Status</label>
              <Badge>{app.status}</Badge>
            </div>
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Document Requirements</CardTitle>
          <CardDescription>Track the status of required documents</CardDescription>
        </CardHeader>
        <CardContent className="space-y-3">
          <DocumentStatus submitted={app.documents.kyc.submitted} label="KYC Documents" />
          <DocumentStatus submitted={app.documents.incomeProof.submitted} label="Income Proof" />
          <DocumentStatus submitted={app.documents.businessProof.submitted} label="Business Proof" />
        </CardContent>
      </Card>

      {app.assessmentNotes && (
        <Card>
          <CardHeader>
            <CardTitle>Assessment Notes</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-sm">{app.assessmentNotes}</p>
          </CardContent>
        </Card>
      )}
    </div>
  )
}
