# @zimmer-hq/platform-CHANGEME

Platform plugin for Zimmer. See [CONTRIBUTING-PLUGINS.md](https://github.com/zimmer-hq/zimmer/blob/main/CONTRIBUTING-PLUGINS.md) for the full development guide.

## Setup

```bash
pnpm install
```

## Development

```bash
pnpm dev        # watch mode (rebuilds on save)
pnpm typecheck  # type check without emitting
pnpm test       # run contract tests
pnpm build      # production build to dist/
```

## Validate

```bash
npx zimmer-plugin-check   # validates plugin shape against host expectations
```

## Structure

```
src/
  manifest.ts      # Pure data, web-safe (kits, validators, capabilities)
  server.ts        # Node.js runtime (handler, executor, readback)
  index.ts         # Re-exports
  kits/            # ActionKit flow graph definitions
  guard/           # Campaign validators
  executor/        # Creation executor (API calls)
  readback/        # Performance data adapter
  ws-provider/     # Real-time operation handler
```

## Checklist

- [ ] Replace all `CHANGEME` placeholders
- [ ] `pnpm typecheck` passes
- [ ] `pnpm test` passes
- [ ] `npx zimmer-plugin-check` passes
- [ ] `pnpm build` produces clean `dist/`
- [ ] `manifest.pluginVersion` bumped
