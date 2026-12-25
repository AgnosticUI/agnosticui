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
      class="ag-vue-card-media-slot"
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

const MEDIA_STYLE_ATTR = "data-ag-vue-card-media";

const ensureMediaDefaultStyles = () => {
  if (typeof document === "undefined") return;
  if (document.head.querySelector(`style[${MEDIA_STYLE_ATTR}]`)) return;
  const style = document.createElement("style");
  style.setAttribute(MEDIA_STYLE_ATTR, "");
  style.textContent = `
    :where(.ag-vue-card-media-slot) > :where(img, video) {
      display: block;
      width: 100%;
      height: auto;
      object-fit: cover;
    }
  `;
  document.head.appendChild(style);
};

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
    const headerSlotRef = ref<HTMLElement | null>(null);
    const footerSlotRef = ref<HTMLElement | null>(null);
    let slotObserver: MutationObserver | null = null;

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
        syncHeaderFooterSlotState();
      });
      [headerSlotRef.value, footerSlotRef.value].forEach((el) => {
        if (el) {
          slotObserver?.observe(el, {
            childList: true,
            subtree: true,
            characterData: true,
          });
        }
      });
    };

    onMounted(async () => {
      ensureMediaDefaultStyles();
      await customElements.whenDefined("ag-card");
      syncHeaderFooterSlotState();
      observeWrapperChildren();
    });

    onUpdated(() => {
      syncHeaderFooterSlotState();
      observeWrapperChildren();
    });

    onUnmounted(() => {
      slotObserver?.disconnect();
      slotObserver = null;
    });

    return {
      agComponent,
      headerSlotRef,
      footerSlotRef,
    };
  },
});
</script>
