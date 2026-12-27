import { _ as __nuxt_component_0, a as __nuxt_component_0$1 } from "./B9WBcIBY.js";
import { _ as _export_sfc, b as createElementBlock, o as openBlock, a as createBaseVNode, f as createVNode, p as withModifiers } from "#entry";
import { _ as __nuxt_component_1$1 } from "./JSYmDBwJ.js";
import { s as snapSections } from "./DaCtgnAZ.js";
import { u as useHead } from "./xJEBQgGx.js";
const _sfc_main$1 = {};
const _hoisted_1 = {
  id: "spaceit",
  class: "ic-s-hero",
  "data-aurora": "0.22"
};
const _hoisted_2 = { class: "ic-motion ic-s-hero-content" };
const _hoisted_3 = ["innerHTML"];
const _hoisted_4 = ["innerHTML"];
function _sfc_render$1(_ctx, _cache) {
  const _component_BrandFooter = __nuxt_component_0;
  return openBlock(), createElementBlock("section", _hoisted_1, [
    createBaseVNode("div", _hoisted_2, [
      createBaseVNode("h1", {
        class: "ic-typ-h1 ic-b-enter",
        style: { "--enter": "0" },
        innerHTML: _ctx.$t("spaceit.hero.title")
      }, null, 8, _hoisted_3),
      createBaseVNode("p", {
        class: "ic-typ-p ic-b-enter",
        style: { "--enter": "1" },
        innerHTML: _ctx.$t("spaceit.hero.description")
      }, null, 8, _hoisted_4)
    ]),
    _cache[0] || (_cache[0] = createBaseVNode("div", {
      class: "ic-s-hero-planet ic-b-enter-object",
      "data-particles": "planet"
    }, null, -1)),
    _cache[1] || (_cache[1] = createBaseVNode("span", {
      class: "ic-s-step ic-s-step--top",
      "data-snap": ""
    }, null, -1)),
    _cache[2] || (_cache[2] = createBaseVNode("span", {
      class: "ic-s-step ic-s-step--bottom",
      "data-snap": ""
    }, null, -1)),
    createVNode(_component_BrandFooter)
  ]);
}
const __nuxt_component_1 = /* @__PURE__ */ _export_sfc(_sfc_main$1, [["render", _sfc_render$1], ["__scopeId", "data-v-b2e00ca5"]]);
const _sfc_main = {
  setup() {
    useHead({
      title: "Space IT | Infracorp",
      titleTemplate: null,
      meta: [
        { hid: "description", name: "description", content: "Space IT is pioneering the next frontier of orbital digital infrastructure, bringing together orbital data centres, advanced space modules and satellite manufacturing facilities to extend the digital economy beyond Earth." }
      ]
    });
  },
  mounted() {
    this.unsnap = snapSections(this);
  },
  beforeUnmount() {
    this.unsnap?.();
  }
};
function _sfc_render(_ctx, _cache, $props, $setup, $data, $options) {
  const _component_BrandBackground = __nuxt_component_0$1;
  const _component_SpaceITHero = __nuxt_component_1;
  const _component_ScrollingVisualizer = __nuxt_component_1$1;
  return openBlock(), createElementBlock("div", {
    class: "ic-manthica ic-spaceit",
    onWheel: _cache[0] || (_cache[0] = withModifiers(() => {
    }, ["stop", "prevent"]))
  }, [
    createVNode(_component_BrandBackground, { namespace: "spaceit" }),
    createVNode(_component_SpaceITHero),
    createVNode(_component_ScrollingVisualizer)
  ], 32);
}
const spaceit = /* @__PURE__ */ _export_sfc(_sfc_main, [["render", _sfc_render]]);
export {
  spaceit as default
};
