// TikWM kadang memberi link media dari domainnya sendiri, bukan dari CDN TikTok.
const providerSources = ['https://tikwm.com', 'https://*.tikwm.com']

if (process.env.COBALT_API_URL?.trim()) {
  providerSources.push(new URL(process.env.COBALT_API_URL.trim()).origin)
}

const providers = providerSources.join(' ')

export const contentSecurityPolicy = [
  "default-src 'self';",
  "script-src 'self' 'unsafe-inline' 'unsafe-eval' https://va.vercel-scripts.com;",
  "style-src 'self' 'unsafe-inline';",
  `img-src 'self' blob: data: https://*.tiktokcdn.com https://*.tiktokcdn-us.com https://*.tiktokv.com https://*.tiktok.com https://p16-sign-sg.tiktokcdn.com https://*.akamaized.net https://*.alisg.com https://*.alicdn.com ${providers};`,
  `media-src 'self' blob: https://*.tiktokcdn.com https://*.tiktokcdn-us.com https://*.tiktokv.com https://*.snapcdn.app https://*.akamaized.net ${providers};`,
  `connect-src 'self' https://*.tiksave.io https://*.tiktokcdn.com https://*.tiktokcdn-us.com https://*.tiktokv.com https://*.snapcdn.app https://*.akamaized.net ${providers};`,
  "font-src 'self' data:;",
  "frame-src 'self' https://www.tiktok.com;",
  "object-src 'none';",
  "base-uri 'self';",
].join(' ')

export const securityHeaders = [
  { key: 'X-DNS-Prefetch-Control', value: 'on' },
  { key: 'Strict-Transport-Security', value: 'max-age=63072000; includeSubDomains; preload' },
  { key: 'X-XSS-Protection', value: '1; mode=block' },
  { key: 'X-Frame-Options', value: 'DENY' },
  { key: 'X-Content-Type-Options', value: 'nosniff' },
  { key: 'Referrer-Policy', value: 'strict-origin-when-cross-origin' },
  { key: 'Permissions-Policy', value: 'camera=(), microphone=(), geolocation=(), browsing-topics=()' },
  { key: 'Cross-Origin-Resource-Policy', value: 'same-origin' },
  { key: 'Content-Security-Policy', value: contentSecurityPolicy },
]
