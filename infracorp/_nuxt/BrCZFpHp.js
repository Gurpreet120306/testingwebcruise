import { _ as __nuxt_component_0, a as __nuxt_component_0$1 } from "./B9WBcIBY.js";
import { _ as _export_sfc, b as createElementBlock, o as openBlock, a as createBaseVNode, t as toDisplayString, f as createVNode, c as createBlock, g as createCommentVNode, w as withCtx, n as normalizeClass, F as Fragment, r as renderList, p as withModifiers } from "#entry";
import { _ as __nuxt_component_2 } from "./C60ykdOc.js";
import { M as Motion } from "./_q0Xs_GV.js";
import { _ as __nuxt_component_1$1 } from "./JSYmDBwJ.js";
import { s as snapSections } from "./DaCtgnAZ.js";
import { u as useHead } from "./xJEBQgGx.js";
const _sfc_main$2 = {};
const _hoisted_1$1 = {
  id: "riviera",
  class: "ic-r-hero",
  "data-aurora": "0.9"
};
const _hoisted_2$1 = { class: "ic-motion ic-r-hero-content" };
const _hoisted_3$1 = {
  class: "ic-typ-h1 ic-b-enter",
  style: { "--enter": "0" }
};
const _hoisted_4$1 = {
  class: "ic-typ-p ic-b-enter",
  style: { "--enter": "1" }
};
function _sfc_render$2(_ctx, _cache) {
  return openBlock(), createElementBlock("section", _hoisted_1$1, [
    _cache[0] || (_cache[0] = createBaseVNode("div", {
      class: "ic-r-hero-map",
      "data-particles": "map"
    }, null, -1)),
    createBaseVNode("div", _hoisted_2$1, [
      createBaseVNode("h1", _hoisted_3$1, toDisplayString(_ctx.$t("riviera.hero.title")), 1),
      createBaseVNode("p", _hoisted_4$1, toDisplayString(_ctx.$t("riviera.hero.description")), 1)
    ])
  ]);
}
const __nuxt_component_1 = /* @__PURE__ */ _export_sfc(_sfc_main$2, [["render", _sfc_render$2], ["__scopeId", "data-v-0f4258b3"]]);
const _sfc_main$1 = {
  props: {
    id: String,
    index: Number,
    copy: String,
    reverse: Boolean,
    // the page's footer rests at the bottom of this section
    footer: Boolean
  }
};
const _hoisted_1 = ["id"];
const _hoisted_2 = ["data-particles"];
const _hoisted_3 = { class: "ic-typ-feature-title" };
const _hoisted_4 = { class: "ic-typ-p" };
function _sfc_render$1(_ctx, _cache, $props, $setup, $data, $options) {
  const _component_Motion = Motion;
  const _component_BrandFooter = __nuxt_component_0;
  return openBlock(), createElementBlock("section", {
    id: $props.id,
    class: normalizeClass(["ic-m-section ic-r-feature", { "ic-r-feature--reverse": $props.reverse, "ic-r-feature--footer": $props.footer }]),
    "data-aurora": "0.4"
  }, [
    createBaseVNode("div", {
      class: "ic-r-feature-figure",
      "data-particles": "feature-" + $props.index
    }, null, 8, _hoisted_2),
    createVNode(_component_Motion, {
      class: "ic-motion ic-r-feature-copy",
      initial: { opacity: 0, y: 10, scale: 0.9 },
      whileInView: { opacity: 1, y: 0, scale: 1 },
      transition: { duration: 0.5, ease: "easeInOut" }
    }, {
      default: withCtx(() => [
        createBaseVNode("h2", _hoisted_3, toDisplayString(_ctx.$t($props.copy + ".title")), 1),
        createBaseVNode("p", _hoisted_4, toDisplayString(_ctx.$t($props.copy + ".description")), 1)
      ]),
      _: 1
    }),
    $props.footer ? (openBlock(), createBlock(_component_BrandFooter, { key: 0 })) : createCommentVNode("", true)
  ], 10, _hoisted_1);
}
const __nuxt_component_3 = /* @__PURE__ */ _export_sfc(_sfc_main$1, [["render", _sfc_render$1], ["__scopeId", "data-v-98740176"]]);
const _sfc_main = {
  data() {
    return {
      // the figures of each, in blink/riviera/scene.ts, by position
      features: [
        { key: "privateAviation" },
        { key: "logistics" },
        { key: "dismantling" },
        { key: "mro" },
        { key: "routes" }
      ]
    };
  },
  setup() {
    useHead({
      title: "Riviera | Infracorp",
      titleTemplate: null,
      meta: [
        { hid: "description", name: "description", content: "Riviera develops, builds and manages strategic airport assets across Europe’s key regional markets, focused on private aviation, mid-to-high-end commercial terminals, logistics and MRO." }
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
  const _component_RivieraHero = __nuxt_component_1;
  const _component_BrandStatement = __nuxt_component_2;
  const _component_RivieraFeature = __nuxt_component_3;
  const _component_ScrollingVisualizer = __nuxt_component_1$1;
  return openBlock(), createElementBlock("div", {
    class: "ic-manthica ic-riviera",
    onWheel: _cache[0] || (_cache[0] = withModifiers(() => {
    }, ["stop", "prevent"]))
  }, [
    createVNode(_component_BrandBackground, { namespace: "riviera" }),
    createVNode(_component_RivieraHero),
    createVNode(_component_BrandStatement, {
      id: "gateways",
      copy: "riviera.statement"
    }),
    (openBlock(true), createElementBlock(Fragment, null, renderList($data.features, (feature, index) => {
      return openBlock(), createBlock(_component_RivieraFeature, {
        key: feature.key,
        id: feature.key,
        index,
        copy: "riviera.features." + feature.key,
        reverse: index % 2 == 1,
        footer: index == $data.features.length - 1
      }, null, 8, ["id", "index", "copy", "reverse", "footer"]);
    }), 128)),
    createVNode(_component_ScrollingVisualizer)
  ], 32);
}
const riviera = /* @__PURE__ */ _export_sfc(_sfc_main, [["render", _sfc_render]]);
export {
  riviera as default
};
