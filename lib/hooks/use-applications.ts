"use client"

import { useEffect, useState } from "react"
import { apiClient } from "../api-client"

export function useApplications(filters?: Record<string, any>) {
  const [applications, setApplications] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    const fetchApplications = async () => {
      try {
        setLoading(true)
        const data = await apiClient.getApplications(filters)
        setApplications(data)
        setError(null)
      } catch (err) {
        setError(err instanceof Error ? err.message : "Failed to fetch applications")
        setApplications([])
      } finally {
        setLoading(false)
      }
    }

    fetchApplications()
  }, [filters])

  return { applications, loading, error }
}

export function useApplication(id: string) {
  const [application, setApplication] = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    const fetchApplication = async () => {
      try {
        setLoading(true)
        const data = await apiClient.getApplication(id)
        setApplication(data)
        setError(null)
      } catch (err) {
        setError(err instanceof Error ? err.message : "Failed to fetch application")
      } finally {
        setLoading(false)
      }
    }

    fetchApplication()
  }, [id])

  return { application, loading, error }
}

export async function useUpdateApplication(id: string, data: any) {
  try {
    const updated = await apiClient.updateApplication(id, data)
    return { success: true, data: updated }
  } catch (error) {
    return { success: false, error: error instanceof Error ? error.message : "Update failed" }
  }
}
