# @justcyl/pi-plan-mode

Plan mode extension for [pi](https://github.com/badlogic/pi): a toggleable read-only mode that blocks write/edit tools.

Forked from [qmx/pi-plan-mode](https://github.com/qmx/pi-plan-mode) with the following changes:

- **Alt+P shortcut**: Press `Alt+P` in the input to toggle plan mode (in addition to `/plan` command)
- **No `setActiveTools`**: Relies solely on `tool_call` event interception to block writes, avoiding cache invalidation issues when other extensions also manage active tools

## Features

- **Alt+P toggle**: Press `Alt+P` to switch between plan mode and normal mode
- **`/plan` command**: Alternative toggle via slash command
- **Blocks write/edit tools**: When active, `write` and `edit` tools are blocked via event interception
- **Smart bash filtering**: Safe commands allowed, mutating commands reviewed by AI
- **Git command protection**: Mutating git commands (`commit`, `push`, `pull`, `merge`, etc.) are blocked
- **Status indicator**: Shows "⚠️ planning" in the UI when active
- **Session persistence**: Plan mode state survives session resume
- **Bash override memory**: Approved commands are remembered within a session

## Quick Start

1. Press `Alt+P` or type `/plan` to enable plan mode
2. Explore the codebase with read-only tools
3. Press `Alt+P` or type `/plan` again to disable

## Installation

```
npm:@justcyl/pi-plan-mode
```

Add to your pi `settings.json`:

```json
{
  "packages": ["npm:@justcyl/pi-plan-mode"]
}
```

## License

MIT
