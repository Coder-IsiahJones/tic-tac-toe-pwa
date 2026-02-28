import { mount } from '@vue/test-utils';
import { describe, it, expect } from 'vitest';

import GameBoard from '../components/GameBoard.vue';

describe('GameBoard', () => {
  const defaultProps = {
    board: ['', '', '', '', '', '', '', '', ''],
    disabled: false,
    winningLine: null as readonly [number, number, number] | null,
  };

  it('renders 9 cells', () => {
    const wrapper = mount(GameBoard, { props: defaultProps });
    const buttons = wrapper.findAll('button');
    expect(buttons).toHaveLength(9);
  });

  it('emits cell-click with index when empty cell is clicked', async () => {
    const wrapper = mount(GameBoard, { props: defaultProps });
    const cell = wrapper.findAll('button')[3];
    expect(cell).toBeDefined();
    await cell!.trigger('click');
    expect(wrapper.emitted('cell-click')).toEqual([[3]]);
  });

  it('does not emit when disabled', async () => {
    const wrapper = mount(GameBoard, {
      props: { ...defaultProps, disabled: true },
    });
    const cell = wrapper.findAll('button')[0];
    expect(cell).toBeDefined();
    await cell!.trigger('click');
    expect(wrapper.emitted('cell-click')).toBeUndefined();
  });

  it('disables cells that are already filled', () => {
    const board = ['X', '', 'O', '', '', '', '', '', ''];
    const wrapper = mount(GameBoard, {
      props: { ...defaultProps, board },
    });
    const buttons = wrapper.findAll('button');
    expect(buttons[0]!.attributes('disabled')).toBeDefined();
    expect(buttons[2]!.attributes('disabled')).toBeDefined();
    expect(buttons[1]!.attributes('disabled')).toBeUndefined();
  });

  it('shows X and O in filled cells', () => {
    const board = ['X', '', 'O', '', '', '', '', '', ''];
    const wrapper = mount(GameBoard, {
      props: { ...defaultProps, board },
    });
    const buttons = wrapper.findAll('button');
    expect(buttons[0]!.text()).toBe('X');
    expect(buttons[2]!.text()).toBe('O');
    expect(buttons[1]!.text()).toBe('');
  });

  it('exposes focusFirstCell', () => {
    const wrapper = mount(GameBoard, { props: defaultProps });
    expect(typeof wrapper.vm.focusFirstCell).toBe('function');
    wrapper.vm.focusFirstCell();
    // No throw; focus is a no-op in jsdom without a real focus target
  });
});
