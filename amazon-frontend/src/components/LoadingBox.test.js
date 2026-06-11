import React from 'react';
import { render } from '@testing-library/react';
import '@testing-library/jest-dom';
import LoadingBox from './LoadingBox';

describe('LoadingBox component', () => {
  it('renders the loading-box container', () => {
    const { container } = render(<LoadingBox />);
    expect(container.querySelector('.loading-box')).toBeInTheDocument();
  });

  it('renders an SVG icon inside', () => {
    const { container } = render(<LoadingBox />);
    const svg = container.querySelector('svg');
    expect(svg).toBeInTheDocument();
  });
});
