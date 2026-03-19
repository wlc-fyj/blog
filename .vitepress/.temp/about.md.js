import { ssrRenderAttrs } from "vue/server-renderer";
import { useSSRContext } from "vue";
import { _ as _export_sfc } from "./plugin-vue_export-helper.1tPrXgE0.js";
const __pageData = JSON.parse('{"title":"💻 个人简介","description":"","frontmatter":{},"headers":[],"relativePath":"about.md","filePath":"about.md"}');
const _sfc_main = { name: "about.md" };
function _sfc_ssrRender(_ctx, _push, _parent, _attrs, $props, $setup, $data, $options) {
  _push(`<div${ssrRenderAttrs(_attrs)}><h1 id="💻-个人简介" tabindex="-1">💻 个人简介 <a class="header-anchor" href="#💻-个人简介" aria-label="Permalink to “💻 个人简介”">​</a></h1><p>热爱自动化与 AI 技术的独立开发者。擅长将 RPA（机器人流程自动化）、工作流引擎（n8n）、大语言模型（LLM）与传统脚本开发相结合，构建端到端的自动化解决方案。拥有将技术转化为商业价值的实战经验，同时热衷于技术分享与社区互助。目前正全力备战蓝桥杯，致力于在算法与底层技术上持续深耕。</p><h2 id="🎯-核心特质" tabindex="-1">🎯 核心特质 <a class="header-anchor" href="#🎯-核心特质" aria-label="Permalink to “🎯 核心特质”">​</a></h2><ul><li><strong>黑客精神（Hacker Spirit）</strong>：擅长将零散工具整合起来解决实际问题，具备极客式的问题解决思维</li><li><strong>工程实战能力</strong>：从数据采集、AI 分析到实时预警的全链路系统开发经验</li><li><strong>商业价值导向</strong>：不仅追求技术实现，更注重技术的商业化落地与价值变现</li><li><strong>持续学习成长</strong>：在具备工程能力的基础上，主动投入时间深耕算法与底层技术</li></ul><h2 id="📝-备战蓝桥杯" tabindex="-1">📝 备战蓝桥杯 <a class="header-anchor" href="#📝-备战蓝桥杯" aria-label="Permalink to “📝 备战蓝桥杯”">​</a></h2><p>现阶段为备战蓝桥杯算法竞赛，主动暂停了大型外包项目的接单，以聚焦计算机底层核心能力提升。这一决策体现了对技术深度的不懈追求。</p><hr><p><em>© 2026 技术极客 | 备战蓝桥杯</em></p></div>`);
}
const _sfc_setup = _sfc_main.setup;
_sfc_main.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("about.md");
  return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
const about = /* @__PURE__ */ _export_sfc(_sfc_main, [["ssrRender", _sfc_ssrRender]]);
export {
  __pageData,
  about as default
};
