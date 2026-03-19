import { ssrRenderAttrs } from "vue/server-renderer";
import { useSSRContext } from "vue";
import { _ as _export_sfc } from "./plugin-vue_export-helper.1tPrXgE0.js";
const __pageData = JSON.parse('{"title":"🛠️ 核心技能","description":"","frontmatter":{},"headers":[],"relativePath":"skills.md","filePath":"skills.md"}');
const _sfc_main = { name: "skills.md" };
function _sfc_ssrRender(_ctx, _push, _parent, _attrs, $props, $setup, $data, $options) {
  _push(`<div${ssrRenderAttrs(_attrs)}><h1 id="🛠️-核心技能" tabindex="-1">🛠️ 核心技能 <a class="header-anchor" href="#🛠️-核心技能" aria-label="Permalink to “🛠️ 核心技能”">​</a></h1><h2 id="自动化与工作流构建" tabindex="-1">自动化与工作流构建 <a class="header-anchor" href="#自动化与工作流构建" aria-label="Permalink to “自动化与工作流构建”">​</a></h2><table tabindex="0"><thead><tr><th>技术栈</th><th>熟练度</th><th>应用场景</th></tr></thead><tbody><tr><td><strong>影刀 RPA</strong></td><td>精通</td><td>跨平台数据采集、业务流程自动化、系统集成</td></tr><tr><td><strong>n8n 工作流引擎</strong></td><td>精通</td><td>复杂工作流编排、API 接口对接、定时任务调度</td></tr><tr><td><strong>API 联调</strong></td><td>熟练</td><td>跨平台接口对接、第三方服务集成</td></tr></tbody></table><h3 id="典型应用" tabindex="-1">典型应用 <a class="header-anchor" href="#典型应用" aria-label="Permalink to “典型应用”">​</a></h3><ul><li>定时采集小红书、百度贴吧等平台数据</li><li>构建企业内外部工具间的自动化数据流转</li><li>实现零人工干预的业务闭环</li></ul><h2 id="ai-与大模型应用" tabindex="-1">AI 与大模型应用 <a class="header-anchor" href="#ai-与大模型应用" aria-label="Permalink to “AI 与大模型应用”">​</a></h2><table tabindex="0"><thead><tr><th>技术栈</th><th>熟练度</th><th>应用场景</th></tr></thead><tbody><tr><td><strong>Coze Agent</strong></td><td>熟练</td><td>智能体搭建、角色定制、业务场景应用</td></tr><tr><td><strong>Ollama 本地部署</strong></td><td>熟练</td><td>本地化大模型部署、私有化场景应用</td></tr><tr><td><strong>Prompt 调优</strong></td><td>熟练</td><td>提示词工程、模型性能优化</td></tr><tr><td><strong>AI-Driven Development</strong></td><td>熟练</td><td>AI 辅助编程、结对编程</td></tr></tbody></table><h3 id="典型应用-1" tabindex="-1">典型应用 <a class="header-anchor" href="#典型应用-1" aria-label="Permalink to “典型应用”">​</a></h3><ul><li>非结构化文本的情感分析与关键信息抽取</li><li>AI 驱动的社群数据智能挖掘</li><li>基于大模型的游戏逻辑快速开发</li></ul><h2 id="数据采集与处理" tabindex="-1">数据采集与处理 <a class="header-anchor" href="#数据采集与处理" aria-label="Permalink to “数据采集与处理”">​</a></h2><table tabindex="0"><thead><tr><th>技术栈</th><th>熟练度</th><th>应用场景</th></tr></thead><tbody><tr><td><strong>Python 爬虫</strong></td><td>熟练</td><td>网页数据采集、反爬虫对抗、分布式爬虫</td></tr><tr><td><strong>SQL Server</strong></td><td>熟练</td><td>数据库设计、数据持久化、复杂查询优化</td></tr></tbody></table><h3 id="典型应用-2" tabindex="-1">典型应用 <a class="header-anchor" href="#典型应用-2" aria-label="Permalink to “典型应用”">​</a></h3><ul><li>多平台数据采集与清洗</li><li>数据仓库设计与维护</li><li>实时数据监控与预警系统</li></ul><h2 id="脚本语言与工具" tabindex="-1">脚本语言与工具 <a class="header-anchor" href="#脚本语言与工具" aria-label="Permalink to “脚本语言与工具”">​</a></h2><table tabindex="0"><thead><tr><th>语言/工具</th><th>熟练度</th><th>应用场景</th></tr></thead><tbody><tr><td><strong>Python</strong></td><td>熟练</td><td>数据处理、爬虫开发、自动化脚本</td></tr><tr><td><strong>JavaScript</strong></td><td>熟练</td><td>Node.js 后端、WPS AirScript、前端交互</td></tr><tr><td><strong>SQL</strong></td><td>熟练</td><td>数据查询、数据分析、报表生成</td></tr></tbody></table><hr><p><em>© 2026 技术极客 | 备战蓝桥杯</em></p></div>`);
}
const _sfc_setup = _sfc_main.setup;
_sfc_main.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("skills.md");
  return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
const skills = /* @__PURE__ */ _export_sfc(_sfc_main, [["ssrRender", _sfc_ssrRender]]);
export {
  __pageData,
  skills as default
};
