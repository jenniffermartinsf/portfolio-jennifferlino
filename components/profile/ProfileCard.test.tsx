import '@testing-library/jest-dom'
import { render, screen } from '@testing-library/react'
import { ProfileCard } from './ProfileCard'

jest.mock('@/lib/data/social-links', () => ({
  socialLinks: [
    { name: 'GitHub', url: 'https://github.com/test', icon: () => <svg data-testid="icon-github" />, color: '#000' },
    { name: 'LinkedIn', url: 'https://linkedin.com/in/test', icon: () => <svg data-testid="icon-linkedin" />, color: '#0077b5' },
  ],
}))

describe('ProfileCard', () => {
  it('renderiza nome, cargo e botões de ação', () => {
    render(<ProfileCard />)
    expect(screen.getByText(/jenniffer lino/i)).toBeInTheDocument()
    expect(screen.getByText(/desenvolvedora/i)).toBeInTheDocument()
    expect(screen.getByRole('button', { name: /download cv/i })).toBeInTheDocument()
    expect(screen.getByRole('button', { name: /vamos conversar/i })).toBeInTheDocument()
  })

  it('renderiza links de redes sociais', () => {
    render(<ProfileCard />)
    expect(screen.getByTestId('icon-github')).toBeInTheDocument()
    expect(screen.getByTestId('icon-linkedin')).toBeInTheDocument()
    
    // Verifica os links pelos atributos href usando getAllByRole
    const links = screen.getAllByRole('link');
    const githubLink = links.find(link => link.getAttribute('href') === 'https://github.com/test');
    const linkedinLink = links.find(link => link.getAttribute('href') === 'https://linkedin.com/in/test');
    
    expect(githubLink).toBeInTheDocument();
    expect(linkedinLink).toBeInTheDocument();
  })

  it('tem botão de download CV clicável', () => {
    render(<ProfileCard />)
    
    const downloadButton = screen.getByRole('button', { name: /download cv/i })
    expect(downloadButton).toBeInTheDocument()
    expect(downloadButton).not.toBeDisabled()
  })
}) 