import libraryReducer, { addSong, removeSong } from "../redux/slices/librarySlice";


describe('librarySlice', () => {
  const initialState = {
    library: [],
  };

  it('should add a song to the library if it doesnt exist.', () => {
    const nuevaCancion = { id: '1', title: 'In the End', artist: 'Linkin Park' };
    const estadoSiguiente = libraryReducer(initialState, addSong(nuevaCancion));
    expect(estadoSiguiente.library).toHaveLength(1);
    expect(estadoSiguiente.library[0]).toEqual(nuevaCancion);
  });

  it('should not add a song to the library if it already exists.', () => {
    const cancionExistente = { id: '1', title: 'In the End', artist: 'Linkin Park' };
    const estadoConCancion = {
      library: [cancionExistente]
    };
    const estadoSiguiente = libraryReducer(estadoConCancion, addSong(cancionExistente));
    expect(estadoSiguiente.library).toHaveLength(1);
  });

  it('should remove a song from the library by its id', () => {
    const estadoConCanciones = {
      library: [
        { id: '1', title: 'In the End', artist: 'Linkin Park' },
        { id: '2', title: 'Clint Eastwood', artist: 'Gorillaz' }
      ]
    };
    const estadoSiguiente = libraryReducer(estadoConCanciones, removeSong('1'));
    expect(estadoSiguiente.library).toHaveLength(1);
    expect(estadoSiguiente.library[0].id).toBe('2');
  });
});