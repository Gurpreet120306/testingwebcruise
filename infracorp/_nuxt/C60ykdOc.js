import { M as Motion } from "./_q0Xs_GV.js";
import { _ as _export_sfc, b as createElementBlock, o as openBlock, f as createVNode, w as withCtx, a as createBaseVNode, F as Fragment, r as renderList, v as createTextVNode, t as toDisplayString } from "#entry";
const FROM = 0.6;
const TO = 0.995;
const LAG = 0.35;
const OVERLAP = 2;
const _sfc_main = {
  props: {
    id: String,
    copy: String
  },
  created() {
    this.wordEls = [];
  },
  computed: {
    // the whole sentence, word by word (its only markup is a line break)
    words() {
      let index = 0;
      return (this.$t(this.copy + ".muted") + this.$t(this.copy + ".highlight")).split(/(<br\s*\/?>)/i).flatMap((part) => {
        if (/^<br/i.test(part)) {
          return [{ br: true }];
        }
        return part.split(/\s+/).filter(Boolean).map((word) => ({ word, index: index++ }));
      });
    }
  },
  mounted() {
    let scroller = document.querySelector("#__nuxt");
    let frame;
    let last = -1;
    let current = 0;
    let time = 0;
    let reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    this.paint = (now) => {
      if (this.stopped) {
        return;
      }
      let rect = this.$el.getBoundingClientRect();
      let shown = Math.min(Math.max(1 - Math.abs(rect.top) / innerHeight, 0), 1);
      let target = Math.min(Math.max((shown - FROM) / (TO - FROM), 0), 1);
      if (reduced) {
        target = target > 0.5 ? 1 : 0;
      }
      let dt = time ? Math.min((now - time) / 1e3, 0.1) : 0;
      time = now;
      current = reduced ? target : current + (target - current) * (1 - Math.exp(-dt / LAG * 3));
      if (Math.abs(target - current) > 1e-3) {
        frame = requestAnimationFrame(this.paint);
      } else {
        current = target;
        time = 0;
      }
      let t = current;
      if (Math.abs(t - last) < 1e-3) {
        return;
      }
      last = t;
      let words = this.wordEls.filter(Boolean);
      let span = words.length - 1 + OVERLAP;
      words.forEach((word, i) => {
        let own = Math.min(Math.max((t * span - i) / OVERLAP, 0), 1);
        own = own * own * (3 - 2 * own);
        word.style.backgroundPositionX = ((1 - own) * 100).toFixed(2) + "%";
      });
    };
    this.onScroll = () => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(this.paint);
    };
    scroller.addEventListener("scroll", this.onScroll, { passive: true });
    window.addEventListener("resize", this.onScroll);
    this.onScroll();
  },
  beforeUnmount() {
    this.stopped = true;
    document.querySelector("#__nuxt")?.removeEventListener("scroll", this.onScroll);
    window.removeEventListener("resize", this.onScroll);
  }
};
const _hoisted_1 = ["id"];
const _hoisted_2 = { class: "ic-b-statement-text" };
const _hoisted_3 = { key: 0 };
function _sfc_render(_ctx, _cache, $props, $setup, $data, $options) {
  const _component_Motion = Motion;
  return openBlock(), createElementBlock("section", {
    id: $props.id,
    class: "ic-b-statement",
    "data-aurora": "0.4"
  }, [
    createVNode(_component_Motion, {
      class: "ic-motion",
      initial: { opacity: 0, y: 10, scale: 0.9 },
      whileInView: { opacity: 1, y: 0, scale: 1 },
      transition: { duration: 0.5, ease: "easeInOut" }
    }, {
      default: withCtx(() => [
        createBaseVNode("p", _hoisted_2, [
          (openBlock(true), createElementBlock(Fragment, null, renderList($options.words, (token, index) => {
            return openBlock(), createElementBlock(Fragment, { key: index }, [
              token.br ? (openBlock(), createElementBlock("br", _hoisted_3)) : (openBlock(), createElementBlock(Fragment, { key: 1 }, [
                createBaseVNode("span", {
                  class: "ic-b-word",
                  ref_for: true,
                  ref: (el) => _ctx.wordEls[token.index] = el
                }, toDisplayString(token.word), 513),
                _cache[0] || (_cache[0] = createTextVNode(toDisplayString(" "), -1))
              ], 64))
            ], 64);
          }), 128))
        ])
      ]),
      _: 1
    })
  ], 8, _hoisted_1);
}
const __nuxt_component_2 = /* @__PURE__ */ _export_sfc(_sfc_main, [["render", _sfc_render], ["__scopeId", "data-v-ee1f019e"]]);
export {
  __nuxt_component_2 as _
};
