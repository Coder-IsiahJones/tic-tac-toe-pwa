import { mount } from '@vue/test-utils';
import { describe, it, expect } from 'vitest';

import GameScoreboard from '../components/GameScoreboard.vue';

describe('GameScoreboard', () => {
  it('shows X and O labels with counts in two-player mode', () => {
    const wrapper = mount(GameScoreboard, {
      props: { winsX: 2, winsO: 1, gameMode: 'two-player' },
    });
    const scoreboard = wrapper.find('[aria-label^="Score:"]');
    expect(scoreboard.exists()).toBe(true);
    expect(scoreboard.text()).toContain('X');
    expect(scoreboard.text()).toContain('O');
    expect(scoreboard.text()).toContain('2');
    expect(scoreboard.text()).toContain('1');
  });

  it('shows You and Computer labels with counts in vs-computer mode', () => {
    const wrapper = mount(GameScoreboard, {
      props: { winsX: 1, winsO: 3, gameMode: 'vs-computer' },
    });
    const scoreboard = wrapper.find('[aria-label^="Score:"]');
    expect(scoreboard.exists()).toBe(true);
    expect(scoreboard.text()).toContain('You');
    expect(scoreboard.text()).toContain('Computer');
    expect(scoreboard.text()).toContain('1');
    expect(scoreboard.text()).toContain('3');
  });
});
