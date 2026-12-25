import { describe, it, expect, beforeAll, vi } from "vitest";
import { mount } from "@vue/test-utils";
import { defineComponent, nextTick } from "vue";
import VueTag from "./VueTag.vue";
import "../core/Tag";

describe("VueTag", () => {
  beforeAll(async () => {
    await customElements.whenDefined("ag-tag");
  });

  it("forwards Vue named #close slot to ag-tag", async () => {
    const onClose = vi.fn();
    const Wrapper = defineComponent({
      components: { VueTag },
      setup() {
        return { onClose };
      },
      template: `
        <VueTag variant="success">
          Active Task
          <template #close>
            <button type="button" aria-label="close" @click="onClose">✕</button>
          </template>
        </VueTag>
      `,
    });

    const wrapper = mount(Wrapper);
    await nextTick();

    const agTag = wrapper.element as HTMLElement;
    const closeSlotWrapper = agTag.querySelector('[slot="close"]');
    expect(closeSlotWrapper).not.toBeNull();
    expect(closeSlotWrapper?.classList.contains("ag-vue-tag-close-slot")).toBe(true);

    const btn = closeSlotWrapper?.querySelector("button") as HTMLButtonElement;
    expect(btn).not.toBeNull();
    btn.click();
    expect(onClose).toHaveBeenCalledTimes(1);
  });

  it('supports legacy slot="close" attribute', async () => {
    const Wrapper = defineComponent({
      components: { VueTag },
      template: `
        <VueTag variant="error">
          Deletable
          <button slot="close" type="button" aria-label="close">✕</button>
        </VueTag>
      `,
    });

    const wrapper = mount(Wrapper);
    await nextTick();

    const agTag = wrapper.element as HTMLElement;
    expect(agTag.querySelector('[slot="close"]')?.textContent).toContain("✕");
  });
});
