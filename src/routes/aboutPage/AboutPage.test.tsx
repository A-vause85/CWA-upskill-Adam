import React from 'react';
import { screen, fireEvent } from '@testing-library/react';
import AboutPage from './AboutPage';
import renderWithTheme from '../../__tests__/__utils__/renderWithTheme';
import { Brand } from '../../components/brandProvider';
import aboutPage from '../../content/_base/aboutPage';

jest.mock('@interstellar/react-app-content', () => ({
  useContent: jest.fn(() => ({ ...aboutPage })),
}));

describe('AboutPage - Accordion Tests', () => {
    describe('Accordions open when clicked', () => {
        it('should collapse first accordion when clicked', () => {
            renderWithTheme(<AboutPage />, { BRAND_NAME: Brand.LLOYDS });

            const accordion1Button = screen.getByRole('button', {
                name: 'What is an Agreement in Principle?',
            });

            expect(accordion1Button).toHaveAttribute('aria-expanded', 'true');

            fireEvent.click(accordion1Button);

            expect(accordion1Button).toHaveAttribute('aria-expanded', 'false');
        });
        
        it('should expand second accordion when clicked and collapse first accordion', () => {
            renderWithTheme(<AboutPage />, { BRAND_NAME: Brand.LLOYDS });
            const accordion2Button = screen.getByRole('button', {
                name: 'What information do I need to get an Agreement in Principle?',
            });
            const accordion1Button = screen.getByRole('button', {
                name: 'What is an Agreement in Principle?',
            });

            expect(accordion2Button).toHaveAttribute('aria-expanded', 'false');

            fireEvent.click(accordion2Button);

            expect(accordion2Button).toHaveAttribute('aria-expanded', 'true');
            expect(accordion1Button).toHaveAttribute('aria-expanded', 'false');
        });

        it('should expand third accordion when clicked and collapse second accordion', () => {
            renderWithTheme(<AboutPage />, { BRAND_NAME: Brand.LLOYDS });
            const accordion3Button = screen.getByRole('button', {
                name: 'What happens after getting an Agreement in Principle?',
            });
            const accordion2Button = screen.getByRole('button', {
                name: 'What information do I need to get an Agreement in Principle?',
            });

            expect(accordion3Button).toHaveAttribute('aria-expanded', 'false');

            fireEvent.click(accordion3Button);

            expect(accordion3Button).toHaveAttribute('aria-expanded', 'true');
            expect(accordion2Button).toHaveAttribute('aria-expanded', 'false');
        });
    });

});

// describe('AboutPage - Accordion Tests', () => {
//   describe('Accordions open when clicked', () => {
//     it('should expand first accordion when clicked', () => {
//       renderWithTheme(<AboutPage />, { BRAND_NAME: Brand.LLOYDS });

//       const accordion1Button = screen.getByRole('button', {
//         name: 'What is an Agreement in Principle?',
//       });

//       expect(accordion1Button).toHaveAttribute('aria-expanded', 'true');

//       fireEvent.click(accordion1Button);

//       expect(accordion1Button).toHaveAttribute('aria-expanded', 'false');
//     });

//     it('should expand second accordion when clicked', () => {
//       renderWithTheme(<AboutPage />, { BRAND_NAME: Brand.LLOYDS });

//       const accordion2Label = screen.getByText(
//         'What information do I need to get an Agreement in Principle?',
//       );

//       const accordion2Button = screen.getByRole('button', {
//         name: 'What information do I need to get an Agreement in Principle?',
//       });
//       expect(accordion2Button).toHaveAttribute('aria-expanded', 'false');

//       fireEvent.click(accordion2Label);

//       expect(accordion2Button).toHaveAttribute('aria-expanded', 'true');
//     });

//     it('should expand third accordion when clicked', () => {
//       renderWithTheme(<AboutPage />, { BRAND_NAME: Brand.LLOYDS });

//       const accordion3Button = screen.getByRole('button', {
//         name: 'What happens after getting an Agreement in Principle?',
//       });

//       expect(accordion3Button).toHaveAttribute('aria-expanded', 'false');

//       fireEvent.click(accordion3Button);

//       expect(accordion3Button).toHaveAttribute('aria-expanded', 'true');
//     });

//     it('should allow all three accordions to be open at the same time', () => {
//       renderWithTheme(<AboutPage />, { BRAND_NAME: Brand.LLOYDS });

//       const accordion1Button = screen.getByRole('button', {
//         name: 'What is an Agreement in Principle?',
//       });
//       const accordion2Button = screen.getByRole('button', {
//         name: 'What information do I need to get an Agreement in Principle?',
//       });
//       const accordion3Button = screen.getByRole('button', {
//         name: 'What happens after getting an Agreement in Principle?',
//       });

//       expect(accordion1Button).toHaveAttribute('aria-expanded', 'true');

//       fireEvent.click(accordion2Button);
//       expect(accordion2Button).toHaveAttribute('aria-expanded', 'true');

//       fireEvent.click(accordion3Button);
//       expect(accordion3Button).toHaveAttribute('aria-expanded', 'true');

//       expect(accordion1Button).toHaveAttribute('aria-expanded', 'true');
//       expect(accordion2Button).toHaveAttribute('aria-expanded', 'true');
//       expect(accordion3Button).toHaveAttribute('aria-expanded', 'true');
//     });
//   });
// });
