import '@testing-library/jest-dom'
import { render, screen } from '@testing-library/react'
import { ParticleBackground } from './ParticleBackground'

describe('ParticleBackground', () => {
  it('renderiza o elemento canvas', () => {
    render(<ParticleBackground />)
    const canvas = screen.getByTestId('particle-canvas')
    expect(canvas).toBeInTheDocument()
    expect(canvas.tagName).toBe('CANVAS')
  })
}) 