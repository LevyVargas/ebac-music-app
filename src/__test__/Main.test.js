import React from 'react';
import { render, screen, fireEvent } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import { ThemeProvider } from 'styled-components';
import Theme from '../theme';
import Main from '../components/Main/Main';

jest.mock('../components/Main/SearchResults/SearchResults', () => ({ songs, onAdd }) => (
    <div data-testid="search-results" data-songs={JSON.stringify(songs)} data-onadd={onAdd ? 'present' : 'missing'} />
));

describe('Main Component', () => {
    const onSearch = jest.fn();
    const onAdd = jest.fn();

    beforeEach(() => {
        jest.clearAllMocks();
    });

    const renderMain = () =>
        render(
            <ThemeProvider theme={Theme}>
                <MemoryRouter>
                    <Main songs={[]} onAdd={onAdd} onSearch={onSearch} />
                </MemoryRouter>
            </ThemeProvider>
        );

    it('renders search input, search button and library link', () => {
        renderMain();

        expect(screen.getByPlaceholderText(/search for artists, bands, tracks, podcasts/i)).toBeInTheDocument();
        expect(screen.getByRole('button', { name: /buscar/i })).toBeInTheDocument();
        expect(screen.getByRole('link', { name: /go to library/i })).toHaveAttribute('href', '/library');
    });

    it('updates the search input value when typing', () => {
        renderMain();

        const input = screen.getByPlaceholderText(/search for artists, bands, tracks, podcasts/i);
        fireEvent.change(input, { target: { value: 'Oasis' } });

        expect(input).toHaveValue('Oasis');
    });

    it('calls onSearch with trimmed input when submitting the form', () => {
        renderMain();

        const input = screen.getByPlaceholderText(/search for artists, bands, tracks, podcasts/i);
        fireEvent.change(input, { target: { value: '  Oasis  ' } });
        fireEvent.click(screen.getByRole('button', { name: /buscar/i }));

        expect(onSearch).toHaveBeenCalledTimes(1);
        expect(onSearch).toHaveBeenCalledWith('Oasis');
    });

    it('does not call onSearch when the input is blank or whitespace only', () => {
        renderMain();

        fireEvent.click(screen.getByRole('button', { name: /buscar/i }));
        expect(onSearch).not.toHaveBeenCalled();

        const input = screen.getByPlaceholderText(/search for artists, bands, tracks, podcasts/i);
        fireEvent.change(input, { target: { value: '   ' } });
        fireEvent.click(screen.getByRole('button', { name: /buscar/i }));
        expect(onSearch).not.toHaveBeenCalled();
    });

    it('renders the SearchResults component', () => {
        renderMain();

        expect(screen.getByTestId('search-results')).toBeInTheDocument();
    });
});
