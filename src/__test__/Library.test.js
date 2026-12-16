import React from 'react';
import { render, screen, fireEvent } from '@testing-library/react';
import Library from '../components/Main/Library/Library';
import { useSelector, useDispatch } from 'react-redux';
import { ThemeProvider } from 'styled-components';
import Theme from '../theme';
import { removeSong } from '../redux/slices/librarySlice';

jest.mock(
    'react-redux',
    () => ({
        useSelector: jest.fn(),
        useDispatch: jest.fn(),
        Provider: ({ children }) => children,
    }));

jest.mock('../components/Main/Song/Song', () => ({ strAlbum, likeSong }) => (
    <div>
        <span>{strAlbum}</span>
        <button onClick={likeSong}>Eliminar {strAlbum}</button>
    </div>
));

describe('should render Library Component', () => {
    const mockDispatch = jest.fn();
    const mockLibraryState = (state) => useSelector.mockImplementation((selector) => selector(state));

    beforeEach(() => {
        useDispatch.mockReturnValue(mockDispatch);
    });

    afterEach(() => {
        jest.clearAllMocks();
    });

    it('should display a message when it is empty', () => {
        mockLibraryState({ library: { library: [] } });
        render(
            <ThemeProvider theme={Theme}>
                <Library />
            </ThemeProvider>
        );
        const emptyMessage = screen.getByText(/no hay canciones en tu biblioteca/i);
        expect(emptyMessage).toBeInTheDocument();
    });

    it('should render the list of added songs correctly', () => {
        mockLibraryState({
            library: {
                library: [
                    { idAlbum: '1', strAlbum: 'Parachutes', strArtist: 'Coldplay' },
                    { idAlbum: '2', strAlbum: 'Demon Days', strArtist: 'Gorillaz' },
                ]
            }
        });
        render(
            <ThemeProvider theme={Theme}>
                <Library />
            </ThemeProvider>
        );
        expect(screen.getByText('Parachutes')).toBeInTheDocument();
        expect(screen.getByText('Demon Days')).toBeInTheDocument();
    });

    it('should execute the removal function', () => {
        mockLibraryState({
            library: {
                library: [
                    { idAlbum: '1', id: '1', strAlbum: 'Parachutes', strArtist: 'Coldplay' }
                ]
            }
        });
        render(
            <ThemeProvider theme={Theme}>
                <Library />
            </ThemeProvider>
        );
        const deleteButton = screen.getByRole('button', { name: /eliminar parachutes/i });
        fireEvent.click(deleteButton);
        expect(mockDispatch).toHaveBeenCalledTimes(1);
        expect(mockDispatch).toHaveBeenCalledWith(removeSong('1'));
    });

    it('should fallback to empty array when library state is missing', () => {
        mockLibraryState({});
        render(
            <ThemeProvider theme={Theme}>
                <Library />
            </ThemeProvider>
        );
        const emptyMessage = screen.getByText(/no hay canciones en tu biblioteca/i);
        expect(emptyMessage).toBeInTheDocument();
    });
});