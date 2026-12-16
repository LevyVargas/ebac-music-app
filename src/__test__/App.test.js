import React from 'react';
import { render, screen, fireEvent } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import App from '../App';
import * as reactRedux from 'react-redux';
import { fetchSongs } from '../redux/slices/searchSlice';
import { addSong, removeSong } from '../redux/slices/librarySlice';

jest.mock('react-redux', () => ({
    ...jest.requireActual('react-redux'),
    useSelector: jest.fn(),
    useDispatch: jest.fn(),
}));

jest.mock('../redux/slices/searchSlice', () => ({
    fetchSongs: jest.fn(),
}));

jest.mock('../redux/slices/librarySlice', () => ({
    addSong: jest.fn(),
    removeSong: jest.fn(),
}));

jest.mock('../components/Main/Song/Song', () => ({ strAlbum, likeSong }) => (
    <div>
        <span>{strAlbum}</span>
        <button onClick={likeSong}>Agregar {strAlbum}</button>
    </div>
));

jest.mock('../components/Main/SearchResults/SearchResults', () => ({ songs, onAdd }) => (
    <div>
        {songs.length === 0 ? (
            <p>No hay canciones en tu biblioteca</p>
        ) : (
            songs.map((album) => (
                <button key={album.idAlbum || album.id} onClick={() => onAdd(album)}>
                    Agregar {album.strAlbum}
                </button>
            ))
        )}
    </div>
));

describe('should simulate the overall flow of the application (App Component)', () => {
    const mockDispatch = jest.fn();

    beforeEach(() => {
        reactRedux.useDispatch.mockReturnValue(mockDispatch);
    });

    afterEach(() => {
        jest.clearAllMocks();
    });

    it('should render the Header, SearchBar, SearchResults, and Library components', () => {
        reactRedux.useSelector.mockImplementation((selector) => selector({
            search: { results: [], loading: false, error: null },
            library: { library: [] }
        }));

        render(
            <MemoryRouter initialEntries={['/']}>
                <App />
            </MemoryRouter>
        );

        expect(mockDispatch).toHaveBeenCalledWith(fetchSongs('coldplay'));
        expect(screen.getByRole('heading', { name: /SoundCloud/i })).toBeInTheDocument();
        expect(screen.getByRole('textbox')).toBeInTheDocument();
        expect(screen.getByText(/No hay canciones en tu biblioteca/i)).toBeInTheDocument();
    });

    it('should render the loading state when the app is loading', () => {
        reactRedux.useSelector.mockImplementation((selector) => selector({
            search: { results: [], loading: true, error: null },
            library: { library: [] }
        }));

        render(
            <MemoryRouter initialEntries={['/']}>
                <App />
            </MemoryRouter>
        );

        expect(screen.getByText(/Cargando.../i)).toBeInTheDocument();
        expect(mockDispatch).toHaveBeenCalledWith(fetchSongs('coldplay'));
    });

    it('should handle an undefined library slice safely', () => {
        reactRedux.useSelector.mockImplementation((selector) => selector({
            search: { results: [], loading: false, error: null },
            library: undefined
        }));

        render(
            <MemoryRouter initialEntries={['/']}>
                <App />
            </MemoryRouter>
        );

        expect(screen.getByRole('heading', { name: /SoundCloud/i })).toBeInTheDocument();
        expect(screen.getByText(/No hay canciones en tu biblioteca/i)).toBeInTheDocument();
    });

    it('should remove a song using album.id when idAlbum is missing', () => {
        reactRedux.useSelector.mockImplementation((selector) => selector({
            search: {
                results: [{ idAlbum: '', id: '1', strAlbum: 'Parachutes', strArtist: 'Coldplay' }],
                loading: false,
                error: null
            },
            library: { library: [{ idAlbum: '' }] }
        }));

        render(
            <MemoryRouter initialEntries={['/']}>
                <App />
            </MemoryRouter>
        );

        fireEvent.click(screen.getByRole('button', { name: /Agregar Parachutes/i }));

        expect(removeSong).toHaveBeenCalledWith('1');
        expect(mockDispatch).toHaveBeenCalled();
    });

    it('should simulate searching for songs', () => {
        reactRedux.useSelector.mockImplementation((selector) => selector({
            search: {
                results: [{ idAlbum: '1', strAlbum: 'Viva La Vida', strArtist: 'Coldplay' }],
                loading: false,
                error: null
            },
            library: { library: [] }
        }));

        render(
            <MemoryRouter initialEntries={['/']}>
                <App />
            </MemoryRouter>
        );

        const input = screen.getByRole('textbox');
        fireEvent.change(input, { target: { value: 'Coldplay' } });
        fireEvent.submit(input);

        expect(mockDispatch).toHaveBeenCalledWith(fetchSongs('Coldplay'));
        expect(screen.getByRole('button', { name: /Agregar Viva La Vida/i })).toBeInTheDocument();
    });

    it('should add a song to the library when it is not already added', () => {
        reactRedux.useSelector.mockImplementation((selector) => selector({
            search: {
                results: [{ idAlbum: '1', strAlbum: 'Parachutes', strArtist: 'Coldplay' }],
                loading: false,
                error: null
            },
            library: { library: [] }
        }));

        render(
            <MemoryRouter initialEntries={['/']}>
                <App />
            </MemoryRouter>
        );

        fireEvent.click(screen.getByRole('button', { name: /Agregar Parachutes/i }));

        expect(mockDispatch).toHaveBeenCalledWith(
            addSong({
                idAlbum: '1',
                strAlbum: 'Parachutes',
                strArtist: 'Coldplay',
                id: '1',
                title: 'Parachutes',
                artist: 'Coldplay',
                album: 'Parachutes'
            })
        );
    });

    it('should remove a song from the library when it already exists', () => {
        reactRedux.useSelector.mockImplementation((selector) => selector({
            search: {
                results: [{ idAlbum: '1', strAlbum: 'Parachutes', strArtist: 'Coldplay' }],
                loading: false,
                error: null
            },
            library: { library: [{ idAlbum: '1', strAlbum: 'Parachutes', strArtist: 'Coldplay' }] }
        }));

        render(
            <MemoryRouter initialEntries={['/']}>
                <App />
            </MemoryRouter>
        );

        fireEvent.click(screen.getByRole('button', { name: /Agregar Parachutes/i }));

        expect(removeSong).toHaveBeenCalledWith('1');
        expect(mockDispatch).toHaveBeenCalled();
    });

    it('should show error state and retry button when there is an error', () => {
        reactRedux.useSelector.mockImplementation((selector) => selector({
            search: { results: [], loading: false, error: 'Network error' },
            library: { library: [] }
        }));

        render(
            <MemoryRouter initialEntries={['/']}>
                <App />
            </MemoryRouter>
        );

        expect(screen.getByText(/Hubo un problema al cargar los datos/i)).toBeInTheDocument();

        fireEvent.click(screen.getByRole('button', { name: /Reintentar/i }));

        expect(mockDispatch).toHaveBeenCalledWith(fetchSongs('coldplay'));
    });
});
