import { _ as _export_sfc, b as createElementBlock, o as openBlock, a as createBaseVNode, t as toDisplayString } from "#entry";
const _sfc_main = {};
const _hoisted_1 = { class: "ic-m-footer" };
const _hoisted_2 = ["innerHTML"];
const _hoisted_3 = {
  target: "_blank",
  href: "https://www.linkedin.com/company/infracorp-s-p-a/",
  class: "ic-btn no-outline"
};
const _hoisted_4 = { class: "ic-m-footer-col" };
const _hoisted_5 = {
  href: "/startup-innovativa",
  class: "ic-btn no-outline"
};
const _hoisted_6 = ["href"];
const _hoisted_7 = ["href"];
function _sfc_render(_ctx, _cache) {
  return openBlock(), createElementBlock("footer", _hoisted_1, [
    createBaseVNode("p", {
      class: "ic-typ-p",
      innerHTML: _ctx.$t("manthica.footer.copyright")
    }, null, 8, _hoisted_2),
    createBaseVNode("a", _hoisted_3, toDisplayString(_ctx.$t("homeLBTFT.footer.linkedin")), 1),
    createBaseVNode("div", _hoisted_4, [
      createBaseVNode("a", _hoisted_5, toDisplayString(_ctx.$t("manthica.footer.startup")), 1),
      createBaseVNode("a", {
        target: "_blank",
        href: _ctx.$site.iubenda.privacyPolicy,
        class: "ic-btn no-outline"
      }, toDisplayString(_ctx.$t("homeLBTFT.footer.privacyPolicy")), 9, _hoisted_6),
      createBaseVNode("a", {
        target: "_blank",
        href: _ctx.$site.iubenda.cookiePolicy,
        class: "ic-btn no-outline"
      }, toDisplayString(_ctx.$t("homeLBTFT.footer.cookiePolicy")), 9, _hoisted_7)
    ])
  ]);
}
const __nuxt_component_0 = /* @__PURE__ */ _export_sfc(_sfc_main, [["render", _sfc_render], ["__scopeId", "data-v-6f6bfa7f"]]);
export {
  __nuxt_component_0 as _
};
