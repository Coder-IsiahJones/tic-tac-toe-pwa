import { mount } from '@vue/test-utils';
import { describe, it, expect } from 'vitest';

import GameModeMenu from '../components/GameModeMenu.vue';

describe('GameModeMenu', () => {
  it('renders both mode options', () => {
    const wrapper = mount(GameModeMenu);
    expect(wrapper.text()).toContain('Choose how you want to play');
    expect(wrapper.text()).toContain('Single player');
    expect(wrapper.text()).toContain('Two player');
    expect(wrapper.findAll('button[role="menuitem"]')).toHaveLength(2);
  });

  it('emits select-mode with vs-computer when Single player is clicked', async () => {
    const wrapper = mount(GameModeMenu);
    const singlePlayerBtn = wrapper.findAll('button[role="menuitem"]')[0];
    expect(singlePlayerBtn).toBeDefined();
    await singlePlayerBtn!.trigger('click');
    expect(wrapper.emitted('select-mode')).toEqual([['vs-computer']]);
  });

  it('emits select-mode with two-player when Two player is clicked', async () => {
    const wrapper = mount(GameModeMenu);
    const twoPlayerBtn = wrapper.findAll('button[role="menuitem"]')[1];
    expect(twoPlayerBtn).toBeDefined();
    await twoPlayerBtn!.trigger('click');
    expect(wrapper.emitted('select-mode')).toEqual([['two-player']]);
  });
});
