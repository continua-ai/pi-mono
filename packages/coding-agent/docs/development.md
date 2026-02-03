# Development

See [AGENTS.md](../../../AGENTS.md) for additional guidelines.

## Setup

```bash
git clone https://github.com/badlogic/pi-mono
cd pi-mono
npm install
npm run build
```

Run from source:

```bash
./pi-test.sh
```

### Rebuilding + reinstalling the CLI locally

From the repo root (no need to `cd` into the package):

```bash
npm run clean --workspace @mariozechner/pi-coding-agent
npm run build --workspace @mariozechner/pi-coding-agent
npm install -g ./packages/coding-agent
```

This rebuilds the CLI and reinstalls the global package without removing an existing `pi` install. The global install exposes both `pi` and `tinny-pi` binaries; they share the same `~/.pi/agent` config directory.

For rapid iteration without touching your global install, you can link instead:

```bash
npm run build --workspace @mariozechner/pi-coding-agent
npm link --workspace @mariozechner/pi-coding-agent
```

## Forking / Rebranding

Configure via `package.json`:

```json
{
  "piConfig": {
    "name": "tinny-pi",
    "configDir": ".tinny-pi"
  }
}
```

Change `name`, `configDir`, and `bin` field for your fork. Affects CLI banner, config paths, and environment variable names.

## Path Resolution

Three execution modes: npm install, standalone binary, tsx from source.

**Always use `src/config.ts`** for package assets:

```typescript
import { getPackageDir, getThemeDir } from "./config.js";
```

Never use `__dirname` directly for package assets.

## Debug Command

`/debug` (hidden) writes to `~/.pi/agent/tinny-pi-debug.log`:
- Rendered TUI lines with ANSI codes
- Last messages sent to the LLM

## Testing

```bash
./test.sh                         # Run non-LLM tests (no API keys needed)
npm test                          # Run all tests
npm test -- test/specific.test.ts # Run specific test
```

## Project Structure

```
packages/
  ai/           # LLM provider abstraction
  agent/        # Agent loop and message types  
  tui/          # Terminal UI components
  coding-agent/ # CLI and interactive mode
```
