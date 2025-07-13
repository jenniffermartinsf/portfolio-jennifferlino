import { render, screen } from '@testing-library/react';
import { ProjectCard } from './ProjectCard';

// Mock do ícone para evitar problemas com SVG
const MockIcon = () => <svg data-testid="icon" />;

const mockProject = {
  title: 'MoneyMaster',
  description: 'Aplicação de controle financeiro pessoal com categorização de gastos.',
  icon: MockIcon,
  color: 'bg-emerald-500',
  tech: ['React', 'TypeScript', 'Chart.js'],
  url: 'https://github.com/eujennifferlino/moneymaster',
  iconBg: 'bg-green-600',
};

describe('ProjectCard', () => {
  it('renderiza título, descrição e tecnologias', () => {
    render(<ProjectCard project={mockProject} />);
    
    expect(screen.getByText('MoneyMaster')).toBeInTheDocument();
    expect(screen.getByText(/controle financeiro/i)).toBeInTheDocument();
    expect(screen.getByText('React')).toBeInTheDocument();
    expect(screen.getByText('TypeScript')).toBeInTheDocument();
    expect(screen.getByText('Chart.js')).toBeInTheDocument();
  });

  it('possui link externo correto', () => {
    render(<ProjectCard project={mockProject} />);
    
    const link = screen.getByRole('link');
    expect(link).toHaveAttribute('href', mockProject.url);
    expect(link).toHaveAttribute('target', '_blank');
  });

  it('renderiza o ícone do projeto', () => {
    render(<ProjectCard project={mockProject} />);
    
    const icon = screen.getByTestId('icon');
    expect(icon).toBeInTheDocument();
  });

  it('aplica as classes de cor corretamente', () => {
    render(<ProjectCard project={mockProject} />);
    
    // Verifica se o ícone tem a classe de cor de fundo
    const iconContainer = screen.getByTestId('icon').closest('div');
    expect(iconContainer).toHaveClass('bg-green-600');
  });
});