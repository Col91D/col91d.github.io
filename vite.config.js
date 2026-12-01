import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

const [owner, repository] = process.env.GITHUB_REPOSITORY?.split('/') ?? []
const isUserSite = repository?.toLowerCase() === `${owner?.toLowerCase()}.github.io`
const base =
  process.env.GITHUB_ACTIONS === 'true' && repository && !isUserSite ? `/${repository}/` : '/'

// https://vite.dev/config/
export default defineConfig({
  base,
  plugins: [react()],
})
