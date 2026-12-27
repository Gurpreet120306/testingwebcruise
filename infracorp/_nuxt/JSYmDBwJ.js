import { _ as _export_sfc, b as createElementBlock, o as openBlock, a as createBaseVNode, q as normalizeStyle, n as normalizeClass, p as withModifiers, u as ref } from "#entry";
const TRACK = 150;
const THUMB = 50;
const TRAVEL = TRACK - THUMB - 2;
const _sfc_main = {
  data() {
    return {
      progress: 0,
      zoomed: true,
      direction: 0,
      dragging: false
    };
  },
  methods: {
    // the track as drawn: it grows on hover, so its scale is read live
    geometry() {
      let rect = this.$refs.track.getBoundingClientRect();
      return { top: rect.top, scale: rect.height / TRACK };
    },
    grab(e) {
      if (e.button !== 0) {
        return;
      }
      let { top, scale } = this.geometry();
      let thumbCenter = top + (1 + THUMB / 2 + this.progress * TRAVEL) * scale;
      this.grabOffset = Math.abs(e.clientY - thumbCenter) <= THUMB / 2 * scale ? e.clientY - thumbCenter : 0;
      this.dragging = true;
      e.currentTarget.setPointerCapture(e.pointerId);
      this.drag(e);
    },
    drag(e) {
      if (!this.dragging) {
        return;
      }
      let { top, scale } = this.geometry();
      this.progress = Math.min(1, Math.max(0, (e.clientY - this.grabOffset - top - (1 + THUMB / 2) * scale) / (TRAVEL * scale)));
      this.$scrollDrag.to(this.progress * (this.wrapper.scrollHeight - this.wrapper.clientHeight));
    },
    release() {
      if (!this.dragging) {
        return;
      }
      this.dragging = false;
      this.$scrollDrag.end();
    }
  },
  mounted() {
    window.timeref = window.timeref || ref(0);
    this.$lenisEmitter.on("scroll", (e) => {
      this.direction = e;
      clearTimeout(this.directionTimeout);
      this.directionTimeout = setTimeout(() => {
        this.direction = 0;
      }, 300);
    });
    let wrapper = this.wrapper = document.querySelector("#__nuxt");
    this.updateProgress = () => {
      if (this.dragging) {
        return;
      }
      let max = wrapper.scrollHeight - wrapper.clientHeight;
      this.progress = max > 0 ? wrapper.scrollTop / max : 0;
    };
    wrapper.addEventListener("scroll", this.updateProgress, { passive: true });
    window.addEventListener("resize", this.updateProgress);
    this.updateProgress();
  },
  unmounted() {
    document.querySelector("#__nuxt")?.removeEventListener("scroll", this.updateProgress);
    window.removeEventListener("resize", this.updateProgress);
  }
};
const _hoisted_1 = ["data-cursor-hold"];
function _sfc_render(_ctx, _cache, $props, $setup, $data, $options) {
  return openBlock(), createElementBlock("div", {
    class: normalizeClass(["ic_scroller_grab", { dragging: $data.dragging }]),
    "data-cursor-snap": ".ic_thumb",
    "data-cursor-hold": $data.dragging ? "" : null,
    onMousedown: _cache[0] || (_cache[0] = withModifiers(() => {
    }, ["prevent"])),
    onPointerdown: _cache[1] || (_cache[1] = (...args) => $options.grab && $options.grab(...args)),
    onPointermove: _cache[2] || (_cache[2] = (...args) => $options.drag && $options.drag(...args)),
    onPointerup: _cache[3] || (_cache[3] = (...args) => $options.release && $options.release(...args)),
    onPointercancel: _cache[4] || (_cache[4] = (...args) => $options.release && $options.release(...args)),
    onLostpointercapture: _cache[5] || (_cache[5] = (...args) => $options.release && $options.release(...args))
  }, [
    createBaseVNode("div", {
      ref: "track",
      class: normalizeClass(["ic_scroller", {
        zoomed: $data.zoomed
      }]),
      style: normalizeStyle({
        "--direction": $data.direction,
        "--absdirection": Math.abs($data.direction)
      })
    }, [
      createBaseVNode("div", {
        style: normalizeStyle({
          "--progress": $data.progress
        }),
        class: "ic_thumb"
      }, null, 4)
    ], 6)
  ], 42, _hoisted_1);
}
const __nuxt_component_1 = /* @__PURE__ */ _export_sfc(_sfc_main, [["render", _sfc_render]]);
export {
  __nuxt_component_1 as _
};
