import { describe, it, expect } from 'vitest'
import { mount } from '@vue/test-utils'
import GameScoreboard from '../components/GameScoreboard.vue'

describe('GameScoreboard', () => {
  it('shows X and O labels with counts in two-player mode', () => {
    const wrapper = mount(GameScoreboard, {
      props: { winsX: 2, winsO: 1, gameMode: 'two-player' },
    })
    const scoreboard = wrapper.find('[aria-label^="Score:"]')
    expect(scoreboard.exists()).toBe(true)
    expect(scoreboard.text()).toContain('X')
    expect(scoreboard.text()).toContain('O')
    expect(scoreboard.text()).toContain('2')
    expect(scoreboard.text()).toContain('1')
  })

  it('shows You and Computer labels with counts in vs-computer mode', () => {
    const wrapper = mount(GameScoreboard, {
      props: { winsX: 1, winsO: 3, gameMode: 'vs-computer' },
    })
    const scoreboard = wrapper.find('[aria-label^="Score:"]')
    expect(scoreboard.exists()).toBe(true)
    expect(scoreboard.text()).toContain('You')
    expect(scoreboard.text()).toContain('Computer')
    expect(scoreboard.text()).toContain('1')
    expect(scoreboard.text()).toContain('3')
  })

  it('shows Reset button when either score is non-zero and emits on click', async () => {
    const wrapper = mount(GameScoreboard, {
      props: { winsX: 1, winsO: 0, gameMode: 'two-player' },
    })
    const resetBtn = wrapper.findAll('button').find((b) => {
      return b.text() === 'Reset'
    })
    expect(resetBtn).toBeDefined()
    await resetBtn!.trigger('click')
    expect(wrapper.emitted('reset-scores')).toHaveLength(1)
  })

  it('hides Reset button when both scores are zero', () => {
    const wrapper = mount(GameScoreboard, {
      props: { winsX: 0, winsO: 0, gameMode: 'two-player' },
    })
    const resetBtn = wrapper.findAll('button').find((b) => {
      return b.text() === 'Reset'
    })
    expect(resetBtn).toBeUndefined()
  })
})
