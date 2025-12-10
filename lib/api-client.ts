const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL || "http://localhost:5000/api"

interface RequestOptions extends RequestInit {
  headers?: HeadersInit & {
    Authorization?: string
  }
}

class ApiClient {
  private token: string | null = null

  setToken(token: string) {
    this.token = token
  }

  getToken() {
    return this.token
  }

  private getHeaders(): HeadersInit {
    const headers: HeadersInit = {
      "Content-Type": "application/json",
    }

    if (this.token) {
      headers["Authorization"] = `Bearer ${this.token}`
    }

    return headers
  }

  async request<T>(endpoint: string, options: RequestOptions = {}): Promise<T> {
    const url = `${API_BASE_URL}${endpoint}`
    const config: RequestOptions = {
      ...options,
      headers: {
        ...this.getHeaders(),
        ...(options.headers || {}),
      },
    }

    const response = await fetch(url, config)

    if (!response.ok) {
      const error = await response.json()
      throw new Error(error.message || "API request failed")
    }

    return response.json()
  }

  // Auth endpoints
  async login(email: string, password: string) {
    return this.request("/auth/login", {
      method: "POST",
      body: JSON.stringify({ email, password }),
    })
  }

  async register(userData: any) {
    return this.request("/auth/register", {
      method: "POST",
      body: JSON.stringify(userData),
    })
  }

  async getCurrentUser() {
    return this.request("/auth/me")
  }

  // Application endpoints
  async getApplications(filters?: Record<string, any>) {
    const params = new URLSearchParams()
    if (filters) {
      Object.entries(filters).forEach(([key, value]) => {
        if (value) params.append(key, String(value))
      })
    }

    const query = params.toString() ? `?${params.toString()}` : ""
    return this.request(`/applications${query}`)
  }

  async getApplication(id: string) {
    return this.request(`/applications/${id}`)
  }

  async createApplication(data: any) {
    return this.request("/applications", {
      method: "POST",
      body: JSON.stringify(data),
    })
  }

  async updateApplication(id: string, data: any) {
    return this.request(`/applications/${id}`, {
      method: "PUT",
      body: JSON.stringify(data),
    })
  }

  async updateDocumentStatus(id: string, documentType: string, submitted: boolean) {
    return this.request(`/applications/${id}/document`, {
      method: "PUT",
      body: JSON.stringify({ documentType, submitted }),
    })
  }

  async getStatistics() {
    return this.request("/applications/stats")
  }
}

export const apiClient = new ApiClient()
