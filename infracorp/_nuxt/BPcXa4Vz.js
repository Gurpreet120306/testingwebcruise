import { _ as __nuxt_component_0, a as __nuxt_component_0$1 } from "./B9WBcIBY.js";
import { _ as _export_sfc, b as createElementBlock, o as openBlock, a as createBaseVNode, t as toDisplayString, f as createVNode, w as withCtx, F as Fragment, r as renderList, c as createBlock, n as normalizeClass, p as withModifiers } from "#entry";
import { _ as __nuxt_component_2 } from "./C60ykdOc.js";
import { M as Motion } from "./_q0Xs_GV.js";
import { _ as __nuxt_component_1$1 } from "./JSYmDBwJ.js";
import { s as snapSections } from "./DaCtgnAZ.js";
import { u as useHead } from "./xJEBQgGx.js";
const _sfc_main$3 = {};
const _hoisted_1$2 = {
  id: "adiabat",
  class: "ic-a-hero",
  "data-aurora": "1"
};
const _hoisted_2$2 = { class: "ic-motion ic-a-hero-content" };
const _hoisted_3$2 = {
  class: "ic-typ-h1 ic-b-enter",
  style: { "--enter": "0" }
};
const _hoisted_4$2 = ["innerHTML"];
function _sfc_render$3(_ctx, _cache) {
  return openBlock(), createElementBlock("section", _hoisted_1$2, [
    createBaseVNode("div", _hoisted_2$2, [
      createBaseVNode("h1", _hoisted_3$2, toDisplayString(_ctx.$t("adiabat.hero.title")), 1),
      createBaseVNode("p", {
        class: "ic-typ-p ic-b-enter",
        style: { "--enter": "1" },
        innerHTML: _ctx.$t("adiabat.hero.description")
      }, null, 8, _hoisted_4$2)
    ]),
    _cache[0] || (_cache[0] = createBaseVNode("div", { class: "ic-a-hero-room" }, [
      createBaseVNode("div", {
        class: "ic-a-hero-model ic-b-enter-object",
        "data-particles": "datacenter"
      })
    ], -1))
  ]);
}
const __nuxt_component_1 = /* @__PURE__ */ _export_sfc(_sfc_main$3, [["render", _sfc_render$3], ["__scopeId", "data-v-81878e0a"]]);
const _sfc_main$2 = {};
const _hoisted_1$1 = {
  id: "reference-designs",
  class: "ic-m-section ic-a-designs",
  "data-aurora": "0.4"
};
const _hoisted_2$1 = ["innerHTML"];
const _hoisted_3$1 = { class: "ic-typ-p" };
const _hoisted_4$1 = { class: "ic-a-designs-list" };
const _hoisted_5$1 = { class: "ic-typ-label" };
const _hoisted_6$1 = { class: "ic-a-figure" };
const _hoisted_7$1 = { class: "ic-typ-body ic-m-muted" };
const _hoisted_8 = { class: "ic-typ-body" };
function _sfc_render$2(_ctx, _cache) {
  const _component_Motion = Motion;
  return openBlock(), createElementBlock("section", _hoisted_1$1, [
    createVNode(_component_Motion, {
      class: "ic-motion ic-a-designs-intro",
      initial: { opacity: 0, y: 10, scale: 0.9 },
      whileInView: { opacity: 1, y: 0, scale: 1 },
      transition: { duration: 0.5, ease: "easeInOut" }
    }, {
      default: withCtx(() => [
        createBaseVNode("h2", {
          class: "ic-typ-h1",
          innerHTML: _ctx.$t("adiabat.designs.title")
        }, null, 8, _hoisted_2$1),
        createBaseVNode("p", _hoisted_3$1, toDisplayString(_ctx.$t("adiabat.designs.description")), 1)
      ]),
      _: 1
    }),
    createBaseVNode("ul", _hoisted_4$1, [
      (openBlock(), createElementBlock(Fragment, null, renderList(3, (design, index) => {
        return createBaseVNode("li", { key: index }, [
          createVNode(_component_Motion, {
            class: "ic-motion ic-a-design",
            initial: { opacity: 0, y: 20 },
            whileInView: { opacity: 1, y: 0 },
            transition: { duration: 0.5, delay: index * 0.12, ease: "easeInOut" }
          }, {
            default: withCtx(() => [
              createBaseVNode("h3", _hoisted_5$1, toDisplayString(_ctx.$t(`adiabat.designs.items.${index}.title`)), 1),
              createBaseVNode("p", _hoisted_6$1, toDisplayString(_ctx.$t(`adiabat.designs.items.${index}.figure`)), 1),
              createBaseVNode("p", _hoisted_7$1, toDisplayString(_ctx.$t(`adiabat.designs.items.${index}.caption`)), 1),
              createBaseVNode("p", _hoisted_8, toDisplayString(_ctx.$t(`adiabat.designs.items.${index}.description`)), 1)
            ]),
            _: 2
          }, 1032, ["transition"])
        ]);
      }), 64))
    ])
  ]);
}
const __nuxt_component_3 = /* @__PURE__ */ _export_sfc(_sfc_main$2, [["render", _sfc_render$2], ["__scopeId", "data-v-78eb1ebe"]]);
const _sfc_main$1 = {
  data() {
    return {
      tiers: ["core", "regional", "edge"]
    };
  }
};
const _hoisted_1 = {
  id: "network",
  class: "ic-a-network",
  "data-aurora": "0.9"
};
const _hoisted_2 = ["innerHTML"];
const _hoisted_3 = { class: "ic-typ-p" };
const _hoisted_4 = { class: "ic-a-tier-label" };
const _hoisted_5 = { class: "ic-typ-label" };
const _hoisted_6 = { class: "ic-a-figure" };
const _hoisted_7 = { class: "ic-typ-body" };
function _sfc_render$1(_ctx, _cache, $props, $setup, $data, $options) {
  const _component_Motion = Motion;
  const _component_BrandFooter = __nuxt_component_0;
  return openBlock(), createElementBlock("section", _hoisted_1, [
    createVNode(_component_Motion, {
      class: "ic-motion ic-a-network-intro",
      initial: { opacity: 0, y: 10, scale: 0.9 },
      whileInView: { opacity: 1, y: 0, scale: 1 },
      transition: { duration: 0.5, ease: "easeInOut" }
    }, {
      default: withCtx(() => [
        createBaseVNode("h2", {
          class: "ic-typ-h1",
          innerHTML: _ctx.$t("adiabat.network.title")
        }, null, 8, _hoisted_2),
        createBaseVNode("p", _hoisted_3, toDisplayString(_ctx.$t("adiabat.network.description")), 1)
      ]),
      _: 1
    }),
    _cache[2] || (_cache[2] = createBaseVNode("div", {
      class: "ic-a-network-stage",
      "data-particles": "network"
    }, null, -1)),
    _cache[3] || (_cache[3] = createBaseVNode("span", {
      class: "ic-b-step ic-b-step--top",
      "data-snap": ""
    }, null, -1)),
    _cache[4] || (_cache[4] = createBaseVNode("span", {
      class: "ic-b-step ic-b-step--bottom",
      "data-snap": ""
    }, null, -1)),
    (openBlock(true), createElementBlock(Fragment, null, renderList($data.tiers, (tier) => {
      return openBlock(), createBlock(_component_Motion, {
        key: tier,
        class: normalizeClass(["ic-motion ic-a-tier", "ic-a-tier--" + tier]),
        initial: { opacity: 0 },
        whileInView: { opacity: 1 },
        transition: { duration: 0.8, ease: "easeInOut" }
      }, {
        default: withCtx(() => [
          _cache[0] || (_cache[0] = createBaseVNode("span", { class: "ic-a-leader" }, null, -1)),
          _cache[1] || (_cache[1] = createBaseVNode("span", { class: "ic-a-anchor" }, null, -1)),
          createBaseVNode("div", _hoisted_4, [
            createBaseVNode("h3", _hoisted_5, toDisplayString(_ctx.$t(`adiabat.network.tiers.${tier}.title`)), 1),
            createBaseVNode("p", _hoisted_6, toDisplayString(_ctx.$t(`adiabat.network.tiers.${tier}.figure`)), 1),
            createBaseVNode("p", _hoisted_7, toDisplayString(_ctx.$t(`adiabat.network.tiers.${tier}.description`)), 1)
          ])
        ]),
        _: 2
      }, 1032, ["class"]);
    }), 128)),
    createVNode(_component_BrandFooter)
  ]);
}
const __nuxt_component_4 = /* @__PURE__ */ _export_sfc(_sfc_main$1, [["render", _sfc_render$1], ["__scopeId", "data-v-3d46c017"]]);
const _sfc_main = {
  setup() {
    useHead({
      title: "Adiabat | Infracorp",
      titleTemplate: null,
      meta: [
        { hid: "description", name: "description", content: "Adiabat designs, builds and operates sovereign compute for States: hundreds to thousands of edge data centres on national soil, orchestrated as a single computer and anchored on core campuses." }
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
  const _component_AdiabatHero = __nuxt_component_1;
  const _component_BrandStatement = __nuxt_component_2;
  const _component_AdiabatDesigns = __nuxt_component_3;
  const _component_AdiabatNetwork = __nuxt_component_4;
  const _component_ScrollingVisualizer = __nuxt_component_1$1;
  return openBlock(), createElementBlock("div", {
    class: "ic-manthica ic-adiabat",
    onWheel: _cache[0] || (_cache[0] = withModifiers(() => {
    }, ["stop", "prevent"]))
  }, [
    createVNode(_component_BrandBackground, { namespace: "adiabat" }),
    createVNode(_component_AdiabatHero),
    createVNode(_component_BrandStatement, {
      id: "sovereign-ai",
      copy: "adiabat.statement"
    }),
    createVNode(_component_AdiabatDesigns),
    createVNode(_component_AdiabatNetwork),
    createVNode(_component_ScrollingVisualizer)
  ], 32);
}
const adiabat = /* @__PURE__ */ _export_sfc(_sfc_main, [["render", _sfc_render]]);
export {
  adiabat as default
};
