import { mount } from '@vue/test-utils';
import { createPinia, setActivePinia } from 'pinia';
import { beforeEach, describe, expect, it } from 'vitest';
import { nextTick } from 'vue';

import App from '../App.vue';

let pinia: ReturnType<typeof createPinia>;

const mountApp = () => {
  return mount(App, {
    global: {
      plugins: [pinia],
    },
  });
};

describe('App', () => {
  beforeEach(() => {
    pinia = createPinia();
    setActivePinia(pinia);
  });
  it('shows the mode menu on mount', () => {
    const wrapper = mountApp();
    expect(wrapper.text()).toContain('Choose how you want to play');
    expect(wrapper.text()).toContain('Single player');
    expect(wrapper.text()).toContain('Two player');
  });

  it('shows the game board when selecting two player', async () => {
    const wrapper = mountApp();
    const menuButtons = wrapper.findAll('button[role="menuitem"]');
    const twoPlayerButton = menuButtons[1];
    expect(twoPlayerButton).toBeDefined();
    await twoPlayerButton!.trigger('click');
    expect(wrapper.text()).toContain("Player X's turn");
    expect(wrapper.find('[role="grid"]').exists()).toBe(true);
  });

  it('shows the game board when selecting single player vs computer', async () => {
    const wrapper = mountApp();
    const singlePlayerButton = wrapper.find('button[role="menuitem"]');
    await singlePlayerButton.trigger('click');
    expect(wrapper.text()).toMatch(/Your turn|Computer's turn/);
    expect(wrapper.find('[role="grid"]').exists()).toBe(true);
  });

  it('shows Back to menu when in game and returns to menu when clicked', async () => {
    const wrapper = mountApp();
    const menuButtons = wrapper.findAll('button[role="menuitem"]');
    await menuButtons[1]!.trigger('click');
    const backBtn = wrapper.find('header').findAll('button')[0];
    expect(backBtn).toBeDefined();
    expect(backBtn!.text()).toContain('Back to menu');
    await backBtn!.trigger('click');
    expect(wrapper.text()).toContain('Choose how you want to play');
    expect(wrapper.find('[role="grid"]').exists()).toBe(false);
  });

  it('play again resets board but keeps same mode', async () => {
    const wrapper = mountApp();
    const menuButtons = wrapper.findAll('button[role="menuitem"]');
    await menuButtons[1]!.trigger('click');
    const grid = wrapper.find('[role="grid"]');
    const firstCell = grid.findAll('button')[0];
    expect(firstCell).toBeDefined();
    await firstCell!.trigger('click');
    expect(wrapper.text()).toContain("Player O's turn");
    await wrapper.find('[aria-label="Settings"]').trigger('click');
    await nextTick();
    const newGameBtn = Array.from(document.querySelectorAll('button')).find((b) => {
      return b.textContent?.trim() === 'New game';
    });
    expect(newGameBtn).toBeDefined();
    await newGameBtn!.click();
    await nextTick();
    expect(wrapper.text()).toContain("Player X's turn");
    expect(wrapper.find('[role="grid"]').exists()).toBe(true);
  });

  it('cell click in two player places mark and alternates turn', async () => {
    const wrapper = mountApp();
    await wrapper.findAll('button[role="menuitem"]')[1]!.trigger('click');
    const cells = wrapper.find('[role="grid"]').findAll('button');
    expect(cells[0]).toBeDefined();
    expect(cells[1]).toBeDefined();
    await cells[0]!.trigger('click');
    expect(cells[0]!.text()).toBe('X');
    expect(wrapper.text()).toContain("Player O's turn");
    await cells[1]!.trigger('click');
    expect(cells[1]!.text()).toBe('O');
    expect(wrapper.text()).toContain("Player X's turn");
  });

  it('shows scoreboard in two-player mode with X and O counts', async () => {
    const wrapper = mountApp();
    await wrapper.findAll('button[role="menuitem"]')[1]!.trigger('click');
    const scoreboard = wrapper.find('[aria-label^="Score:"]');
    expect(scoreboard.exists()).toBe(true);
    expect(scoreboard.text()).toContain('X');
    expect(scoreboard.text()).toContain('O');
    expect(scoreboard.text()).toContain('0');
  });

  it('shows scoreboard in vs-computer mode with You and Computer counts', async () => {
    const wrapper = mountApp();
    await wrapper.find('button[role="menuitem"]').trigger('click');
    const scoreboard = wrapper.find('[aria-label^="Score:"]');
    expect(scoreboard.exists()).toBe(true);
    expect(scoreboard.text()).toContain('You');
    expect(scoreboard.text()).toContain('Computer');
    expect(scoreboard.text()).toContain('0');
  });

  it('records game result to stats store when X wins in two-player', async () => {
    const wrapper = mountApp();
    await wrapper.findAll('button[role="menuitem"]')[1]!.trigger('click');
    const grid = wrapper.find('[role="grid"]');
    const cells = grid.findAll('button');
    await cells[0]!.trigger('click'); // X
    await cells[3]!.trigger('click'); // O
    await cells[1]!.trigger('click'); // X
    await cells[4]!.trigger('click'); // O
    await cells[2]!.trigger('click'); // X wins
    expect(wrapper.text()).toContain('wins');
    await nextTick();
    const scoreboard = wrapper.find('[aria-label^="Score:"]');
    expect(scoreboard.text()).toContain('1');
    expect(scoreboard.text()).toContain('0');
  });
});
