import { render, screen } from '@testing-library/react';
import App from './App';

jest.mock('@paper-design/shaders-react', () => ({
  MeshGradient: () => null,
}));

test('renders Sabado Technologies branding', () => {
  render(<App />);
  expect(screen.getByAltText(/st logo/i)).toBeInTheDocument();
  expect(screen.getByAltText(/sabado technologies/i)).toBeInTheDocument();
});
