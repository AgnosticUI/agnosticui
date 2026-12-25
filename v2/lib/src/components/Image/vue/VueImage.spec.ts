import { describe, it, expect, beforeAll } from "vitest";
import { mount } from "@vue/test-utils";
import { defineComponent, nextTick } from "vue";
import VueImage from "./VueImage.vue";
import "../core/Image";

describe("VueImage", () => {
  beforeAll(async () => {
    await customElements.whenDefined("ag-image");
  });

  it("forwards Vue named #placeholder slot to ag-image shadow placeholder outlet", async () => {
    const Wrapper = defineComponent({
      components: { VueImage },
      template: `
        <VueImage src="https://example.com" alt="Photo">
          <template #placeholder>
            <div data-testid="custom-placeholder">Loading photo...</div>
          </template>
        </VueImage>
      `,
    });

    const wrapper = mount(Wrapper, { attachTo: document.body });
    await nextTick();

    const agImage = wrapper.element as HTMLElement & {
      updateComplete?: Promise<boolean>;
    };
    await agImage.updateComplete;

    const placeholderWrapper = agImage.querySelector('[slot="placeholder"]');
    expect(placeholderWrapper).not.toBeNull();
    expect(placeholderWrapper?.textContent).toContain("Loading photo...");

    const placeholderOutlet = agImage.shadowRoot?.querySelector(
      'slot[name="placeholder"]',
    );
    expect(placeholderOutlet).toBeTruthy();
    expect((placeholderOutlet as HTMLSlotElement).assignedElements()).toContain(
      placeholderWrapper,
    );
    wrapper.unmount();
  });

  it("forwards Vue named #error slot to ag-image shadow error outlet on image error", async () => {
    const Wrapper = defineComponent({
      components: { VueImage },
      template: `
        <VueImage src="https://example.com" alt="Broken">
          <template #error>
            <div data-testid="custom-error">Failed to load</div>
          </template>
        </VueImage>
      `,
    });

    const wrapper = mount(Wrapper, { attachTo: document.body });
    await nextTick();

    const agImage = wrapper.element as HTMLElement & {
      updateComplete?: Promise<boolean>;
    };
    await agImage.updateComplete;

    const img = agImage.shadowRoot?.querySelector("img");
    expect(img).toBeTruthy();
    img?.dispatchEvent(new Event("error"));
    await agImage.updateComplete;

    const errorWrapper = agImage.querySelector('[slot="error"]');
    expect(errorWrapper).not.toBeNull();
    expect(errorWrapper?.textContent).toContain("Failed to load");

    const errorOutlet = agImage.shadowRoot?.querySelector('slot[name="error"]');
    expect(errorOutlet).toBeTruthy();
    expect((errorOutlet as HTMLSlotElement).assignedElements()).toContain(
      errorWrapper,
    );
    wrapper.unmount();
  });

  it("does not render empty [slot='placeholder'] or [slot='error'] wrappers when omitted", async () => {
    const Wrapper = defineComponent({
      components: { VueImage },
      template: `
        <VueImage src="https://example.com" alt="Photo" />
      `,
    });

    const wrapper = mount(Wrapper, { attachTo: document.body });
    await nextTick();

    const agImage = wrapper.element as HTMLElement & {
      updateComplete?: Promise<boolean>;
    };
    await agImage.updateComplete;

    expect(agImage.querySelector('[slot="placeholder"]')).toBeNull();
    expect(agImage.querySelector('[slot="error"]')).toBeNull();
    wrapper.unmount();
  });

  it('supports legacy slot="placeholder" and slot="error" attributes', async () => {
    const Wrapper = defineComponent({
      components: { VueImage },
      template: `
        <VueImage src="https://example.com" alt="Photo">
          <div slot="placeholder">Legacy placeholder</div>
          <div slot="error">Legacy error</div>
        </VueImage>
      `,
    });

    const wrapper = mount(Wrapper, { attachTo: document.body });
    await nextTick();

    const agImage = wrapper.element as HTMLElement & {
      updateComplete?: Promise<boolean>;
    };
    await agImage.updateComplete;

    const legacyPlaceholder = agImage.querySelector('div[slot="placeholder"]');
    expect(legacyPlaceholder?.textContent).toContain("Legacy placeholder");

    const placeholderOutlet = agImage.shadowRoot?.querySelector(
      'slot[name="placeholder"]',
    );
    expect(placeholderOutlet).toBeTruthy();
    expect((placeholderOutlet as HTMLSlotElement).assignedElements()).toContain(
      legacyPlaceholder,
    );

    const img = agImage.shadowRoot?.querySelector("img");
    expect(img).toBeTruthy();
    img?.dispatchEvent(new Event("error"));
    await agImage.updateComplete;

    const legacyError = agImage.querySelector('div[slot="error"]');
    expect(legacyError?.textContent).toContain("Legacy error");

    const errorOutlet = agImage.shadowRoot?.querySelector('slot[name="error"]');
    expect(errorOutlet).toBeTruthy();
    expect((errorOutlet as HTMLSlotElement).assignedElements()).toContain(
      legacyError,
    );
    wrapper.unmount();
  });

});
