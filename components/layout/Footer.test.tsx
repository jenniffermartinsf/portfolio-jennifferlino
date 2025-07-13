import '@testing-library/jest-dom'
import { render, screen } from '@testing-library/react'
import { Footer } from './Footer'

jest.mock('@/lib/constants', () => ({
  CURRENT_YEAR: '2025',
  COMPANY_NAME: 'LINO TECNOLOGIA DA INFORMAÇÃO',
}))

describe('Footer', () => {
  it('renderiza o nome da empresa e o ano atual', () => {
    render(<Footer />)
    expect(screen.getByText(/lino tecnologia da informação/i)).toBeInTheDocument()
    expect(screen.getByText(/2025/)).toBeInTheDocument()
  })
}) 