import searchReducer, { resetResults, fetchSongs } from "../redux/slices/searchSlice";
import axios from "axios";

jest.mock("axios");

describe('searchSlice', () => {

    it('should return album results when fetchSongs resolves', async () => {
        const searchTerm = 'Coldplay';
        const albums = [
            { idAlbum: '1', strAlbum: 'Parachutes', strArtist: 'Coldplay' },
        ];
        axios.get.mockResolvedValueOnce({ data: { album: albums } });
        const dispatch = jest.fn();
        const result = await fetchSongs(searchTerm)(dispatch, jest.fn(), undefined);
        expect(axios.get).toHaveBeenCalledWith(`https://www.theaudiodb.com/api/v1/json/123/searchalbum.php?s=Coldplay`);
        expect(result.type).toBe('search/fetchSongs/fulfilled');
        expect(result.payload).toEqual(albums);
    });

    it('should return an empty array when fetchSongs resolves', async () => {
        const searchTerm = 'Gorillaz';
        axios.get.mockResolvedValueOnce({ data: {} });
        const dispatch = jest.fn();
        const result = await fetchSongs(searchTerm)(dispatch, jest.fn(), undefined);
        expect(axios.get).toHaveBeenCalledWith(`https://www.theaudiodb.com/api/v1/json/123/searchalbum.php?s=Gorillaz`);
        expect(result.type).toBe('search/fetchSongs/fulfilled');
        expect(result.payload).toEqual([]);
    });

    it('should clean the results', () => {
        const previousState = {
            results: [
                { id: '1', title: 'In the End', artist: 'Linkin Park' },
                { id: '2', title: 'Clint Eastwood', artist: 'Gorillaz' }
            ],
            loading: false,
            error: null,
        };
        const clean = searchReducer(previousState, resetResults());
        expect(clean.results).toHaveLength(0);
        expect(clean.loading).toBe(false);
        expect(clean.error).toBe(null);
    });

    it('should set loading true and clear error when fetchSongs is pending', () => {
        const previousState = {
            results: [],
            loading: false,
            error: 'Error',
        };
        const nextState = searchReducer(previousState, {
            type: fetchSongs.pending.type,
        });
        expect(nextState.loading).toBe(true);
        expect(nextState.error).toBeNull();
        expect(nextState.results).toEqual([]);
    });

    it('should save results and stop loading when fetchSongs is fulfilled', () => {
        const previousState = {
            results: [],
            loading: true,
            error: null,
        };
        const albums = [
            { idAlbum: '1', strAlbum: 'Parachutes', strArtist: 'Coldplay' },
            { idAlbum: '2', strAlbum: 'Demon Days', strArtist: 'Gorillaz' },
        ];
        const nextState = searchReducer(previousState, {
            type: fetchSongs.fulfilled.type,
            payload: albums,
        });
        expect(nextState.loading).toBe(false);
        expect(nextState.error).toBeNull();
        expect(nextState.results).toEqual(albums);
    });

    it('should save the error message and stop loading when fetchSongs is rejected', () => {
        const previousState = {
            results: [],
            loading: true,
            error: null,
        };
        const nextState = searchReducer(previousState, {
            type: fetchSongs.rejected.type,
            error: { message: 'Network Error' },
        });
        expect(nextState.loading).toBe(false);
        expect(nextState.error).toBe('Network Error');
        expect(nextState.results).toEqual([]);
    });
});