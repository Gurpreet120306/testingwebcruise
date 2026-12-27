const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["./DBkIwTM5.js","./CXJWNocq.js","./entry.DhZvoUUa.css","./DoChJKP1.js","./Render.CtPGPRwi.css"])))=>i.map(i=>d[i]);
import { _ as _export_sfc, d as defineAsyncComponent, e as resolveComponent, b as createElementBlock, o as openBlock, f as createVNode, w as withCtx, h as __nuxt_component_0$2, u as ref, i as howlerExports, j as __vitePreload, a as createBaseVNode, t as toDisplayString } from "#entry";
const ___timestamp = 1793019297129;
const state = {
  ___timestamp,
  "camera~default": { "transform": { "scale": { "x": 1, "y": 1, "z": 1 }, "position": { "x": 0, "y": 0, "z": 20 }, "rotation": { "x": 0, "y": 0, "z": 0 }, "fov": 26, "zoom": 1 }, "___weight": 1 }
};
const _sfc_main$1 = {
  props: {
    // the scene of the page: blink/<namespace>/scene.ts
    namespace: String
  },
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
function _sfc_render$1(_ctx, _cache, $props, $setup, $data, $options) {
  const _component_Render = resolveComponent("Render");
  const _component_ClientOnly = __nuxt_component_0$2;
  return openBlock(), createElementBlock("div", null, [
    createVNode(_component_ClientOnly, null, {
      default: withCtx(() => [
        createVNode(_component_Render, {
          onLoaded: $options.sceneLoaded,
          payload: {
            namespace: $props.namespace,
            state: $data.state,
            alpha: false
          },
          modules: [$props.namespace + "/"],
          "no-worker": true
        }, null, 8, ["onLoaded", "payload", "modules"])
      ]),
      _: 1
    })
  ]);
}
const __nuxt_component_0$1 = /* @__PURE__ */ _export_sfc(_sfc_main$1, [["render", _sfc_render$1]]);
const _sfc_main = {};
const _hoisted_1 = { class: "ic-b-footer" };
const _hoisted_2 = ["innerHTML"];
const _hoisted_3 = {
  target: "_blank",
  href: "https://www.linkedin.com/company/infracorp-s-p-a/",
  class: "ic-btn no-outline"
};
const _hoisted_4 = { class: "ic-b-footer-col" };
const _hoisted_5 = ["href"];
const _hoisted_6 = ["href"];
function _sfc_render(_ctx, _cache) {
  return openBlock(), createElementBlock("footer", _hoisted_1, [
    createBaseVNode("p", {
      class: "ic-typ-p",
      innerHTML: _ctx.$t("homeLBTFT.footer.copyright")
    }, null, 8, _hoisted_2),
    createBaseVNode("a", _hoisted_3, toDisplayString(_ctx.$t("homeLBTFT.footer.linkedin")), 1),
    createBaseVNode("div", _hoisted_4, [
      createBaseVNode("a", {
        target: "_blank",
        href: _ctx.$site.iubenda.privacyPolicy,
        class: "ic-btn no-outline"
      }, toDisplayString(_ctx.$t("homeLBTFT.footer.privacyPolicy")), 9, _hoisted_5),
      createBaseVNode("a", {
        target: "_blank",
        href: _ctx.$site.iubenda.cookiePolicy,
        class: "ic-btn no-outline"
      }, toDisplayString(_ctx.$t("homeLBTFT.footer.cookiePolicy")), 9, _hoisted_6)
    ])
  ]);
}
const __nuxt_component_0 = /* @__PURE__ */ _export_sfc(_sfc_main, [["render", _sfc_render], ["__scopeId", "data-v-37b10241"]]);
export {
  __nuxt_component_0 as _,
  __nuxt_component_0$1 as a
};
