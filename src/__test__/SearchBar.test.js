import React from 'react';
import { render, screen, fireEvent } from '@testing-library/react';
import Main from '../components/Main/Main';
import { ThemeProvider } from 'styled-components';
import Theme from '../theme';
import userEvent from '@testing-library/user-event';

jest.mock(
    'react-router-dom',
    () => ({
        Link: ({ children, ...props }) => <a {...props}>{children}</a>,
    }),
    { virtual: true },
);

jest.mock(
    '../components/Main/SearchResults/SearchResults',
    () => () => <div />,
);

describe('SearchBar Component', () => {
    it('should render the search input correctly', () => {
        render(
            <ThemeProvider theme={Theme}>
                <Main onSearch={jest.fn()} songs={[]} onAdd={jest.fn()} />
            </ThemeProvider>
        );
        const inputElement = screen.getByRole('textbox');
        expect(inputElement).toBeInTheDocument();
    });

    it('should change the value when the user types in the input', () => {
        render(
            <ThemeProvider theme={Theme}>
                <Main onSearch={jest.fn()} songs={[]} onAdd={jest.fn()} />
            </ThemeProvider>
        );
        const inputElement = screen.getByRole('textbox');
        fireEvent.change(inputElement, { target: { value: 'Oasis' } });
        expect(inputElement).toHaveValue('Oasis');
    });

    it('should simulate searching for songs', () => {
        const mockOnSearch = jest.fn();
        render(
            <ThemeProvider theme={Theme}>
                <Main onSearch={mockOnSearch} songs={[]} onAdd={jest.fn()} />
            </ThemeProvider>
        );
        const inputElement = screen.getByRole('textbox');
        const buttonElement = screen.getByRole('button', { name: /Buscar/i });
        fireEvent.change(inputElement, { target: { value: 'Gorillaz' } });
        fireEvent.click(buttonElement);
        expect(mockOnSearch).toHaveBeenCalledTimes(1);
        expect(mockOnSearch).toHaveBeenCalledWith('Gorillaz');
    });

    it('should be executed search when Enter is pressed.', async () => {
        const mockOnSearch = jest.fn();
        render(
            <ThemeProvider theme={Theme}>
                <Main onSearch={mockOnSearch} songs={[]} onAdd={jest.fn()} />
            </ThemeProvider>
        );
        const inputElement = screen.getByRole('textbox');
        await userEvent.type(inputElement, 'Oasis{enter}');
        expect(mockOnSearch).toHaveBeenCalledTimes(1);
        expect(mockOnSearch).toHaveBeenCalledWith('Oasis');
    });
});