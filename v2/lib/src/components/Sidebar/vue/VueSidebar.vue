<template>
  <ag-sidebar
    ref="agSidebarRef"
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
      v-if="hasNamedSlot('ag-header')"
      slot="ag-header"
      style="display: contents;"
    ><!-- eslint-disable-line vue/no-deprecated-slot-attribute -->
      <slot name="ag-header" />
    </span>
    <span
      v-if="hasNamedSlot('ag-header-start')"
      slot="ag-header-start"
      style="display: contents;"
    ><!-- eslint-disable-line vue/no-deprecated-slot-attribute -->
      <slot name="ag-header-start" />
    </span>
    <span
      v-if="hasNamedSlot('ag-header-end')"
      slot="ag-header-end"
      style="display: contents;"
    ><!-- eslint-disable-line vue/no-deprecated-slot-attribute -->
      <slot name="ag-header-end" />
    </span>
    <span
      v-if="hasNamedSlot('ag-header-toggle') && !showHeaderToggle"
      slot="ag-header-toggle"
      style="display: contents;"
    ><!-- eslint-disable-line vue/no-deprecated-slot-attribute -->
      <slot name="ag-header-toggle" />
    </span>
    <span
      v-if="hasNamedSlot('ag-toggle-icon')"
      ref="toggleIconSlotRef"
      slot="ag-toggle-icon"
      class="ag-vue-sidebar-toggle-icon-slot"
      style="display: contents;"
    ><!-- eslint-disable-line vue/no-deprecated-slot-attribute -->
      <slot name="ag-toggle-icon" />
    </span>
    <span
      v-if="hasNamedSlot('ag-footer')"
      slot="ag-footer"
      style="display: contents;"
    ><!-- eslint-disable-line vue/no-deprecated-slot-attribute -->
      <slot name="ag-footer" />
    </span>
  </ag-sidebar>
</template>

<script lang="ts">
import {
  Comment,
  Fragment,
  Text,
  defineComponent,
  onMounted,
  onUnmounted,
  onUpdated,
  ref,
  useSlots,
  type PropType,
  type VNodeArrayChildren,
} from "vue";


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

const hasRenderableVNodes = (nodes: VNodeArrayChildren): boolean =>
  nodes.some((node) => {
    if (node == null || typeof node === "boolean") return false;
    if (typeof node === "string") return node.trim().length > 0;
    if (typeof node === "number") return true;
    if (Array.isArray(node)) return hasRenderableVNodes(node);
    if (node.type === Comment) return false;
    if (node.type === Text) {
      return typeof node.children === "string" && node.children.trim().length > 0;
    }
    if (node.type === Fragment && Array.isArray(node.children)) {
      return hasRenderableVNodes(node.children);
    }
    return true;
  });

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
    const slots = useSlots();
    const agSidebarRef = ref<HTMLElement | null>(null);
    const toggleIconSlotRef = ref<HTMLElement | null>(null);
    let toggleIconObserver: MutationObserver | null = null;

    const hasNamedSlot = (name: string): boolean => {
      const slotFn = slots[name];
      if (!slotFn) return false;
      return hasRenderableVNodes(slotFn());
    };

    const syncToggleIconSlot = () => {
      const slotEl = agSidebarRef.value?.shadowRoot?.querySelector(
        'slot[name="ag-toggle-icon"]',
      );
      slotEl?.dispatchEvent(new Event("slotchange"));
    };

    const observeToggleIconChildren = () => {
      toggleIconObserver?.disconnect();
      if (!toggleIconSlotRef.value) return;
      toggleIconObserver = new MutationObserver(() => {
        syncToggleIconSlot();
      });
      toggleIconObserver.observe(toggleIconSlotRef.value, {
        childList: true,
        subtree: true,
        attributes: true,
      });
    };

    onMounted(() => {
      ensureToggleIconDefaultStyles();
      syncToggleIconSlot();
      observeToggleIconChildren();
    });

    onUpdated(() => {
      syncToggleIconSlot();
      observeToggleIconChildren();
    });

    onUnmounted(() => {
      toggleIconObserver?.disconnect();
      toggleIconObserver = null;
    });

    const onToggle = (event: AgSidebarToggleEvent) => {
      emit("update:open", event.detail.open);
    };

    const onCollapse = (event: AgSidebarCollapseEvent) => {
      emit("update:collapsed", event.detail.collapsed);
    };

    return {
      agSidebarRef,
      toggleIconSlotRef,
      hasNamedSlot,
      onToggle,
      onCollapse,
    };
  },
});
</script>
