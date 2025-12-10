"use client"

import { useState, useMemo } from "react"
import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { type Application, getStatusColor, getStatusLabel } from "@/lib/application-data"

interface ApplicationDashboardProps {
  applications: Application[]
  onSelectApplication: (app: Application) => void
  filterStatus: string
  onFilterChange: (status: string) => void
}

export default function ApplicationDashboard({
  applications,
  onSelectApplication,
  filterStatus,
  onFilterChange,
}: ApplicationDashboardProps) {
  const [searchTerm, setSearchTerm] = useState("")

  const filteredApplications = useMemo(() => {
    return applications.filter((app) => {
      const matchesStatus = filterStatus === "all" || app.status === filterStatus
      const matchesSearch =
        app.applicantId.toLowerCase().includes(searchTerm.toLowerCase()) ||
        app.industry.toLowerCase().includes(searchTerm.toLowerCase())
      return matchesStatus && matchesSearch
    })
  }, [applications, filterStatus, searchTerm])

  const stats = {
    total: applications.length,
    readyForAppraisal: applications.filter((a) => a.status === "ready-for-appraisal").length,
    conditionalApproval: applications.filter((a) => a.status === "conditional-approval").length,
    onHold: applications.filter((a) => a.status === "on-hold").length,
    rejected: applications.filter((a) => a.status === "rejected").length,
  }

  return (
    <div className="space-y-6">
      {/* Statistics Overview */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
        <Card className="p-4 border border-border">
          <p className="text-sm font-medium text-muted-foreground">Total Applications</p>
          <p className="mt-2 text-3xl font-bold text-foreground">{stats.total}</p>
        </Card>
        <Card className="p-4 border border-border bg-success/5">
          <p className="text-sm font-medium text-success">Ready for Appraisal</p>
          <p className="mt-2 text-3xl font-bold text-success">{stats.readyForAppraisal}</p>
        </Card>
        <Card className="p-4 border border-border bg-accent/5">
          <p className="text-sm font-medium text-accent">Conditional Approval</p>
          <p className="mt-2 text-3xl font-bold text-accent">{stats.conditionalApproval}</p>
        </Card>
        <Card className="p-4 border border-border bg-warning/5">
          <p className="text-sm font-medium text-warning">On Hold</p>
          <p className="mt-2 text-3xl font-bold text-warning">{stats.onHold}</p>
        </Card>
        <Card className="p-4 border border-border bg-destructive/5">
          <p className="text-sm font-medium text-destructive">Rejected</p>
          <p className="mt-2 text-3xl font-bold text-destructive">{stats.rejected}</p>
        </Card>
      </div>

      {/* Filters and Search */}
      <div className="space-y-4">
        <div className="flex flex-col sm:flex-row gap-3">
          <Input
            placeholder="Search by Applicant ID or Industry..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="flex-1"
          />
        </div>
        <div className="flex flex-wrap gap-2">
          <Button
            variant={filterStatus === "all" ? "default" : "outline"}
            onClick={() => onFilterChange("all")}
            className="text-sm"
          >
            All Applications
          </Button>
          <Button
            variant={filterStatus === "ready-for-appraisal" ? "default" : "outline"}
            onClick={() => onFilterChange("ready-for-appraisal")}
            className="text-sm"
          >
            Ready for Appraisal
          </Button>
          <Button
            variant={filterStatus === "conditional-approval" ? "default" : "outline"}
            onClick={() => onFilterChange("conditional-approval")}
            className="text-sm"
          >
            Conditional
          </Button>
          <Button
            variant={filterStatus === "on-hold" ? "default" : "outline"}
            onClick={() => onFilterChange("on-hold")}
            className="text-sm"
          >
            On Hold
          </Button>
          <Button
            variant={filterStatus === "rejected" ? "default" : "outline"}
            onClick={() => onFilterChange("rejected")}
            className="text-sm"
          >
            Rejected
          </Button>
        </div>
      </div>

      {/* Applications List */}
      <div className="space-y-3">
        <h2 className="text-lg font-semibold text-foreground">
          {filteredApplications.length} Application{filteredApplications.length !== 1 ? "s" : ""}
        </h2>
        <div className="grid gap-3">
          {filteredApplications.map((app) => (
            <Card
              key={app.id}
              className="p-4 border border-border cursor-pointer hover:shadow-md transition-all"
              onClick={() => onSelectApplication(app)}
            >
              <div className="flex items-start justify-between gap-4">
                <div className="flex-1">
                  <div className="flex items-center gap-2">
                    <h3 className="font-semibold text-foreground">{app.applicantId}</h3>
                    <span
                      className={`px-3 py-1 rounded-full text-xs font-medium border ${getStatusColor(app.status!)}`}
                    >
                      {getStatusLabel(app.status!)}
                    </span>
                  </div>
                  <div className="mt-2 grid grid-cols-2 sm:grid-cols-4 gap-4 text-sm">
                    <div>
                      <p className="text-muted-foreground">Industry</p>
                      <p className="font-medium text-foreground">{app.industry}</p>
                    </div>
                    <div>
                      <p className="text-muted-foreground">Category</p>
                      <p className="font-medium text-foreground">{app.category}</p>
                    </div>
                    <div>
                      <p className="text-muted-foreground">Loan Amount</p>
                      <p className="font-medium text-foreground">₹{(app.loanAmount / 100000).toFixed(1)}L</p>
                    </div>
                    <div>
                      <p className="text-muted-foreground">Documents</p>
                      <p className="font-medium text-foreground">
                        {
                          [app.kycSubmitted, app.incomeDocumentSubmitted, app.businessProofSubmitted].filter(Boolean)
                            .length
                        }
                        /3
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </Card>
          ))}
        </div>
        {filteredApplications.length === 0 && (
          <Card className="p-8 border border-border text-center">
            <p className="text-muted-foreground">No applications found matching your criteria.</p>
          </Card>
        )}
      </div>
    </div>
  )
}
