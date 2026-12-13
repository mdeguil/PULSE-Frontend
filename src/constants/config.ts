const apiBaseUrl: string | undefined = import.meta.env.VITE_API_BASE_URL

if (!apiBaseUrl) {
  throw new Error('VITE_API_BASE_URL is not defined: copy .env.example to .env and set it.')
}

export const API_BASE_URL: string = apiBaseUrl
