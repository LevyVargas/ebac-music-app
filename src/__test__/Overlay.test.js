import React from 'react';
import { render, screen, fireEvent } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import { ThemeProvider } from 'styled-components';
import Theme from '../theme';
import Overlay from '../components/Main/Song/Overlay/Overlay';

describe('Overlay Component', () => {
  it('should render a link to the song detail page', () => {
    render(
      <ThemeProvider theme={Theme}>
        <MemoryRouter>
          <Overlay likeSong={jest.fn()} idAlbum="123" />
        </MemoryRouter>
      </ThemeProvider>
    );
    const link = screen.getByRole('link');
    expect(link).toBeInTheDocument();
    expect(link).toHaveAttribute('href', '/song/123');
  });

  it('should call likeSong when the like button is clicked', () => {
    const likeSong = jest.fn();
    render(
      <ThemeProvider theme={Theme}>
        <MemoryRouter>
          <Overlay likeSong={likeSong} idAlbum="123" />
        </MemoryRouter>
      </ThemeProvider>
    );
    const likeButton = screen.getByRole('button', { name: /agregar a la biblioteca/i });
    fireEvent.click(likeButton);
    expect(likeSong).toHaveBeenCalledTimes(1);
  });
});
