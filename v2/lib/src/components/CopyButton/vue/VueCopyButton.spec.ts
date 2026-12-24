import { describe, it, expect, beforeAll, vi } from "vitest";
import { mount } from "@vue/test-utils";
import { defineComponent, nextTick } from "vue";
import VueCopyButton from "./VueCopyButton.vue";
import "../core/CopyButton";

describe("VueCopyButton", () => {
  beforeAll(async () => {
    await customElements.whenDefined("ag-copy-button");
  });

  it('supports legacy slot="icon-copy" and slot="icon-copied" attributes', async () => {
    const Wrapper = defineComponent({
      components: { VueCopyButton },
      template: `
        <VueCopyButton text="Hello world" label="Copy text">
          <svg slot="icon-copy" data-testid="legacy-copy" viewBox="0 0 24 24">
            <rect width="20" height="20" />
          </svg>
          <svg slot="icon-copied" data-testid="legacy-copied" viewBox="0 0 24 24">
            <path d="M5 13l4 4L19 7" />
          </svg>
        </VueCopyButton>
      `,
    });

    const wrapper = mount(Wrapper);
    await nextTick();

    const agCopyButton = wrapper.element as HTMLElement;
    expect(agCopyButton.querySelector('[slot="icon-copy"]')).not.toBeNull();
    expect(agCopyButton.querySelector('[slot="icon-copied"]')).not.toBeNull();
  });
  it("forwards Vue named slots (#icon-copy, #icon-copied, #icon-error) to ag-copy-button", async () => {
    const Wrapper = defineComponent({
      components: { VueCopyButton },
      template: `
        <VueCopyButton text="Hello world" label="Copy text">
          <template #icon-copy>
            <svg data-testid="named-copy" viewBox="0 0 24 24"><rect width="20" height="20" /></svg>
          </template>
          <template #icon-copied>
            <svg data-testid="named-copied" viewBox="0 0 24 24"><path d="M5 13l4 4L19 7" /></svg>
          </template>
          <template #icon-error>
            <svg data-testid="named-error" viewBox="0 0 24 24"><circle cx="12" cy="12" r="10" /></svg>
          </template>
        </VueCopyButton>
      `,
    });

    const wrapper = mount(Wrapper);
    await nextTick();

    const agCopyButton = wrapper.element as HTMLElement;
    expect(agCopyButton.querySelector('[slot="icon-copy"] [data-testid="named-copy"]')).not.toBeNull();
    expect(agCopyButton.querySelector('[slot="icon-copied"] [data-testid="named-copied"]')).not.toBeNull();
    expect(agCopyButton.querySelector('[slot="icon-error"] [data-testid="named-error"]')).not.toBeNull();
  });

  it("copies text and emits copy event when clicked with named template slots", async () => {
    const writeText = vi.fn().mockResolvedValue(undefined);
    Object.defineProperty(navigator, "clipboard", {
      value: { writeText },
      configurable: true,
    });
    Object.defineProperty(window, "isSecureContext", {
      value: true,
      configurable: true,
    });

    const Wrapper = defineComponent({
      components: { VueCopyButton },
      template: `
        <VueCopyButton text="npm install agnosticui-core" label="Copy command">
          <template #icon-copy>
            <svg viewBox="0 0 24 24"><rect width="20" height="20" /></svg>
          </template>
          <template #icon-copied>
            <svg viewBox="0 0 24 24"><path d="M5 13l4 4L19 7" /></svg>
          </template>
        </VueCopyButton>
      `,
    });

    const wrapper = mount(Wrapper, { attachTo: document.body });
    await nextTick();

    const agCopyButton = wrapper.element as HTMLElement;
    const innerIconButton = agCopyButton.shadowRoot?.querySelector("ag-icon-button") as HTMLElement;
    expect(innerIconButton).not.toBeNull();

    innerIconButton.click();
    await new Promise((resolve) => setTimeout(resolve, 0));

    expect(writeText).toHaveBeenCalledWith("npm install agnosticui-core");
    const copyBtn = wrapper.findComponent(VueCopyButton);
    expect(copyBtn.emitted("copy")).toBeTruthy();
    expect(copyBtn.emitted("copy")?.length).toBe(1);
    wrapper.unmount();
  });
  it("styles slotted wrapper spans to scale to 1em alongside direct slotted SVGs", async () => {
    const Wrapper = defineComponent({
      components: { VueCopyButton },
      template: `
        <VueCopyButton text="Size check" size="xs">
          <template #icon-copy>
            <svg width="24" height="24" viewBox="0 0 24 24"><rect width="24" height="24" /></svg>
          </template>
          <template #icon-copied>
            <svg width="24" height="24" viewBox="0 0 24 24"><path d="M5 13l4 4L19 7" /></svg>
          </template>
        </VueCopyButton>
      `,
    });

    const wrapper = mount(Wrapper, { attachTo: document.body });
    await nextTick();

    const agCopyButton = wrapper.element as HTMLElement;
    const styleText =
      agCopyButton.shadowRoot?.adoptedStyleSheets
        ?.map((s) => Array.from(s.cssRules).map((r) => r.cssText).join("\n"))
        .join("\n") ||
      agCopyButton.shadowRoot?.querySelector("style")?.textContent ||
      "";

    expect(styleText).toContain("::slotted(span)");
    wrapper.unmount();
  });
  it("wraps named slot icons in .ag-vue-copy-icon-slot for nested SVG sizing and centering", async () => {
    const Wrapper = defineComponent({
      components: { VueCopyButton },
      template: `
        <VueCopyButton text="Size check" size="xs">
          <template #icon-copy>
            <svg width="24" height="24" viewBox="0 0 24 24"><rect width="24" height="24" /></svg>
          </template>
          <template #icon-copied>
            <svg width="24" height="24" viewBox="0 0 24 24"><path d="M5 13l4 4L19 7" /></svg>
          </template>
        </VueCopyButton>
      `,
    });

    const wrapper = mount(Wrapper, { attachTo: document.body });
    await nextTick();

    const copyWrapper = wrapper.find('[slot="icon-copy"]');
    const copiedWrapper = wrapper.find('[slot="icon-copied"]');
    expect(copyWrapper.classes()).toContain("ag-vue-copy-icon-slot");
    expect(copiedWrapper.classes()).toContain("ag-vue-copy-icon-slot");
    expect(copyWrapper.find("svg").exists()).toBe(true);
    expect(copiedWrapper.find("svg").exists()).toBe(true);
    wrapper.unmount();
  });

});
