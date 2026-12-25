import type { Register, ThemeSetArgs } from 'claude-code'

import { makeColors } from './make-colors.js'
import { SCENE } from './scene'

const { theme, problems } = makeColors({
  label: 'Winter landscape',
  roles: { accent: '#2f6f9f', danger: '#b23a48', success: '#2f7d62', warning: '#a86f14', pro: '#6a5aa0' },
  light: {
    gray: {
      anchors: {
        'surface-0': '#e6eef5',
        'surface-1': '#eff5fa',
        'surface-2': '#f8fbfd',
        'text-primary': '#15283a',
        'text-secondary': '#37506a',
        'text-muted': '#4c647c',
      },
    },
  },
  dark: {
    gray: {
      anchors: {
        'surface-0': '#101b2e',
        'surface-1': '#152238',
        'surface-2': '#1a2941',
        'surface-3': '#1f2f49',
        'text-primary': '#e9f1fa',
        'text-secondary': '#c0d0e2',
        'text-muted': '#9db1c8',
      },
    },
  },
})

const LOOK: ThemeSetArgs = {
  colors: theme,
  backdrop: { scene: 'winter-landscape', glass: { blur: 10, opacity: 0.6 } },
}

// Looks can only name generic fonts, not an installed one such as Adobe Jenson
// Pro, so `serif` is the nearest match.
const STYLE: ThemeSetArgs['style'] = {
  Text: { fontFamily: ['serif'], lineHeight: 24 },
  Heading: { fontFamily: ['serif'], fontWeight: 'bold' },
  UserMessage: {
    color: 'text-primary',
    backgroundColor: 'surface-2',
    radius: 18,
    paddingX: 16,
    paddingY: 10,
  },
  AssistantMessage: {
    color: 'text-primary',
    backgroundColor: 'surface-1',
    radius: 14,
    paddingX: 16,
    paddingY: 10,
  },
  ToolUse: { color: 'text-secondary', backgroundColor: 'surface-1', radius: 8, paddingX: 8 },
}

export const register: Register = on => {
  on('session.start', async ($, e, next) => {
    const unpainted = problems.find(line => line.startsWith("Desktop won't paint"))

    if (unpainted !== undefined) {
      $.ui.toast(unpainted)
    }

    try {
      await $.theme.set({ ...LOOK, style: STYLE })
    } catch (error) {
      // An app build that doesn't take `style` still gets the landscape.
      $.ui.log(String(error))
      await $.theme.set(LOOK)
    }

    return next(e)
  })

  on('ui.render', { component: 'Backdrop' }, ($, e, next) => {
    if (e.props.scene !== 'winter-landscape' || (e.surface !== 'desktop' && e.surface !== 'mobile')) {
      return next(e)
    }

    const { Svg } = $.ui.resolve(e)

    return <Svg source={SCENE} alt="Snow falling on mountains, pine trees and a small cabin" isInteractive />
  })
}
