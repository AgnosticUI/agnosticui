import { describe, it, expect, beforeAll, vi } from "vitest";
import { mount } from "@vue/test-utils";
import { defineComponent, nextTick } from "vue";
import VueTagFx from "./VueTagFx.vue";
import "../core/TagFx";

describe("VueTagFx", () => {
  beforeAll(async () => {
    await customElements.whenDefined("ag-tag-fx");
  });

  it("forwards Vue named #close slot to ag-tag-fx", async () => {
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

    const wrapper = mount(Wrapper);
    await nextTick();

    const agTagFx = wrapper.element as HTMLElement;
    const closeSlotWrapper = agTagFx.querySelector('[slot="close"]');
    expect(closeSlotWrapper).not.toBeNull();
    expect(closeSlotWrapper?.classList.contains("ag-vue-tag-close-slot")).toBe(true);

    const btn = closeSlotWrapper?.querySelector("button") as HTMLButtonElement;
    expect(btn).not.toBeNull();
    btn.click();
    expect(onClose).toHaveBeenCalledTimes(1);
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

    const wrapper = mount(Wrapper);
    await nextTick();

    const agTagFx = wrapper.element as HTMLElement;
    expect(agTagFx.querySelector('[slot="close"]')?.textContent).toContain("✕");
  });
});
