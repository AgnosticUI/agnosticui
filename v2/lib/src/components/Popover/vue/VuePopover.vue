<template>
  <ag-popover
    ref="agComponent"
    .arrow="arrow"
    .disabled="disabled"
    .matchTriggerWidth="matchTriggerWidth"
    .showCloseButton="showCloseButton"
    .showHeader="showHeader"
    .trapFocus="trapFocus"
    :placement="placement"
    :distance="distance"
    :skidding="skidding"
    :triggerType="triggerType"
    :closeLabel="closeLabel"
    v-bind="$attrs"
  >
    <span v-if="$slots.trigger" slot="trigger"><!-- eslint-disable-line vue/no-deprecated-slot-attribute -->
      <slot name="trigger" />
    </span>
    <span v-if="$slots.title" slot="title"><!-- eslint-disable-line vue/no-deprecated-slot-attribute -->
      <slot name="title" />
    </span>
    <div v-if="$slots.content" slot="content"><!-- eslint-disable-line vue/no-deprecated-slot-attribute -->
      <slot name="content" />
    </div>
    <slot />
  </ag-popover>
</template>
<script lang="ts">
import {
  defineComponent,
  onMounted,
  onUnmounted,
  ref,
  watchEffect,
  nextTick,
  type PropType,
} from "vue";
import type {
  PopoverProps,
  PopoverShowEvent,
  PopoverHideEvent,
} from "../core/Popover";
import "../core/Popover"; // Registers the ag-popover web component

export interface VuePopoverProps extends PopoverProps {}

export default defineComponent({
  name: "VuePopover",
  props: {
    placement: {
      type: String as PropType<PopoverProps["placement"]>,
      default: "bottom" as PopoverProps["placement"],
    },
    distance: {
      type: Number,
      default: 8,
    },
    skidding: {
      type: Number,
      default: 0,
    },
    arrow: {
      type: Boolean,
      default: true,
    },
    disabled: {
      type: Boolean,
      default: false,
    },
    triggerType: {
      type: String as PropType<PopoverProps["triggerType"]>,
      default: "click" as PopoverProps["triggerType"],
    },
    matchTriggerWidth: {
      type: Boolean,
      default: false,
    },
    showCloseButton: {
      type: Boolean,
      default: true,
    },
    showHeader: {
      type: Boolean,
      default: true,
    },
    closeLabel: {
      type: String,
      default: "Close popover",
    },
    trapFocus: {
      type: Boolean,
      default: false,
    },
  },
  emits: ["show", "hide"],
  setup(props, { emit }) {
    const agComponent = ref<(HTMLElement & PopoverProps) | null>(null);

    const handleShow = (event: Event) => {
      emit("show", event as PopoverShowEvent);
    };

    const handleHide = (event: Event) => {
      emit("hide", event as PopoverHideEvent);
    };

    const syncProps = () => {
      const webComponent = agComponent.value;
      if (!webComponent) return;

      webComponent.placement = props.placement;
      webComponent.distance = props.distance;
      webComponent.skidding = props.skidding;
      webComponent.arrow = props.arrow;
      webComponent.disabled = props.disabled;
      webComponent.triggerType = props.triggerType;
      webComponent.matchTriggerWidth = props.matchTriggerWidth;
      webComponent.showCloseButton = props.showCloseButton;
      webComponent.showHeader = props.showHeader;
      webComponent.closeLabel = props.closeLabel;
      webComponent.trapFocus = props.trapFocus;
    };

    onMounted(async () => {
      await customElements.whenDefined("ag-popover");
      await nextTick();
      syncProps();

      const webComponent = agComponent.value;
      if (webComponent) {
        webComponent.addEventListener("show", handleShow);
        webComponent.addEventListener("hide", handleHide);
      }
    });

    onUnmounted(() => {
      const webComponent = agComponent.value;
      if (webComponent) {
        webComponent.removeEventListener("show", handleShow);
        webComponent.removeEventListener("hide", handleHide);
      }
    });

    watchEffect(() => {
      if (agComponent.value) {
        syncProps();
      }
    });

    return {
      agComponent,
    };
  },
});
</script>
