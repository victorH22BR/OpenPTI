import { afterEach, describe, expect, it, vi } from 'vitest'
import { cleanup, render, screen } from '@testing-library/react'
import App from './App'

afterEach(() => { cleanup(); vi.unstubAllGlobals() })

describe('foundation screen', () => {
  it('explains that this is a foundation workspace without clinical data', () => {
    vi.stubGlobal('fetch', vi.fn(() => new Promise(() => {})))
    render(<App />)
    expect(screen.getByRole('heading', { name: 'A clearer view of care.' })).toBeTruthy()
    expect(screen.getByText('Your workspace is being prepared')).toBeTruthy()
  })
})
