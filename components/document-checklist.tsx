"use client"

import type { Application } from "@/lib/application-data"
import { Card } from "@/components/ui/card"
import { CheckCircle2, Circle } from "lucide-react"

interface DocumentChecklistProps {
  application: Application
}

export default function DocumentChecklist({ application }: DocumentChecklistProps) {
  const documents = [
    {
      name: "KYC (Know Your Customer)",
      description: "Identity proof, address proof, PAN card, Bank statements",
      submitted: application.kycSubmitted,
      required: true,
    },
    {
      name: "Income Documents",
      description: "Last 2 years ITR, Profit & Loss statement, Balance sheet",
      submitted: application.incomeDocumentSubmitted,
      required: true,
    },
    {
      name: "Business Proof",
      description: "Registration certificate, Business license, Utility bills",
      submitted: application.businessProofSubmitted,
      required: true,
    },
  ]

  return (
    <div className="space-y-3">
      <h3 className="text-sm font-semibold text-foreground uppercase">Document Checklist</h3>
      <div className="space-y-2">
        {documents.map((doc) => (
          <Card key={doc.name} className="p-3 border-border bg-background hover:bg-muted/50 transition-colors">
            <div className="flex items-start gap-3">
              <div className="flex-shrink-0 mt-1">
                {doc.submitted ? (
                  <CheckCircle2 className="w-5 h-5 text-success" />
                ) : (
                  <Circle className="w-5 h-5 text-muted-foreground" />
                )}
              </div>
              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-2">
                  <p className="text-sm font-semibold text-foreground">{doc.name}</p>
                  {doc.required && (
                    <span className="text-xs px-2 py-0.5 rounded bg-primary/10 text-primary font-medium">Required</span>
                  )}
                </div>
                <p className="text-xs text-muted-foreground mt-1">{doc.description}</p>
              </div>
            </div>
          </Card>
        ))}
      </div>
    </div>
  )
}
