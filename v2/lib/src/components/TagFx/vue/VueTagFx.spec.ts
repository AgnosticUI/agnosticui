import { describe, it, expect, beforeAll, vi } from "vitest";
import { mount } from "@vue/test-utils";
import { defineComponent, nextTick } from "vue";
import VueTagFx from "./VueTagFx.vue";
import "../core/TagFx";

describe("VueTagFx", () => {
  beforeAll(async () => {
    await customElements.whenDefined("ag-tag-fx");
  });

  it("forwards Vue named #close slot to ag-tag-fx shadow close outlet", async () => {
    const onClose = vi.fn();
    const Wrapper = defineComponent({
      components: { VueTagFx },
      setup() {
        return { onClose };
      },
      template: `
        <VueTagFx fx="bounce" variant="success">
          Active Task
          <template #close>
            <button type="button" aria-label="close" @click="onClose">✕</button>
          </template>
        </VueTagFx>
      `,
    });

    const wrapper = mount(Wrapper, { attachTo: document.body });
    await nextTick();

    const agTagFx = wrapper.element as HTMLElement & {
      updateComplete?: Promise<boolean>;
    };
    await agTagFx.updateComplete;

    const closeSlotWrapper = agTagFx.querySelector('[slot="close"]') as HTMLElement | null;
    expect(closeSlotWrapper).not.toBeNull();
    expect(closeSlotWrapper?.classList.contains("ag-vue-tag-close-slot")).toBe(true);
    expect(closeSlotWrapper?.style.padding).toBe("0px");
    expect(closeSlotWrapper?.style.cursor).toBe("auto");

    const closeOutlet = agTagFx.shadowRoot?.querySelector('slot[name="close"]');
    expect(closeOutlet).toBeTruthy();
    expect((closeOutlet as HTMLSlotElement).assignedElements()).toContain(closeSlotWrapper);

    const btn = closeSlotWrapper?.querySelector("button") as HTMLButtonElement;
    expect(btn).not.toBeNull();
    expect(btn.style.padding).toBe("2px");
    expect(btn.style.cursor).toBe("pointer");
    btn.click();
    expect(onClose).toHaveBeenCalledTimes(1);
    wrapper.unmount();
  });

  it('supports legacy slot="close" attribute', async () => {
    const Wrapper = defineComponent({
      components: { VueTagFx },
      template: `
        <VueTagFx fx="pulse" variant="info">
          Legacy Close
          <button slot="close" type="button" aria-label="close">✕</button>
        </VueTagFx>
      `,
    });

    const wrapper = mount(Wrapper, { attachTo: document.body });
    await nextTick();

    const agTagFx = wrapper.element as HTMLElement & {
      updateComplete?: Promise<boolean>;
    };
    await agTagFx.updateComplete;

    const legacyButton = agTagFx.querySelector('button[slot="close"]');
    expect(legacyButton?.textContent).toContain("✕");

    const closeOutlet = agTagFx.shadowRoot?.querySelector('slot[name="close"]');
    expect(closeOutlet).toBeTruthy();
    expect((closeOutlet as HTMLSlotElement).assignedElements()).toContain(legacyButton);
    wrapper.unmount();
  });
});
