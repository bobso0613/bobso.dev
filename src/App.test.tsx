import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';

import App from './App';

describe('App', () => {
  it('renders the portfolio coming soon message', () => {
    render(<App />);

    expect(
      screen.getByRole('heading', { name: /something thoughtful is taking shape/i })
    ).toBeInTheDocument();
    expect(screen.getByText('Coming soon')).toBeInTheDocument();
    expect(screen.getByLabelText('Portfolio preview')).toBeInTheDocument();
  });
});
