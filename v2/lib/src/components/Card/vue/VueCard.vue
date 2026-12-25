<template>
  <ag-card
    ref="agComponent"
    .stacked="stacked"
    .shadow="shadow"
    .animated="animated"
    :rounded="rounded"
    :variant="variant"
    .hasMedia="hasMedia"
    .mediaPosition="mediaPosition"
    v-bind="$attrs"
  >
    <span
      v-if="$slots.media"
      slot="media"
      style="display: contents;"
    ><!-- eslint-disable-line vue/no-deprecated-slot-attribute -->
      <slot name="media" />
    </span>
    <span
      v-if="$slots.header"
      slot="header"
      style="display: contents;"
    ><!-- eslint-disable-line vue/no-deprecated-slot-attribute -->
      <slot name="header" />
    </span>
    <slot />
    <span
      v-if="$slots.footer"
      slot="footer"
      style="display: contents;"
    ><!-- eslint-disable-line vue/no-deprecated-slot-attribute -->
      <slot name="footer" />
    </span>
  </ag-card>
</template>

<script lang="ts">
import { defineComponent, onMounted, ref, type PropType } from "vue";
import type { CardProps, CardVariant, CardRounded, CardMediaPosition } from "../core/Card";
import "../core/Card"; // Registers the ag-card web component

export default defineComponent({
  name: "VueCard",
  props: {
    stacked: {
      type: Boolean,
      default: false,
    },
    shadow: {
      type: Boolean,
      default: false,
    },
    animated: {
      type: Boolean,
      default: false,
    },
    rounded: {
      type: [String, Boolean] as PropType<CardRounded | boolean>,
      default: "" as CardRounded,
    },
    variant: {
      type: String as PropType<CardVariant>,
      default: "" as CardVariant,
    },
    hasMedia: {
      type: Boolean,
      default: false,
    },
    mediaPosition: {
      type: String as PropType<CardMediaPosition>,
      default: "top" as CardMediaPosition,
    },
  },
  setup() {
    const agComponent = ref<(HTMLElement & CardProps) | null>(null);

    onMounted(async () => {
      // Ensure the web component is defined
      await customElements.whenDefined("ag-card");
    });

    return {
      agComponent,
    };
  },
});
</script>
