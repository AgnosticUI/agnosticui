<template>
  <ag-collapsible
    .open="open"
    .bordered="bordered"
    .shadow="shadow"
    .useChevron="useChevron"
    .useX="useX"
    .useMinus="useMinus"
    .noIndicator="noIndicator"
    .onToggle="internalOnToggle"
    v-bind="$attrs"
  >
    <span
      v-if="$slots.summary"
      slot="summary"
      style="display: contents;"
    ><!-- eslint-disable-line vue/no-deprecated-slot-attribute -->
      <slot name="summary"></slot>
    </span>
    <span
      v-if="$slots.indicator"
      slot="indicator"
      style="display: contents;"
    ><!-- eslint-disable-line vue/no-deprecated-slot-attribute -->
      <slot name="indicator"></slot>
    </span>
    <slot />
  </ag-collapsible>
</template>

<script setup lang="ts">
import type {
  CollapsibleProps,
  CollapsibleToggleEvent,
} from "../core/Collapsible";
import "../core/Collapsible"; // Registers the ag-collapsible web component

// Define props interface (omit function props since wrapper uses emits)
export interface VueCollapsibleProps
  extends Omit<CollapsibleProps, "onToggle"> {}

// Define props with defaults
withDefaults(defineProps<VueCollapsibleProps>(), {
  open: false,
  bordered: false,
  shadow: false,
  useChevron: true,
  useX: false,
  useMinus: false,
  noIndicator: false,
});

// Define emits
const emit = defineEmits<{
  toggle: [event: CollapsibleToggleEvent];
  "update:open": [open: boolean];
}>();

// Internal handler for onToggle prop
const internalOnToggle = (event: CollapsibleToggleEvent) => {
  emit("toggle", event);
  emit("update:open", event.detail.open);
};
</script>
