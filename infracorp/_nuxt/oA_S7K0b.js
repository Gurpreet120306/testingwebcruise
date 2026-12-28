const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["./DBkIwTM5.js","./CXJWNocq.js","./entry.DhZvoUUa.css","./DoChJKP1.js","./Render.CtPGPRwi.css","./DgMwaBu5.js","./9B9uxemH.js","./VTeJSu5T.js"])))=>i.map(i=>d[i]);
import { _ as _export_sfc, d as defineAsyncComponent, e as resolveComponent, b as createElementBlock, o as openBlock, f as createVNode, w as withCtx, c as createBlock, P as PageRouteSymbol, g as createCommentVNode, h as __nuxt_component_0$3, j as __vitePreload, a as createBaseVNode, k as Transition, l as resolveDirective, m as withDirectives, n as normalizeClass, p as withModifiers, t as toDisplayString, q as normalizeStyle, u as ref, v as createTextVNode, x as publicAssetsURL, y as vModelText, F as Fragment, r as renderList, z as unref, A as horizons } from "#entry";
import { h as homeState } from "./VTeJSu5T.js";
import { g as getReactivePropertyAsync } from "./DgMwaBu5.js";
import { M as Motion } from "./_q0Xs_GV.js";
import { _ as __nuxt_component_1$1 } from "./JSYmDBwJ.js";
const clampProjectProgress = (value) => Math.max(0, Math.min(1, value));
const easeProjectStep = (value) => {
  const progress = clampProjectProgress(value);
  return progress * progress * (3 - 2 * progress);
};
const projectCircleHandoff = (timecode) => easeProjectStep((timecode - 3.16) / 0.28);
const _sfc_main$b = {
  name: "Blink",
  components: {
    Render: defineAsyncComponent(() => __vitePreload(() => import("./DBkIwTM5.js").then((n) => n.R), true ? __vite__mapDeps([0,1,2,3,4]) : void 0, import.meta.url))
    //Studio : defineAsyncComponent(()=>import('~/engine/rw/Studio.vue')),
  },
  data() {
    return {
      studio: false,
      state: homeState
    };
  },
  methods: {
    loadedCallback() {
      this.$lenisEmitter.emit("loaded");
      const scrollTimecode = 1 + document.getElementById("__nuxt").scrollTop / window.innerHeight;
      this.$refs.render?.dispatchEvent("project-circle-handoff", {
        opacity: 1 - projectCircleHandoff(scrollTimecode)
      });
    },
    handleTimecodeEditor(v) {
      this.$lenisEmitter.emit("timecode", v);
    }
  },
  mounted() {
    if (document) {
      setTimeout(() => {
      }, 500);
      this.loadedCallback();
      this.$lenisEmitter.on("mostViewable", (e) => {
        if (e.lerpedTimecode > 1) {
          this.$refs.render?.dispatchEvent("timecode", {
            timecode: Math.round(e.lerpedTimecode)
          });
        } else {
          this.$refs.render?.dispatchEvent("timecode", {
            timecode: e.lerpedTimecode
          });
        }
      });
      let previousEarthOpacity = 1;
      this.$lenisEmitter.on("currenTime", (e) => {
        if (!window.location.href.includes("?no-worker")) {
          window.timeref.value = e.lerpedTimecode;
        }
        const opacity = 1 - projectCircleHandoff(e.scrollTimecode);
        if (opacity !== previousEarthOpacity && this.$refs.render) {
          this.$refs.render.dispatchEvent("project-circle-handoff", { opacity });
          previousEarthOpacity = opacity;
        }
      });
    }
  }
};
function _sfc_render$a(_ctx, _cache, $props, $setup, $data, $options) {
  const _component_Render = resolveComponent("Render");
  const _component_ClientOnly = __nuxt_component_0$3;
  return openBlock(), createElementBlock("div", null, [
    createVNode(_component_ClientOnly, null, {
      default: withCtx(() => [
        true ? (openBlock(), createBlock(_component_Render, {
          key: 0,
          onRoute: _ctx.handleRouteChange,
          onTimecode: $options.handleTimecodeEditor,
          ref: "render",
          onLoaded: $options.loadedCallback,
          payload: {
            namespace: "infracorp",
            state: $data.state,
            alpha: false,
            route: (_ctx._.provides[PageRouteSymbol] || _ctx.$route).path
          },
          modules: ["view/"],
          "no-worker": true
        }, null, 8, ["onRoute", "onTimecode", "onLoaded", "payload"])) : createCommentVNode("", true)
      ]),
      _: 1
    }),
    createBaseVNode("canvas", { class: "deep-sea-drift", "aria-hidden": "true" }, null, -1)
  ]);
}
const __nuxt_component_0$2 = /* @__PURE__ */ _export_sfc(_sfc_main$b, [["render", _sfc_render$a]]);
const _sfc_main$a = {
  props: ["timecode"],
  data() {
    return {
      ss: false
    };
  },
  mounted() {
    this.$lenisEmitter.on("ss_open", () => {
      this.ss = true;
    });
    this.$lenisEmitter.on("ss_close_self", () => {
      this.ss = false;
    });
  }
};
const _hoisted_1$9 = {
  key: 0,
  class: "ic-scroll-down"
};
function _sfc_render$9(_ctx, _cache, $props, $setup, $data, $options) {
  return openBlock(), createBlock(Transition, null, {
    default: withCtx(() => [
      $props.timecode < 10 && $data.ss == false ? (openBlock(), createElementBlock("div", _hoisted_1$9, [..._cache[0] || (_cache[0] = [
        createBaseVNode("div", { class: "ic-scroll-down-mouse" }, [
          createBaseVNode("div", { class: "ic-scroll-down-mouse-inner" })
        ], -1)
      ])])) : createCommentVNode("", true)
    ]),
    _: 1
  });
}
const __nuxt_component_0$1 = /* @__PURE__ */ _export_sfc(_sfc_main$a, [["render", _sfc_render$9], ["__scopeId", "data-v-4ef82411"]]);
const _sfc_main$9 = {
  data() {
    return {
      chromeIos: false,
      maxTimecode: 0,
      loaded: false,
      timecode: 0
    };
  },
  computed: {
    computedTimecode() {
      let t = Math.round(this.timecode);
      if (isNaN(t)) {
        return 0;
      }
      return t;
    }
  },
  methods: {
    scrollTo(url) {
      this.$scrollTo(document.querySelector(url));
    }
  },
  mounted() {
    this.chromeIos = navigator.userAgent.indexOf("CriOS") >= 0;
    this.$lenisEmitter.on("mostViewable", (e) => {
      this.timecode = e.lerpedTimecode;
      this.maxTimecode = Math.max(this.maxTimecode, this.timecode);
    });
    this.$snap.addElement(this.$el);
    this.$lenisEmitter.on("loaded", () => {
      this.loaded = true;
    });
  }
};
const _hoisted_1$8 = {
  id: "home",
  "data-timecode": "1"
};
const _hoisted_2$7 = ["data-timecode"];
const _hoisted_3$7 = ["innerHTML"];
const _hoisted_4$7 = ["data-disappear-timecode", "innerHTML"];
const _hoisted_5$5 = ["data-disappear-timecode"];
const _hoisted_6$5 = {
  key: 0,
  class: "ic-header-gradient"
};
function _sfc_render$8(_ctx, _cache, $props, $setup, $data, $options) {
  const _component_HomeMouse = __nuxt_component_0$1;
  const _directive_animate = resolveDirective("animate");
  return openBlock(), createElementBlock("div", _hoisted_1$8, [
    createBaseVNode("div", {
      class: normalizeClass(["ic-fh-section", {
        animated: $data.loaded
      }])
    }, null, 2),
    createBaseVNode("div", {
      "data-timecode": $options.computedTimecode,
      class: "ic-h1-wrap"
    }, [
      createBaseVNode("h1", {
        class: normalizeClass([{
          chromeIos: $data.chromeIos,
          no_anim: $data.maxTimecode >= 2
        }, "ic-typ-h1"]),
        innerHTML: _ctx.$t("homeHeader.title")
      }, null, 10, _hoisted_3$7),
      createBaseVNode("div", {
        class: normalizeClass({
          no_anim: $data.maxTimecode >= 2
        })
      }, [
        createBaseVNode("div", null, [
          createBaseVNode("p", {
            "data-disappear-timecode": $options.computedTimecode,
            class: "ic-typ-p",
            innerHTML: _ctx.$t("homeHeader.description")
          }, null, 8, _hoisted_4$7),
          createBaseVNode("a", {
            onClick: _cache[0] || (_cache[0] = withModifiers(($event) => $options.scrollTo("#horizons"), ["prevent"])),
            "data-disappear-timecode": $options.computedTimecode,
            href: "/",
            class: "ic-btn"
          }, toDisplayString(_ctx.$t("homeHeader.button")), 9, _hoisted_5$5)
        ])
      ], 2)
    ], 8, _hoisted_2$7),
    createVNode(_component_HomeMouse, { timecode: $data.timecode }, null, 8, ["timecode"]),
    $data.timecode < 4 ? withDirectives((openBlock(), createElementBlock("div", _hoisted_6$5, null, 512)), [
      [_directive_animate, "header-gradient-disappear"]
    ]) : createCommentVNode("", true)
  ]);
}
const __nuxt_component_1 = /* @__PURE__ */ _export_sfc(_sfc_main$9, [["render", _sfc_render$8], ["__scopeId", "data-v-765fa2a4"]]);
const _sfc_main$8 = {
  props: {
    projectStage: String
  },
  mounted() {
    if (this.projectStage === "cards") {
      this.$el.snap = false;
    }
    this.$snap.addElement(this.$el);
  }
};
function _sfc_render$7(_ctx, _cache, $props, $setup, $data, $options) {
  return openBlock(), createElementBlock("div", {
    class: normalizeClass([
      "ic-fh-section ic-scroll-filler",
      $props.projectStage && "project-scroll-" + $props.projectStage
    ])
  }, null, 2);
}
const __nuxt_component_2 = /* @__PURE__ */ _export_sfc(_sfc_main$8, [["render", _sfc_render$7], ["__scopeId", "data-v-458c9b24"]]);
const initialProjectCard = Math.floor(horizons.length / 2);
const projectExitStart = 5.64;
const projectCardsCollapsed = 6.04;
const projectCircleMergeStart = 6.14;
const projectCircleMergeEnd = 6.42;
const projectDeckEnd = 6.59;
const _sfc_main$7 = {
  data() {
    return {
      settingsProperty: void 0,
      timeref: void 0,
      projectTimecode: 0,
      skipProjectDeck: false,
      projectTurn: 0
    };
  },
  computed: {
    activeProjectCard() {
      return ((initialProjectCard + this.projectTurn) % horizons.length + horizons.length) % horizons.length;
    },
    projectSplitProgress() {
      if (this.projectTimecode >= projectCircleMergeStart) {
        return easeProjectStep((projectCircleMergeEnd - this.projectTimecode)
          / (projectCircleMergeEnd - projectCircleMergeStart));
      }
      return easeProjectStep((this.projectTimecode - 3.38) / 0.62);
    },
    projectCardProgress() {
      const progress = this.projectTimecode >= projectExitStart
        ? clampProjectProgress((projectCardsCollapsed - this.projectTimecode)
          / (projectCardsCollapsed - projectExitStart))
        : clampProjectProgress((this.projectTimecode - 4) / 1.52);
      return progress + progress ** 2 * (1 - progress);
    },
    projectDeckOpacity() {
      if (this.skipProjectDeck) return 0;
      return projectCircleHandoff(this.projectTimecode)
        * (1 - easeProjectStep((this.projectTimecode - projectCircleMergeEnd)
          / (projectDeckEnd - projectCircleMergeEnd)));
    }
  },
  methods: {
    updateProjectTimecode({ scrollTimecode, skipProjectDeck }) {
      this.projectTimecode = scrollTimecode;
      this.skipProjectDeck = skipProjectDeck;
      if (scrollTimecode < 4 || scrollTimecode >= projectDeckEnd) {
        this.projectTurn = 0;
      }
    },
    stepProjectCard(direction) {
      this.projectTurn += direction;
    },
    selectProjectCard(id, slot) {
      if (slot === 0) {
        this.$scrollTo(document.getElementById(id));
      } else if (Math.abs(slot) === 1) {
        this.stepProjectCard(slot);
      }
    }
  },
  beforeUnmount() {
    this.$lenisEmitter.off("currenTime", this.updateProjectTimecode);
  },
  async mounted() {
    if (document) {
      this.$snap.addElement(this.$el);
      this.$lenisEmitter.on("currenTime", this.updateProjectTimecode);
      if (!window.location.href.includes("?no-worker")) {
        const { overrideStorage, startTracking, reactiveSchema } = await __vitePreload(async () => {
          const { overrideStorage: overrideStorage2, startTracking: startTracking2, reactiveSchema: reactiveSchema2 } = await import("./DgMwaBu5.js").then((n) => n.D);
          return { overrideStorage: overrideStorage2, startTracking: startTracking2, reactiveSchema: reactiveSchema2 };
        }, true ? __vite__mapDeps([5,1,2]) : void 0, import.meta.url);
        const { settingsScheme } = await __vitePreload(async () => {
          const { settingsScheme: settingsScheme2 } = await import("./9B9uxemH.js").then((n) => n.bP);
          return { settingsScheme: settingsScheme2 };
        }, true ? __vite__mapDeps([6,5,1,2,7]) : void 0, import.meta.url);
        overrideStorage({
          setItem: (value) => {
          },
          getItem: () => {
            let defaultValue = "{}";
            defaultValue = JSON.stringify(homeState);
            {
              return defaultValue;
            }
          }
        });
        window.timeref = window.timeref || ref(0);
        let settingsReactive = reactiveSchema(settingsScheme, "settings");
        settingsReactive._wrapTimeline(window.timeref);
        this.timeref = window.timeref;
        startTracking();
      } else {
        window.timeref = window.timeref || ref(0);
      }
      this.settingsProperty = await getReactivePropertyAsync("settings");
    }
  }
};
const _hoisted_1$6 = {
  id: "horizons",
  "data-timecode": "3"
};
const _hoisted_2$6 = ["innerHTML"];
const _hoisted_3$6 = ["innerHTML"];
const _hoisted_4$6 = { ref: "second_step" };
function _sfc_render$6(_ctx, _cache, $props, $setup, $data, $options) {
  const progress = $options.projectCardProgress;
  const deckOpacity = $options.projectDeckOpacity;
  const closing = $data.projectTimecode >= projectExitStart;
  const cardsReady = progress > 0.96 && !closing;
  return openBlock(), createElementBlock("div", _hoisted_1$6, [
    $data.settingsProperty && $data.timeref > 1 ? (openBlock(), createElementBlock("div", {
      key: 0,
      class: "ic-ovfh-text",
      style: normalizeStyle({
        "--progress": $data.settingsProperty.ovfhProgress,
        "--y": $data.settingsProperty.ovfhY,
        "--opacity": $options.skipProjectDeck || closing ? 0
          : $data.settingsProperty.ovfhOpacity * (1 - easeProjectStep(progress / 0.32))
      })
    }, [
      createBaseVNode("h1", {
        class: "ic-typ-h1",
        innerHTML: _ctx.$t("homeOVFH.title")
      }, null, 8, _hoisted_2$6),
      createBaseVNode("p", {
        class: "ic-typ-p",
        innerHTML: _ctx.$t("homeOVFH.description")
      }, null, 8, _hoisted_3$6)
    ], 4)) : createCommentVNode("", true),
    createBaseVNode("div", _hoisted_4$6, null, 512),
    deckOpacity > 0 ? (openBlock(), createElementBlock("nav", {
        class: normalizeClass([
          "project-deck",
          cardsReady && "project-deck--ready",
          closing && "project-deck--closing"
        ]),
        "aria-label": "Explore our projects",
        inert: !cardsReady,
        style: normalizeStyle({
          "--deck-progress": progress,
          "--split-progress": $options.projectSplitProgress,
          "--deck-opacity": deckOpacity,
          "--card-content": easeProjectStep((progress - 0.52) / 0.48),
          "--fan-progress": easeProjectStep((progress - 0.12) / 0.88),
          "--project-turn-angle": $data.projectTurn * (360 / horizons.length) + "deg"
        })
      }, [
      ...horizons.map((project, index) => {
        const introSlot = index - initialProjectCard;
        const slot = (index - $options.activeProjectCard + horizons.length + initialProjectCard)
          % horizons.length - initialProjectCard;
        const ringSlot = closing ? slot : introSlot;
        const active = slot === 0;
        const adjacent = Math.abs(slot) === 1;
        return createBaseVNode("a", {
          key: project.id,
          class: normalizeClass([
            "project-deck__card",
            active && "project-deck__card--front",
            adjacent && "project-deck__card--adjacent"
          ]),
          href: "#" + project.id,
          role: adjacent ? "button" : undefined,
          tabindex: cardsReady && (active || adjacent) ? 0 : -1,
          "aria-label": adjacent ? "Show " + project.name : project.name,
          "aria-describedby": active ? "project-description-" + project.id : undefined,
          "aria-hidden": active || adjacent ? undefined : "true",
          onClick: withModifiers(() => $options.selectProjectCard(project.id, slot), ["prevent"]),
          onKeydown: (event) => {
            if (adjacent && event.key === " ") {
              event.preventDefault();
              $options.selectProjectCard(project.id, slot);
            }
          },
          style: normalizeStyle({
            "--ring-slot": ringSlot,
            "--project-base-angle": introSlot * (360 / horizons.length) + "deg",
            "--ring-delay": Math.abs(ringSlot) * 0.12,
            "--ring-center": ringSlot === 0 ? 1 : 0
          })
        }, [
          createBaseVNode("span", { class: "project-deck__face" }, [
            createBaseVNode("strong", { class: "project-deck__label" }, project.name),
            createBaseVNode("span", {
              class: "project-deck__description",
              id: "project-description-" + project.id
            }, _ctx.$t(project.copy + ".description")),
            createBaseVNode("span", { class: "project-deck__arrow", "aria-hidden": "true" }, "↗")
          ])
        ], 16);
      }),
      createBaseVNode("div", { class: "project-deck__controls" }, [
        createBaseVNode("button", {
          type: "button", "aria-label": "Previous project", disabled: !cardsReady,
          onClick: () => $options.stepProjectCard(-1)
        }, "←", 16),
        createBaseVNode("span", { class: "project-deck__status", "aria-live": "polite" },
          horizons[$options.activeProjectCard].name, 1),
        createBaseVNode("button", {
          type: "button", "aria-label": "Next project", disabled: !cardsReady,
          onClick: () => $options.stepProjectCard(1)
        }, "→", 16)
      ])
      ], 16)) : createCommentVNode("", true)
  ]);
}
const __nuxt_component_3 = /* @__PURE__ */ _export_sfc(_sfc_main$7, [["render", _sfc_render$6]]);
const _sfc_main$6 = {
  props: {
    id: String,
    copy: String,
    site: String,
    // the brand's page on the group site, for brands without a site of their own
    path: String,
    align: {
      type: String,
      default: "left"
    }
  },
  mounted() {
    this.$snap.addElement(this.$el);
  }
};
const _hoisted_1$5 = ["id"];
const _hoisted_2$5 = ["innerHTML"];
const _hoisted_3$5 = ["innerHTML"];
const _hoisted_4$5 = ["href"];
function _sfc_render$5(_ctx, _cache, $props, $setup, $data, $options) {
  const _component_Motion = Motion;
  const _directive_animate = resolveDirective("animate");
  return openBlock(), createElementBlock("div", {
    id: $props.id,
    class: normalizeClass(["ic-fh-particles-section", "ic-fh-particles-section--" + $props.align])
  }, [
    createVNode(_component_Motion, {
      class: "ic-motion",
      initial: { opacity: 0, y: 10, scale: 0.9 },
      whileInView: { opacity: 1, y: 0, scale: 1 },
      transition: { duration: 0.5, ease: "easeInOut" }
    }, {
      default: withCtx(() => [
        withDirectives(createBaseVNode("h2", {
          class: "ic-typ-feature-title",
          innerHTML: _ctx.$t($props.copy + ".title")
        }, null, 8, _hoisted_2$5), [
          [_directive_animate, "slide-up-viewport"]
        ]),
        withDirectives(createBaseVNode("p", {
          class: "ic-typ-p",
          innerHTML: _ctx.$t($props.copy + ".description")
        }, null, 8, _hoisted_3$5), [
          [_directive_animate, "slide-down-viewport"]
        ]),
        $props.site || $props.path ? withDirectives((openBlock(), createElementBlock("a", {
          key: 0,
          href: $props.site ? _ctx.$siteUrl($props.site, "/") : $props.path,
          class: "ic-btn"
        }, [
          createTextVNode(toDisplayString(_ctx.$t($props.copy + ".button")), 1)
        ], 8, _hoisted_4$5)), [
          [_directive_animate, "slide-down-viewport"]
        ]) : createCommentVNode("", true)
      ]),
      _: 1
    })
  ], 10, _hoisted_1$5);
}
const __nuxt_component_4 = /* @__PURE__ */ _export_sfc(_sfc_main$6, [["render", _sfc_render$5], ["__scopeId", "data-v-0dca1216"]]);
const _sfc_main$5 = {
  mounted() {
    this.$snap.addElement(this.$el);
    this.$el.snapFN = () => {
      this.$el.snap = innerWidth > 1e3;
    };
    this.$el.snapFN();
    window.addEventListener("resize", () => {
      this.$el.snapFN();
    });
  }
};
const _hoisted_1$4 = { id: "from-visions-to-lasting-value" };
const _hoisted_2$4 = { class: "ic-fh-section" };
const _hoisted_3$4 = { class: "ic-typ-h1" };
const _hoisted_4$4 = ["innerHTML"];
const _hoisted_5$4 = { class: "ic-card-wrapper" };
const _hoisted_6$4 = { class: "ic-card-content" };
const _hoisted_7$4 = { class: "ic-typ-p--small" };
const _hoisted_8$4 = { class: "ic-card-content" };
const _hoisted_9$4 = { class: "ic-typ-p--small" };
const _hoisted_10$4 = { class: "ic-card-content" };
const _hoisted_11$3 = { class: "ic-typ-p--small" };
const _hoisted_12$2 = { class: "ic-card-content" };
const _hoisted_13$2 = { class: "ic-typ-p--small" };
function _sfc_render$4(_ctx, _cache, $props, $setup, $data, $options) {
  const _component_Motion = Motion;
  const _directive_animate = resolveDirective("animate");
  return openBlock(), createElementBlock("div", _hoisted_1$4, [
    createBaseVNode("div", _hoisted_2$4, [
      createVNode(_component_Motion, {
        class: "ic-motion",
        initial: { opacity: 0, y: 10, scale: 0.9 },
        whileInView: { opacity: 1, y: 0, scale: 1 },
        transition: { duration: 0.5, ease: "easeInOut" }
      }, {
        default: withCtx(() => [
          withDirectives((openBlock(), createElementBlock("h1", _hoisted_3$4, [
            createTextVNode(toDisplayString(_ctx.$t("homeFVTV.title")), 1)
          ])), [
            [_directive_animate, "slide-up-viewport"]
          ]),
          withDirectives(createBaseVNode("p", {
            class: "ic-typ-p",
            innerHTML: _ctx.$t("homeFVTV.description")
          }, null, 8, _hoisted_4$4), [
            [_directive_animate, "slide-down-viewport"]
          ])
        ]),
        _: 1
      }),
      withDirectives((openBlock(), createElementBlock("div", _hoisted_5$4, [
        createVNode(_component_Motion, {
          class: "ic-motion",
          initial: { opacity: 0, y: 10, scale: 0.9 },
          whileInView: { opacity: 1, y: 0, scale: 1 },
          transition: { duration: 0.5, ease: "easeInOut" }
        }, {
          default: withCtx(() => [
            createBaseVNode("div", _hoisted_6$4, [
              createBaseVNode("h3", null, toDisplayString(_ctx.$t("homeFVTV.define.title")), 1),
              createBaseVNode("p", _hoisted_7$4, toDisplayString(_ctx.$t("homeFVTV.define.description")), 1)
            ])
          ]),
          _: 1
        }),
        _cache[0] || (_cache[0] = createBaseVNode("svg", {
          width: "32",
          height: "9",
          viewBox: "0 0 32 9",
          fill: "none",
          xmlns: "http://www.w3.org/2000/svg"
        }, [
          createBaseVNode("path", {
            d: "M31.3536 4.85355C31.5488 4.65829 31.5488 4.34171 31.3536 4.14645L28.1716 0.964466C27.9763 0.769204 27.6597 0.769204 27.4645 0.964466C27.2692 1.15973 27.2692 1.47631 27.4645 1.67157L30.2929 4.5L27.4645 7.32843C27.2692 7.52369 27.2692 7.84027 27.4645 8.03553C27.6597 8.2308 27.9763 8.2308 28.1716 8.03553L31.3536 4.85355ZM0 4.5V5H31V4.5V4H0V4.5Z",
            fill: "#1E9DD4"
          })
        ], -1)),
        createVNode(_component_Motion, {
          class: "ic-motion",
          initial: { opacity: 0, y: 10, scale: 0.9 },
          whileInView: { opacity: 1, y: 0, scale: 1 },
          transition: { duration: 0.5, ease: "easeInOut" }
        }, {
          default: withCtx(() => [
            createBaseVNode("div", _hoisted_8$4, [
              createBaseVNode("h3", null, toDisplayString(_ctx.$t("homeFVTV.develop.title")), 1),
              createBaseVNode("p", _hoisted_9$4, toDisplayString(_ctx.$t("homeFVTV.develop.description")), 1)
            ])
          ]),
          _: 1
        }),
        _cache[1] || (_cache[1] = createBaseVNode("svg", {
          width: "32",
          height: "9",
          viewBox: "0 0 32 9",
          fill: "none",
          xmlns: "http://www.w3.org/2000/svg"
        }, [
          createBaseVNode("path", {
            d: "M31.3536 4.85355C31.5488 4.65829 31.5488 4.34171 31.3536 4.14645L28.1716 0.964466C27.9763 0.769204 27.6597 0.769204 27.4645 0.964466C27.2692 1.15973 27.2692 1.47631 27.4645 1.67157L30.2929 4.5L27.4645 7.32843C27.2692 7.52369 27.2692 7.84027 27.4645 8.03553C27.6597 8.2308 27.9763 8.2308 28.1716 8.03553L31.3536 4.85355ZM0 4.5V5H31V4.5V4H0V4.5Z",
            fill: "#1E9DD4"
          })
        ], -1)),
        createVNode(_component_Motion, {
          class: "ic-motion",
          initial: { opacity: 0, y: 10, scale: 0.9 },
          whileInView: { opacity: 1, y: 0, scale: 1 },
          transition: { duration: 0.5, ease: "easeInOut" }
        }, {
          default: withCtx(() => [
            createBaseVNode("div", _hoisted_10$4, [
              createBaseVNode("h3", null, toDisplayString(_ctx.$t("homeFVTV.derisk.title")), 1),
              createBaseVNode("p", _hoisted_11$3, toDisplayString(_ctx.$t("homeFVTV.derisk.description")), 1)
            ])
          ]),
          _: 1
        }),
        _cache[2] || (_cache[2] = createBaseVNode("svg", {
          width: "32",
          height: "9",
          viewBox: "0 0 32 9",
          fill: "none",
          xmlns: "http://www.w3.org/2000/svg"
        }, [
          createBaseVNode("path", {
            d: "M31.3536 4.85355C31.5488 4.65829 31.5488 4.34171 31.3536 4.14645L28.1716 0.964466C27.9763 0.769204 27.6597 0.769204 27.4645 0.964466C27.2692 1.15973 27.2692 1.47631 27.4645 1.67157L30.2929 4.5L27.4645 7.32843C27.2692 7.52369 27.2692 7.84027 27.4645 8.03553C27.6597 8.2308 27.9763 8.2308 28.1716 8.03553L31.3536 4.85355ZM0 4.5V5H31V4.5V4H0V4.5Z",
            fill: "#1E9DD4"
          })
        ], -1)),
        createVNode(_component_Motion, {
          class: "ic-motion",
          initial: { opacity: 0, y: 10, scale: 0.9 },
          whileInView: { opacity: 1, y: 0, scale: 1 },
          transition: { duration: 0.5, ease: "easeInOut" }
        }, {
          default: withCtx(() => [
            createBaseVNode("div", _hoisted_12$2, [
              createBaseVNode("h3", null, toDisplayString(_ctx.$t("homeFVTV.deliver.title")), 1),
              createBaseVNode("p", _hoisted_13$2, toDisplayString(_ctx.$t("homeFVTV.deliver.description")), 1)
            ])
          ]),
          _: 1
        })
      ])), [
        [_directive_animate, "slide-down-viewport"]
      ])
    ])
  ]);
}
const __nuxt_component_6 = /* @__PURE__ */ _export_sfc(_sfc_main$5, [["render", _sfc_render$4], ["__scopeId", "data-v-4764da02"]]);
const _sfc_main$4 = {
  mounted() {
    this.$snap.addElement(this.$el);
    this.$el.snapFN = () => {
      this.$el.snap = innerWidth > 1e3;
    };
    this.$el.snapFN();
    window.addEventListener("resize", () => {
      this.$el.snapFN();
    });
  }
};
const _hoisted_1$3 = { id: "from-visions-to-lasting-value" };
const _hoisted_2$3 = { class: "ic-fh-section" };
const _hoisted_3$3 = ["innerHTML"];
const _hoisted_4$3 = { class: "ic-typ-p" };
const _hoisted_5$3 = { class: "ic-card-wrapper" };
const _hoisted_6$3 = { class: "ic-card-content" };
const _hoisted_7$3 = { class: "ic-typ-p--small" };
const _hoisted_8$3 = { class: "ic-card-content" };
const _hoisted_9$3 = { class: "ic-typ-p--small" };
const _hoisted_10$3 = { class: "ic-card-content" };
const _hoisted_11$2 = { class: "ic-typ-p--small" };
function _sfc_render$3(_ctx, _cache, $props, $setup, $data, $options) {
  const _component_Motion = Motion;
  const _directive_animate = resolveDirective("animate");
  return openBlock(), createElementBlock("div", _hoisted_1$3, [
    createBaseVNode("div", _hoisted_2$3, [
      createVNode(_component_Motion, {
        class: "ic-motion",
        initial: { opacity: 0, y: 10, scale: 0.9 },
        whileInView: { opacity: 1, y: 0, scale: 1 },
        transition: { duration: 0.5, ease: "easeInOut" }
      }, {
        default: withCtx(() => [
          withDirectives(createBaseVNode("h1", {
            class: "ic-typ-h1",
            innerHTML: _ctx.$t("homeHeroes.title")
          }, null, 8, _hoisted_3$3), [
            [_directive_animate, "slide-up-viewport"]
          ]),
          withDirectives((openBlock(), createElementBlock("p", _hoisted_4$3, [
            createTextVNode(toDisplayString(_ctx.$t("homeHeroes.description")), 1)
          ])), [
            [_directive_animate, "slide-down-viewport"]
          ])
        ]),
        _: 1
      }),
      withDirectives((openBlock(), createElementBlock("div", _hoisted_5$3, [
        createVNode(_component_Motion, {
          class: "ic-motion",
          initial: { opacity: 0, y: 10, scale: 0.9 },
          whileInView: { opacity: 1, y: 0, scale: 1 },
          transition: { duration: 0.5, ease: "easeInOut" }
        }, {
          default: withCtx(() => [
            createBaseVNode("div", _hoisted_6$3, [
              createBaseVNode("h3", null, toDisplayString(_ctx.$t("homeHeroes.governments.title")), 1),
              createBaseVNode("p", _hoisted_7$3, toDisplayString(_ctx.$t("homeHeroes.governments.description")), 1)
            ])
          ]),
          _: 1
        }),
        createVNode(_component_Motion, {
          class: "ic-motion",
          initial: { opacity: 0, y: 10, scale: 0.9 },
          whileInView: { opacity: 1, y: 0, scale: 1 },
          transition: { duration: 0.5, ease: "easeInOut" }
        }, {
          default: withCtx(() => [
            createBaseVNode("div", _hoisted_8$3, [
              createBaseVNode("h3", null, toDisplayString(_ctx.$t("homeHeroes.investors.title")), 1),
              createBaseVNode("p", _hoisted_9$3, toDisplayString(_ctx.$t("homeHeroes.investors.description")), 1)
            ])
          ]),
          _: 1
        }),
        createVNode(_component_Motion, {
          class: "ic-motion",
          initial: { opacity: 0, y: 10, scale: 0.9 },
          whileInView: { opacity: 1, y: 0, scale: 1 },
          transition: { duration: 0.5, ease: "easeInOut" }
        }, {
          default: withCtx(() => [
            createBaseVNode("div", _hoisted_10$3, [
              createBaseVNode("h3", null, toDisplayString(_ctx.$t("homeHeroes.localCommunities.title")), 1),
              createBaseVNode("p", _hoisted_11$2, toDisplayString(_ctx.$t("homeHeroes.localCommunities.description")), 1)
            ])
          ]),
          _: 1
        })
      ])), [
        [_directive_animate, "slide-down-viewport"]
      ])
    ])
  ]);
}
const __nuxt_component_7 = /* @__PURE__ */ _export_sfc(_sfc_main$4, [["render", _sfc_render$3], ["__scopeId", "data-v-b243e1ae"]]);
const _sfc_main$3 = {
  mounted() {
    this.$el.snap = false;
    this.$snap.addElement(this.$el);
  }
};
const _hoisted_1$2 = { id: "people" };
const _hoisted_2$2 = { class: "ic-fh-section" };
const _hoisted_3$2 = { class: "ic-typ-h1" };
const _hoisted_4$2 = { class: "ic-card-wrapper" };
const teamMembers = [
  { name: "", role: "", bio: "" },
  { name: "", role: "", bio: "" },
  { name: "", role: "", bio: "" }
];
function _sfc_render$2(_ctx, _cache, $props, $setup, $data, $options) {
  const _component_Motion = Motion;
  return openBlock(), createElementBlock("div", _hoisted_1$2, [
    createBaseVNode("div", _hoisted_2$2, [
      createVNode(_component_Motion, {
        class: "ic-motion",
        initial: { opacity: 0, y: 10, scale: 0.9 },
        whileInView: { opacity: 1, y: 0, scale: 1 },
        transition: { duration: 0.5, ease: "easeInOut" }
      }, {
        default: withCtx(() => [
          createBaseVNode("h1", _hoisted_3$2, toDisplayString(_ctx.$t("homeCardsScroll.title")), 1)
        ]),
        _: 1
      }),
      createBaseVNode("div", _hoisted_4$2, teamMembers.map((member) =>
        createBaseVNode("div", { class: "ic-card ic-team-placeholder" }, [
          createBaseVNode("div", { class: "ic-card-content" }, [
            ...(member.name ? [createBaseVNode("h3", { class: "ic-typ-p--big ic-team-name" }, member.name)] : []),
            ...(member.role ? [createBaseVNode("h3", { class: "ic-typ-p" }, member.role)] : []),
            ...(member.bio ? [createBaseVNode("p", { class: "ic-typ-p--small" }, member.bio)] : [])
          ])
        ])
      ))
    ])
  ]);
}
const __nuxt_component_8 = /* @__PURE__ */ _export_sfc(_sfc_main$3, [["render", _sfc_render$2], ["__scopeId", "data-v-e8a3d4b1"]]);
const _sfc_main$2 = {
  emits: ["close"],
  props: ["mobileMode"],
  data() {
    return {
      sending: false,
      firstName: "",
      lastName: "",
      message: "",
      email: "",
      formsubmitted: false
    };
  },
  methods: {
    sendForm() {
      this.formsubmitted = true;
    }
  },
  watch: {
    message(v) {
      if (v) {
        let __v = v.split("\n");
        if (__v.length > 2) {
          let _v = __v.slice(0, 2).join("\n");
          this.message = _v;
        }
      }
    }
  }
};
const _hoisted_1$1 = { class: "form-container" };
const _hoisted_2$1 = { class: "ic-typ-h2" };
const _hoisted_3$1 = { class: "ic-typ-p" };
const _hoisted_4$1 = { class: "form_control" };
const _hoisted_5$1 = ["placeholder", "disabled", "readonly"];
const _hoisted_6$1 = { class: "ic-row" };
const _hoisted_7$1 = { class: "form_control" };
const _hoisted_8$1 = ["placeholder", "disabled", "readonly"];
const _hoisted_9$1 = { class: "form_control" };
const _hoisted_10$1 = ["placeholder", "disabled", "readonly"];
const _hoisted_11 = { class: "form_control divider" };
const _hoisted_12 = ["placeholder", "disabled", "readonly"];
const _hoisted_13 = { class: "ic-btn" };
const _hoisted_14 = {
  key: 0,
  class: "confirmation"
};
const _hoisted_15 = { class: "ic-typ-h2" };
const _hoisted_16 = { class: "ic-typ-p" };
const _hoisted_17 = {
  key: 0,
  class: "loader_wrapper white"
};
function _sfc_render$1(_ctx, _cache, $props, $setup, $data, $options) {
  const _directive_animate = resolveDirective("animate");
  return openBlock(), createElementBlock("div", _hoisted_1$1, [
    createBaseVNode("form", {
      onSubmit: _cache[6] || (_cache[6] = withModifiers((...args) => $options.sendForm && $options.sendForm(...args), ["prevent"])),
      class: normalizeClass([{
        submitted: $data.formsubmitted,
        sending: $data.sending
      }, "contact_form"]),
      onClick: _cache[7] || (_cache[7] = withModifiers(() => {
      }, ["stop"]))
    }, [
      withDirectives((openBlock(), createElementBlock("h2", _hoisted_2$1, [
        createTextVNode(toDisplayString(_ctx.$t("contactForm.title")), 1)
      ])), [
        [_directive_animate, "slide-up-viewport"]
      ]),
      createBaseVNode("p", _hoisted_3$1, toDisplayString(_ctx.$t("contactForm.description")), 1),
      createBaseVNode("div", _hoisted_4$1, [
        withDirectives(createBaseVNode("input", {
          class: "ic-typ-p",
          placeholder: _ctx.$t("contactForm.emailPlaceholder"),
          "onUpdate:modelValue": _cache[0] || (_cache[0] = ($event) => $data.email = $event),
          disabled: $data.formsubmitted,
          readonly: $data.formsubmitted,
          required: "",
          type: "email"
        }, null, 8, _hoisted_5$1), [
          [vModelText, $data.email]
        ])
      ]),
      createBaseVNode("div", _hoisted_6$1, [
        createBaseVNode("div", _hoisted_7$1, [
          withDirectives(createBaseVNode("input", {
            class: "ic-typ-p",
            placeholder: _ctx.$t("contactForm.firstNamePlaceholder"),
            "onUpdate:modelValue": _cache[1] || (_cache[1] = ($event) => $data.firstName = $event),
            disabled: $data.formsubmitted,
            readonly: $data.formsubmitted,
            required: "",
            type: "text"
          }, null, 8, _hoisted_8$1), [
            [vModelText, $data.firstName]
          ])
        ]),
        createBaseVNode("div", _hoisted_9$1, [
          withDirectives(createBaseVNode("input", {
            class: "ic-typ-p",
            placeholder: _ctx.$t("contactForm.lastNamePlaceholder"),
            "onUpdate:modelValue": _cache[2] || (_cache[2] = ($event) => $data.lastName = $event),
            disabled: $data.formsubmitted,
            readonly: $data.formsubmitted,
            required: "",
            type: "text"
          }, null, 8, _hoisted_10$1), [
            [vModelText, $data.lastName]
          ])
        ])
      ]),
      createBaseVNode("div", _hoisted_11, [
        withDirectives(createBaseVNode("textarea", {
          class: "ic-typ-p",
          placeholder: _ctx.$t("contactForm.messagePlaceholder"),
          "onUpdate:modelValue": _cache[3] || (_cache[3] = ($event) => $data.message = $event),
          disabled: $data.formsubmitted,
          readonly: $data.formsubmitted,
          onPaste: _cache[4] || (_cache[4] = (...args) => _ctx.handlePasteMaxRows && _ctx.handlePasteMaxRows(...args)),
          onKeypress: _cache[5] || (_cache[5] = (...args) => _ctx.handleMaxRows && _ctx.handleMaxRows(...args)),
          maxlength: "250",
          rows: "2"
        }, null, 40, _hoisted_12), [
          [vModelText, $data.message]
        ])
      ]),
      createBaseVNode("button", _hoisted_13, toDisplayString(_ctx.$t("contactForm.submitButton")), 1)
    ], 34),
    $data.formsubmitted ? (openBlock(), createElementBlock("div", _hoisted_14, [
      createBaseVNode("h2", _hoisted_15, toDisplayString(_ctx.$t("contactForm.confirmationTitle")), 1),
      createBaseVNode("p", _hoisted_16, toDisplayString(_ctx.$t("contactForm.confirmationMessage")), 1),
      createBaseVNode("button", {
        onClick: _cache[8] || (_cache[8] = ($event) => _ctx.$emit("close")),
        class: "ic-btn"
      }, toDisplayString(_ctx.$t("contactForm.closeButton")), 1)
    ])) : createCommentVNode("", true),
    createVNode(Transition, null, {
      default: withCtx(() => [
        $data.sending ? (openBlock(), createElementBlock("div", _hoisted_17, [..._cache[9] || (_cache[9] = [
          createBaseVNode("div", { class: "loader" }, null, -1)
        ])])) : createCommentVNode("", true)
      ]),
      _: 1
    })
  ]);
}
const __nuxt_component_0 = /* @__PURE__ */ _export_sfc(_sfc_main$2, [["render", _sfc_render$1], ["__scopeId", "data-v-9d89c48d"]]);
const _sfc_main$1 = {
  data() {
    return {
      ss: false
    };
  },
  watch: {
    ss(v) {
      if (v) {
        this.$lenisEmitter.emit("ss_open");
        window.emitter.dispatchEvent(new CustomEvent("ss_open"));
      } else {
        window.emitter.dispatchEvent(new CustomEvent("ss_close"));
        this.$lenisEmitter.emit("ss_close_self");
      }
    }
  },
  mounted() {
    this.$lenisEmitter.on("ss_close", () => {
      this.ss = false;
    });
    this.$snap.addElement(this.$el);
  }
};
const _hoisted_1 = { id: "contacts" };
const _hoisted_2 = { class: "ic-typ-h1" };
const _hoisted_3 = ["innerHTML"];
const _hoisted_4 = { class: "row" };
const _hoisted_5 = ["innerHTML"];
function _sfc_render(_ctx, _cache, $props, $setup, $data, $options) {
  const _component_contact_form = __nuxt_component_0;
  const _directive_animate = resolveDirective("animate");
  return openBlock(), createElementBlock("div", _hoisted_1, [
    createBaseVNode("div", {
      style: normalizeStyle({
        opacity: $data.ss ? 0 : 1
      }),
      class: "ic-fh-section"
    }, [
      withDirectives((openBlock(), createElementBlock("h1", _hoisted_2, [
        createTextVNode(toDisplayString(_ctx.$t("homeLBTFT.title")), 1)
      ])), [
        [_directive_animate, "slide-up-viewport"]
      ]),
      withDirectives(createBaseVNode("p", {
        class: "ic-typ-p",
        innerHTML: _ctx.$t("homeLBTFT.description")
      }, null, 8, _hoisted_3), [
        [_directive_animate, "slide-down-viewport"]
      ]),
      withDirectives((openBlock(), createElementBlock("div", _hoisted_4, [
        createBaseVNode("a", {
          onClick: _cache[0] || (_cache[0] = ($event) => $data.ss = !$data.ss),
          class: "ic-btn"
        }, toDisplayString(_ctx.$t("homeLBTFT.button")), 1)
      ])), [
        [_directive_animate, "slide-down-viewport"]
      ]),
      createBaseVNode("footer", null, [
        createBaseVNode("p", {
          class: "ic-typ-p",
          innerHTML: _ctx.$t("homeLBTFT.footer.copyright")
        }, null, 8, _hoisted_5)
      ])
    ], 4),
    createVNode(Transition, null, {
      default: withCtx(() => [
        $data.ss ? (openBlock(), createElementBlock("div", {
          key: 0,
          onClick: _cache[3] || (_cache[3] = ($event) => $data.ss = false),
          onWheelCapture: _cache[4] || (_cache[4] = withModifiers(() => {
          }, ["stop"])),
          onTouchstart: _cache[5] || (_cache[5] = withModifiers(() => {
          }, ["stop"])),
          onTouchmove: _cache[6] || (_cache[6] = withModifiers(() => {
          }, ["stop"])),
          class: "ic-subsection"
        }, [
          createBaseVNode("div", {
            onClick: _cache[2] || (_cache[2] = withModifiers(() => {
            }, ["stop"])),
            class: "ic-content"
          }, [
            createVNode(_component_contact_form, {
              onClose: _cache[1] || (_cache[1] = ($event) => $data.ss = false)
            })
          ])
        ], 32)) : createCommentVNode("", true)
      ]),
      _: 1
    })
  ]);
}
const __nuxt_component_10 = /* @__PURE__ */ _export_sfc(_sfc_main$1, [["render", _sfc_render], ["__scopeId", "data-v-f6507572"]]);
const _sfc_main = {
  __name: "index",
  setup(__props) {
    return (_ctx, _cache) => {
      const _component_BackgroundEffect = __nuxt_component_0$2;
      const _component_HomeHeader = __nuxt_component_1;
      const _component_HomeEarthScroll = __nuxt_component_2;
      const _component_HomeOVFH = __nuxt_component_3;
      const _component_HomeHorizon = __nuxt_component_4;
      const _component_HomeFVTV = __nuxt_component_6;
      const _component_HomeHeroes = __nuxt_component_7;
      const _component_HomeCardsScroll = __nuxt_component_8;
      const _component_HomeLBTFT = __nuxt_component_10;
      const _component_ScrollingVisualizer = __nuxt_component_1$1;
      return openBlock(), createElementBlock("div", {
        onWheel: _cache[0] || (_cache[0] = withModifiers(() => {
        }, ["stop", "prevent"]))
      }, [
        createVNode(_component_BackgroundEffect),
        createVNode(_component_HomeHeader),
        createVNode(_component_HomeEarthScroll),
        createVNode(_component_HomeOVFH),
        createVNode(_component_HomeEarthScroll, { projectStage: "intro" }),
        createVNode(_component_HomeEarthScroll, { projectStage: "cards" }),
        (openBlock(true), createElementBlock(Fragment, null, renderList(unref(horizons), (horizon, index) => {
          return openBlock(), createBlock(_component_HomeHorizon, {
            key: horizon.id,
            id: horizon.id,
            copy: horizon.copy,
            site: horizon.site,
            path: horizon.path,
            align: index % 2 ? "right" : "left"
          }, null, 8, ["id", "copy", "site", "path", "align"]);
        }), 128)),
        createCommentVNode("", true),
        createVNode(_component_HomeFVTV),
        createVNode(_component_HomeHeroes),
        createVNode(_component_HomeCardsScroll),
        createCommentVNode("", true),
        createVNode(_component_HomeLBTFT),
        createVNode(_component_ScrollingVisualizer)
      ], 32);
    };
  }
};
export {
  _sfc_main as default
};
