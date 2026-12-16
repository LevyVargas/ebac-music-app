import React from 'react';
import { render, screen, fireEvent } from '@testing-library/react';
import SearchResults from '../components/Main/SearchResults/SearchResults';
import { useSelector, useDispatch } from 'react-redux';
import { ThemeProvider } from 'styled-components';
import Theme from '../theme';
import { addSong } from '../redux/slices/librarySlice';

jest.mock('react-redux', () => ({
    useSelector: jest.fn(),
    useDispatch: jest.fn(),
    Provider: ({ children }) => children,
}));

jest.mock('../components/Main/Song/Song', () => ({ strAlbum, likeSong }) => (
    <div>
        <span>{strAlbum}</span>
        <button onClick={likeSong}>Agregar a biblioteca {strAlbum}</button>
    </div>
));

describe('should render SearchResults Component', () => {
    const mockDispatch = jest.fn();

    const mockSongs = [
        { idAlbum: '1', strAlbum: 'Parachutes', strArtist: 'Coldplay' },
        { idAlbum: '2', strAlbum: 'Demon Days', strArtist: 'Gorillaz' },
    ];

    beforeEach(() => {
        useDispatch.mockReturnValue(mockDispatch);
    });

    afterEach(() => {
        jest.clearAllMocks();
    });

    it('should display a message when it is empty', () => {
        useSelector.mockImplementation((selector) => selector({ search: { results: [] } }));
        render(
            <ThemeProvider theme={Theme}>
                <SearchResults />
            </ThemeProvider>
        );
        const emptyMessage = screen.getByText(/no hay canciones en tu biblioteca/i);
        expect(emptyMessage).toBeInTheDocument();
    });

    it('should handle undefined selector and fallback to empty array', () => {
        useSelector.mockImplementation((selector) => selector({ search: { results: undefined } }));
        render(
            <ThemeProvider theme={Theme}>
                <SearchResults />
            </ThemeProvider>
        );
        const emptyMessage = screen.getByText(/no hay canciones en tu biblioteca/i);
        expect(emptyMessage).toBeInTheDocument();
    });

    it('should render the list of added songs correctly', () => {
        useSelector.mockImplementation((selector) => selector({ search: { results: mockSongs } }));
        render(
            <ThemeProvider theme={Theme}>
                <SearchResults />
            </ThemeProvider>
        );
        expect(screen.getByText('Parachutes')).toBeInTheDocument();
        expect(screen.getByText('Demon Days')).toBeInTheDocument();
    });

    it('should dispatch the song when clicking', () => {
        const album = { idAlbum: '1', strAlbum: 'Parachutes', strArtist: 'Coldplay' };
        useSelector.mockImplementation((selector) => selector({ search: { results: [album] } }));
        render(
            <ThemeProvider theme={Theme}>
                <SearchResults />
            </ThemeProvider>
        );
        const likeButton = screen.getByRole('button', { name: /agregar a biblioteca parachutes/i });
        fireEvent.click(likeButton);
        expect(mockDispatch).toHaveBeenCalledTimes(1);
        expect(mockDispatch).toHaveBeenCalledWith(
            addSong({
                ...album,
                id: album.idAlbum,
                title: album.strAlbum,
                artist: album.strArtist,
                album: album.strAlbum,
            })
        );
    });
});