import React from 'react';

import { screen } from '@testing-library/react';

import Page from './HomePage';
import renderWithTheme from '../../__tests__/__utils__/renderWithTheme';
import { Brand } from '../../components/brandProvider';
import homePage from '../../content/_base/homepage';
import { MemoryRouter } from '@interstellar/react-app-routing';

jest.mock('@interstellar/react-app-content', () => ({
  useContent: jest.fn(() => ({ ...homePage })),
}));

describe('Page', () => {
  it('renders Lloyds Home Page with Hello Text', () => {
    const renderResult = renderWithTheme(
      <MemoryRouter>
        <Page />
      </MemoryRouter>,
      { BRAND_NAME: Brand.LLOYDS }
    );

    const text = screen.getByText('Hello Lloyds');
    expect(text).toBeInTheDocument();
    
  });
});
