import { PHASE_DEVELOPMENT_SERVER } from 'next/constants.js'

/** Keep production build checks from overwriting a running preview's assets. */
export default function nextConfig(phase) {
  return {
    distDir: phase === PHASE_DEVELOPMENT_SERVER ? '.next-dev' : '.next',
  }
}
