import React from 'react';
import { render, screen } from '@testing-library/react';
import '@testing-library/jest-dom';
import { MemoryRouter } from 'react-router-dom';
import Product from './Product';

const mockProduct = {
  _id: 'p1',
  name: 'HP Laptop',
  image: 'https://example.com/laptop.jpg',
  rating: 4.5,
  numRev: 17,
  price: 600,
};

const renderProduct = (product = mockProduct) =>
  render(
    <MemoryRouter>
      <Product product={product} />
    </MemoryRouter>
  );

describe('Product component', () => {
  it('renders the product name', () => {
    renderProduct();
    expect(screen.getByText('HP Laptop')).toBeInTheDocument();
  });

  it('renders the product price', () => {
    renderProduct();
    expect(screen.getByText('$600')).toBeInTheDocument();
  });

  it('renders the product image', () => {
    renderProduct();
    const img = screen.getByRole('img');
    expect(img).toHaveAttribute('src', mockProduct.image);
  });

  it('links to the correct product page', () => {
    renderProduct();
    const link = screen.getByRole('link');
    expect(link).toHaveAttribute('href', '/products/product/p1');
  });

  it('renders the review count', () => {
    renderProduct();
    expect(screen.getByText('17 reviews')).toBeInTheDocument();
  });
});
