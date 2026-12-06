const API_BASE_URL = import.meta.env.VITE_API_BASE_URL ?? '/api'

class ApiError extends Error {
  constructor(status, statusText, code) {
    super(`Request failed (${status} ${statusText})`)
    this.name = 'ApiError'
    this.status = status
    this.code = code
  }
}

async function apiRequest(path, options = {}) {
  const baseUrl = API_BASE_URL.replace(/\/+$/, '')
  const requestPath = path.replace(/^\/+/, '')
  const response = await fetch(`${baseUrl}/${requestPath}`, {
    ...options,
    headers: {
      Accept: 'application/json',
      ...options.headers,
    },
  })

  if (!response.ok) {
    const contentType = response.headers.get('content-type') ?? ''
    const errorBody = contentType.includes('application/json')
      ? await response.json()
      : null
    const code =
      typeof errorBody?.code === 'string' ? errorBody.code : undefined

    throw new ApiError(response.status, response.statusText, code)
  }

  if (response.status === 204) {
    return null
  }

  return response.json()
}

export { ApiError, apiRequest }
