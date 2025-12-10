"use client"

import { useState, useMemo } from "react"
import { useApplications } from "@/lib/hooks/use-applications"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"

interface ApplicationListProps {
  onSelectApplication: (id: string) => void
}

export function ApplicationList({ onSelectApplication }: ApplicationListProps) {
  const [statusFilter, setStatusFilter] = useState("all")
  const [industryFilter, setIndustryFilter] = useState("all")
  const [searchTerm, setSearchTerm] = useState("")

  const filters = {
    status: statusFilter !== "all" ? statusFilter : undefined,
    industry: industryFilter !== "all" ? industryFilter : undefined,
  }

  const { applications, loading } = useApplications(filters)

  const filteredApplications = useMemo(() => {
    return applications.filter(
      (app: any) =>
        app.applicantId.toLowerCase().includes(searchTerm.toLowerCase()) ||
        app.businessName.toLowerCase().includes(searchTerm.toLowerCase()),
    )
  }, [applications, searchTerm])

  const getStatusColor = (status: string) => {
    switch (status) {
      case "ready-for-appraisal":
        return "bg-green-100 text-green-800"
      case "conditional-approval":
        return "bg-blue-100 text-blue-800"
      case "on-hold":
        return "bg-yellow-100 text-yellow-800"
      case "rejected":
        return "bg-red-100 text-red-800"
      default:
        return "bg-gray-100 text-gray-800"
    }
  }

  return (
    <div className="space-y-4">
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <Input
          placeholder="Search by ID or business name..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
        />
        <Select value={statusFilter} onValueChange={setStatusFilter}>
          <SelectTrigger>
            <SelectValue placeholder="Filter by status" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">All Status</SelectItem>
            <SelectItem value="ready-for-appraisal">Ready for Appraisal</SelectItem>
            <SelectItem value="conditional-approval">Conditional Approval</SelectItem>
            <SelectItem value="on-hold">On Hold</SelectItem>
            <SelectItem value="rejected">Rejected</SelectItem>
          </SelectContent>
        </Select>
        <Select value={industryFilter} onValueChange={setIndustryFilter}>
          <SelectTrigger>
            <SelectValue placeholder="Filter by industry" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">All Industries</SelectItem>
            <SelectItem value="Services">Services</SelectItem>
            <SelectItem value="Trading">Trading</SelectItem>
            <SelectItem value="Manufacturing">Manufacturing</SelectItem>
            <SelectItem value="Retail">Retail</SelectItem>
            <SelectItem value="Technology">Technology</SelectItem>
          </SelectContent>
        </Select>
      </div>

      {loading ? (
        <div className="text-center py-8">Loading applications...</div>
      ) : (
        <div className="rounded-lg border">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Applicant ID</TableHead>
                <TableHead>Business Name</TableHead>
                <TableHead>Industry</TableHead>
                <TableHead>Loan Amount</TableHead>
                <TableHead>Status</TableHead>
                <TableHead>Action</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {filteredApplications.map((app: any) => (
                <TableRow key={app._id}>
                  <TableCell className="font-medium">{app.applicantId}</TableCell>
                  <TableCell>{app.businessName}</TableCell>
                  <TableCell>{app.industry}</TableCell>
                  <TableCell>₹{app.loanAmount.toLocaleString()}</TableCell>
                  <TableCell>
                    <Badge className={getStatusColor(app.status)}>{app.status}</Badge>
                  </TableCell>
                  <TableCell>
                    <Button variant="outline" size="sm" onClick={() => onSelectApplication(app._id)}>
                      View
                    </Button>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </div>
      )}
    </div>
  )
}
