import { describe, it, expect, beforeAll, vi } from "vitest";
import { mount } from "@vue/test-utils";
import { defineComponent, nextTick } from "vue";
import VueMenu from "./VueMenu.vue";
import VueMenuItem from "./VueMenuItem.vue";
import VueMenuSeparator from "./VueMenuSeparator.vue";
import "../core/Menu";

describe("VueMenu", () => {
  beforeAll(async () => {
    await customElements.whenDefined("ag-menu-button");
    await customElements.whenDefined("ag-menu");
    await customElements.whenDefined("ag-menu-item");
  });

  it("forwards Vue named #menu slot items into ag-menu inside ag-menu-button's menu outlet", async () => {
    const onSelect = vi.fn();
    const Wrapper = defineComponent({
      components: { VueMenu, VueMenuItem, VueMenuSeparator },
      setup() {
        return { onSelect };
      },
      template: `
        <VueMenu menu-aria-label="Actions menu" @menu-select="onSelect">
          Actions
          <template #menu>
            <VueMenuItem value="edit">Edit</VueMenuItem>
            <VueMenuSeparator />
            <VueMenuItem value="delete">Delete</VueMenuItem>
          </template>
        </VueMenu>
      `,
    });

    const wrapper = mount(Wrapper, { attachTo: document.body });
    await nextTick();

    const agMenuButton = wrapper.element as HTMLElement & {
      updateComplete?: Promise<boolean>;
    };
    await agMenuButton.updateComplete;

    const agMenu = agMenuButton.querySelector("ag-menu") as HTMLElement & {
      updateComplete?: Promise<boolean>;
    };
    expect(agMenu).not.toBeNull();
    await agMenu.updateComplete;

    const menuOutlet = agMenuButton.shadowRoot?.querySelector('slot[name="menu"]');
    expect(menuOutlet).toBeTruthy();
    expect((menuOutlet as HTMLSlotElement).assignedElements()).toContain(agMenu);

    const items = agMenu.querySelectorAll("ag-menu-item");
    expect(items).toHaveLength(2);
    expect(items[0].textContent).toContain("Edit");
    expect(items[1].textContent).toContain("Delete");

    // Open menu via trigger button click and select an item
    const triggerButton = agMenuButton.shadowRoot?.querySelector("ag-button") as HTMLElement;
    triggerButton.click();
    await agMenuButton.updateComplete;
    await agMenu.updateComplete;

    expect(agMenu.hasAttribute("hidden")).toBe(false);

    (items[0] as HTMLElement).click();
    await nextTick();

    expect(onSelect).toHaveBeenCalledTimes(1);
    expect(onSelect).toHaveBeenCalledWith({ value: "edit" });
    wrapper.unmount();
  });

  it("supports single-select mode with selectedValue across #menu items", async () => {
    const Wrapper = defineComponent({
      components: { VueMenu, VueMenuItem },
      template: `
        <VueMenu menu-type="single-select" selected-value="date" menu-aria-label="Sort options">
          Sort by
          <template #menu>
            <VueMenuItem value="date">Date</VueMenuItem>
            <VueMenuItem value="name">Name</VueMenuItem>
          </template>
        </VueMenu>
      `,
    });

    const wrapper = mount(Wrapper, { attachTo: document.body });
    await nextTick();

    const agMenuButton = wrapper.element as HTMLElement & {
      updateComplete?: Promise<boolean>;
    };
    await agMenuButton.updateComplete;

    const triggerButton = agMenuButton.shadowRoot?.querySelector("ag-button") as HTMLElement;
    triggerButton.click();
    await agMenuButton.updateComplete;

    const items = agMenuButton.querySelectorAll("ag-menu-item");
    expect(items[0].getAttribute("role")).toBe("menuitemradio");
    expect(items[1].getAttribute("role")).toBe("menuitemradio");
    expect(items[0].getAttribute("aria-checked")).toBe("true");
    expect(items[1].getAttribute("aria-checked")).toBe("false");

    (items[1] as HTMLElement).click();
    await nextTick();
    await agMenuButton.updateComplete;

    expect(items[0].getAttribute("aria-checked")).toBe("false");
    expect(items[1].getAttribute("aria-checked")).toBe("true");
    wrapper.unmount();
  });
 
});
