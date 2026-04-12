# @justcyl/pi-plan-mode

Plan mode extension for [pi](https://github.com/badlogic/pi): a toggleable read-only exploration mode with plan tracking and execution workflow.

Forked from [qmx/pi-plan-mode](https://github.com/qmx/pi-plan-mode), rewritten to align with the [official plan-mode example](https://github.com/badlogic/pi-mono/tree/main/packages/coding-agent/examples/extensions/plan-mode) with one key difference:

- **No `setActiveTools`**: write/edit blocking is done via `tool_call` event interception, which avoids conflicts with other extensions that also manage the active tool list

## Features

- **`Ctrl+Alt+P` / `/plan`**: Toggle plan mode on/off
- **`--plan` flag**: `pi --plan` starts in plan mode
- **Blocks write/edit tools**: Intercepted at execution layer, not tool list level
- **Bash safety**: Commands checked against destructive/safe pattern lists
- **Todo extraction**: Parses numbered steps from `Plan:` sections in LLM output
- **Execution tracking**: `[DONE:n]` markers update progress widget in real time
- **Post-plan menu**: Choose to execute, refine, or stay in plan mode
- **`/todos` command**: View current plan steps and completion state
- **Status indicator**: Footer shows `⏸ plan` or `📋 n/m` progress
- **Session persistence**: Plan state and todo progress survive session resume

## Workflow

1. `Ctrl+Alt+P` or `/plan` to enter plan mode
2. Ask the agent to analyze a task — it will output a numbered `Plan:` section
3. Choose **Execute**, **Refine**, or **Stay in plan mode**
4. During execution, completed steps are tracked via `[DONE:n]` tags
5. Widget shows real-time ☑/☐ progress until all steps complete

## Installation

Add to your pi `settings.json`:

```json
{
  "packages": ["npm:@justcyl/pi-plan-mode"]
}
```

## License

MIT
