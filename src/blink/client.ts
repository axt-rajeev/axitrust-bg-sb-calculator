import { createClient } from '@blinkdotnew/sdk'

export const blink = createClient({
  projectId: 'axitrust-bg-vs-surety-bond-comparison-tool-y31yqmre',
  authRequired: false,
  auth: {
    mode: 'headless'
  }
})
