import React from 'react';
import { render, screen } from '@testing-library/react';
import Test from '@/components/TestComponent';

describe('TestComponent', () => {
  it('renders a div with "Test" text', () => {
    render(<Test />);
    expect(screen.getByText('Test')).toBeInTheDocument();
  });
});
