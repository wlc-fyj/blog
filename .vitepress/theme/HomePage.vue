<template>
  <main class="home-shell" aria-labelledby="home-title">
    <section class="hero-stage">
      <!-- Animated Workflow Background -->
      <div class="workflow-bg" aria-hidden="true">
        <svg class="workflow-svg" viewBox="0 0 1000 400" xmlns="http://www.w3.org/2000/svg">
          <!-- Connection Lines -->
          <path class="wf-path" d="M 100 200 C 250 200, 250 100, 400 100" />
          <path class="wf-path-active" d="M 100 200 C 250 200, 250 100, 400 100" />
          
          <path class="wf-path" d="M 400 100 C 550 100, 550 300, 700 300" />
          <path class="wf-path-active" d="M 400 100 C 550 100, 550 300, 700 300" style="animation-delay: 1.5s;" />
          
          <path class="wf-path" d="M 700 300 C 850 300, 850 200, 950 200" />
          <path class="wf-path-active" d="M 700 300 C 850 300, 850 200, 950 200" style="animation-delay: 3s;" />
          
          <!-- Nodes -->
          <circle class="wf-node wf-node-rpa" cx="100" cy="200" r="16" />
          <circle class="wf-node wf-node-n8n" cx="400" cy="100" r="20" />
          <circle class="wf-node wf-node-ai" cx="700" cy="300" r="24" />
          <circle class="wf-node" cx="950" cy="200" r="12" />
        </svg>
      </div>

      <div class="hero-card">
        <div class="status-badge">
          <span class="status-dot"></span>
          <span>Open for Summer 2026 Internship in Shenzhen</span>
        </div>
        
        <h1 id="home-title" class="hero-title">
          Engineering the Next Generation of <br/>
          <span class="gradient-text">Automation</span> & <span class="gradient-text-ai">AI Agents</span>
        </h1>
        
        <p class="hero-tagline">
          我是冯乙峻，是一名人工智能专业学生。专注 <strong>Python + RPA + n8n + AI Agent</strong> 的系统落地。
          不只写玩具代码，而是将重复业务拆解为可规模化、可交付的自动化闭环，并已在真实商业环境中得到验证。
        </p>

        <nav class="hero-actions" aria-label="首页主要入口">
          <a class="action-btn action-primary" href="projects.html">查看项目演示视频</a>
          <a class="action-btn action-secondary" href="rpa/notes/experience-31.html">31 个商业实战复盘</a>
          <a class="action-btn action-secondary" href="geek-scenarios.html">日常提效与极客巧思</a>
        </nav>
      </div>

      <!-- Core Metrics -->
      <div class="metrics-row">
        <div class="metric-item">
          <div class="metric-value">5,000+</div>
          <div class="metric-label">兼职交付营收 (RMB)</div>
        </div>
        <div class="metric-item">
          <div class="metric-value">国赛二等奖</div>
          <div class="metric-label">蓝桥杯 Python 组 (2026)</div>
        </div>
        <div class="metric-item">
          <div class="metric-value">31+</div>
          <div class="metric-label">真实自动化需求落地</div>
        </div>
      </div>
    </section>

    <section class="bento-section">
      <div class="section-header">
        <div class="section-kicker">Core Competencies</div>
        <h2 class="section-title">Why Me?</h2>
      </div>

      <div class="bento-grid">
        <!-- AI Agent + RPA Bento -->
        <a href="projects.html" class="bento-card bento-large">
          <div class="card-icon" style="color: #a78bfa;">🧠</div>
          <h3 class="card-title">AI Agent + RPA 深度融合</h3>
          <p class="card-desc">
            拒绝传统的“点点按按”，我熟练掌握利用 <strong>Dify</strong> 快速搭建智能体，通过大模型 API 进行文本理解。并使用 <strong>n8n</strong> 与 <strong>影刀 RPA</strong> 联动，实现运行状态与消息的秒级推送通报闭环。
          </p>
          <div class="trust-tags">
            <span class="trust-tag trust-tag-ai">Dify 智能体</span>
            <span class="trust-tag trust-tag-ai">OpenClaw</span>
            <span class="trust-tag">n8n Workflow</span>
          </div>
        </a>

        <!-- Execution Bento -->
        <a href="rpa/notes/experience-31.html" class="bento-card bento-medium">
          <div class="card-icon" style="color: #3b82f6;">⚡</div>
          <h3 class="card-title">极强的商业与开发基盘</h3>
          <p class="card-desc">
            半学期兼职创收 5000+ 元。熟练封装 WPS 接口 JS 脚本及多维表格指令。熟悉 <strong>MySQL/SQL Server</strong> 与 <strong>Ubuntu Linux</strong>，具备坚实的底层支撑。
          </p>
          <div class="trust-tags">
            <span class="trust-tag">WPS API</span>
            <span class="trust-tag">MySQL/Linux</span>
          </div>
        </a>

        <!-- Video Demo Bento -->
        <div class="bento-card bento-wide">
          <div>
            <div class="card-icon" style="color: #10b981;">▶️</div>
            <h3 class="card-title">“行不行，看视频”</h3>
            <p class="card-desc">
              跨境电商自动化上架与数据流转系统。利用影刀模拟人工，n8n 编排 API，MySQL 存储清洗数据，ntfy 秒级推送。累计运行数月，为客户缩减 80% 人工耗时。
            </p>
            <a href="projects.html" class="action-btn action-secondary" style="margin-top: 24px; padding: 0 16px; height: 36px; font-size: 0.9rem;">查看完整项目描述</a>
          </div>
          <div class="video-wrapper">
            <div class="video-placeholder">
              <div class="play-icon"></div>
              <span>演示视频预留位 (B站/网盘链接)</span>
            </div>
            <!-- 替换为真实 iframe 即可 -->
            <!-- <iframe src="https://player.bilibili.com/player.html?bvid=..." scrolling="no" border="0" frameborder="no" framespacing="0" allowfullscreen="true"></iframe> -->
          </div>
        </div>

      </div>
    </section>
  </main>
</template>
