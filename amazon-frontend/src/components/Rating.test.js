import React from 'react';
import { render, screen } from '@testing-library/react';
import '@testing-library/jest-dom';
import Rating from './Rating';

describe('Rating component', () => {
  it('renders the number of reviews', () => {
    render(<Rating rating={5} numRev={11} />);
    expect(screen.getByText('11 reviews')).toBeInTheDocument();
  });

  it('renders with zero reviews', () => {
    render(<Rating rating={0} numRev={0} />);
    expect(screen.getByText('0 reviews')).toBeInTheDocument();
  });

  it('renders the rating container', () => {
    const { container } = render(<Rating rating={3} numRev={5} />);
    expect(container.querySelector('.rating-container')).toBeInTheDocument();
  });

  it('renders the rating div with star icons', () => {
    const { container } = render(<Rating rating={4.5} numRev={17} />);
    const ratingDiv = container.querySelector('.rating');
    expect(ratingDiv).toBeInTheDocument();
    expect(ratingDiv.children).toHaveLength(5);
  });
});
