import { describe, it, expect, beforeAll } from "vitest";
import { mount } from "@vue/test-utils";
import { Fragment, defineComponent, h, nextTick } from "vue";
import VueSidebar from "./VueSidebar.vue";
import "../core/Sidebar";

describe("VueSidebar", () => {
  beforeAll(async () => {
    await customElements.whenDefined("ag-sidebar");
  });

  it("forwards Vue named #ag-header-start, #ag-header-end, #ag-header-toggle, #ag-toggle-icon, and #ag-footer slots", async () => {
    const Wrapper = defineComponent({
      components: { VueSidebar },
      template: `
        <VueSidebar :show-mobile-toggle="true">
          <template #ag-header-start><h2>App Title</h2></template>
          <template #ag-header-end><button type="button">Settings</button></template>
          <template #ag-header-toggle><button type="button">Collapse</button></template>
          <template #ag-toggle-icon>
            <svg width="24" height="24" viewBox="0 0 24 24"><path d="M3 12h18" /></svg>
          </template>
          <nav>Main Nav</nav>
          <template #ag-footer><span>© 2026</span></template>
        </VueSidebar>
      `,
    });

    const wrapper = mount(Wrapper, { attachTo: document.body });
    await nextTick();

    const agSidebar = wrapper.element as HTMLElement & {
      updateComplete?: Promise<boolean>;
    };
    await agSidebar.updateComplete;

    const startWrapper = agSidebar.querySelector('[slot="ag-header-start"]');
    const endWrapper = agSidebar.querySelector('[slot="ag-header-end"]');
    const headerToggleWrapper = agSidebar.querySelector('[slot="ag-header-toggle"]');
    const toggleIconWrapper = agSidebar.querySelector('[slot="ag-toggle-icon"]');
    const footerWrapper = agSidebar.querySelector('[slot="ag-footer"]');

    expect(startWrapper?.textContent).toContain("App Title");
    expect(endWrapper?.textContent).toContain("Settings");
    expect(headerToggleWrapper?.textContent).toContain("Collapse");
    expect(toggleIconWrapper?.querySelector("svg")).not.toBeNull();
    expect(footerWrapper?.textContent).toContain("© 2026");

    expect((agSidebar.shadowRoot?.querySelector('slot[name="ag-header-start"]') as HTMLSlotElement).assignedElements()).toContain(startWrapper);
    expect((agSidebar.shadowRoot?.querySelector('slot[name="ag-header-end"]') as HTMLSlotElement).assignedElements()).toContain(endWrapper);
    expect((agSidebar.shadowRoot?.querySelector('slot[name="ag-header-toggle"]') as HTMLSlotElement).assignedElements()).toContain(headerToggleWrapper);
    expect((agSidebar.shadowRoot?.querySelector('slot[name="ag-toggle-icon"]') as HTMLSlotElement).assignedElements()).toContain(toggleIconWrapper);
    expect((agSidebar.shadowRoot?.querySelector('slot[name="ag-footer"]') as HTMLSlotElement).assignedElements()).toContain(footerWrapper);
    wrapper.unmount();
  });

  it("forwards Vue named #ag-header monolithic slot", async () => {
    const Wrapper = defineComponent({
      components: { VueSidebar },
      template: `
        <VueSidebar>
          <template #ag-header><div>Custom Header</div></template>
          <nav>Main Nav</nav>
        </VueSidebar>
      `,
    });

    const wrapper = mount(Wrapper, { attachTo: document.body });
    await nextTick();

    const agSidebar = wrapper.element as HTMLElement & {
      updateComplete?: Promise<boolean>;
    };
    await agSidebar.updateComplete;

    const headerWrapper = agSidebar.querySelector('[slot="ag-header"]');
    expect(headerWrapper?.textContent).toContain("Custom Header");
    expect((agSidebar.shadowRoot?.querySelector('slot[name="ag-header"]') as HTMLSlotElement).assignedElements()).toContain(headerWrapper);
    wrapper.unmount();
  });

  it("does not render empty [slot='ag-*'] wrappers when named slots are omitted", async () => {
    const Wrapper = defineComponent({
      components: { VueSidebar },
      template: `
        <VueSidebar>
          <nav>Only Nav</nav>
        </VueSidebar>
      `,
    });

    const wrapper = mount(Wrapper, { attachTo: document.body });
    await nextTick();

    const agSidebar = wrapper.element as HTMLElement & {
      updateComplete?: Promise<boolean>;
    };
    await agSidebar.updateComplete;

    expect(agSidebar.querySelector('[slot="ag-header"]')).toBeNull();
    expect(agSidebar.querySelector('[slot="ag-header-start"]')).toBeNull();
    expect(agSidebar.querySelector('[slot="ag-header-end"]')).toBeNull();
    expect(agSidebar.querySelector('[slot="ag-header-toggle"]')).toBeNull();
    expect(agSidebar.querySelector('[slot="ag-toggle-icon"]')).toBeNull();
    expect(agSidebar.querySelector('[slot="ag-footer"]')).toBeNull();
    wrapper.unmount();
  });

  it("supports legacy slot='ag-*' attributes", async () => {
    const Wrapper = defineComponent({
      components: { VueSidebar },
      template: `
        <VueSidebar>
          <h2 slot="ag-header-start">Legacy Title</h2>
          <button slot="ag-header-end" type="button">Legacy Action</button>
          <nav>Legacy Nav</nav>
          <div slot="ag-footer">Legacy Footer</div>
        </VueSidebar>
      `,
    });

    const wrapper = mount(Wrapper, { attachTo: document.body });
    await nextTick();

    const agSidebar = wrapper.element as HTMLElement & {
      updateComplete?: Promise<boolean>;
    };
    await agSidebar.updateComplete;

    const legacyStart = agSidebar.querySelector('h2[slot="ag-header-start"]');
    const legacyEnd = agSidebar.querySelector('button[slot="ag-header-end"]');
    const legacyFooter = agSidebar.querySelector('div[slot="ag-footer"]');

    expect((agSidebar.shadowRoot?.querySelector('slot[name="ag-header-start"]') as HTMLSlotElement).assignedElements()).toContain(legacyStart);
    expect((agSidebar.shadowRoot?.querySelector('slot[name="ag-header-end"]') as HTMLSlotElement).assignedElements()).toContain(legacyEnd);
    expect((agSidebar.shadowRoot?.querySelector('slot[name="ag-footer"]') as HTMLSlotElement).assignedElements()).toContain(legacyFooter);
    wrapper.unmount();
  });

  it("preserves core header and toggle icon fallbacks when supplied named templates render empty", async () => {
    const Wrapper = defineComponent({
      components: { VueSidebar },
      template: `
        <VueSidebar :show-mobile-toggle="true">
          <template #ag-header>
            <!-- empty comment -->
          </template>
          <template #ag-header-start>
            <h2>Fallback Header Start</h2>
          </template>
          <template #ag-toggle-icon>
            <svg v-if="false" viewBox="0 0 24 24"><path d="M3 12h18" /></svg>
          </template>
          <nav>Nav</nav>
        </VueSidebar>
      `,
    });

    const wrapper = mount(Wrapper, { attachTo: document.body });
    await nextTick();

    const agSidebar = wrapper.element as HTMLElement & {
      updateComplete?: Promise<boolean>;
    };
    await agSidebar.updateComplete;

    expect(agSidebar.querySelector('[slot="ag-header"]')).toBeNull();
    expect(agSidebar.querySelector('[slot="ag-toggle-icon"]')).toBeNull();
    expect(agSidebar.querySelector('[slot="ag-header-start"]')?.textContent).toContain("Fallback Header Start");
    wrapper.unmount();
  });

  it("propagates custom #ag-toggle-icon to both the floating toggle and built-in header toggle when showHeaderToggle is true", async () => {
    const Wrapper = defineComponent({
      components: { VueSidebar },
      template: `
        <VueSidebar :show-mobile-toggle="true" :show-header-toggle="true">
          <template #ag-toggle-icon>
            <svg data-testid="custom-toggle-svg" width="18" height="18" viewBox="0 0 18 18">
              <path d="M3 9h12" />
            </svg>
          </template>
          <nav>Nav</nav>
        </VueSidebar>
      `,
    });

    const wrapper = mount(Wrapper, { attachTo: document.body });
    await nextTick();

    const agSidebar = wrapper.element as HTMLElement & {
      updateComplete?: Promise<boolean>;
    };
    await agSidebar.updateComplete;

    const headerToggleBtn = agSidebar.shadowRoot?.querySelector(".header-toggle-button");
    expect(headerToggleBtn).toBeTruthy();
    expect(headerToggleBtn?.querySelector('[data-testid="custom-toggle-svg"]')).not.toBeNull();
    expect(agSidebar.querySelector('[slot="ag-header-toggle"]')).toBeNull();
    wrapper.unmount();
  });

   it("handles raw Fragment children with null, boolean, and empty arrays without throwing", async () => {
    const Wrapper = defineComponent({
      setup() {
        return () =>
          h(VueSidebar, null, {
            "ag-header": () => [h(Fragment, null, [null, false])],
            "ag-footer": () => [
              h(Fragment, null, [null, false, h("span", "Visible Footer")]),
            ],
            default: () => h("nav", "Nav"),
          });
      },
    });

    const wrapper = mount(Wrapper, { attachTo: document.body });
    await nextTick();

    const agSidebar = wrapper.element as HTMLElement & {
      updateComplete?: Promise<boolean>;
    };
    await agSidebar.updateComplete;

    expect(agSidebar.querySelector('[slot="ag-header"]')).toBeNull();
    expect(agSidebar.querySelector('[slot="ag-footer"]')?.textContent).toContain("Visible Footer");
    wrapper.unmount();
  }); 

  it("refreshes the cloned header toggle icon and preserves computed SVG styles when assigned icon mutates", async () => {
    const styleEl = document.createElement("style");
    styleEl.textContent = `.styled-toggle-svg path { stroke: rgb(255, 0, 0); }`;
    document.head.appendChild(styleEl);

    const Wrapper = defineComponent({
      components: { VueSidebar },
      data() {
        return { iconLabel: "first" };
      },
      template: `
        <VueSidebar :show-mobile-toggle="true" :show-header-toggle="true">
          <template #ag-toggle-icon>
            <svg class="styled-toggle-svg" :data-icon-state="iconLabel" width="18" height="18" viewBox="0 0 18 18">
              <path d="M3 9h12" />
            </svg>
          </template>
          <nav>Nav</nav>
        </VueSidebar>
      `,
    });

    const wrapper = mount(Wrapper, { attachTo: document.body });
    await nextTick();

    const agSidebar = wrapper.element as HTMLElement & {
      updateComplete?: Promise<boolean>;
    };
    await agSidebar.updateComplete;

    const headerToggleBtn = agSidebar.shadowRoot?.querySelector(".header-toggle-button");
    const clonedSvg = headerToggleBtn?.querySelector("[data-cloned-toggle-icon] svg") as SVGElement | null;
    expect(clonedSvg?.getAttribute("data-icon-state")).toBe("first");
    const clonedPath = clonedSvg?.querySelector("path") as SVGPathElement | null;
    expect(clonedPath?.style.stroke).toBe("rgb(255, 0, 0)");

    wrapper.vm.iconLabel = "second";
    await nextTick();
    await new Promise((r) => setTimeout(r, 0));

    const updatedClonedSvg = headerToggleBtn?.querySelector("[data-cloned-toggle-icon] svg") as SVGElement | null;
    expect(updatedClonedSvg?.getAttribute("data-icon-state")).toBe("second");

    styleEl.remove();
    wrapper.unmount();
  });

  it("restores toggle-icon MutationObserver when ag-sidebar is detached and reconnected", async () => {
    const Wrapper = defineComponent({
      components: { VueSidebar },
      template: `
        <VueSidebar :show-mobile-toggle="true" :show-header-toggle="true">
          <svg slot="ag-toggle-icon" data-icon-state="before-detach" width="18" height="18" viewBox="0 0 18 18">
            <path d="M3 9h12" />
          </svg>
          <nav>Nav</nav>
        </VueSidebar>
      `,
    });

    const hostContainer = document.createElement("div");
    document.body.appendChild(hostContainer);

    const wrapper = mount(Wrapper, { attachTo: hostContainer });
    await nextTick();

    const agSidebar = wrapper.element as HTMLElement & {
      updateComplete?: Promise<boolean>;
    };
    await agSidebar.updateComplete;

    // Detach and reattach the custom element
    hostContainer.remove();
    document.body.appendChild(hostContainer);
    await agSidebar.updateComplete;

    // Mutate the light-DOM SVG attribute directly without triggering a Vue update
    const lightSvg = agSidebar.querySelector('svg[slot="ag-toggle-icon"]') as SVGElement;
    lightSvg.setAttribute("data-icon-state", "after-reconnect");
    await new Promise((r) => setTimeout(r, 10));

    const headerToggleBtn = agSidebar.shadowRoot?.querySelector(".header-toggle-button");
    const clonedSvg = headerToggleBtn?.querySelector("[data-cloned-toggle-icon]") as SVGElement | null;
    expect(clonedSvg?.getAttribute("data-icon-state")).toBe("after-reconnect");

    wrapper.unmount();
    hostContainer.remove();
  });

  it("keeps the native header toggle fallback SVG visible when showHeaderToggle is true and #ag-toggle-icon is omitted", async () => {
    const Wrapper = defineComponent({
      components: { VueSidebar },
      template: `
        <VueSidebar :show-mobile-toggle="true" :show-header-toggle="true">
          <nav>Nav</nav>
        </VueSidebar>
      `,
    });

    const wrapper = mount(Wrapper, { attachTo: document.body });
    await nextTick();

    const agSidebar = wrapper.element as HTMLElement & {
      updateComplete?: Promise<boolean>;
    };
    await agSidebar.updateComplete;

    const headerToggleBtn = agSidebar.shadowRoot?.querySelector(".header-toggle-button");
    const defaultSvg = headerToggleBtn?.querySelector("svg[data-default-toggle-icon]") as HTMLElement | null;
    expect(defaultSvg).not.toBeNull();
    expect(defaultSvg?.style.display).toBe("");
    expect(headerToggleBtn?.querySelector("[data-cloned-toggle-icon]")).toBeNull();
    wrapper.unmount();
  });

  it("refreshes cloned header toggle icon colors when document root theme attributes change", async () => {
    const styleEl = document.createElement("style");
    styleEl.textContent = `
      html[data-theme="light"] .theme-toggle-svg path { stroke: rgb(10, 20, 30); }
    `;
    document.head.appendChild(styleEl);
    document.documentElement.setAttribute("data-theme", "light");

    const Wrapper = defineComponent({
      components: { VueSidebar },
      template: `
        <VueSidebar :show-mobile-toggle="true" :show-header-toggle="true">
          <template #ag-toggle-icon>
            <svg class="theme-toggle-svg" width="18" height="18" viewBox="0 0 18 18">
              <path d="M3 9h12" />
            </svg>
          </template>
          <nav>Nav</nav>
        </VueSidebar>
      `,
    });

    const wrapper = mount(Wrapper, { attachTo: document.body });
    await nextTick();

    const agSidebar = wrapper.element as HTMLElement & {
      updateComplete?: Promise<boolean>;
    };
    await agSidebar.updateComplete;

    const headerToggleBtn = agSidebar.shadowRoot?.querySelector(".header-toggle-button");
    const firstClone = headerToggleBtn?.querySelector("[data-cloned-toggle-icon]");
    const initialPath = firstClone?.querySelector("path") as SVGPathElement | null;
    expect(firstClone).not.toBeNull();
    expect(initialPath?.style.stroke).toBe("rgb(10, 20, 30)");

    styleEl.textContent = `
      html[data-theme="dark"] .theme-toggle-svg path { stroke: rgb(240, 245, 250); }
    `;
    document.documentElement.setAttribute("data-theme", "dark");
    await nextTick();
    await new Promise((r) => setTimeout(r, 20));
    await agSidebar.updateComplete;

    const secondClone = headerToggleBtn?.querySelector("[data-cloned-toggle-icon]");
    const updatedPath = secondClone?.querySelector("path") as SVGPathElement | null;
    expect(secondClone).not.toBeNull();
    expect(secondClone).not.toBe(firstClone);
    expect(updatedPath?.style.stroke).toBe("rgb(240, 245, 250)");

    document.documentElement.removeAttribute("data-theme");
    styleEl.remove();
    wrapper.unmount();
  });

  it("walks theme observation across enclosing ShadowRoot hosts", async () => {
    const shadowHost = document.createElement("div");
    shadowHost.setAttribute("data-theme", "light");
    document.body.appendChild(shadowHost);
    const shadowRoot = shadowHost.attachShadow({ mode: "open" });

    const mountTarget = document.createElement("div");
    shadowRoot.appendChild(mountTarget);

    const Wrapper = defineComponent({
      components: { VueSidebar },
      template: `
        <VueSidebar :show-mobile-toggle="true" :show-header-toggle="true">
          <template #ag-toggle-icon>
            <svg width="18" height="18" viewBox="0 0 18 18">
              <path d="M3 9h12" />
            </svg>
          </template>
          <nav>Nav</nav>
        </VueSidebar>
      `,
    });

    const wrapper = mount(Wrapper, { attachTo: mountTarget });
    await nextTick();

    const agSidebar = wrapper.element as HTMLElement & {
      updateComplete?: Promise<boolean>;
    };
    await agSidebar.updateComplete;

    const headerToggleBtn = agSidebar.shadowRoot?.querySelector(".header-toggle-button");
    const firstClone = headerToggleBtn?.querySelector("[data-cloned-toggle-icon]");
    expect(firstClone).not.toBeNull();

    // Mutate data-theme on the enclosing ShadowRoot host
    shadowHost.setAttribute("data-theme", "dark");
    await nextTick();
    await new Promise((r) => setTimeout(r, 20));

    const secondClone = headerToggleBtn?.querySelector("[data-cloned-toggle-icon]");
    expect(secondClone).not.toBeNull();
    expect(secondClone).not.toBe(firstClone);

    wrapper.unmount();
    shadowHost.remove();
  });

  it("refreshes cloned header toggle icon when prefers-color-scheme media query changes", async () => {
    const listeners = new Set<() => void>();
    const originalMatchMedia = window.matchMedia;
    window.matchMedia = ((query: string) =>
      ({
        matches: false,
        media: query,
        onchange: null,
        addEventListener: (_event: string, cb: () => void) => listeners.add(cb),
        removeEventListener: (_event: string, cb: () => void) => listeners.delete(cb),
        addListener: (cb: () => void) => listeners.add(cb),
        removeListener: (cb: () => void) => listeners.delete(cb),
        dispatchEvent: () => true,
      }) as unknown as MediaQueryList) as typeof window.matchMedia;

    try {
      const Wrapper = defineComponent({
        components: { VueSidebar },
        template: `
          <VueSidebar :show-mobile-toggle="true" :show-header-toggle="true">
            <template #ag-toggle-icon>
              <svg width="18" height="18" viewBox="0 0 18 18">
                <path d="M3 9h12" />
              </svg>
            </template>
            <nav>Nav</nav>
          </VueSidebar>
        `,
      });

      const wrapper = mount(Wrapper, { attachTo: document.body });
      await nextTick();

      const agSidebar = wrapper.element as HTMLElement & {
        updateComplete?: Promise<boolean>;
      };
      await agSidebar.updateComplete;

      const headerToggleBtn = agSidebar.shadowRoot?.querySelector(".header-toggle-button");
      const firstClone = headerToggleBtn?.querySelector("[data-cloned-toggle-icon]");
      expect(firstClone).not.toBeNull();
      expect(listeners.size).toBeGreaterThan(0);

      [...listeners].forEach((cb) => cb());
      await nextTick();

      const secondClone = headerToggleBtn?.querySelector("[data-cloned-toggle-icon]");
      expect(secondClone).not.toBeNull();
      expect(secondClone).not.toBe(firstClone);

      wrapper.unmount();
      expect(listeners.size).toBe(0);
    } finally {
      window.matchMedia = originalMatchMedia;
    }
  });

});
