import { describe, it, expect, beforeAll } from "vitest";
import { mount } from "@vue/test-utils";
import { defineComponent, nextTick } from "vue";
import VueHeader from "./VueHeader.vue";
import "../core/Header";

describe("VueHeader", () => {
  beforeAll(async () => {
    await customElements.whenDefined("ag-header");
  });

  it("forwards Vue named #logo slot to ag-header shadow logo outlet", async () => {
    const Wrapper = defineComponent({
      components: { VueHeader },
      template: `
        <VueHeader>
          <template #logo>
            <a href="/">MyBrand</a>
          </template>
          <nav><a href="#home">Home</a></nav>
        </VueHeader>
      `,
    });

    const wrapper = mount(Wrapper, { attachTo: document.body });
    await nextTick();

    const agHeader = wrapper.element as HTMLElement & {
      updateComplete?: Promise<boolean>;
    };
    await agHeader.updateComplete;

    const logoWrapper = agHeader.querySelector('[slot="logo"]');
    expect(logoWrapper).not.toBeNull();
    expect(logoWrapper?.textContent).toContain("MyBrand");

    const logoOutlet = agHeader.shadowRoot?.querySelector('slot[name="logo"]');
    expect(logoOutlet).toBeTruthy();
    expect((logoOutlet as HTMLSlotElement).assignedElements()).toContain(
      logoWrapper,
    );
    wrapper.unmount();
  });

  it("does not render an empty [slot='logo'] wrapper when #logo is omitted", async () => {
    const Wrapper = defineComponent({
      components: { VueHeader },
      template: `
        <VueHeader>
          <nav><a href="#home">Home</a></nav>
        </VueHeader>
      `,
    });

    const wrapper = mount(Wrapper, { attachTo: document.body });
    await nextTick();

    const agHeader = wrapper.element as HTMLElement & {
      updateComplete?: Promise<boolean>;
    };
    await agHeader.updateComplete;

    expect(agHeader.querySelector('[slot="logo"]')).toBeNull();

    const logoOutlet = agHeader.shadowRoot?.querySelector('slot[name="logo"]');
    expect(logoOutlet).toBeTruthy();
    expect((logoOutlet as HTMLSlotElement).assignedElements()).toHaveLength(0);
    wrapper.unmount();
  });

  it('supports legacy slot="logo" attribute', async () => {
    const Wrapper = defineComponent({
      components: { VueHeader },
      template: `
        <VueHeader>
          <a href="/" slot="logo">LegacyBrand</a>
          <nav><a href="#home">Home</a></nav>
        </VueHeader>
      `,
    });

    const wrapper = mount(Wrapper, { attachTo: document.body });
    await nextTick();

    const agHeader = wrapper.element as HTMLElement & {
      updateComplete?: Promise<boolean>;
    };
    await agHeader.updateComplete;

    const legacyLogo = agHeader.querySelector('a[slot="logo"]');
    expect(legacyLogo?.textContent).toContain("LegacyBrand");

    const logoOutlet = agHeader.shadowRoot?.querySelector('slot[name="logo"]');
    expect(logoOutlet).toBeTruthy();
    expect((logoOutlet as HTMLSlotElement).assignedElements()).toContain(
      legacyLogo,
    );
    wrapper.unmount();
  });
});
