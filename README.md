# claude-mods

Mods for Claude Code. Each one has its own folder in `mods/` and an entry in `.claude-plugin/marketplace.json`.

## winter-landscape

A snowy landscape behind the chat, icy blue colors and a serif chat font. Light mode shows the scene by day; dark mode shows it by moonlight, with an aurora. It draws in the desktop and mobile apps, not in the terminal or code editors.

| Light | Dark |
| --- | --- |
| ![Snowy mountains, pine trees and a cabin by day](images/winter-landscape-light.png) | ![The same scene at night, with a moon and an aurora](images/winter-landscape-dark.png) |

## Install

In the desktop app: click + next to the prompt box, then Plugins, Add marketplace with `nino/claude-mods`, then Add plugin.

At the prompt of a terminal session (answer `y` to add the marketplace, then choose a scope):

```
/plugin install winter-landscape --marketplace nino/claude-mods
```

From a shell:

```bash
claude plugin install winter-landscape --marketplace nino/claude-mods
```

Only one theme shows at a time, so enable one theme mod at once.

## License

[MIT](LICENSE)
