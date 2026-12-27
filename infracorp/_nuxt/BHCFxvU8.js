import { _ as _export_sfc, c as createBlock, o as openBlock, a as createBaseVNode, b as createElementBlock, r as renderList, n as normalizeClass, t as toDisplayString, F as Fragment, T as Teleport, s as sites } from "#entry";
const _sfc_main = {
  data() {
    return {
      sites
    };
  }
};
const _hoisted_1 = {
  class: "ic-site-simulator",
  "aria-label": "Simulated site"
};
const _hoisted_2 = ["href"];
function _sfc_render(_ctx, _cache, $props, $setup, $data, $options) {
  return openBlock(), createBlock(Teleport, { to: "body" }, [
    createBaseVNode("nav", _hoisted_1, [
      _cache[0] || (_cache[0] = createBaseVNode("span", null, "Served as", -1)),
      (openBlock(true), createElementBlock(Fragment, null, renderList($data.sites, (site) => {
        return openBlock(), createElementBlock("a", {
          key: site.id,
          href: "/?site=" + site.id,
          class: normalizeClass({ active: site.id == _ctx.$site.id })
        }, toDisplayString(site.origin.replace("https://", "")), 11, _hoisted_2);
      }), 128))
    ])
  ]);
}
const SiteSimulator = /* @__PURE__ */ _export_sfc(_sfc_main, [["render", _sfc_render], ["__scopeId", "data-v-74e6cba6"]]);
export {
  SiteSimulator as default
};
