import { describe, expect, it } from 'vitest'

import { checkEnvironment } from '@/checkEnvironment'

const good = {
  POSTGRES_URL: 'postgres://x',
  PAYLOAD_SECRET: 'p',
  BETTER_AUTH_SECRET: 'b',
  XP_SECRET: 'x'.repeat(32),
}

describe('checkEnvironment', () => {
  it('accepts a complete environment', () => {
    expect(() => checkEnvironment(good)).not.toThrow()
  })

  it('names everything that is wrong at once, and never the values', () => {
    expect(() => checkEnvironment({ ...good, PAYLOAD_SECRET: ' ', XP_SECRET: 'too-short' })).toThrow(
      /- PAYLOAD_SECRET is missing\.\n- XP_SECRET has 9 characters and needs at least 32\./,
    )
    expect(() => checkEnvironment({ ...good, XP_SECRET: 'too-short' })).not.toThrow(/too-short/)
    expect(() => checkEnvironment({})).toThrow(
      /POSTGRES_URL[\s\S]*PAYLOAD_SECRET[\s\S]*BETTER_AUTH_SECRET[\s\S]*XP_SECRET/,
    )
  })
})
