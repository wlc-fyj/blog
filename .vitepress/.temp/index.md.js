import { ssrRenderAttrs } from "vue/server-renderer";
import { useSSRContext } from "vue";
import { _ as _export_sfc } from "./plugin-vue_export-helper.1tPrXgE0.js";
const __pageData = JSON.parse('{"title":"","description":"","frontmatter":{"layout":"home","hero":{"name":"独立开发者","text":"自动化与 AI 技术驱动","tagline":"RPA · 工作流引擎 · LLM · 蓝桥杯备战中","image":{"src":"/logo.svg","alt":"VitePress"},"actions":[{"theme":"brand","text":"关于我","link":"/about"},{"theme":"alt","text":"项目经历","link":"/projects"},{"theme":"alt","text":"商业交付","link":"/commercial"}]},"features":[{"title":"🤖 自动化与工作流","details":"精通影刀 RPA、n8n 工作流引擎，构建端到端自动化解决方案，实现零人工干预的业务闭环"},{"title":"🧠 AI 与大模型应用","details":"熟练使用 Coze Agent 搭建、Ollama 本地化部署与 Prompt 调优，具备 AI-Driven Development 能力"},{"title":"📊 数据采集与处理","details":"掌握 Python 爬虫与 SQL Server 数据库，从非结构化数据中挖掘价值，构建数据驱动决策系统"},{"title":"💻 全栈开发能力","details":"Python, JavaScript (Node.js / WPS AirScript), SQL，具备将技术转化为商业价值的实战经验"},{"title":"🚀 商业交付经验","details":"独立交付多个企业级 RPA 需求，累计完成多个定制化订单，获得客户 100% 好评"},{"title":"📚 技术社区贡献","details":"活跃于 RPA 开发者圈子，常态化远程协助解决技术疑难，具备优秀的沟通与问题诊断能力"}]},"headers":[],"relativePath":"index.md","filePath":"index.md"}');
const _sfc_main = { name: "index.md" };
function _sfc_ssrRender(_ctx, _push, _parent, _attrs, $props, $setup, $data, $options) {
  _push(`<div${ssrRenderAttrs(_attrs)}></div>`);
}
const _sfc_setup = _sfc_main.setup;
_sfc_main.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("index.md");
  return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
const index = /* @__PURE__ */ _export_sfc(_sfc_main, [["ssrRender", _sfc_ssrRender]]);
export {
  __pageData,
  index as default
};
