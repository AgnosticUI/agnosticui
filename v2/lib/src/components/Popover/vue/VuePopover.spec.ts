import { describe, it, expect, beforeAll } from "vitest";
import { mount } from "@vue/test-utils";
import { defineComponent, nextTick } from "vue";
import VuePopover from "./VuePopover.vue";
import "../core/Popover";

vi.mock("@floating-ui/dom", async (importOriginal) => {
  const actual = await importOriginal<typeof import("@floating-ui/dom")>();
  return {
    ...actual,
    autoUpdate: vi.fn(() => () => {}),
    computePosition: vi.fn(async () => ({
      x: 0,
      y: 0,
      placement: "bottom",
      strategy: "absolute",
      middlewareData: {},
    })),
  };
});

describe("VuePopover", () => {
  beforeAll(async () => {
    await customElements.whenDefined("ag-popover");
  });
  it("forwards Vue named slots (#trigger, #title, #content) to ag-popover", async () => {
    const Wrapper = defineComponent({
      components: { VuePopover },
      template: `
        <VuePopover>
          <template #trigger>
            <button type="button">Toggle Popover</button>
          </template>
          <template #title>
            <h3>Popover Title</h3>
          </template>
          <template #content>
            <p>Popover body content</p>
          </template>
        </VuePopover>
      `,
    });

    const wrapper = mount(Wrapper);
    await nextTick();

    const agPopover = wrapper.element as HTMLElement;
    expect(agPopover.querySelector('[slot="trigger"]')?.textContent).toContain(
      "Toggle Popover",
    );
    expect(agPopover.querySelector('[slot="title"]')?.textContent).toContain(
      "Popover Title",
    );
    expect(agPopover.querySelector('[slot="content"]')?.textContent).toContain(
      "Popover body content",
    );
  });

  it('supports legacy slot="trigger", slot="title", and slot="content" attributes', async () => {
    const Wrapper = defineComponent({
      components: { VuePopover },
      template: `
        <VuePopover>
          <button slot="trigger" type="button">Legacy Trigger</button>
          <span slot="title">Legacy Title</span>
          <div slot="content"><p>Legacy body content</p></div>
        </VuePopover>
      `,
    });

    const wrapper = mount(Wrapper);
    await nextTick();

    const agPopover = wrapper.element as HTMLElement;
    expect(agPopover.querySelector('[slot="trigger"]')?.textContent).toContain(
      "Legacy Trigger",
    );
    expect(agPopover.querySelector('[slot="title"]')?.textContent).toContain(
      "Legacy Title",
    );
    expect(agPopover.querySelector('[slot="content"]')?.textContent).toContain(
      "Legacy body content",
    );
  });

  it("opens the popover and emits show when clicking a button inside #trigger", async () => {
    const Wrapper = defineComponent({
      components: { VuePopover },
      template: `
        <VuePopover>
          <template #trigger>
            <button type="button">Click Trigger</button>
          </template>
          <template #content>
            <p>Interactive content</p>
          </template>
        </VuePopover>
      `,
    });

    const wrapper = mount(Wrapper, { attachTo: document.body });
    await new Promise((resolve) => setTimeout(resolve, 0));

    const triggerBtn = wrapper.find("button");
    expect(triggerBtn.exists()).toBe(true);

    await triggerBtn.trigger("click");
    await new Promise((resolve) => setTimeout(resolve, 0));

    const popover = wrapper.findComponent(VuePopover);
    expect(popover.emitted("show")).toBeTruthy();
    expect(popover.emitted("show")?.length).toBe(1);
    wrapper.unmount();
  });

  it('opens the popover when focusing a button inside #trigger with triggerType="focus"', async () => {
    const Wrapper = defineComponent({
      components: { VuePopover },
      template: `
        <VuePopover triggerType="focus">
          <template #trigger>
            <button type="button">Focus Trigger</button>
          </template>
          <template #content>
            <p>Focus content</p>
          </template>
        </VuePopover>
      `,
    });

    const wrapper = mount(Wrapper, { attachTo: document.body });
    await new Promise((resolve) => setTimeout(resolve, 0));

    const triggerBtn = wrapper.find("button");
    expect(triggerBtn.exists()).toBe(true);

    (triggerBtn.element as HTMLElement).focus();
    await new Promise((resolve) => setTimeout(resolve, 0));

    const popover = wrapper.findComponent(VuePopover);
    expect(popover.emitted("show")).toBeTruthy();
    expect(popover.emitted("show")?.length).toBe(1);
    wrapper.unmount();
  });
});
