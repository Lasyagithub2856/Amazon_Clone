import React from 'react';
import { render, screen } from '@testing-library/react';
import '@testing-library/jest-dom';
import CheckoutSteps from './CheckoutSteps';

describe('CheckoutSteps component', () => {
  it('renders all four step labels', () => {
    render(<CheckoutSteps />);
    expect(screen.getByText('Sign In')).toBeInTheDocument();
    expect(screen.getByText('Shipping')).toBeInTheDocument();
    expect(screen.getByText('Payment')).toBeInTheDocument();
    expect(screen.getByText('Place Order')).toBeInTheDocument();
  });

  it('marks completed steps as active', () => {
    render(<CheckoutSteps step1 step2 />);
    expect(screen.getByText('Sign In')).toHaveClass('active');
    expect(screen.getByText('Shipping')).toHaveClass('active');
    expect(screen.getByText('Payment')).not.toHaveClass('active');
    expect(screen.getByText('Place Order')).not.toHaveClass('active');
  });

  it('marks all steps as active when all props are true', () => {
    render(<CheckoutSteps step1 step2 step3 step4 />);
    expect(screen.getByText('Sign In')).toHaveClass('active');
    expect(screen.getByText('Shipping')).toHaveClass('active');
    expect(screen.getByText('Payment')).toHaveClass('active');
    expect(screen.getByText('Place Order')).toHaveClass('active');
  });

  it('marks no steps as active when no props provided', () => {
    render(<CheckoutSteps />);
    expect(screen.getByText('Sign In')).not.toHaveClass('active');
    expect(screen.getByText('Shipping')).not.toHaveClass('active');
    expect(screen.getByText('Payment')).not.toHaveClass('active');
    expect(screen.getByText('Place Order')).not.toHaveClass('active');
  });
});
