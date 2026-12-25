import { describe, it, expect, beforeAll } from "vitest";
import { mount } from "@vue/test-utils";
import { defineComponent, nextTick } from "vue";
import VueCollapsible from "./VueCollapsible.vue";
import "../core/Collapsible";

describe("VueCollapsible", () => {
  beforeAll(async () => {
    await customElements.whenDefined("ag-collapsible");
  });

  it("forwards Vue named #summary slot to ag-collapsible shadow summary outlet", async () => {
    const Wrapper = defineComponent({
      components: { VueCollapsible },
      template: `
        <VueCollapsible>
          <template #summary>
            <span>Click to expand</span>
          </template>
          <p>Hidden details</p>
        </VueCollapsible>
      `,
    });

    const wrapper = mount(Wrapper, { attachTo: document.body });
    await nextTick();

    const agCollapsible = wrapper.element as HTMLElement & {
      updateComplete?: Promise<boolean>;
    };
    await agCollapsible.updateComplete;

    const summaryWrapper = agCollapsible.querySelector('[slot="summary"]');
    expect(summaryWrapper).not.toBeNull();
    expect(summaryWrapper?.textContent).toContain("Click to expand");

    const summaryOutlet = agCollapsible.shadowRoot?.querySelector(
      'slot[name="summary"]',
    );
    expect(summaryOutlet).toBeTruthy();
    expect((summaryOutlet as HTMLSlotElement).assignedElements()).toContain(
      summaryWrapper,
    );
    wrapper.unmount();
  });

  it("does not render an empty [slot='summary'] wrapper when #summary is omitted", async () => {
    const Wrapper = defineComponent({
      components: { VueCollapsible },
      template: `
        <VueCollapsible>
          <p>Body without summary slot</p>
        </VueCollapsible>
      `,
    });

    const wrapper = mount(Wrapper, { attachTo: document.body });
    await nextTick();

    const agCollapsible = wrapper.element as HTMLElement & {
      updateComplete?: Promise<boolean>;
    };
    await agCollapsible.updateComplete;

    expect(agCollapsible.querySelector('[slot="summary"]')).toBeNull();

    const summaryOutlet = agCollapsible.shadowRoot?.querySelector(
      'slot[name="summary"]',
    );
    expect(summaryOutlet).toBeTruthy();
    expect((summaryOutlet as HTMLSlotElement).assignedElements()).toHaveLength(
      0,
    );
    wrapper.unmount();
  });

  it('supports legacy slot="summary" attribute', async () => {
    const Wrapper = defineComponent({
      components: { VueCollapsible },
      template: `
        <VueCollapsible>
          <span slot="summary">Legacy summary</span>
          <p>Legacy body</p>
        </VueCollapsible>
      `,
    });

    const wrapper = mount(Wrapper, { attachTo: document.body });
    await nextTick();

    const agCollapsible = wrapper.element as HTMLElement & {
      updateComplete?: Promise<boolean>;
    };
    await agCollapsible.updateComplete;

    const legacySummary = agCollapsible.querySelector('span[slot="summary"]');
    expect(legacySummary?.textContent).toContain("Legacy summary");

    const summaryOutlet = agCollapsible.shadowRoot?.querySelector(
      'slot[name="summary"]',
    );
    expect(summaryOutlet).toBeTruthy();
    expect((summaryOutlet as HTMLSlotElement).assignedElements()).toContain(
      legacySummary,
    );
    wrapper.unmount();
  });

  it("forwards Vue named #indicator slot to ag-collapsible shadow indicator outlet", async () => {
    const Wrapper = defineComponent({
      components: { VueCollapsible },
      template: `
        <VueCollapsible>
          <template #summary>
            <span>Summary</span>
          </template>
          <template #indicator>
            <span data-testid="custom-indicator">+</span>
          </template>
          <p>Body</p>
        </VueCollapsible>
      `,
    });

    const wrapper = mount(Wrapper, { attachTo: document.body });
    await nextTick();

    const agCollapsible = wrapper.element as HTMLElement & {
      updateComplete?: Promise<boolean>;
    };
    await agCollapsible.updateComplete;

    const indicatorWrapper = agCollapsible.querySelector('[slot="indicator"]');
    expect(indicatorWrapper).not.toBeNull();
    expect(indicatorWrapper?.textContent).toContain("+");

    const indicatorOutlet = agCollapsible.shadowRoot?.querySelector(
      'slot[name="indicator"]',
    );
    expect(indicatorOutlet).toBeTruthy();
    expect((indicatorOutlet as HTMLSlotElement).assignedElements()).toContain(
      indicatorWrapper,
    );
    wrapper.unmount();
  });

});
