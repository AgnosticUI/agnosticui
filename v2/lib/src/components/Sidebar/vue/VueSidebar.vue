<template>
  <ag-sidebar
    .open="open"
    .collapsed="collapsed"
    :position="position"
    :aria-label="ariaLabel"
    :variant="variant"
    .noTransition="noTransition"
    :width="width"
    .disableCompactMode="disableCompactMode"
    .showMobileToggle="showMobileToggle"
    :mobile-toggle-position="mobileTogglePosition"
    .showHeaderToggle="showHeaderToggle"
    @ag-sidebar-toggle="onToggle"
    @ag-sidebar-collapse="onCollapse"
    v-bind="$attrs"
  >
    <slot />
    <span
      v-if="$slots['ag-header']"
      slot="ag-header"
      style="display: contents;"
    ><!-- eslint-disable-line vue/no-deprecated-slot-attribute -->
      <slot name="ag-header" />
    </span>
    <span
      v-if="$slots['ag-header-start']"
      slot="ag-header-start"
      style="display: contents;"
    ><!-- eslint-disable-line vue/no-deprecated-slot-attribute -->
      <slot name="ag-header-start" />
    </span>
    <span
      v-if="$slots['ag-header-end']"
      slot="ag-header-end"
      style="display: contents;"
    ><!-- eslint-disable-line vue/no-deprecated-slot-attribute -->
      <slot name="ag-header-end" />
    </span>
    <span
      v-if="$slots['ag-header-toggle']"
      slot="ag-header-toggle"
      style="display: contents;"
    ><!-- eslint-disable-line vue/no-deprecated-slot-attribute -->
      <slot name="ag-header-toggle" />
    </span>
    <span
      v-if="$slots['ag-toggle-icon']"
      slot="ag-toggle-icon"
      class="ag-vue-sidebar-toggle-icon-slot"
      style="display: contents;"
    ><!-- eslint-disable-line vue/no-deprecated-slot-attribute -->
      <slot name="ag-toggle-icon" />
    </span>
    <span
      v-if="$slots['ag-footer']"
      slot="ag-footer"
      style="display: contents;"
    ><!-- eslint-disable-line vue/no-deprecated-slot-attribute -->
      <slot name="ag-footer" />
    </span>
  </ag-sidebar>
</template>

<script lang="ts">
import { defineComponent, onMounted } from "vue";
import type { PropType } from "vue";
// Import for side-effects to register the custom element
import "../core/Sidebar.js";
import type {
  AgSidebarToggleEvent,
  AgSidebarCollapseEvent,
} from "../core/_Sidebar.js";

const TOGGLE_ICON_STYLE_ATTR = "data-ag-vue-sidebar-toggle-icon";

const ensureToggleIconDefaultStyles = () => {
  if (typeof document === "undefined") return;
  if (document.head.querySelector(`style[${TOGGLE_ICON_STYLE_ATTR}]`)) return;
  const style = document.createElement("style");
  style.setAttribute(TOGGLE_ICON_STYLE_ATTR, "");
  style.textContent = `
    :where(.ag-vue-sidebar-toggle-icon-slot) :where(svg) {
      width: 18px;
      height: 18px;
      fill: currentColor;
      display: block;
    }
  `;
  document.head.appendChild(style);
};

export default defineComponent({
  name: "VueSidebar",
  props: {
    open: { type: Boolean, default: false },
    collapsed: { type: Boolean, default: false },
    position: { type: String as PropType<"left" | "right">, default: "left" },
    ariaLabel: { type: String, default: "Navigation" },
    variant: {
      type: String as PropType<"default" | "bordered" | "elevated">,
      default: "default",
    },
    noTransition: { type: Boolean, default: false },
    width: { type: String, default: undefined },
    disableCompactMode: { type: Boolean, default: false },
    showMobileToggle: { type: Boolean, default: true },
    mobileTogglePosition: {
      type: String as PropType<
        "top-left" | "top-right" | "bottom-left" | "bottom-right"
      >,
      default: "top-left",
    },
    showHeaderToggle: { type: Boolean, default: false },
  },
  emits: ["update:open", "update:collapsed"],
  setup(_, { emit }) {
    onMounted(() => {
      ensureToggleIconDefaultStyles();
    });

    const onToggle = (event: AgSidebarToggleEvent) => {
      emit("update:open", event.detail.open);
    };

    const onCollapse = (event: AgSidebarCollapseEvent) => {
      emit("update:collapsed", event.detail.collapsed);
    };

    return {
      onToggle,
      onCollapse,
    };
  },
});
</script>
