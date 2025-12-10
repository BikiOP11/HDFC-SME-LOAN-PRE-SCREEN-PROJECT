"use client"

import { useAuth } from "@/lib/hooks/use-auth"
import { Button } from "@/components/ui/button"
import { LogOut } from "lucide-react"

export default function DashboardHeader() {
  const { user, logout } = useAuth()

  return (
    <header className="border-b border-border bg-card">
      <div className="px-4 py-6 md:px-6">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold text-primary">SME Loan Pre-Screen</h1>
            <p className="mt-1 text-sm text-muted-foreground">Right-First-Time Applications</p>
          </div>
          <div className="flex items-center gap-4">
            <div className="hidden md:flex items-center gap-4">
              <div className="text-right">
                <p className="font-semibold text-foreground">HDFC Bank</p>
                <p className="text-muted-foreground">Advantage Assam 2.0</p>
              </div>
              {user && (
                <div className="pl-4 border-l border-border text-right">
                  <p className="text-sm text-muted-foreground">Officer</p>
                  <p className="font-medium text-foreground">{user.username}</p>
                  <p className="text-xs text-muted-foreground capitalize">{user.role}</p>
                </div>
              )}
            </div>
            <Button variant="outline" size="sm" onClick={logout}>
              <LogOut className="w-4 h-4 mr-2" />
              Logout
            </Button>
          </div>
        </div>
      </div>
    </header>
  )
}
