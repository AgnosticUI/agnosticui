import { describe, it, expect, beforeAll } from "vitest";
import { mount } from "@vue/test-utils";
import { defineComponent, nextTick } from "vue";
import VueInput from "./VueInput.vue";
import "../core/Input";

describe("VueInput named and legacy addon slots", () => {
  beforeAll(async () => {
    await customElements.whenDefined("ag-input");
  });

  it("forwards Vue named #addon-left and #addon-right slots to ag-input shadow outlets", async () => {
    const Wrapper = defineComponent({
      components: { VueInput },
      template: `
        <VueInput label="Amount">
          <template #addon-left>
            <span data-testid="left-addon">$</span>
          </template>
          <template #addon-right>
            <span data-testid="right-addon">.00</span>
          </template>
        </VueInput>
      `,
    });

    const wrapper = mount(Wrapper, { attachTo: document.body });
    await nextTick();

    const agInput = wrapper.element as HTMLElement & {
      updateComplete?: Promise<boolean>;
    };
    await agInput.updateComplete;
    await new Promise((r) => setTimeout(r, 0));
    await agInput.updateComplete;

    const leftWrapper = agInput.querySelector('[slot="addon-left"]');
    const rightWrapper = agInput.querySelector('[slot="addon-right"]');
    expect(leftWrapper?.textContent).toContain("$");
    expect(rightWrapper?.textContent).toContain(".00");

    const leftOutlet = agInput.shadowRoot?.querySelector('slot[name="addon-left"]');
    const rightOutlet = agInput.shadowRoot?.querySelector('slot[name="addon-right"]');
    expect(leftOutlet).toBeTruthy();
    expect(rightOutlet).toBeTruthy();
    expect((leftOutlet as HTMLSlotElement).assignedElements()).toContain(leftWrapper);
    expect((rightOutlet as HTMLSlotElement).assignedElements()).toContain(rightWrapper);

    expect(agInput.shadowRoot?.querySelector(".ag-input__addon--left")).not.toBeNull();
    expect(agInput.shadowRoot?.querySelector(".ag-input__addon--right")).not.toBeNull();
    wrapper.unmount();
  });

  it("supports legacy slot='addon-left' and slot='addon-right' attributes", async () => {
    const Wrapper = defineComponent({
      components: { VueInput },
      template: `
        <VueInput label="Price">
          <span slot="addon-left">$</span>
          <span slot="addon-right">USD</span>
        </VueInput>
      `,
    });

    const wrapper = mount(Wrapper, { attachTo: document.body });
    await nextTick();

    const agInput = wrapper.element as HTMLElement & {
      updateComplete?: Promise<boolean>;
    };
    await agInput.updateComplete;
    await new Promise((r) => setTimeout(r, 0));
    await agInput.updateComplete;

    const legacyLeft = agInput.querySelector('span[slot="addon-left"]');
    const legacyRight = agInput.querySelector('span[slot="addon-right"]');
    expect(legacyLeft?.textContent).toContain("$");
    expect(legacyRight?.textContent).toContain("USD");

    const leftOutlet = agInput.shadowRoot?.querySelector('slot[name="addon-left"]');
    const rightOutlet = agInput.shadowRoot?.querySelector('slot[name="addon-right"]');
    expect((leftOutlet as HTMLSlotElement).assignedElements()).toContain(legacyLeft);
    expect((rightOutlet as HTMLSlotElement).assignedElements()).toContain(legacyRight);
    wrapper.unmount();
  });

  it("recomputes addon presence when children inside #addon-left/#addon-right change dynamically", async () => {
    const Wrapper = defineComponent({
      components: { VueInput },
      data() {
        return {
          showLeft: false,
          showRight: true,
        };
      },
      template: `
        <VueInput label="Dynamic Addons">
          <template #addon-left>
            <span v-if="showLeft">$</span>
          </template>
          <template #addon-right>
            <span v-if="showRight">USD</span>
          </template>
        </VueInput>
      `,
    });

    const wrapper = mount(Wrapper, { attachTo: document.body });
    await nextTick();

    const agInput = wrapper.element as HTMLElement & {
      updateComplete?: Promise<boolean>;
    };
    await agInput.updateComplete;
    await new Promise((r) => setTimeout(r, 0));
    await agInput.updateComplete;

    expect(agInput.shadowRoot?.querySelector(".ag-input__addon--left")).toBeNull();
    expect(agInput.shadowRoot?.querySelector(".ag-input__addon--right")).not.toBeNull();

    wrapper.vm.showLeft = true;
    wrapper.vm.showRight = false;
    await nextTick();
    await new Promise((r) => setTimeout(r, 0));
    await agInput.updateComplete;

    expect(agInput.shadowRoot?.querySelector(".ag-input__addon--left")).not.toBeNull();
    expect(agInput.shadowRoot?.querySelector(".ag-input__addon--right")).toBeNull();
    wrapper.unmount();
  });

  it("preserves the inner input element instance and focus when addon presence toggles", async () => {
    const Wrapper = defineComponent({
      components: { VueInput },
      data() {
        return { showLeft: false };
      },
      template: `
        <VueInput label="Stable Input">
          <template #addon-left>
            <span v-if="showLeft">$</span>
          </template>
        </VueInput>
      `,
    });

    const wrapper = mount(Wrapper, { attachTo: document.body });
    await nextTick();

    const agInput = wrapper.element as HTMLElement & {
      updateComplete?: Promise<boolean>;
    };
    await agInput.updateComplete;
    await new Promise((r) => setTimeout(r, 0));
    await agInput.updateComplete;

    const initialInput = agInput.shadowRoot?.querySelector("input") as HTMLInputElement;
    expect(initialInput).toBeTruthy();
    initialInput.focus();

    wrapper.vm.showLeft = true;
    await nextTick();
    await new Promise((r) => setTimeout(r, 0));
    await agInput.updateComplete;

    const updatedInput = agInput.shadowRoot?.querySelector("input") as HTMLInputElement;
    expect(updatedInput).toBe(initialInput);
    wrapper.unmount();
  });

  it("recomputes addon presence when legacy slot='addon-*' descendants change dynamically", async () => {
    const Wrapper = defineComponent({
      components: { VueInput },
      data() {
        return { showLegacyLeft: false };
      },
      template: `
        <VueInput label="Legacy Dynamic">
          <span slot="addon-left">
            <strong v-if="showLegacyLeft">$</strong>
          </span>
        </VueInput>
      `,
    });

    const wrapper = mount(Wrapper, { attachTo: document.body });
    await nextTick();

    const agInput = wrapper.element as HTMLElement & {
      updateComplete?: Promise<boolean>;
    };
    await agInput.updateComplete;
    await new Promise((r) => setTimeout(r, 0));
    await agInput.updateComplete;

    expect(agInput.shadowRoot?.querySelector(".ag-input__addon--left")).toBeNull();

    wrapper.vm.showLegacyLeft = true;
    await nextTick();
    await new Promise((r) => setTimeout(r, 0));
    await agInput.updateComplete;

    expect(agInput.shadowRoot?.querySelector(".ag-input__addon--left")).not.toBeNull();
    wrapper.unmount();
  });

  it("recomputes addon presence via MutationObserver when a child component mutates without re-rendering VueInput", async () => {
    const ChildAddon = defineComponent({
      data() {
        return { text: "" };
      },
      template: `<span>{{ text }}</span>`,
    });

    const Wrapper = defineComponent({
      components: { VueInput, ChildAddon },
      template: `
        <VueInput label="Child Mutation">
          <ChildAddon ref="childAddon" slot="addon-left" />
        </VueInput>
      `,
    });

    const wrapper = mount(Wrapper, { attachTo: document.body });
    await nextTick();

    const agInput = wrapper.element as HTMLElement & {
      updateComplete?: Promise<boolean>;
    };
    await agInput.updateComplete;
    await new Promise((r) => setTimeout(r, 0));
    await agInput.updateComplete;

    expect(agInput.shadowRoot?.querySelector(".ag-input__addon--left")).toBeNull();

    const child = wrapper.vm.$refs.childAddon as { text: string };
    child.text = "$";
    await nextTick();
    await new Promise((r) => setTimeout(r, 0));
    await agInput.updateComplete;

    expect(agInput.shadowRoot?.querySelector(".ag-input__addon--left")).not.toBeNull();
    wrapper.unmount();
  });

});
