"use client"

import { useState, useEffect } from "react"
import { apiClient } from "../api-client"

interface User {
  id: string
  username: string
  role: string
}

export function useAuth() {
  const [user, setUser] = useState<User | null>(null)
  const [loading, setLoading] = useState(true)
  const [token, setToken] = useState<string | null>(null)

  useEffect(() => {
    // Check if token is in localStorage on mount
    const storedToken = localStorage.getItem("token")
    if (storedToken) {
      apiClient.setToken(storedToken)
      setToken(storedToken)
      fetchCurrentUser()
    } else {
      setLoading(false)
    }
  }, [])

  const fetchCurrentUser = async () => {
    try {
      const userData = await apiClient.getCurrentUser()
      setUser(userData)
    } catch (error) {
      localStorage.removeItem("token")
      apiClient.setToken("")
      setToken(null)
    } finally {
      setLoading(false)
    }
  }

  const login = async (email: string, password: string) => {
    try {
      const response: any = await apiClient.login(email, password)
      const { token, user } = response
      localStorage.setItem("token", token)
      apiClient.setToken(token)
      setToken(token)
      setUser(user)
      return { success: true }
    } catch (error) {
      return { success: false, error: error instanceof Error ? error.message : "Login failed" }
    }
  }

  const logout = () => {
    localStorage.removeItem("token")
    apiClient.setToken("")
    setToken(null)
    setUser(null)
  }

  return { user, token, loading, login, logout }
}
