import { _ as __nuxt_component_0, a as __nuxt_component_0$1 } from "./B9WBcIBY.js";
import { _ as _export_sfc, b as createElementBlock, o as openBlock, a as createBaseVNode, t as toDisplayString, f as createVNode, B as renderSlot, c as createBlock, g as createCommentVNode, w as withCtx, n as normalizeClass, F as Fragment, r as renderList, p as withModifiers } from "#entry";
import { _ as __nuxt_component_2 } from "./C60ykdOc.js";
import { M as Motion } from "./_q0Xs_GV.js";
import { _ as __nuxt_component_1$2 } from "./JSYmDBwJ.js";
import { s as snapSections } from "./DaCtgnAZ.js";
import { u as useHead } from "./xJEBQgGx.js";
const _sfc_main$4 = {};
const _hoisted_1$2 = {
  id: "mantle",
  class: "ic-t-hero",
  "data-aurora": "1"
};
const _hoisted_2$1 = { class: "ic-motion ic-t-hero-content" };
const _hoisted_3$1 = {
  class: "ic-typ-h1 ic-b-enter",
  style: { "--enter": "0" }
};
const _hoisted_4 = ["innerHTML"];
function _sfc_render$4(_ctx, _cache) {
  return openBlock(), createElementBlock("section", _hoisted_1$2, [
    createBaseVNode("div", _hoisted_2$1, [
      createBaseVNode("h1", _hoisted_3$1, toDisplayString(_ctx.$t("mantle.hero.title")), 1),
      createBaseVNode("p", {
        class: "ic-typ-p ic-b-enter",
        style: { "--enter": "1" },
        innerHTML: _ctx.$t("mantle.hero.description")
      }, null, 8, _hoisted_4)
    ]),
    _cache[0] || (_cache[0] = createBaseVNode("div", { class: "ic-t-hero-room" }, [
      createBaseVNode("div", {
        class: "ic-t-hero-model ic-b-enter-object",
        "data-particles": "grid"
      })
    ], -1))
  ]);
}
const __nuxt_component_1$1 = /* @__PURE__ */ _export_sfc(_sfc_main$4, [["render", _sfc_render$4], ["__scopeId", "data-v-43d43644"]]);
const _sfc_main$3 = {
  props: {
    id: String,
    copy: String,
    reverse: Boolean,
    // the page's footer rests at the bottom of this section
    footer: Boolean
  }
};
const _hoisted_1$1 = ["id"];
const _hoisted_2 = ["innerHTML"];
const _hoisted_3 = { class: "ic-typ-p" };
function _sfc_render$3(_ctx, _cache, $props, $setup, $data, $options) {
  const _component_Motion = Motion;
  const _component_BrandFooter = __nuxt_component_0;
  return openBlock(), createElementBlock("section", {
    id: $props.id,
    class: normalizeClass(["ic-m-section ic-t-row", { "ic-t-row--footer": $props.footer }]),
    "data-aurora": "0.4"
  }, [
    createVNode(_component_Motion, {
      class: normalizeClass(["ic-motion ic-m-row", { "ic-m-row--reverse": $props.reverse }]),
      initial: { opacity: 0, y: 10, scale: 0.9 },
      whileInView: { opacity: 1, y: 0, scale: 1 },
      transition: { duration: 0.5, ease: "easeInOut" }
    }, {
      default: withCtx(() => [
        createBaseVNode("h2", {
          class: "ic-typ-h1",
          innerHTML: _ctx.$t($props.copy + ".title")
        }, null, 8, _hoisted_2),
        createBaseVNode("p", _hoisted_3, toDisplayString(_ctx.$t($props.copy + ".description")), 1)
      ]),
      _: 1
    }, 8, ["class"]),
    renderSlot(_ctx.$slots, "default", {}, void 0, true),
    $props.footer ? (openBlock(), createBlock(_component_BrandFooter, { key: 0 })) : createCommentVNode("", true)
  ], 10, _hoisted_1$1);
}
const __nuxt_component_1 = /* @__PURE__ */ _export_sfc(_sfc_main$3, [["render", _sfc_render$3], ["__scopeId", "data-v-37b8eec5"]]);
const _sfc_main$2 = {};
function _sfc_render$2(_ctx, _cache) {
  const _component_MantleRow = __nuxt_component_1;
  return openBlock(), createBlock(_component_MantleRow, {
    id: "nuclear",
    copy: "mantle.nuclear",
    class: "ic-t-nuclear"
  }, {
    default: withCtx(() => [..._cache[0] || (_cache[0] = [
      createBaseVNode("div", { class: "ic-t-nuclear-room" }, [
        createBaseVNode("div", {
          class: "ic-t-nuclear-model",
          "data-particles": "reactor"
        })
      ], -1)
    ])]),
    _: 1
  });
}
const __nuxt_component_3 = /* @__PURE__ */ _export_sfc(_sfc_main$2, [["render", _sfc_render$2], ["__scopeId", "data-v-5fd5def6"]]);
const _sfc_main$1 = {
  data() {
    return {
      steps: ["reuse", "prevention", "recycling", "energy"],
      // past the first step (the footer's): the loop is seen from too high for its labels, which fade out (as Adiabat's tiers)
      away: false
    };
  },
  mounted() {
    let scroller = document.querySelector("#__nuxt");
    let frame;
    this.onScroll = () => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => {
        this.away = this.$el.getBoundingClientRect().top < -1;
      });
    };
    scroller.addEventListener("scroll", this.onScroll, { passive: true });
  },
  beforeUnmount() {
    document.querySelector("#__nuxt")?.removeEventListener("scroll", this.onScroll);
  }
};
const _hoisted_1 = { class: "ic-typ-label" };
function _sfc_render$1(_ctx, _cache, $props, $setup, $data, $options) {
  const _component_Motion = Motion;
  const _component_MantleRow = __nuxt_component_1;
  return openBlock(), createBlock(_component_MantleRow, {
    id: "waste-to-energy",
    copy: "mantle.waste",
    reverse: "",
    footer: ""
  }, {
    default: withCtx(() => [
      createBaseVNode("div", {
        class: normalizeClass(["ic-t-loop", { "ic-t-loop--away": $data.away }])
      }, [
        _cache[2] || (_cache[2] = createBaseVNode("div", {
          class: "ic-t-loop-stage",
          "data-particles": "loop"
        }, null, -1)),
        (openBlock(true), createElementBlock(Fragment, null, renderList($data.steps, (step, index) => {
          return openBlock(), createBlock(_component_Motion, {
            key: step,
            class: normalizeClass(["ic-t-step", "ic-t-step--" + step]),
            initial: { opacity: 0 },
            whileInView: { opacity: 1 },
            transition: { duration: 0.8, delay: 0.2 + index * 0.15, ease: "easeInOut" }
          }, {
            default: withCtx(() => [
              _cache[0] || (_cache[0] = createBaseVNode("span", { class: "ic-t-leader" }, null, -1)),
              _cache[1] || (_cache[1] = createBaseVNode("span", { class: "ic-t-anchor" }, null, -1)),
              createBaseVNode("span", _hoisted_1, toDisplayString(_ctx.$t(`mantle.waste.steps.${step}`)), 1)
            ]),
            _: 2
          }, 1032, ["class", "transition"]);
        }), 128))
      ], 2),
      _cache[3] || (_cache[3] = createBaseVNode("span", {
        class: "ic-b-step ic-b-step--top",
        "data-snap": ""
      }, null, -1)),
      _cache[4] || (_cache[4] = createBaseVNode("span", {
        class: "ic-b-step ic-b-step--bottom",
        "data-snap": ""
      }, null, -1))
    ]),
    _: 1
  });
}
const __nuxt_component_4 = /* @__PURE__ */ _export_sfc(_sfc_main$1, [["render", _sfc_render$1], ["__scopeId", "data-v-00ea74a6"]]);
const _sfc_main = {
  setup() {
    useHead({
      title: "Mantle | Infracorp",
      titleTemplate: null,
      meta: [
        { hid: "description", name: "description", content: "Mantle is shaping the future of energy, advancing strategic projects across waste-to-energy and nuclear to strengthen energy security, diversify supply and build resilient infrastructure that powers industrial growth." }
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
  const _component_MantleHero = __nuxt_component_1$1;
  const _component_BrandStatement = __nuxt_component_2;
  const _component_MantleNuclear = __nuxt_component_3;
  const _component_MantleWaste = __nuxt_component_4;
  const _component_ScrollingVisualizer = __nuxt_component_1$2;
  return openBlock(), createElementBlock("div", {
    class: "ic-manthica ic-mantle",
    onWheel: _cache[0] || (_cache[0] = withModifiers(() => {
    }, ["stop", "prevent"]))
  }, [
    createVNode(_component_BrandBackground, { namespace: "mantle" }),
    createVNode(_component_MantleHero),
    createVNode(_component_BrandStatement, {
      id: "energy-independence",
      copy: "mantle.statement"
    }),
    createVNode(_component_MantleNuclear),
    createVNode(_component_MantleWaste),
    createVNode(_component_ScrollingVisualizer)
  ], 32);
}
const mantle = /* @__PURE__ */ _export_sfc(_sfc_main, [["render", _sfc_render]]);
export {
  mantle as default
};
