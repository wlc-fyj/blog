import { u as useData, o as openBlock, c as createElementBlock, af as createStaticVNode, j as createBaseVNode, t as toDisplayString, k as unref, a as createTextVNode } from "./chunks/framework.kC3hHMtn.js";
const __pageData = JSON.parse('{"title":"运行时 API 示例","description":"","frontmatter":{"outline":"deep"},"headers":[],"relativePath":"api-examples.md","filePath":"api-examples.md"}');
const __default__ = { name: "api-examples.md" };
const _sfc_main = /* @__PURE__ */ Object.assign(__default__, {
  setup(__props) {
    const { site, theme, page, frontmatter } = useData();
    return (_ctx, _cache) => {
      return openBlock(), createElementBlock("div", null, [
        _cache[0] || (_cache[0] = createStaticVNode("", 6)),
        createBaseVNode("pre", null, toDisplayString(unref(theme)), 1),
        _cache[1] || (_cache[1] = createBaseVNode("h3", {
          id: "页面数据",
          tabindex: "-1"
        }, [
          createTextVNode("页面数据 "),
          createBaseVNode("a", {
            class: "header-anchor",
            href: "#页面数据",
            "aria-label": "Permalink to “页面数据”"
          }, "​")
        ], -1)),
        createBaseVNode("pre", null, toDisplayString(unref(page)), 1),
        _cache[2] || (_cache[2] = createBaseVNode("h3", {
          id: "页面-frontmatter",
          tabindex: "-1"
        }, [
          createTextVNode("页面 Frontmatter "),
          createBaseVNode("a", {
            class: "header-anchor",
            href: "#页面-frontmatter",
            "aria-label": "Permalink to “页面 Frontmatter”"
          }, "​")
        ], -1)),
        createBaseVNode("pre", null, toDisplayString(unref(frontmatter)), 1),
        _cache[3] || (_cache[3] = createBaseVNode("h2", {
          id: "更多",
          tabindex: "-1"
        }, [
          createTextVNode("更多 "),
          createBaseVNode("a", {
            class: "header-anchor",
            href: "#更多",
            "aria-label": "Permalink to “更多”"
          }, "​")
        ], -1)),
        _cache[4] || (_cache[4] = createBaseVNode("p", null, [
          createTextVNode("查看文档以获取 "),
          createBaseVNode("a", {
            href: "https://vitepress.dev/reference/runtime-api#usedata",
            target: "_blank",
            rel: "noreferrer"
          }, "完整的运行时 API 列表"),
          createTextVNode("。")
        ], -1))
      ]);
    };
  }
});
export {
  __pageData,
  _sfc_main as default
};
