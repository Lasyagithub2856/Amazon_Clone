import React from 'react';
import { render, screen } from '@testing-library/react';
import '@testing-library/jest-dom';
import MessageBox from './MessageBox';

describe('MessageBox component', () => {
  it('renders children text', () => {
    render(<MessageBox>Something went wrong</MessageBox>);
    expect(screen.getByText('Something went wrong')).toBeInTheDocument();
  });

  it('applies default info variant class', () => {
    const { container } = render(<MessageBox>Info message</MessageBox>);
    expect(container.firstChild).toHaveClass('alert-info');
  });

  it('applies custom variant class', () => {
    const { container } = render(
      <MessageBox variant="danger">Error!</MessageBox>
    );
    expect(container.firstChild).toHaveClass('alert-danger');
  });

  it('always has the base alert class', () => {
    const { container } = render(
      <MessageBox variant="success">Done</MessageBox>
    );
    expect(container.firstChild).toHaveClass('alert');
  });
});
