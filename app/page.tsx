"use client"

import { useState } from "react"
import { useAuth } from "@/lib/hooks/use-auth"
import DashboardHeader from "@/components/dashboard-header"
import { ApplicationList } from "@/components/application-list"
import { ApplicationDetailView } from "@/components/application-detail-view"
import { LoginForm } from "@/components/login-form"

export default function Home() {
  const { user, token, loading } = useAuth()
  const [selectedApplicationId, setSelectedApplicationId] = useState<string | null>(null)

  if (loading) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <div className="text-center">
          <h2 className="text-xl font-semibold mb-2">Loading...</h2>
          <p className="text-muted-foreground">Initializing application</p>
        </div>
      </div>
    )
  }

  if (!user || !token) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-primary/5 to-accent/5 flex items-center justify-center p-4">
        <LoginForm />
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-background">
      <DashboardHeader />
      <main className="flex flex-col lg:flex-row">
        <div className="flex-1 p-4 md:p-6 border-r border-border">
          <div className="mb-6">
            <h2 className="text-2xl font-bold text-foreground">Applications</h2>
            <p className="text-sm text-muted-foreground">Manage and screen SME loan applications</p>
          </div>
          <ApplicationList onSelectApplication={setSelectedApplicationId} />
        </div>
        {selectedApplicationId && (
          <div className="w-full lg:w-96 bg-card p-4 md:p-6 border-t lg:border-t-0 lg:border-l border-border overflow-y-auto">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-lg font-bold">Application Details</h3>
              <button
                onClick={() => setSelectedApplicationId(null)}
                className="text-muted-foreground hover:text-foreground text-2xl leading-none"
              >
                ×
              </button>
            </div>
            <ApplicationDetailView applicationId={selectedApplicationId} />
          </div>
        )}
      </main>
    </div>
  )
}
