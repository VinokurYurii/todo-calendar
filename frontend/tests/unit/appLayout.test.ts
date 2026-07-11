import { describe, expect, it } from 'vitest'
import { readFileSync } from 'node:fs'
import { resolve } from 'node:path'

const css = readFileSync(resolve(process.cwd(), 'src/App.css'), 'utf-8')
const monthViewRule = css.match(/\.month-view\s*{([^}]*)}/)?.[1] ?? ''

describe('.month-view layout (App.css)', () => {
  it('defines a .month-view rule', () => {
    expect(monthViewRule).not.toBe('')
  })

  it('does not cap the calendar to a narrow fixed width', () => {
    expect(monthViewRule).not.toMatch(/max-width\s*:\s*960px/)
  })

  it('fills the available viewport width with a small side gutter', () => {
    expect(monthViewRule).toMatch(/width\s*:\s*100%/)
    expect(monthViewRule).toMatch(/20px/)
  })
})
