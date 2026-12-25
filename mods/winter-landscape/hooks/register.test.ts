import { expect, test } from 'claude-code/testing'

test('draws the landscape on desktop and mobile', async $ => {
  for (const surface of ['desktop', 'mobile'] as const) {
    const ui = await $.ui.mount({
      plugin: 'winter-landscape',
      surface,
      component: 'Backdrop',
      props: { scene: 'winter-landscape', plugin: 'winter-landscape', glass: false },
    })
    expect(await ui.find({ type: 'Svg' })).toBeDefined()
    await ui.unmount()
  }
})
