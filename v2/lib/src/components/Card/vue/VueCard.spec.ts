import { describe, it, expect, beforeAll } from "vitest";
import { mount } from "@vue/test-utils";
import { defineComponent, nextTick } from "vue";
import VueCard from "./VueCard.vue";
import "../core/Card";

describe("VueCard", () => {
  beforeAll(async () => {
    await customElements.whenDefined("ag-card");
  });

  it("forwards Vue named #media, #header, and #footer slots to ag-card shadow outlets", async () => {
    const Wrapper = defineComponent({
      components: { VueCard },
      template: `
        <VueCard :has-media="true" media-position="top">
          <template #media>
            <img src="https://example.com" alt="Hero" />
          </template>
          <template #header>
            <h3>Card Header</h3>
          </template>
          <p>Card body</p>
          <template #footer>
            <button type="button">Action</button>
          </template>
        </VueCard>
      `,
    });

    const wrapper = mount(Wrapper, { attachTo: document.body });
    await nextTick();

    const agCard = wrapper.element as HTMLElement & {
      updateComplete?: Promise<boolean>;
    };
    await agCard.updateComplete;

    const mediaWrapper = agCard.querySelector('[slot="media"]');
    const headerWrapper = agCard.querySelector('[slot="header"]');
    const footerWrapper = agCard.querySelector('[slot="footer"]');
    expect(mediaWrapper).not.toBeNull();
    expect(headerWrapper?.textContent).toContain("Card Header");
    expect(footerWrapper?.textContent).toContain("Action");

    const mediaOutlet = agCard.shadowRoot?.querySelector('slot[name="media"]');
    const headerOutlet = agCard.shadowRoot?.querySelector('slot[name="header"]');
    const footerOutlet = agCard.shadowRoot?.querySelector('slot[name="footer"]');
    expect(mediaOutlet).toBeTruthy();
    expect(headerOutlet).toBeTruthy();
    expect(footerOutlet).toBeTruthy();
    expect((mediaOutlet as HTMLSlotElement).assignedElements()).toContain(mediaWrapper);
    expect((headerOutlet as HTMLSlotElement).assignedElements()).toContain(headerWrapper);
    expect((footerOutlet as HTMLSlotElement).assignedElements()).toContain(footerWrapper);

    expect(agCard.shadowRoot?.querySelector(".card-header")?.classList.contains("empty")).toBe(false);
    expect(agCard.shadowRoot?.querySelector(".card-footer")?.classList.contains("empty")).toBe(false);
    wrapper.unmount();
  });

  it("does not render empty wrappers and keeps header/footer hidden when named slots are omitted", async () => {
    const Wrapper = defineComponent({
      components: { VueCard },
      template: `
        <VueCard>
          <p>Body only</p>
        </VueCard>
      `,
    });

    const wrapper = mount(Wrapper, { attachTo: document.body });
    await nextTick();

    const agCard = wrapper.element as HTMLElement & {
      updateComplete?: Promise<boolean>;
    };
    await agCard.updateComplete;

    expect(agCard.querySelector('[slot="media"]')).toBeNull();
    expect(agCard.querySelector('[slot="header"]')).toBeNull();
    expect(agCard.querySelector('[slot="footer"]')).toBeNull();
    expect(agCard.shadowRoot?.querySelector(".card-header")?.classList.contains("empty")).toBe(true);
    expect(agCard.shadowRoot?.querySelector(".card-footer")?.classList.contains("empty")).toBe(true);
    wrapper.unmount();
  });

  it('supports legacy slot="media", slot="header", and slot="footer" attributes', async () => {
    const Wrapper = defineComponent({
      components: { VueCard },
      template: `
        <VueCard :has-media="true">
          <img slot="media" src="https://example.com" alt="Legacy" />
          <h3 slot="header">Legacy Header</h3>
          <p>Legacy Body</p>
          <button slot="footer" type="button">Legacy Action</button>
        </VueCard>
      `,
    });

    const wrapper = mount(Wrapper, { attachTo: document.body });
    await nextTick();

    const agCard = wrapper.element as HTMLElement & {
      updateComplete?: Promise<boolean>;
    };
    await agCard.updateComplete;

    const legacyMedia = agCard.querySelector('img[slot="media"]');
    const legacyHeader = agCard.querySelector('h3[slot="header"]');
    const legacyFooter = agCard.querySelector('button[slot="footer"]');

    expect((agCard.shadowRoot?.querySelector('slot[name="media"]') as HTMLSlotElement).assignedElements()).toContain(legacyMedia);
    expect((agCard.shadowRoot?.querySelector('slot[name="header"]') as HTMLSlotElement).assignedElements()).toContain(legacyHeader);
    expect((agCard.shadowRoot?.querySelector('slot[name="footer"]') as HTMLSlotElement).assignedElements()).toContain(legacyFooter);
    wrapper.unmount();
  });

  it("reactively updates boolean and string props on ag-card", async () => {
    const wrapper = mount(VueCard, {
      attachTo: document.body,
      props: {
        shadow: false,
        variant: "",
      },
    });
    await nextTick();

    const agCard = wrapper.element as HTMLElement & {
      shadow: boolean;
      variant: string;
      updateComplete?: Promise<boolean>;
    };
    await agCard.updateComplete;
    expect(agCard.shadow).toBe(false);
    expect(agCard.variant).toBe("");

    await wrapper.setProps({
      shadow: true,
      variant: "success",
    });
    await nextTick();
    await agCard.updateComplete;

    expect(agCard.shadow).toBe(true);
    expect(agCard.variant).toBe("success");
    wrapper.unmount();
  });

  it("provides overridable zero-specificity default media styles for direct and nested img/video inside #media template slot", async () => {
    const Wrapper = defineComponent({
      components: { VueCard },
      template: `
        <VueCard :has-media="true">
          <template #media>
            <div class="media-container">
              <img src="https://example.com" alt="Hero" />
            </div>
          </template>
          <p>Body</p>
        </VueCard>
      `,
    });

    const wrapper = mount(Wrapper, { attachTo: document.body });
    await nextTick();

    const agCard = wrapper.element as HTMLElement & {
      updateComplete?: Promise<boolean>;
    };
    await agCard.updateComplete;

    const mediaWrapper = agCard.querySelector('[slot="media"]') as HTMLElement;
    expect(mediaWrapper).not.toBeNull();
    expect(mediaWrapper.classList.contains("ag-vue-card-media-slot")).toBe(true);

    const img = mediaWrapper.querySelector(".media-container img") as HTMLImageElement;
    expect(img).not.toBeNull();
    expect(img.getAttribute("style")).toBeNull();

    const styleEl = document.head.querySelector("style[data-ag-vue-card-media]");
    expect(styleEl).not.toBeNull();
    expect(styleEl?.textContent).toContain(
      ":where(.ag-vue-card-media-slot) :where(img, video)",
    );

    const computed = window.getComputedStyle(img);
    expect(computed.display).toBe("block");
    expect(computed.width).toBe("100%");
    expect(computed.height).toBe("auto");
    expect(computed.objectFit).toBe("cover");
    wrapper.unmount();
  });

  it("recomputes header and footer visibility when children inside #header/#footer change dynamically", async () => {
    const Wrapper = defineComponent({
      components: { VueCard },
      data() {
        return {
          showHeader: false,
          showFooter: true,
        };
      },
      template: `
        <VueCard>
          <template #header>
            <h3 v-if="showHeader">Dynamic Header</h3>
          </template>
          <p>Body</p>
          <template #footer>
            <button v-if="showFooter" type="button">Dynamic Footer</button>
          </template>
        </VueCard>
      `,
    });

    const wrapper = mount(Wrapper, { attachTo: document.body });
    await nextTick();

    const agCard = wrapper.element as HTMLElement & {
      updateComplete?: Promise<boolean>;
    };
    await agCard.updateComplete;

    expect(
      agCard.shadowRoot?.querySelector(".card-header")?.classList.contains("empty"),
    ).toBe(true);
    expect(
      agCard.shadowRoot?.querySelector(".card-footer")?.classList.contains("empty"),
    ).toBe(false);

    wrapper.vm.showHeader = true;
    wrapper.vm.showFooter = false;
    await nextTick();
    await new Promise((r) => setTimeout(r, 0));
    await agCard.updateComplete;

    expect(
      agCard.shadowRoot?.querySelector(".card-header")?.classList.contains("empty"),
    ).toBe(false);
    expect(
      agCard.shadowRoot?.querySelector(".card-footer")?.classList.contains("empty"),
    ).toBe(true);
    wrapper.unmount();
  });

});
