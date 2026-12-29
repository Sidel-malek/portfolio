import { render, screen } from '@testing-library/react';
import App from './App';

beforeEach(() => {
  window.scrollTo = jest.fn();
  // jsdom has no canvas
  HTMLCanvasElement.prototype.getContext = () => null;
});

test('renders the home page', () => {
  render(<App />);
  expect(screen.getByRole('heading', { level: 1 })).toHaveTextContent(/SID EL MRABET/i);
  expect(screen.getByRole('link', { name: 'See my projects' })).toHaveAttribute('href', '/project');
});

test('lists the projects', () => {
  window.history.pushState({}, '', '/project');
  render(<App />);
  ['NeurevIA', 'Daresni', 'Student Valley', 'Foody'].forEach((title) => {
    expect(screen.getByText(title)).toBeInTheDocument();
  });
});
