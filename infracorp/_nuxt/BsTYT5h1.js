import { _ as __nuxt_component_0 } from "./C7z1Tybe.js";
import { _ as __nuxt_component_1 } from "./JSYmDBwJ.js";
import { u as useHead } from "./xJEBQgGx.js";
import { _ as _export_sfc, b as createElementBlock, o as openBlock, a as createBaseVNode, f as createVNode, t as toDisplayString, F as Fragment, r as renderList, p as withModifiers } from "#entry";
const _sfc_main = {
  setup() {
    useHead({
      title: "Startup innovativa | Manthica",
      titleTemplate: null,
      htmlAttrs: {
        lang: "it"
      },
      meta: [
        { hid: "description", name: "description", content: "Manthica Technologies S.r.l. · Informazioni pubblicate ai sensi dell’art. 25, commi 11 e 12, del decreto-legge 18 ottobre 2012, n. 179." }
      ]
    });
  },
  mounted() {
    this.$el.snap = false;
    this.$snap.addElement(this.$el);
    let tick = (time) => {
      let event = new CustomEvent("tick");
      event.time = time;
      window.emitter.dispatchEvent(event);
      this.frame = requestAnimationFrame(tick);
    };
    this.frame = requestAnimationFrame(tick);
    this.$nextTick(() => {
      this.$lenisEmitter.emit("loaded");
    });
  },
  unmounted() {
    cancelAnimationFrame(this.frame);
  }
};
const _hoisted_1 = {
  id: "startup-innovativa",
  class: "ic-startup-intro"
};
const _hoisted_2 = { class: "ic-typ-h1" };
const _hoisted_3 = { class: "ic-typ-p" };
const _hoisted_4 = ["innerHTML"];
const _hoisted_5 = {
  id: "informazioni",
  class: "ic-startup-info"
};
const _hoisted_6 = { class: "ic-startup-label" };
const _hoisted_7 = { class: "ic-typ-index" };
const _hoisted_8 = { class: "ic-typ-label" };
const _hoisted_9 = ["innerHTML"];
function _sfc_render(_ctx, _cache, $props, $setup, $data, $options) {
  const _component_ManthicaFooter = __nuxt_component_0;
  const _component_ScrollingVisualizer = __nuxt_component_1;
  return openBlock(), createElementBlock("div", {
    class: "ic-startup",
    onWheel: _cache[0] || (_cache[0] = withModifiers(() => {
    }, ["stop", "prevent"]))
  }, [
    createBaseVNode("section", _hoisted_1, [
      createBaseVNode("h1", _hoisted_2, toDisplayString(_ctx.$t("startupInnovativa.title")), 1),
      createBaseVNode("p", _hoisted_3, toDisplayString(_ctx.$t("startupInnovativa.description")), 1),
      createBaseVNode("p", {
        class: "ic-startup-registry",
        innerHTML: _ctx.$t("startupInnovativa.registry")
      }, null, 8, _hoisted_4)
    ]),
    createBaseVNode("section", _hoisted_5, [
      (openBlock(), createElementBlock(Fragment, null, renderList(6, (item, index) => {
        return createBaseVNode("div", {
          key: index,
          class: "ic-startup-row"
        }, [
          createBaseVNode("div", _hoisted_6, [
            createBaseVNode("span", _hoisted_7, toDisplayString(String(index + 1).padStart(2, "0")), 1),
            createBaseVNode("h2", _hoisted_8, toDisplayString(_ctx.$t(`startupInnovativa.items.${index}.title`)), 1)
          ]),
          createBaseVNode("div", {
            class: "ic-startup-content",
            innerHTML: _ctx.$t(`startupInnovativa.items.${index}.content`)
          }, null, 8, _hoisted_9)
        ]);
      }), 64))
    ]),
    createVNode(_component_ManthicaFooter),
    createVNode(_component_ScrollingVisualizer)
  ], 32);
}
const startupInnovativa = /* @__PURE__ */ _export_sfc(_sfc_main, [["render", _sfc_render]]);
export {
  startupInnovativa as default
};
