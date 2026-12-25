import { describe, it, expect, beforeAll } from "vitest";
import { mount } from "@vue/test-utils";
import { defineComponent, nextTick } from "vue";
import VueContentPagination from "./VueContentPagination.vue";
import "../core/ContentPagination";

describe("VueContentPagination", () => {
  beforeAll(async () => {
    await customElements.whenDefined("ag-content-pagination");
  });

  it("forwards Vue named #previous-icon, #next-icon, and #parent-icon slots to shadow outlets", async () => {
    const Wrapper = defineComponent({
      components: { VueContentPagination },
      template: `
        <VueContentPagination
          :previous="{ title: 'Prev', href: '#prev' }"
          :next="{ title: 'Next', href: '#next' }"
          :parent="{ title: 'Up', href: '#up' }"
        >
          <template #previous-icon><span>&lt;</span></template>
          <template #next-icon><span>&gt;</span></template>
          <template #parent-icon><span>^</span></template>
        </VueContentPagination>
      `,
    });

    const wrapper = mount(Wrapper, { attachTo: document.body });
    await nextTick();

    const agPagination = wrapper.element as HTMLElement & {
      updateComplete?: Promise<boolean>;
    };
    await agPagination.updateComplete;

    const prevWrapper = agPagination.querySelector('[slot="previous-icon"]');
    const nextWrapper = agPagination.querySelector('[slot="next-icon"]');
    const parentWrapper = agPagination.querySelector('[slot="parent-icon"]');
    expect(prevWrapper?.textContent).toContain("<");
    expect(nextWrapper?.textContent).toContain(">");
    expect(parentWrapper?.textContent).toContain("^");

    const prevOutlet = agPagination.shadowRoot?.querySelector('slot[name="previous-icon"]');
    const nextOutlet = agPagination.shadowRoot?.querySelector('slot[name="next-icon"]');
    const parentOutlet = agPagination.shadowRoot?.querySelector('slot[name="parent-icon"]');
    expect(prevOutlet).toBeTruthy();
    expect(nextOutlet).toBeTruthy();
    expect(parentOutlet).toBeTruthy();
    expect((prevOutlet as HTMLSlotElement).assignedElements()).toContain(prevWrapper);
    expect((nextOutlet as HTMLSlotElement).assignedElements()).toContain(nextWrapper);
    expect((parentOutlet as HTMLSlotElement).assignedElements()).toContain(parentWrapper);
    wrapper.unmount();
  });

  it("does not render empty [slot='*-icon'] wrappers when icon slots are omitted", async () => {
    const Wrapper = defineComponent({
      components: { VueContentPagination },
      template: `
        <VueContentPagination
          :previous="{ title: 'Prev' }"
          :next="{ title: 'Next' }"
          :parent="{ title: 'Up' }"
        />
      `,
    });

    const wrapper = mount(Wrapper, { attachTo: document.body });
    await nextTick();

    const agPagination = wrapper.element as HTMLElement & {
      updateComplete?: Promise<boolean>;
    };
    await agPagination.updateComplete;

    expect(agPagination.querySelector('[slot="previous-icon"]')).toBeNull();
    expect(agPagination.querySelector('[slot="next-icon"]')).toBeNull();
    expect(agPagination.querySelector('[slot="parent-icon"]')).toBeNull();
    wrapper.unmount();
  });

  it("supports legacy slot='previous-icon', slot='next-icon', and slot='parent-icon' attributes", async () => {
    const Wrapper = defineComponent({
      components: { VueContentPagination },
      template: `
        <VueContentPagination
          :previous="{ title: 'Prev' }"
          :next="{ title: 'Next' }"
          :parent="{ title: 'Up' }"
        >
          <span slot="previous-icon">&lt;</span>
          <span slot="next-icon">&gt;</span>
          <span slot="parent-icon">^</span>
        </VueContentPagination>
      `,
    });

    const wrapper = mount(Wrapper, { attachTo: document.body });
    await nextTick();

    const agPagination = wrapper.element as HTMLElement & {
      updateComplete?: Promise<boolean>;
    };
    await agPagination.updateComplete;

    const legacyPrev = agPagination.querySelector('span[slot="previous-icon"]');
    const legacyNext = agPagination.querySelector('span[slot="next-icon"]');
    const legacyParent = agPagination.querySelector('span[slot="parent-icon"]');
    expect(legacyPrev?.textContent).toContain("<");
    expect(legacyNext?.textContent).toContain(">");
    expect(legacyParent?.textContent).toContain("^");

    expect((agPagination.shadowRoot?.querySelector('slot[name="previous-icon"]') as HTMLSlotElement).assignedElements()).toContain(legacyPrev);
    expect((agPagination.shadowRoot?.querySelector('slot[name="next-icon"]') as HTMLSlotElement).assignedElements()).toContain(legacyNext);
    expect((agPagination.shadowRoot?.querySelector('slot[name="parent-icon"]') as HTMLSlotElement).assignedElements()).toContain(legacyParent);
    wrapper.unmount();
  });
});
