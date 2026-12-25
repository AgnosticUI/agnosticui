<template>
  <ag-input
    ref="agInputRef"
    :name="name"
    .value="value"
    .labelHidden="labelHidden"
    .noLabel="noLabel"
    .capsule="capsule"
    .rounded="rounded"
    .underlined="underlined"
    .underlinedWithBackground="underlinedWithBackground"
    .inline="inline"
    .required="required"
    .disabled="disabled"
    .readonly="readonly"
    .invalid="invalid"
    :type="type"
    :placeholder="placeholder"
    :label="label"
    :labelPosition="labelPosition"
    :ariaLabel="ariaLabel"
    :helpText="helpText"
    :errorMessage="errorMessage"
    :size="size"
    :rows="rows"
    :cols="cols"
    :min="min"
    :max="max"
    @click="handleClick"
    @input="handleInput"
    @change="handleChange"
    @focus="handleFocus"
    @blur="handleBlur"
    v-bind="$attrs"
  >
    <template v-if="$slots['addon-left']">
      <span
        ref="leftAddonRef"
        slot="addon-left"
        style="display: contents;"
      ><!-- eslint-disable-line vue/no-deprecated-slot-attribute -->
        <slot name="addon-left"></slot>
      </span>
    </template>
    <template v-if="$slots['addon-right']">
      <span
        ref="rightAddonRef"
        slot="addon-right"
        style="display: contents;"
      ><!-- eslint-disable-line vue/no-deprecated-slot-attribute -->
        <slot name="addon-right"></slot>
      </span>
    </template>
    <slot />
  </ag-input>
</template>

<script setup lang="ts">
import { onMounted, onUnmounted, onUpdated, ref } from "vue";
import type { InputProps } from "../core/Input";
import "../core/Input"; // Registers the ag-input web component

/**
 * Vue Input Props
 * Following AgnosticUI v2 event conventions:
 * - Omit callback props (Vue uses emits)
 * - Support v-model:value via update:value emit
 */
export interface VueInputProps
  extends Omit<
    InputProps,
    "onClick" | "onInput" | "onChange" | "onFocus" | "onBlur"
  > {}
// Define props with defaults
withDefaults(defineProps<VueInputProps>(), {
  value: "",
  label: "",
  labelHidden: false,
  noLabel: false,
  ariaLabel: "",
  type: "text",
  placeholder: "",
  rows: 4,
  cols: 50,
  size: "default",
  capsule: false,
  rounded: false,
  underlined: false,
  underlinedWithBackground: false,
  inline: false,
  required: false,
  disabled: false,
  readonly: false,
  invalid: false,
  errorMessage: "",
  helpText: "",
});

// Define emits - native events emit full event object
const emit = defineEmits<{
  click: [event: MouseEvent];
  input: [event: InputEvent];
  change: [event: Event];
  focus: [event: FocusEvent];
  blur: [event: FocusEvent];
  "update:value": [value: string];
}>();

const agInputRef = ref<HTMLElement | null>(null);
const leftAddonRef = ref<HTMLElement | null>(null);
const rightAddonRef = ref<HTMLElement | null>(null);
let slotObserver: MutationObserver | null = null;

const syncAddonSlotState = () => {
  const shadowRoot = agInputRef.value?.shadowRoot;
  if (!shadowRoot) return;
  (["addon-left", "addon-right"] as const).forEach((name) => {
    const slotEl = shadowRoot.querySelector(`slot[name="${name}"]`);
    slotEl?.dispatchEvent(new Event("slotchange"));
  });
};

const observeAddonChildren = () => {
  slotObserver?.disconnect();
  slotObserver = new MutationObserver(() => {
    syncAddonSlotState();
  });
  const host = agInputRef.value;
  if (!host) return;
  host
    .querySelectorAll('[slot="addon-left"], [slot="addon-right"]')
    .forEach((el) => {
      slotObserver?.observe(el, {
        childList: true,
        subtree: true,
        characterData: true,
      });
    });
};

onMounted(async () => {
  await customElements.whenDefined("ag-input");
  syncAddonSlotState();
  observeAddonChildren();
});

onUpdated(() => {
  syncAddonSlotState();
  observeAddonChildren();
});

onUnmounted(() => {
  slotObserver?.disconnect();
  slotObserver = null;
});

// Event handlers - native events emit full event object
const handleClick = (event: MouseEvent) => {
  emit("click", event);
};

const handleInput = (event: Event) => {
  emit("input", event as InputEvent);
  // Update v-model
  const target = event.target as HTMLInputElement;
  emit("update:value", target.value);
};

const handleChange = (event: Event) => {
  emit("change", event);
};

const handleFocus = (event: FocusEvent) => {
  emit("focus", event);
};

const handleBlur = (event: FocusEvent) => {
  emit("blur", event);
};
</script>
