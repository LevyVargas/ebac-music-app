import React from 'react';
import { render, screen } from '@testing-library/react';
import { ThemeProvider } from 'styled-components';
import Theme from '../theme';
import Header from '../components/Header/Header';

jest.mock(
    'react-router-dom',
    () => ({
        Link: ({ children, ...props }) => <a {...props}>{children}</a>,
    }),
    { virtual: true },
);

describe('Header test', () => {
    it('should render Header component', () => {
        render(
            <ThemeProvider theme={Theme}>
                <Header name="SoundCloud" />
            </ThemeProvider>,
        );
        const headerTitle = screen.getByRole('heading', { name: /SoundCloud/i });
        expect(headerTitle).toBeInTheDocument();
        const headings = screen.getAllByRole('heading');
        expect(headings).toHaveLength(1);
    });
});