import { mount } from '@vue/test-utils';
import { describe, it, expect } from 'vitest';

import GameStatus from '../components/GameStatus.vue';

describe('GameStatus', () => {
  it('shows Player X turn in two-player mode when playing', () => {
    const wrapper = mount(GameStatus, {
      props: { status: 'playing', currentPlayer: 'X', gameMode: 'two-player' },
    });
    expect(wrapper.text()).toContain("Player X's turn");
  });

  it('shows Player O turn in two-player mode when playing', () => {
    const wrapper = mount(GameStatus, {
      props: { status: 'playing', currentPlayer: 'O', gameMode: 'two-player' },
    });
    expect(wrapper.text()).toContain("Player O's turn");
  });

  it('shows Your turn in vs-computer mode when X to move', () => {
    const wrapper = mount(GameStatus, {
      props: { status: 'playing', currentPlayer: 'X', gameMode: 'vs-computer' },
    });
    expect(wrapper.text()).toMatch(/Your turn/);
  });

  it("shows Computer's turn in vs-computer mode when O to move", () => {
    const wrapper = mount(GameStatus, {
      props: { status: 'playing', currentPlayer: 'O', gameMode: 'vs-computer' },
    });
    expect(wrapper.text()).toMatch(/Computer's turn/);
  });

  it('shows X wins when X wins', () => {
    const wrapper = mount(GameStatus, {
      props: { status: 'X', currentPlayer: 'X', gameMode: 'two-player' },
    });
    expect(wrapper.text()).toContain('X wins!');
  });

  it('shows O wins when O wins', () => {
    const wrapper = mount(GameStatus, {
      props: { status: 'O', currentPlayer: 'O', gameMode: 'two-player' },
    });
    expect(wrapper.text()).toContain('O wins!');
  });

  it('shows Draw when game is draw', () => {
    const wrapper = mount(GameStatus, {
      props: { status: 'draw', currentPlayer: 'X', gameMode: 'two-player' },
    });
    expect(wrapper.text()).toContain('Draw!');
  });

  it('emits restart when button is clicked', async () => {
    const wrapper = mount(GameStatus, {
      props: { status: 'playing', currentPlayer: 'X', gameMode: 'two-player' },
    });
    const restartBtn = wrapper.find('button');
    await restartBtn.trigger('click');
    expect(wrapper.emitted('restart')).toHaveLength(1);
  });

  it('shows New game when playing and Play again when game over', () => {
    const playing = mount(GameStatus, {
      props: { status: 'playing', currentPlayer: 'X', gameMode: 'two-player' },
    });
    expect(playing.find('button').text()).toBe('New game');

    const over = mount(GameStatus, {
      props: { status: 'X', currentPlayer: 'X', gameMode: 'two-player' },
    });
    expect(over.find('button').text()).toBe('Play again');
  });
});
