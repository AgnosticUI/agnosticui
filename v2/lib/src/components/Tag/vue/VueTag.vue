<template>
  <ag-tag
    ref="agComponent"
    :variant="variant"
    :shape="shape"
    .uppercase="uppercase"
    .removable="removable"
    @tag-remove="handleRemove"
    v-bind="$attrs"
  >
    <slot />
    <span
      v-if="$slots.close"
      ref="closeSlotRef"
      slot="close"
      class="ag-vue-tag-close-slot"
      style="display: inline-flex; align-items: center; padding: 0; cursor: auto;"
    ><!-- eslint-disable-line vue/no-deprecated-slot-attribute -->
      <slot name="close" />
    </span>
  </ag-tag>
</template>

<script setup lang="ts">
import { onMounted, onUpdated, ref } from "vue";
import type { TagProps, TagRemoveEventDetail } from "../core/Tag";
import type { AgTag } from "../core/Tag"; // For stricter ref typing
import "../core/Tag"; // Registers <ag-tag> on wrapper load

// Omit callback props (Vue uses emits instead)
export interface VueTagProps extends Omit<TagProps, "onTagRemove"> {}

// Define props
defineProps<VueTagProps>();

// Define emits for all events
const emit = defineEmits<{
  "tag-remove": [detail: TagRemoveEventDetail];
}>();

const agComponent = ref<InstanceType<typeof AgTag> | null>(null);
const closeSlotRef = ref<HTMLElement | null>(null);

const styleProjectedCloseControl = () => {
  const wrapper = closeSlotRef.value;
  if (!wrapper) return;
  const button = wrapper.querySelector("button");
  if (button) {
    button.style.background = "transparent";
    button.style.border = "none";
    button.style.color = "inherit";
    button.style.padding = "2px";
    button.style.cursor = "pointer";
    button.style.display = "inline-flex";
    button.style.alignItems = "center";
    button.style.font = "inherit";
    button.style.lineHeight = "1";
  }
  const svg = wrapper.querySelector("svg");
  if (svg) {
    svg.style.width = "1em";
    svg.style.height = "1em";
    svg.style.display = "block";
  }
};

onMounted(styleProjectedCloseControl);
onUpdated(styleProjectedCloseControl);

// Bridge handler for custom event
const handleRemove = (event: Event) => {
  const removeEvent = event as CustomEvent<TagRemoveEventDetail>;
  emit("tag-remove", removeEvent.detail);
};
</script>
