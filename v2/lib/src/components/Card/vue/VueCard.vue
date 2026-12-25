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
      ref="mediaSlotRef"
      slot="media"
      style="display: contents;"
    ><!-- eslint-disable-line vue/no-deprecated-slot-attribute -->
      <slot name="media" />
    </span>
    <span
      v-if="$slots.header"
      ref="headerSlotRef"
      slot="header"
      style="display: contents;"
    ><!-- eslint-disable-line vue/no-deprecated-slot-attribute -->
      <slot name="header" />
    </span>
    <slot />
    <span
      v-if="$slots.footer"
      ref="footerSlotRef"
      slot="footer"
      style="display: contents;"
    ><!-- eslint-disable-line vue/no-deprecated-slot-attribute -->
      <slot name="footer" />
    </span>
  </ag-card>
</template>

<script lang="ts">
import {
  defineComponent,
  onMounted,
  onUnmounted,
  onUpdated,
  ref,
  type PropType,
} from "vue";
import type {
  CardProps,
  CardVariant,
  CardRounded,
  CardMediaPosition,
} from "../core/Card";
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
    const mediaSlotRef = ref<HTMLElement | null>(null);
    const headerSlotRef = ref<HTMLElement | null>(null);
    const footerSlotRef = ref<HTMLElement | null>(null);
    let slotObserver: MutationObserver | null = null;

    const applyMediaDefaults = () => {
      const wrapper = mediaSlotRef.value;
      if (!wrapper) return;
      wrapper.querySelectorAll("img, video").forEach((el) => {
        const mediaEl = el as HTMLElement;
        if (!mediaEl.style.display) mediaEl.style.display = "block";
        if (!mediaEl.style.width) mediaEl.style.width = "100%";
        if (!mediaEl.style.height) mediaEl.style.height = "auto";
        if (!mediaEl.style.objectFit) mediaEl.style.objectFit = "cover";
      });
    };

    const syncHeaderFooterSlotState = () => {
      const shadowRoot = agComponent.value?.shadowRoot;
      if (!shadowRoot) return;
      (["header", "footer"] as const).forEach((name) => {
        const slotEl = shadowRoot.querySelector(`slot[name="${name}"]`);
        slotEl?.dispatchEvent(new Event("slotchange"));
      });
    };

    const observeWrapperChildren = () => {
      slotObserver?.disconnect();
      slotObserver = new MutationObserver(() => {
        applyMediaDefaults();
        syncHeaderFooterSlotState();
      });
      [mediaSlotRef.value, headerSlotRef.value, footerSlotRef.value].forEach(
        (el) => {
          if (el) {
            slotObserver?.observe(el, {
              childList: true,
              subtree: true,
              characterData: true,
            });
          }
        },
      );
    };

    onMounted(async () => {
      await customElements.whenDefined("ag-card");
      applyMediaDefaults();
      syncHeaderFooterSlotState();
      observeWrapperChildren();
    });

    onUpdated(() => {
      applyMediaDefaults();
      syncHeaderFooterSlotState();
      observeWrapperChildren();
    });

    onUnmounted(() => {
      slotObserver?.disconnect();
      slotObserver = null;
    });

    return {
      agComponent,
      mediaSlotRef,
      headerSlotRef,
      footerSlotRef,
    };
  },
});
</script>
