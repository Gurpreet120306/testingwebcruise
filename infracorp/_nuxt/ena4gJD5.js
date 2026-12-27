const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["./DBkIwTM5.js","./CXJWNocq.js","./entry.DhZvoUUa.css","./DoChJKP1.js","./Render.CtPGPRwi.css"])))=>i.map(i=>d[i]);
import { _ as _export_sfc, d as defineAsyncComponent, e as resolveComponent, b as createElementBlock, o as openBlock, f as createVNode, w as withCtx, h as __nuxt_component_0$1, u as ref, i as howlerExports, j as __vitePreload, x as publicAssetsURL, a as createBaseVNode, p as withModifiers, t as toDisplayString, F as Fragment, r as renderList, g as createCommentVNode, q as normalizeStyle, n as normalizeClass } from "#entry";
import { _ as __nuxt_component_2 } from "./C60ykdOc.js";
import { M as Motion } from "./_q0Xs_GV.js";
import { _ as __nuxt_component_0$2 } from "./C7z1Tybe.js";
import { _ as __nuxt_component_1$1 } from "./JSYmDBwJ.js";
import { s as snapSections } from "./DaCtgnAZ.js";
import { u as useHead } from "./xJEBQgGx.js";
const ___timestamp = 1793019297129;
const state = {
  ___timestamp,
  "camera~default": { "transform": { "scale": { "x": 1, "y": 1, "z": 1 }, "position": { "x": 0, "y": 0, "z": 20 }, "rotation": { "x": 0, "y": 0, "z": 0 }, "fov": 26, "zoom": 1 }, "___weight": 1 }
};
const _sfc_main$a = {
  components: {
    Render: defineAsyncComponent(() => __vitePreload(() => import("./DBkIwTM5.js").then((n) => n.R), true ? __vite__mapDeps([0,1,2,3,4]) : void 0, import.meta.url))
  },
  data() {
    return {
      state
    };
  },
  methods: {
    loadedCallback() {
      this.$lenisEmitter.emit("loaded");
    },
    sceneLoaded() {
      this.loadedCallback();
      this.sceneReady = true;
      this.enter();
    },
    // the scene is up and the loader gone: the hero makes its entrance (assets/css/brand-page.scss, and the scenes that
    // watch body.ic-b-ready)
    enter() {
      if (this.sceneReady && window.icLoaderHidden) {
        document.body.classList.add("ic-b-ready");
      }
    }
  },
  mounted() {
    window.timeref = window.timeref || ref(0);
    this.loadedCallback();
    this.onLoaderHidden = () => this.enter();
    this.$lenisEmitter.on("loaderHidden", this.onLoaderHidden);
    this.readyTimeout = setTimeout(() => document.body.classList.add("ic-b-ready"), 6e3);
    this.$lenisEmitter.on("currenTime", (e) => {
      window.timeref.value = e.lerpedTimecode;
    });
    new howlerExports.Howl({
      src: "/bg_infracorp.ogg",
      volume: 0.3,
      loop: true,
      autoplay: true
    });
  },
  beforeUnmount() {
    clearTimeout(this.readyTimeout);
    this.$lenisEmitter.off("loaderHidden", this.onLoaderHidden);
    document.body.classList.remove("ic-b-ready");
  }
};
function _sfc_render$a(_ctx, _cache, $props, $setup, $data, $options) {
  const _component_Render = resolveComponent("Render");
  const _component_ClientOnly = __nuxt_component_0$1;
  return openBlock(), createElementBlock("div", null, [
    createVNode(_component_ClientOnly, null, {
      default: withCtx(() => [
        createVNode(_component_Render, {
          onLoaded: $options.sceneLoaded,
          payload: {
            namespace: "manthica",
            state: $data.state,
            alpha: false
          },
          modules: ["manthica/"],
          "no-worker": true
        }, null, 8, ["onLoaded", "payload"])
      ]),
      _: 1
    })
  ]);
}
const __nuxt_component_0 = /* @__PURE__ */ _export_sfc(_sfc_main$a, [["render", _sfc_render$a]]);
const _imports_0$1 = publicAssetsURL("/brands/manthica/logo.svg");
const _sfc_main$9 = {
  methods: {
    scrollTo(selector) {
      this.$scrollTo(document.querySelector(selector));
    }
  }
};
const _hoisted_1$8 = {
  id: "manthica",
  class: "ic-m-hero",
  "data-aurora": "1"
};
const _hoisted_2$8 = { class: "ic-motion ic-m-hero-content" };
const _hoisted_3$8 = ["innerHTML"];
function _sfc_render$9(_ctx, _cache, $props, $setup, $data, $options) {
  return openBlock(), createElementBlock("section", _hoisted_1$8, [
    _cache[2] || (_cache[2] = createBaseVNode("div", {
      class: "ic-m-hero-cloud ic-b-enter-object",
      "data-particles": "cloud"
    }, null, -1)),
    createBaseVNode("div", _hoisted_2$8, [
      _cache[1] || (_cache[1] = createBaseVNode("h1", {
        class: "ic-m-hero-logo ic-b-enter",
        style: { "--enter": "0" }
      }, [
        createBaseVNode("img", {
          src: _imports_0$1,
          width: "620",
          height: "54",
          alt: "Manthica"
        })
      ], -1)),
      createBaseVNode("p", {
        class: "ic-typ-p ic-b-enter",
        style: { "--enter": "1" },
        innerHTML: _ctx.$t("manthica.hero.description")
      }, null, 8, _hoisted_3$8),
      createBaseVNode("a", {
        href: "#onecontext",
        onClick: _cache[0] || (_cache[0] = withModifiers(($event) => $options.scrollTo("#onecontext"), ["prevent"])),
        class: "ic-btn ic-b-enter",
        style: { "--enter": "2" }
      }, toDisplayString(_ctx.$t("manthica.hero.button")), 1)
    ])
  ]);
}
const __nuxt_component_1 = /* @__PURE__ */ _export_sfc(_sfc_main$9, [["render", _sfc_render$9], ["__scopeId", "data-v-36647e1c"]]);
const _sfc_main$8 = {};
const _hoisted_1$7 = {
  id: "onecontext",
  class: "ic-m-section ic-m-onecontext"
};
const _hoisted_2$7 = { class: "ic-m-row" };
const _hoisted_3$7 = { class: "ic-typ-h1" };
const _hoisted_4$6 = { class: "ic-typ-p" };
function _sfc_render$8(_ctx, _cache) {
  return openBlock(), createElementBlock("section", _hoisted_1$7, [
    createBaseVNode("div", _hoisted_2$7, [
      createBaseVNode("h2", _hoisted_3$7, toDisplayString(_ctx.$t("manthica.oneContext.title")), 1),
      createBaseVNode("p", _hoisted_4$6, toDisplayString(_ctx.$t("manthica.oneContext.description")), 1)
    ]),
    _cache[0] || (_cache[0] = createBaseVNode("div", { class: "ic-m-onecontext-room" }, [
      createBaseVNode("div", {
        class: "ic-m-onecontext-map",
        "data-particles": "map"
      })
    ], -1))
  ]);
}
const __nuxt_component_3 = /* @__PURE__ */ _export_sfc(_sfc_main$8, [["render", _sfc_render$8], ["__scopeId", "data-v-7bd43fdb"]]);
const _sfc_main$7 = {};
const _hoisted_1$6 = {
  id: "principles",
  class: "ic-m-section ic-m-principles"
};
const _hoisted_2$6 = ["innerHTML"];
const _hoisted_3$6 = { class: "ic-m-principles-list" };
const _hoisted_4$5 = { class: "ic-typ-label" };
const _hoisted_5$3 = { class: "ic-typ-p" };
function _sfc_render$7(_ctx, _cache) {
  const _component_Motion = Motion;
  return openBlock(), createElementBlock("section", _hoisted_1$6, [
    createVNode(_component_Motion, {
      class: "ic-motion",
      initial: { opacity: 0, y: 10, scale: 0.9 },
      whileInView: { opacity: 1, y: 0, scale: 1 },
      transition: { duration: 0.5, ease: "easeInOut" }
    }, {
      default: withCtx(() => [
        createBaseVNode("h2", {
          class: "ic-typ-h1",
          innerHTML: _ctx.$t("manthica.principles.title")
        }, null, 8, _hoisted_2$6)
      ]),
      _: 1
    }),
    createBaseVNode("ul", _hoisted_3$6, [
      (openBlock(), createElementBlock(Fragment, null, renderList(6, (principle, index) => {
        return createBaseVNode("li", { key: index }, [
          createBaseVNode("h3", _hoisted_4$5, toDisplayString(_ctx.$t(`manthica.principles.items.${index}.title`)), 1),
          createBaseVNode("p", _hoisted_5$3, toDisplayString(_ctx.$t(`manthica.principles.items.${index}.description`)), 1)
        ]);
      }), 64))
    ])
  ]);
}
const __nuxt_component_4 = /* @__PURE__ */ _export_sfc(_sfc_main$7, [["render", _sfc_render$7], ["__scopeId", "data-v-831d7bc8"]]);
const _imports_0 = publicAssetsURL("/brands/manthica/connector.svg");
const _sfc_main$6 = {
  data() {
    return {
      // `section` only for platforms presented further down the page: the others show no Discover button
      platforms: [
        { copy: "infraCore", section: "infracore" },
        { copy: "oneGovernment", section: "onegovernment" },
        { copy: "oneCorporate" }
      ]
    };
  },
  methods: {
    scrollTo(selector) {
      this.$scrollTo(document.querySelector(selector));
    }
  }
};
const _hoisted_1$5 = {
  id: "platforms",
  class: "ic-m-section ic-m-platforms",
  "data-aurora": "0.82"
};
const _hoisted_2$5 = { class: "ic-typ-h1" };
const _hoisted_3$5 = { class: "ic-m-platforms-diagram" };
const _hoisted_4$4 = { class: "ic-m-platforms-list" };
const _hoisted_5$2 = { class: "ic-typ-label ic-m-muted" };
const _hoisted_6$2 = { class: "ic-typ-h2" };
const _hoisted_7$1 = { class: "ic-typ-body" };
const _hoisted_8 = ["href", "onClick"];
const _hoisted_9 = {
  class: "ic-m-platforms-links",
  "aria-hidden": "true"
};
const _hoisted_10 = { class: "ic-m-card ic-m-platforms-base" };
const _hoisted_11 = { class: "ic-typ-h2" };
const _hoisted_12 = { class: "ic-typ-p" };
function _sfc_render$6(_ctx, _cache, $props, $setup, $data, $options) {
  const _component_Motion = Motion;
  return openBlock(), createElementBlock("section", _hoisted_1$5, [
    createVNode(_component_Motion, {
      class: "ic-motion",
      initial: { opacity: 0, y: 10, scale: 0.9 },
      whileInView: { opacity: 1, y: 0, scale: 1 },
      transition: { duration: 0.5, ease: "easeInOut" }
    }, {
      default: withCtx(() => [
        createBaseVNode("h2", _hoisted_2$5, toDisplayString(_ctx.$t("manthica.platforms.title")), 1)
      ]),
      _: 1
    }),
    createBaseVNode("div", _hoisted_3$5, [
      createBaseVNode("div", _hoisted_4$4, [
        (openBlock(true), createElementBlock(Fragment, null, renderList($data.platforms, (platform) => {
          return openBlock(), createElementBlock("div", {
            key: platform.copy,
            class: "ic-m-card ic-m-platform"
          }, [
            createBaseVNode("p", _hoisted_5$2, toDisplayString(_ctx.$t(`manthica.platforms.${platform.copy}.label`)), 1),
            createBaseVNode("h3", _hoisted_6$2, toDisplayString(_ctx.$t(`manthica.platforms.${platform.copy}.title`)), 1),
            createBaseVNode("p", _hoisted_7$1, toDisplayString(_ctx.$t(`manthica.platforms.${platform.copy}.description`)), 1),
            platform.section ? (openBlock(), createElementBlock("a", {
              key: 0,
              href: "#" + platform.section,
              onClick: withModifiers(($event) => $options.scrollTo("#" + platform.section), ["prevent"]),
              class: "ic-btn"
            }, toDisplayString(_ctx.$t(`manthica.platforms.${platform.copy}.button`)), 9, _hoisted_8)) : createCommentVNode("", true)
          ]);
        }), 128))
      ]),
      createBaseVNode("div", _hoisted_9, [
        (openBlock(true), createElementBlock(Fragment, null, renderList($data.platforms, (platform) => {
          return openBlock(), createElementBlock("span", {
            key: platform.copy
          }, [..._cache[0] || (_cache[0] = [
            createBaseVNode("img", {
              src: _imports_0,
              width: "64",
              height: "1",
              alt: ""
            }, null, -1)
          ])]);
        }), 128))
      ]),
      createBaseVNode("div", _hoisted_10, [
        createBaseVNode("h3", _hoisted_11, toDisplayString(_ctx.$t("manthica.platforms.base.title")), 1),
        createBaseVNode("p", _hoisted_12, toDisplayString(_ctx.$t("manthica.platforms.base.description")), 1)
      ])
    ])
  ]);
}
const __nuxt_component_5 = /* @__PURE__ */ _export_sfc(_sfc_main$6, [["render", _sfc_render$6], ["__scopeId", "data-v-5b1d793b"]]);
const _sfc_main$5 = {};
const _hoisted_1$4 = {
  id: "infracore",
  class: "ic-m-section ic-m-infracore",
  "data-aurora": "0.82"
};
const _hoisted_2$4 = { class: "ic-typ-h1" };
const _hoisted_3$4 = { class: "ic-typ-p" };
const _hoisted_4$3 = { class: "ic-m-qualities" };
const _hoisted_5$1 = { class: "ic-typ-label" };
const _hoisted_6$1 = { class: "ic-typ-body" };
function _sfc_render$5(_ctx, _cache) {
  const _component_Motion = Motion;
  return openBlock(), createElementBlock("section", _hoisted_1$4, [
    createVNode(_component_Motion, {
      class: "ic-motion ic-m-infracore-intro",
      initial: { opacity: 0, y: 10, scale: 0.9 },
      whileInView: { opacity: 1, y: 0, scale: 1 },
      transition: { duration: 0.5, ease: "easeInOut" }
    }, {
      default: withCtx(() => [
        createBaseVNode("h2", _hoisted_2$4, toDisplayString(_ctx.$t("manthica.infraCore.title")), 1),
        createBaseVNode("p", _hoisted_3$4, toDisplayString(_ctx.$t("manthica.infraCore.description")), 1)
      ]),
      _: 1
    }),
    createBaseVNode("ul", _hoisted_4$3, [
      (openBlock(), createElementBlock(Fragment, null, renderList(4, (quality, index) => {
        return createBaseVNode("li", { key: index }, [
          createVNode(_component_Motion, {
            class: "ic-motion",
            initial: { opacity: 0, y: 20 },
            whileInView: { opacity: 1, y: 0 },
            transition: { duration: 0.5, delay: index * 0.12, ease: "easeInOut" }
          }, {
            default: withCtx(() => [
              createBaseVNode("h3", _hoisted_5$1, toDisplayString(_ctx.$t(`manthica.infraCore.qualities.${index}.title`)), 1),
              createBaseVNode("p", _hoisted_6$1, toDisplayString(_ctx.$t(`manthica.infraCore.qualities.${index}.description`)), 1)
            ]),
            _: 2
          }, 1032, ["transition"])
        ]);
      }), 64))
    ])
  ]);
}
const __nuxt_component_6 = /* @__PURE__ */ _export_sfc(_sfc_main$5, [["render", _sfc_render$5], ["__scopeId", "data-v-23b8d99b"]]);
const _sfc_main$4 = {};
const _hoisted_1$3 = {
  id: "missions",
  class: "ic-m-section ic-m-missions"
};
const _hoisted_2$3 = ["innerHTML"];
const _hoisted_3$3 = { class: "ic-typ-p" };
const _hoisted_4$2 = { class: "ic-m-missions-list" };
const _hoisted_5 = { class: "ic-typ-label ic-m-muted" };
const _hoisted_6 = { class: "ic-typ-h2" };
const _hoisted_7 = { class: "ic-typ-body" };
function _sfc_render$4(_ctx, _cache) {
  const _component_Motion = Motion;
  return openBlock(), createElementBlock("section", _hoisted_1$3, [
    createVNode(_component_Motion, {
      class: "ic-motion ic-m-missions-intro",
      initial: { opacity: 0, y: 10, scale: 0.9 },
      whileInView: { opacity: 1, y: 0, scale: 1 },
      transition: { duration: 0.5, ease: "easeInOut" }
    }, {
      default: withCtx(() => [
        createBaseVNode("h2", {
          class: "ic-typ-h1 ic-m-missions-title",
          innerHTML: _ctx.$t("manthica.missions.title")
        }, null, 8, _hoisted_2$3),
        createBaseVNode("p", _hoisted_3$3, toDisplayString(_ctx.$t("manthica.missions.description")), 1)
      ]),
      _: 1
    }),
    createBaseVNode("div", _hoisted_4$2, [
      (openBlock(), createElementBlock(Fragment, null, renderList(["developBuild", "managePortfolios"], (mission) => {
        return createBaseVNode("div", {
          key: mission,
          class: "ic-m-card ic-m-mission"
        }, [
          createBaseVNode("p", _hoisted_5, toDisplayString(_ctx.$t(`manthica.missions.${mission}.label`)), 1),
          createBaseVNode("h3", _hoisted_6, toDisplayString(_ctx.$t(`manthica.missions.${mission}.title`)), 1),
          createBaseVNode("p", _hoisted_7, toDisplayString(_ctx.$t(`manthica.missions.${mission}.description`)), 1)
        ]);
      }), 64))
    ])
  ]);
}
const __nuxt_component_7 = /* @__PURE__ */ _export_sfc(_sfc_main$4, [["render", _sfc_render$4], ["__scopeId", "data-v-17ddb7ad"]]);
const _sfc_main$3 = {
  data() {
    return {
      cores: [
        { id: "onecitizen", copy: "oneCitizen" },
        { id: "behavioral-ai", copy: "behavioralAI" },
        { id: "state-digital-twin", copy: "stateDigitalTwin" },
        { id: "human-expert-in-the-loop", copy: "humanExpert" }
      ]
    };
  },
  methods: {
    scrollTo(selector) {
      this.$scrollTo(document.querySelector(selector));
    }
  }
};
const _hoisted_1$2 = {
  id: "onegovernment",
  class: "ic-m-section ic-m-onegovernment",
  "data-aurora": "0.82"
};
const _hoisted_2$2 = { class: "ic-typ-h1" };
const _hoisted_3$2 = ["innerHTML"];
const _hoisted_4$1 = ["href", "onClick"];
function _sfc_render$3(_ctx, _cache, $props, $setup, $data, $options) {
  const _component_Motion = Motion;
  return openBlock(), createElementBlock("section", _hoisted_1$2, [
    createVNode(_component_Motion, {
      class: "ic-motion ic-m-onegovernment-intro",
      initial: { opacity: 0, y: 10, scale: 0.9 },
      whileInView: { opacity: 1, y: 0, scale: 1 },
      transition: { duration: 0.5, ease: "easeInOut" }
    }, {
      default: withCtx(() => [
        createBaseVNode("h2", _hoisted_2$2, toDisplayString(_ctx.$t("manthica.oneGovernment.title")), 1),
        createBaseVNode("p", {
          class: "ic-typ-p",
          innerHTML: _ctx.$t("manthica.oneGovernment.description")
        }, null, 8, _hoisted_3$2),
        createBaseVNode("nav", null, [
          (openBlock(true), createElementBlock(Fragment, null, renderList($data.cores, (core) => {
            return openBlock(), createElementBlock("a", {
              key: core.id,
              href: "#" + core.id,
              onClick: withModifiers(($event) => $options.scrollTo("#" + core.id), ["prevent"]),
              class: "ic-btn no-icon"
            }, toDisplayString(_ctx.$t(`manthica.${core.copy}.title`)), 9, _hoisted_4$1);
          }), 128))
        ])
      ]),
      _: 1
    })
  ]);
}
const __nuxt_component_8 = /* @__PURE__ */ _export_sfc(_sfc_main$3, [["render", _sfc_render$3], ["__scopeId", "data-v-2509f486"]]);
const _sfc_main$2 = {
  props: {
    id: String,
    copy: String,
    particles: String,
    width: Number,
    height: Number,
    align: {
      type: String,
      default: "left"
    }
  }
};
const _hoisted_1$1 = ["id"];
const _hoisted_2$1 = ["data-particles"];
const _hoisted_3$1 = { class: "ic-typ-feature-title" };
const _hoisted_4 = { class: "ic-typ-p" };
function _sfc_render$2(_ctx, _cache, $props, $setup, $data, $options) {
  const _component_Motion = Motion;
  return openBlock(), createElementBlock("section", {
    id: $props.id,
    class: normalizeClass(["ic-m-core", "ic-m-core--" + $props.align]),
    "data-aurora": "0.82"
  }, [
    createBaseVNode("div", {
      class: "ic-m-core-model",
      "data-particles": $props.particles,
      style: normalizeStyle({
        "--w": $props.width,
        "--h": $props.height,
        "--width": $props.width + "px",
        "--height": $props.height + "px",
        "--aspect": $props.width / $props.height
      })
    }, null, 12, _hoisted_2$1),
    createVNode(_component_Motion, {
      class: "ic-motion ic-m-core-copy",
      initial: { opacity: 0, y: 10, scale: 0.9 },
      whileInView: { opacity: 1, y: 0, scale: 1 },
      transition: { duration: 0.5, ease: "easeInOut" }
    }, {
      default: withCtx(() => [
        createBaseVNode("h2", _hoisted_3$1, toDisplayString(_ctx.$t($props.copy + ".title")), 1),
        createBaseVNode("p", _hoisted_4, toDisplayString(_ctx.$t($props.copy + ".description")), 1)
      ]),
      _: 1
    })
  ], 10, _hoisted_1$1);
}
const __nuxt_component_9 = /* @__PURE__ */ _export_sfc(_sfc_main$2, [["render", _sfc_render$2], ["__scopeId", "data-v-f826a69e"]]);
const _sfc_main$1 = {};
const _hoisted_1 = {
  id: "sovereign",
  class: "ic-m-sovereign"
};
const _hoisted_2 = ["innerHTML"];
const _hoisted_3 = ["innerHTML"];
function _sfc_render$1(_ctx, _cache) {
  const _component_Motion = Motion;
  const _component_ManthicaFooter = __nuxt_component_0$2;
  return openBlock(), createElementBlock("section", _hoisted_1, [
    createVNode(_component_Motion, {
      class: "ic-motion ic-m-sovereign-content",
      initial: { opacity: 0, y: 10, scale: 0.9 },
      whileInView: { opacity: 1, y: 0, scale: 1 },
      transition: { duration: 0.5, ease: "easeInOut" }
    }, {
      default: withCtx(() => [
        createBaseVNode("h2", {
          class: "ic-typ-h1",
          innerHTML: _ctx.$t("manthica.sovereign.title")
        }, null, 8, _hoisted_2),
        createBaseVNode("p", {
          class: "ic-typ-p",
          innerHTML: _ctx.$t("manthica.sovereign.description")
        }, null, 8, _hoisted_3)
      ]),
      _: 1
    }),
    createVNode(_component_ManthicaFooter)
  ]);
}
const __nuxt_component_10 = /* @__PURE__ */ _export_sfc(_sfc_main$1, [["render", _sfc_render$1], ["__scopeId", "data-v-2a97f5da"]]);
const _sfc_main = {
  setup() {
    useHead({
      title: "Manthica | Infracorp",
      titleTemplate: null,
      meta: [
        { hid: "description", name: "description", content: "Manthica is Infracorp’s artificial intelligence lab, developing solutions for governments, infrastructure and enterprises through an independent orchestration platform." }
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
  const _component_ManthicaBackground = __nuxt_component_0;
  const _component_ManthicaHero = __nuxt_component_1;
  const _component_BrandStatement = __nuxt_component_2;
  const _component_ManthicaOneContext = __nuxt_component_3;
  const _component_ManthicaPrinciples = __nuxt_component_4;
  const _component_ManthicaPlatforms = __nuxt_component_5;
  const _component_ManthicaInfraCore = __nuxt_component_6;
  const _component_ManthicaMissions = __nuxt_component_7;
  const _component_ManthicaOneGovernment = __nuxt_component_8;
  const _component_ManthicaCore = __nuxt_component_9;
  const _component_ManthicaSovereign = __nuxt_component_10;
  const _component_ScrollingVisualizer = __nuxt_component_1$1;
  return openBlock(), createElementBlock("div", {
    class: "ic-manthica",
    onWheel: _cache[0] || (_cache[0] = withModifiers(() => {
    }, ["stop", "prevent"]))
  }, [
    createVNode(_component_ManthicaBackground),
    createVNode(_component_ManthicaHero),
    createVNode(_component_BrandStatement, {
      id: "single-workspace",
      copy: "manthica.statement"
    }),
    createVNode(_component_ManthicaOneContext),
    createVNode(_component_ManthicaPrinciples),
    createVNode(_component_ManthicaPlatforms),
    createVNode(_component_ManthicaInfraCore),
    createVNode(_component_ManthicaMissions),
    createVNode(_component_ManthicaOneGovernment),
    createVNode(_component_ManthicaCore, {
      id: "onecitizen",
      copy: "manthica.oneCitizen",
      particles: "onecitizen",
      width: 230,
      height: 670
    }),
    createVNode(_component_ManthicaCore, {
      id: "behavioral-ai",
      copy: "manthica.behavioralAI",
      particles: "behavioral",
      width: 426,
      height: 600,
      align: "right"
    }),
    createVNode(_component_ManthicaCore, {
      id: "state-digital-twin",
      copy: "manthica.stateDigitalTwin",
      particles: "italy",
      width: 626,
      height: 640
    }),
    createVNode(_component_ManthicaCore, {
      id: "human-expert-in-the-loop",
      copy: "manthica.humanExpert",
      particles: "head",
      width: 466,
      height: 660,
      align: "right"
    }),
    createVNode(_component_ManthicaSovereign),
    createVNode(_component_ScrollingVisualizer)
  ], 32);
}
const manthica = /* @__PURE__ */ _export_sfc(_sfc_main, [["render", _sfc_render]]);
export {
  manthica as default
};
