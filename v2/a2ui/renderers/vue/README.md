# `@agnosticui/a2ui-vue`

Spec-compliant **A2UI `v1.0`** Vue 3 renderer (`<AgA2uiSurface>`) and `useA2uiSurface()` composable backed by `@agnosticui/a2ui-lit`.

## Quick Usage

```vue
<script setup lang="ts">
import { onMounted } from 'vue';
import 'agnosticui-core/styles/tokens.css';
import 'agnosticui-core/styles/tokens-dark.css';
import {
  AgA2uiSurface,
  useA2uiSurface,
  type A2uiWireMessage,
} from '@agnosticui/a2ui-vue';

const props = defineProps<{ messages: A2uiWireMessage[] }>();

const { surface, surfaceRef, processMessages } = useA2uiSurface({
  validateOnAction: true,
  onAction: (detail) => console.log('Validated A2UI action:', detail),
});

onMounted(() => {
  processMessages(props.messages);
});
</script>

<template>
  <AgA2uiSurface ref="surfaceRef" :surface="surface" />
</template>
```

## Local Development Workflow

`@agnosticui/a2ui-vue` links directly to `@agnosticui/a2ui-lit` and `agnosticui-core` via pnpm `workspace:^`. Use `...` in pnpm filter to build upstream workspace dependencies automatically:

```bash
pnpm --filter @agnosticui/a2ui-vue... build
pnpm --filter @agnosticui/a2ui-vue test
```
