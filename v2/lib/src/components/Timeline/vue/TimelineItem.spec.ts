import { describe, it, expect, beforeAll } from "vitest";
import { mount } from "@vue/test-utils";
import { defineComponent, nextTick } from "vue";
import VueTimelineItem from "./TimelineItem.vue";
import "../core/Timeline";

describe("VueTimelineItem", () => {
  beforeAll(async () => {
    await customElements.whenDefined("ag-timeline-item");
  });

  it("forwards Vue named #ag-start, #ag-marker, and #ag-end slots to ag-timeline-item shadow outlets", async () => {
    const Wrapper = defineComponent({
      components: { VueTimelineItem },
      template: `
        <VueTimelineItem marker-aria-label="Step 1">
          <template #ag-start>2026-01-01</template>
          <template #ag-marker><span>1</span></template>
          <template #ag-end>Milestone reached</template>
        </VueTimelineItem>
      `,
    });

    const wrapper = mount(Wrapper, { attachTo: document.body });
    await nextTick();

    const agItem = wrapper.element as HTMLElement & {
      updateComplete?: Promise<boolean>;
    };
    await agItem.updateComplete;

    const startWrapper = agItem.querySelector('[slot="ag-start"]') as HTMLElement;
    const markerWrapper = agItem.querySelector('[slot="ag-marker"]') as HTMLElement;
    const endWrapper = agItem.querySelector('[slot="ag-end"]') as HTMLElement;
    expect(startWrapper?.textContent).toContain("2026-01-01");
    expect(markerWrapper?.textContent).toContain("1");
    expect(markerWrapper?.style.display).not.toBe("contents");
    expect(endWrapper?.textContent).toContain("Milestone reached");

    const startOutlet = agItem.shadowRoot?.querySelector('slot[name="ag-start"]');
    const markerOutlet = agItem.shadowRoot?.querySelector('slot[name="ag-marker"]');
    const endOutlet = agItem.shadowRoot?.querySelector('slot[name="ag-end"]');
    expect(startOutlet).toBeTruthy();
    expect(markerOutlet).toBeTruthy();
    expect(endOutlet).toBeTruthy();
    expect((startOutlet as HTMLSlotElement).assignedElements()).toContain(startWrapper);
    expect((markerOutlet as HTMLSlotElement).assignedElements()).toContain(markerWrapper);
    expect((endOutlet as HTMLSlotElement).assignedElements()).toContain(endWrapper);
    wrapper.unmount();
  });

  it("does not render empty [slot='ag-*'] wrappers when slots are omitted", async () => {
    const Wrapper = defineComponent({
      components: { VueTimelineItem },
      template: `<VueTimelineItem />`,
    });

    const wrapper = mount(Wrapper, { attachTo: document.body });
    await nextTick();

    const agItem = wrapper.element as HTMLElement & {
      updateComplete?: Promise<boolean>;
    };
    await agItem.updateComplete;

    expect(agItem.querySelector('[slot="ag-start"]')).toBeNull();
    expect(agItem.querySelector('[slot="ag-marker"]')).toBeNull();
    expect(agItem.querySelector('[slot="ag-end"]')).toBeNull();
    wrapper.unmount();
  });

  it("supports legacy slot='ag-start', slot='ag-marker', and slot='ag-end' attributes", async () => {
    const Wrapper = defineComponent({
      components: { VueTimelineItem },
      template: `
        <VueTimelineItem>
          <div slot="ag-start">Legacy Start</div>
          <div slot="ag-marker">Legacy Marker</div>
          <div slot="ag-end">Legacy End</div>
        </VueTimelineItem>
      `,
    });

    const wrapper = mount(Wrapper, { attachTo: document.body });
    await nextTick();

    const agItem = wrapper.element as HTMLElement & {
      updateComplete?: Promise<boolean>;
    };
    await agItem.updateComplete;

    const legacyStart = agItem.querySelector('div[slot="ag-start"]');
    const legacyMarker = agItem.querySelector('div[slot="ag-marker"]');
    const legacyEnd = agItem.querySelector('div[slot="ag-end"]');
    expect(legacyStart?.textContent).toContain("Legacy Start");
    expect(legacyMarker?.textContent).toContain("Legacy Marker");
    expect(legacyEnd?.textContent).toContain("Legacy End");

    expect((agItem.shadowRoot?.querySelector('slot[name="ag-start"]') as HTMLSlotElement).assignedElements()).toContain(legacyStart);
    expect((agItem.shadowRoot?.querySelector('slot[name="ag-marker"]') as HTMLSlotElement).assignedElements()).toContain(legacyMarker);
    expect((agItem.shadowRoot?.querySelector('slot[name="ag-end"]') as HTMLSlotElement).assignedElements()).toContain(legacyEnd);
    wrapper.unmount();
  });
});
