import { render } from '@testing-library/react'
import { describe, expect, it } from 'vitest'
import { App } from '../../index'

describe('Minesweeper app', () => {
  it('renders the complete game board', () => {
    const { container } = render(<App />)

    expect(container.querySelectorAll('[class*="value-"]')).toHaveLength(81)
  })
})
