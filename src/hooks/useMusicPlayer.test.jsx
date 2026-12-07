import { act, cleanup, render, screen } from '@testing-library/react';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { pickRandomIndex, useMusicPlayer } from './useMusicPlayer.js';

const tracks = [
  { title: 'Faixa A', artist: 'Teste', src: 'music/a.mp3' },
  { title: 'Faixa B', artist: 'Teste', src: 'music/b.mp3' },
  { title: 'Faixa C', artist: 'Teste', src: 'music/c.mp3' },
];

// O jsdom não toca áudio: simula play e pause disparando os eventos do navegador.
beforeEach(() => {
  vi.spyOn(HTMLMediaElement.prototype, 'play').mockImplementation(function play() {
    Object.defineProperty(this, 'paused', { value: false, configurable: true });
    this.dispatchEvent(new Event('play'));
    return Promise.resolve();
  });
  vi.spyOn(HTMLMediaElement.prototype, 'pause').mockImplementation(function pause() {
    Object.defineProperty(this, 'paused', { value: true, configurable: true });
    this.dispatchEvent(new Event('pause'));
  });
});

afterEach(() => {
  cleanup();
  vi.restoreAllMocks();
});

let player;
const capture = (value) => {
  player = value;
};

function Harness() {
  const music = useMusicPlayer(tracks);
  capture(music);
  return (
    <>
      <audio {...music.audioElement} data-testid="audio" />
      <p data-testid="title">{music.track.title}</p>
    </>
  );
}

const title = () => screen.getByTestId('title').textContent;

describe('useMusicPlayer', () => {
  it('começa parado na primeira faixa', () => {
    render(<Harness />);
    expect(title()).toBe('Faixa A');
    expect(player.playing).toBe(false);
  });

  it('toca, pausa e mantém o estado em sincronia com o <audio>', () => {
    render(<Harness />);
    act(() => player.togglePlay());
    expect(player.playing).toBe(true);
    act(() => player.togglePlay());
    expect(player.playing).toBe(false);
  });

  it('avança em ordem e volta ao início depois da última faixa', () => {
    render(<Harness />);
    act(() => player.next());
    expect(title()).toBe('Faixa B');
    act(() => player.next());
    act(() => player.next());
    expect(title()).toBe('Faixa A');
  });

  it('a faixa anterior volta para a música que tocou antes', () => {
    render(<Harness />);
    act(() => player.next());
    act(() => player.next());
    act(() => player.previous());
    expect(title()).toBe('Faixa B');
  });

  it('passa para a próxima faixa quando uma termina', () => {
    render(<Harness />);
    act(() => screen.getByTestId('audio').dispatchEvent(new Event('ended')));
    expect(title()).toBe('Faixa B');
  });

  it('continua tocando ao trocar de faixa', () => {
    render(<Harness />);
    act(() => player.togglePlay());
    act(() => player.next());
    expect(HTMLMediaElement.prototype.play).toHaveBeenCalledTimes(2);
  });

  it('parar zera a faixa e pausa', () => {
    render(<Harness />);
    act(() => player.togglePlay());
    act(() => player.stop());
    expect(player.playing).toBe(false);
    expect(player.time).toBe(0);
  });
});

describe('pickRandomIndex', () => {
  it('nunca repete a faixa atual', () => {
    for (let i = 0; i < 200; i++) {
      const current = i % 3;
      expect(pickRandomIndex(current, 3)).not.toBe(current);
    }
  });

  it('com uma faixa só, fica nela', () => {
    expect(pickRandomIndex(0, 1)).toBe(0);
  });
});
