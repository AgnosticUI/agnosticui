# `@agnosticui/a2ui-react`

Spec-compliant **A2UI `v1.0`** React 18/19 renderer (`<AgA2uiSurface>`) and `useA2uiSurface()` hook backed by `@agnosticui/a2ui-lit`.

## Quick Usage

```tsx
import 'agnosticui-core/styles/tokens.css';
import 'agnosticui-core/styles/tokens-dark.css';
import {
  AgA2uiSurface,
  useA2uiSurface,
  type A2uiWireMessage,
} from '@agnosticui/a2ui-react';

export function SupportPanel({ messages }: { messages: A2uiWireMessage[] }) {
  const { surface, surfaceRef, processMessages } = useA2uiSurface({
    validateOnAction: true,
    onAction: (detail) => console.log('Validated A2UI action:', detail),
  });

  React.useEffect(() => {
    processMessages(messages);
  }, [messages, processMessages]);

  return <AgA2uiSurface ref={surfaceRef} surface={surface} />;
}
```

## Local Development Workflow

`@agnosticui/a2ui-react` links directly to `@agnosticui/a2ui-lit` and `agnosticui-core` via pnpm `workspace:^`. Use `...` in pnpm filter to build upstream workspace dependencies automatically:

```bash
pnpm --filter @agnosticui/a2ui-react... build
pnpm --filter @agnosticui/a2ui-react test
```

### Monorepo Deduplication (`vitest.shared.mts`)

Vitest uses `v2/a2ui/vitest.shared.mts` (`sharedA2uiResolve(['react', 'react-dom'])`) so `lit` and `@lit-labs/signals` resolve to a single runtime instance across workspace packages during local test runs.
