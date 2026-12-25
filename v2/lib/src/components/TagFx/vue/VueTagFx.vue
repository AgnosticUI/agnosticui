<template>
  <ag-tag-fx
    ref="agComponent"
    :variant="variant"
    :shape="shape"
    .uppercase="uppercase"
    .removable="removable"
    :fx="fx"
    :fx-speed="fxSpeed"
    :fx-ease="fxEase"
    .fxDisabled="fxDisabled"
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
  </ag-tag-fx>
</template>

<script setup lang="ts">
import { onMounted, onUpdated, ref } from "vue";
import type { TagVariant, TagShape, TagRemoveEventDetail } from "../../Tag/core/Tag";
import type { TagFx } from "../core/TagFx";
import "../core/TagFx";

interface VueTagFxProps {
  variant?: TagVariant;
  shape?: TagShape;
  uppercase?: boolean;
  removable?: boolean;
  fx?: string;
  fxSpeed?: 'xs' | 'sm' | 'md' | 'lg' | 'xl';
  fxEase?:
    | 'ease'
    | 'ease-in'
    | 'ease-out'
    | 'ease-in-out'
    | 'bounce'
    | 'spring-sm'
    | 'spring-md'
    | 'spring-lg';
  fxDisabled?: boolean;
}

const props = withDefaults(defineProps<VueTagFxProps>(), {
  variant: '',
  shape: '',
  uppercase: false,
  removable: false,
  fxSpeed: 'md',
  fxEase: 'ease',
  fxDisabled: false,
});

const emit = defineEmits<{
  "tag-remove": [detail: TagRemoveEventDetail];
}>();

const agComponent = ref<InstanceType<typeof TagFx> | null>(null);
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

const handleRemove = (event: Event) => {
  const removeEvent = event as CustomEvent<TagRemoveEventDetail>;
  emit("tag-remove", removeEvent.detail);
};
</script>
