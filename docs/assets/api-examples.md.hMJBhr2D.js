import { u as useData, o as openBlock, c as createElementBlock, af as createStaticVNode, j as createBaseVNode, t as toDisplayString, k as unref, a as createTextVNode } from "./chunks/framework.kC3hHMtn.js";
const __pageData = JSON.parse('{"title":"运行时 API 示例","description":"","frontmatter":{"outline":"deep"},"headers":[],"relativePath":"api-examples.md","filePath":"api-examples.md"}');
const __default__ = { name: "api-examples.md" };
const _sfc_main = /* @__PURE__ */ Object.assign(__default__, {
  setup(__props) {
    const { site, theme, page, frontmatter } = useData();
    return (_ctx, _cache) => {
      return openBlock(), createElementBlock("div", null, [
        _cache[0] || (_cache[0] = createStaticVNode('<h1 id="运行时-api-示例" tabindex="-1">运行时 API 示例 <a class="header-anchor" href="#运行时-api-示例" aria-label="Permalink to “运行时 API 示例”">​</a></h1><p>本页面展示了 VitePress 提供的一些运行时 API 的用法。</p><p>主要的 <code>useData()</code> API 可用于访问当前页面的站点、主题和页面数据。它适用于 <code>.md</code> 和 <code>.vue</code> 文件：</p><div class="language-md"><button title="Copy Code" class="copy"></button><span class="lang">md</span><pre class="shiki shiki-themes github-light github-dark" style="--shiki-light:#24292e;--shiki-dark:#e1e4e8;--shiki-light-bg:#fff;--shiki-dark-bg:#24292e;" tabindex="0" dir="ltr"><code><span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8;">&lt;script setup&gt;</span></span>\n<span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8;">import { useData } from &#39;vitepress&#39;</span></span>\n<span class="line"></span>\n<span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8;">const { theme, page, frontmatter } = useData()</span></span>\n<span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8;">&lt;/script&gt;</span></span>\n<span class="line"></span>\n<span class="line"><span style="--shiki-light:#005CC5;--shiki-light-font-weight:bold;--shiki-dark:#79B8FF;--shiki-dark-font-weight:bold;">## 结果</span></span>\n<span class="line"></span>\n<span class="line"><span style="--shiki-light:#005CC5;--shiki-light-font-weight:bold;--shiki-dark:#79B8FF;--shiki-dark-font-weight:bold;">### 主题数据</span></span>\n<span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8;">&lt;pre&gt;{{ theme }}&lt;/pre&gt;</span></span>\n<span class="line"></span>\n<span class="line"><span style="--shiki-light:#005CC5;--shiki-light-font-weight:bold;--shiki-dark:#79B8FF;--shiki-dark-font-weight:bold;">### 页面数据</span></span>\n<span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8;">&lt;pre&gt;{{ page }}&lt;/pre&gt;</span></span>\n<span class="line"></span>\n<span class="line"><span style="--shiki-light:#005CC5;--shiki-light-font-weight:bold;--shiki-dark:#79B8FF;--shiki-dark-font-weight:bold;">### 页面 Frontmatter</span></span>\n<span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8;">&lt;pre&gt;{{ frontmatter }}&lt;/pre&gt;</span></span></code></pre></div><h2 id="结果" tabindex="-1">结果 <a class="header-anchor" href="#结果" aria-label="Permalink to “结果”">​</a></h2><h3 id="主题数据" tabindex="-1">主题数据 <a class="header-anchor" href="#主题数据" aria-label="Permalink to “主题数据”">​</a></h3>', 6)),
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
