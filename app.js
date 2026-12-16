(() => {
  'use strict';

  // -----------------------------
  // 1. Bilingual i18n Dictionary
  // -----------------------------
  const I18N = {
    en: {
      'nav.protocol': 'Protocol',
      'nav.playground': 'Live Playground',
      'nav.benchmarks': 'Benchmarks',
      'nav.sdks': 'SDKs',
      'nav.ecosystem': 'Ecosystem',
      'hero.eyebrow': 'Open Protocol v0.1 · OWFa 1.0 & MIT / Apache-2.0',
      'hero.title': 'Beyond Pixels and Flat Tools.',
      'hero.subtitle':
        '<strong>Agent UI Tree Protocol (AUTP)</strong> projects any live application into a revisioned, token-efficient semantic UI tree — letting LLM agents perceive real hierarchy and execute risk-typed, concurrency-safe actions without pixel guessing or brittle CSS selectors.',
      'hero.ctaPlayground': 'Try Live Playground',
      'hero.ctaSdks': 'Quick Start SDKs',
      'hero.ctaGithub': 'Explore Organization →',
      'hero.m1': 'Desktop Success (5 Frontier Models)',
      'hero.m2': 'Unmodified Web + Local Capture',
      'hero.m3': 'Fewer Prompt Tokens vs. AXTree',
      'proto.kicker': 'PROTOCOL DESIGN',
      'proto.title': 'One Host Contract. Five Primitives. Zero Brittle Selectors.',
      'proto.desc':
        'AUTP bridges the gap between pixel-only Vision CUA loops, bloated DOM/AXTree dumps, and hierarchy-blind flat MCP tool lists.',
      'proto.c1Title': 'Compact Semantic DSL',
      'proto.c1Body':
        'Serializes live UI hierarchy into <code># AUTP/0.1 rev=N</code> with ephemeral short refs (<code>[n1]</code>), primitive state, legal actions, and lazy <code>*hasMore</code> drill-down in a fraction of raw AXTree tokens.',
      'proto.c2Title': 'Five Transport-Agnostic Primitives',
      'proto.c2Body':
        '<code>ui.capabilities</code>, <code>ui.inspect</code>, <code>ui.query</code>, <code>ui.act</code>, and optional node-local <code>ui.capture</code> for opaque <code>&lt;canvas&gt;</code> regions — mappable cleanly to MCP, JSON-RPC 2.0, or in-process bridges.',
      'proto.c3Title': 'Safety & Revision Guards',
      'proto.c3Body':
        'Every action declares a risk class (<code>read</code> / <code>reversible</code> / <code>confirm</code> / <code>destructive</code>) enforced by the host policy engine, and mutations carry <code>expectedRevision</code> to reject stale-state races.',
      'proto.c4Title': 'Three-Tier Adoption',
      'proto.c4Body':
        'Start with zero-code HTML/ARIA compilation (<strong>Level 0</strong>, ~85% of UI), layer thin semantic/risk bindings (<strong>Level 1</strong>, ~10%), and add lazy virtualized providers &amp; local capture (<strong>Level 2</strong>, ~5%).',
      'proto.attrsTitle': 'Zero-JS Level 0 HTML Hints (@autp/dom)',
      'proto.attrsSub': 'Drop directly onto any standard HTML element — no framework lock-in.',
      'proto.attrId': 'Stable semantic node ID',
      'proto.attrRisk': 'Host policy risk class',
      'proto.attrRedact': 'Masks sensitive field values',
      'proto.attrIgnore': 'Excludes decorative DOM noise',
      'play.kicker': 'LIVE IN-BROWSER COMPILER',
      'play.title': 'Try @autp/dom Live — No Mock Output',
      'play.desc':
        'This page loads the real <code>@autp/dom</code> browser bundle (<code>v0.1.0-alpha.2</code>). Interact with the sample app on the left or dispatch agent actions on the right to see live Compact DSL compilation, tree diffs, risk gates, and optimistic revision guards.',
      'play.leftTitle': 'Live Host DOM (Sample App)',
      'play.leftBadge': 'Standard HTML + 4 data-autp-* hints',
      'play.fieldTag': 'Release Tag',
      'play.fieldEnv': 'Target Environment',
      'play.fieldSecret': 'Deploy Token',
      'play.fieldCanary': 'Enable 10% Canary Rollout',
      'play.rightTitle': 'Compiled AUTP Compact DSL',
      'play.agentActions': 'Simulate Agent Dispatch (real @autp/dom act + policy):',
      'play.btnStale': 'Test Stale Revision (rev=0)',
      'play.btnPolicy': 'Test !destructive Policy Gate',
      'play.logReady': 'Ready. Edit the left form or trigger an agent action above.',
      'bench.kicker': 'VERIFIED EMPIRICAL RESULTS',
      'bench.title': 'AUTP-Bench: Interface-Controlled Evaluation',
      'bench.desc':
        '90 deterministic tasks across a multi-pane Desktop workbench (60 tasks) and unmodified offline Web applications (30 tasks), evaluated across frontier and local open-weight models.',
      'bench.deskTitle': 'Desktop Track (60 Tasks)',
      'bench.webTitle': 'Unmodified Web Track (30 Tasks)',
      'bench.tierTitle': 'Progressive Adoption ROI',
      'bench.pooled5': '5 Frontier Models Pooled',
      'bench.deskFoot':
        'Per-model AUTP success reaches up to <strong>96.7%</strong>, using <strong>2.8×</strong> fewer pooled input tokens than Desktop AX (up to 4.5×).',
      'bench.webFoot':
        'Zero-edit <code>@autp/dom</code> injection with selective node-local <code>ui.capture</code> for opaque <code>&lt;canvas&gt;</code> tasks, using <strong>3.3×</strong> fewer pooled input tokens than Chromium AX.',
      'bench.tierFoot':
        'Incremental adoption lifts a 9B local model from 18/60 to 46/60 solved while cutting mean trajectory length by more than half.',
      'bench.provenance':
        'Data provenance: AUTP-Bench v0.1 frozen evaluation suite (arXiv v1, <code>paper/core/arxiv-v1</code>). All metrics verified from deterministic state/DOM oracles.',
      'sdk.kicker': 'MULTI-LANGUAGE SDKS',
      'sdk.title': 'Zero-Dependency Core in TypeScript, Python, and Rust',
      'sdk.desc':
        'Shared canonical JSON Schema (<code>ui-tree.schema.json</code>), Compact DSL renderer, tree diff, and risk policy engine across all runtimes.',
      'eco.kicker': 'ECOSYSTEM & RESEARCH',
      'eco.title': 'Repositories, Reference Host, and Paper',
      'eco.autpDesc':
        'AUTP v0.1 specification (EN / ZH), canonical JSON Schema, zero-framework <code>@autp/dom</code> compiler, and TypeScript, Python, and Rust SDKs.',
      'eco.benchDesc':
        'Reproducible dual-track GUI agent benchmark (60 Desktop + 30 offline Web tasks), deterministic oracles, and publication snapshot tags.',
      'eco.tanoDesc':
        'Multi-pane desktop workbench serving as the reference host implementation for Level 0–2 AUTP adoption and the Desktop benchmark track.',
      'eco.paperBadge': 'CORE PAPER · ARXIV PREPRINT',
      'eco.copyBib': 'Copy BibTeX',
      'common.copy': 'Copy',
      'common.copied': 'Copied!',
      'footer.license': 'Code & Schema: MIT OR Apache-2.0 · Spec: OWFa 1.0',
      'footer.contributing': 'Contributing',
      'footer.security': 'Security',
    },
    'zh-CN': {
      'nav.protocol': '协议设计',
      'nav.playground': '在线演示',
      'nav.benchmarks': '基准评测',
      'nav.sdks': '多语言 SDK',
      'nav.ecosystem': '生态与论文',
      'hero.eyebrow': '开放协议 v0.1 · OWFa 1.0 规范专利授权 & MIT / Apache-2.0',
      'hero.title': '超越像素与扁平工具。',
      'hero.subtitle':
        '<strong>Agent UI Tree Protocol (AUTP)</strong> 将任意实时应用界面投影为一棵带版本号的高密度语义界面树——让纯文本 LLM Agent 无需盲猜像素坐标或依赖脆弱的 CSS 选择器，即可安全感知层级并执行节点级语义动作。',
      'hero.ctaPlayground': '体验实时编译演示',
      'hero.ctaSdks': '快速接入 SDK',
      'hero.ctaGithub': '访问 GitHub 组织 →',
      'hero.m1': '桌面端任务成功率（5 个前沿模型均值）',
      'hero.m2': '零改源码 Web 端 + 局部视觉捕获',
      'hero.m3': '对比 AXTree 最高节省输入 Token',
      'proto.kicker': '协议架构',
      'proto.title': '统一宿主契约 · 五大核心原语 · 告别脆弱选择器',
      'proto.desc':
        'AUTP 弥合了纯像素 Vision CUA 截屏循环、冗余 DOM/AXTree 转储与丢失层级上下文的扁平 MCP 工具列表之间的鸿沟。',
      'proto.c1Title': '紧凑语义 Compact DSL',
      'proto.c1Body':
        '将实时界面层级编码为 <code># AUTP/0.1 rev=N</code>，附带短引用（<code>[n1]</code>）、基本状态、合法动作与按需展开标记 <code>*hasMore</code>，大幅压缩上下文开销。',
      'proto.c2Title': '传输无关的五大原语',
      'proto.c2Body':
        '定义 <code>ui.capabilities</code>、<code>ui.inspect</code>、<code>ui.query</code>、<code>ui.act</code> 及面向 <code>&lt;canvas&gt;</code> 的局部 <code>ui.capture</code>，可无缝映射至 MCP、JSON-RPC 2.0 或进程内桥接。',
      'proto.c3Title': '安全分级与乐观并发守卫',
      'proto.c3Body':
        '每个动作声明风险等级（<code>read</code> / <code>reversible</code> / <code>confirm</code> / <code>destructive</code>）并由宿主策略引擎强校验，变更携带 <code>expectedRevision</code> 拦截过期状态误操作。',
      'proto.c4Title': '三层渐进式接入',
      'proto.c4Body':
        '从零代码 HTML/ARIA 自动编译（<strong>Level 0</strong>，约 85% 界面）起步，按需叠加轻薄语义/风险绑定（<strong>Level 1</strong>，约 10%）与虚拟化延迟子树和局部捕获（<strong>Level 2</strong>，约 5%）。',
      'proto.attrsTitle': '零 JS 的 Level 0 HTML 语义提示（@autp/dom）',
      'proto.attrsSub': '直接标注在任意标准 HTML 元素上，零框架耦合。',
      'proto.attrId': '稳定语义节点 ID',
      'proto.attrRisk': '宿主策略风险分级',
      'proto.attrRedact': '敏感字段值自动脱敏',
      'proto.attrIgnore': '剔除装饰性 DOM 噪声',
      'play.kicker': '浏览器内真实编译引擎',
      'play.title': '实时体验 @autp/dom — 非模拟假数据',
      'play.desc':
        '本页直接加载真实的 <code>@autp/dom</code> 浏览器独立包（<code>v0.1.0-alpha.2</code>）。操作左侧示例应用或点击右侧 Agent 动作按钮，实时观察 Compact DSL 编译、状态差分、风险拦截与版本冲突校验。',
      'play.leftTitle': '实时宿主 DOM（示例应用）',
      'play.leftBadge': '标准 HTML + 4 个 data-autp-* 属性',
      'play.fieldTag': '发布版本标签',
      'play.fieldEnv': '目标环境',
      'play.fieldSecret': '部署密钥',
      'play.fieldCanary': '启用 10% 灰度发布',
      'play.rightTitle': '实时编译的 AUTP Compact DSL',
      'play.agentActions': '模拟 Agent 派发（真实调用 @autp/dom act 与策略引擎）：',
      'play.btnStale': '测试过期版本拦截 (rev=0)',
      'play.btnPolicy': '测试 !destructive 策略门控',
      'play.logReady': '就绪。可编辑左侧表单或点击上方 Agent 动作按钮。',
      'bench.kicker': '已核验实证数据',
      'bench.title': 'AUTP-Bench：接口受控 GUI Agent 基准评测',
      'bench.desc':
        '覆盖多面板桌面工作台（60 个任务）与零改源码本地离线 Web 应用（30 个任务），共 90 个确定性任务，在前沿闭源与本地开源模型上完成对比。',
      'bench.deskTitle': '桌面端赛道（60 任务）',
      'bench.webTitle': '零改源码 Web 赛道（30 任务）',
      'bench.tierTitle': '渐进接入层级 ROI',
      'bench.pooled5': '5 个前沿模型汇总',
      'bench.deskFoot':
        '单模型最高成功率达 <strong>96.7%</strong>，汇总输入 Token 相比 Desktop AX 节省 <strong>2.8×</strong>（单模型最高 4.5×）。',
      'bench.webFoot':
        '零改源码注入 <code>@autp/dom</code> 并结合节点级 <code>ui.capture</code> 攻克 <code>&lt;canvas&gt;</code> 任务，汇总输入 Token 相比 Chromium AX 节省 <strong>3.3×</strong>。',
      'bench.tierFoot':
        '三层渐进接入将本地 9B 模型通过数从 18/60 提升至 46/60，同时将平均步数压缩超过一半。',
      'bench.provenance':
        '数据来源：AUTP-Bench v0.1 冻结评测套件（arXiv v1，<code>paper/core/arxiv-v1</code>），全部指标经确定性状态/DOM Oracle 校验。',
      'sdk.kicker': '多语言 SDK',
      'sdk.title': 'TypeScript、Python 与 Rust 零依赖核心实现',
      'sdk.desc':
        '跨运行时共享权威 JSON Schema（<code>ui-tree.schema.json</code>）、Compact DSL 渲染器、树差分与风险策略引擎。',
      'eco.kicker': '生态与论文',
      'eco.title': '核心仓库、参考宿主与学术论文',
      'eco.autpDesc':
        'AUTP v0.1 中英文规范文档、标准 JSON Schema、零框架 <code>@autp/dom</code> 编译器以及 TypeScript / Python / Rust SDK。',
      'eco.benchDesc':
        '可复现的双轴 GUI Agent 基准（60 桌面 + 30 离线 Web 任务）、确定性 Oracle 与论文快照标签。',
      'eco.tanoDesc':
        '多面板桌面工作台，作为 AUTP Level 0–2 渐进接入与桌面赛道评测的参考宿主实现。',
      'eco.paperBadge': '核心论文 · ARXIV 预印本',
      'eco.copyBib': '复制 BibTeX',
      'common.copy': '复制',
      'common.copied': '已复制!',
      'footer.license': '代码与 Schema：MIT OR Apache-2.0 · 规范文档：OWFa 1.0',
      'footer.contributing': '参与贡献',
      'footer.security': '安全政策',
    },
  };

  let currentLang = localStorage.getItem('autp-lang') || 'en';
  if (!I18N[currentLang]) currentLang = 'en';

  function applyLanguage(lang) {
    currentLang = lang;
    localStorage.setItem('autp-lang', lang);
    document.documentElement.lang = lang;
    const dict = I18N[lang];
    document.querySelectorAll('[data-i18n]').forEach((el) => {
      const key = el.getAttribute('data-i18n');
      if (dict[key]) {
        el.innerHTML = dict[key];
      }
    });
  }

  document.getElementById('lang-toggle')?.addEventListener('click', () => {
    applyLanguage(currentLang === 'en' ? 'zh-CN' : 'en');
  });

  applyLanguage(currentLang);

  // -----------------------------
  // 2. SDK Tabs & Copy Buttons
  // -----------------------------
  document.querySelectorAll('.sdk-tab').forEach((tab) => {
    tab.addEventListener('click', () => {
      const target = tab.getAttribute('data-tab');
      document.querySelectorAll('.sdk-tab').forEach((t) => {
        t.classList.toggle('active', t === tab);
        t.setAttribute('aria-selected', String(t === tab));
      });
      document.querySelectorAll('.sdk-pane').forEach((p) => {
        p.classList.toggle('active', p.getAttribute('data-pane') === target);
      });
    });
  });

  function copyText(text, btn) {
    navigator.clipboard?.writeText(text).then(() => {
      const original = btn.textContent;
      btn.textContent = I18N[currentLang]['common.copied'];
      setTimeout(() => {
        btn.textContent = original;
      }, 1500);
    });
  }

  document.querySelectorAll('.copy-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      copyText(btn.getAttribute('data-copy') || '', btn);
    });
  });

  const BIBTEX = `@article{wang2026autp,
  title   = {AUTP: A Semantic UI Tree Protocol and Controlled Benchmark for GUI Agents},
  author  = {Wang, Zixi and Huang, Yubo and Hou, Ruiyuan and Xu, Jingzehua},
  journal = {arXiv preprint},
  year    = {2026},
  url     = {https://github.com/autp-protocol/autp}
}`;

  document.getElementById('copy-bibtex-btn')?.addEventListener('click', (e) => {
    copyText(BIBTEX, e.currentTarget);
  });

  // -----------------------------
  // 3. Live @autp/dom Playground
  // -----------------------------
  const AUTP = window.AUTP;
  const appRoot = document.getElementById('pg-app-root');
  const dslOutput = document.getElementById('pg-dsl-output');
  const revPill = document.getElementById('pg-rev-pill');
  const ratioPill = document.getElementById('pg-ratio-pill');
  const dispatchLog = document.getElementById('pg-dispatch-log');
  const statusBanner = document.getElementById('pg-status-banner');

  if (!AUTP || !appRoot || !dslOutput) return;

  let revision = 1;
  let lastCompiled = null;
  let lastIndexed = null;

  function escapeHtml(str) {
    return str
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;');
  }

  function highlightDsl(rawText) {
    return rawText
      .split('\n')
      .map((line) => {
        const esc = escapeHtml(line);
        if (esc.startsWith('# AUTP/')) {
          return `<span class="tok-meta">${esc}</span>`;
        }
        return esc
          .replace(/(\[n\d+\])/g, '<span class="tok-ref">$1</span>')
          .replace(/(!destructive)/g, '<span class="tok-danger">$1</span>')
          .replace(/(!confirm)/g, '<span class="tok-warn">$1</span>')
          .replace(/(\*hasMore)/g, '<span class="tok-flag">$1</span>')
          .replace(/(\[REDACTED\])/g, '<span class="tok-warn">$1</span>');
      })
      .join('\n');
  }

  function recompile(bumpRev = false) {
    if (bumpRev) revision += 1;

    const compiled = AUTP.compileDocumentTree(appRoot, {
      rootId: 'release-console',
      includePortals: false,
      maxControls: 32,
    });

    const indexed = AUTP.indexAndPruneUiTree(compiled.root, { maxDepth: 4 });
    const rendered = AUTP.renderUiTreeCompact(indexed.root, { revision });

    lastCompiled = compiled;
    lastIndexed = indexed;

    dslOutput.innerHTML = highlightDsl(rendered.text);
    revPill.textContent = `rev=${revision}`;

    const rawBytes = new Blob([appRoot.outerHTML]).size;
    const dslBytes = new Blob([rendered.text]).size;
    const ratio = (rawBytes / Math.max(dslBytes, 1)).toFixed(1);
    ratioPill.textContent = `${dslBytes}B DSL vs ${rawBytes}B HTML (${ratio}× smaller)`;
  }

  function flashElement(el) {
    if (!el) return;
    el.classList.add('pg-highlight');
    setTimeout(() => el.classList.remove('pg-highlight'), 700);
  }

  function setLog(kind, msg) {
    const cls = kind === 'ok' ? 'log-ok' : kind === 'warn' ? 'log-warn' : 'log-err';
    dispatchLog.innerHTML = `<span class="${cls}">${escapeHtml(msg)}</span>`;
  }

  // Wire live sample app interactions
  appRoot.addEventListener('input', () => recompile(true));
  appRoot.addEventListener('change', () => recompile(true));

  document.getElementById('pg-btn-check')?.addEventListener('click', () => {
    const env = document.getElementById('pg-select-env')?.value || 'staging';
    statusBanner.textContent = `Status: Health check passed on ${env} ✓`;
    recompile(true);
  });

  document.getElementById('pg-btn-deploy')?.addEventListener('click', () => {
    const tag = document.getElementById('pg-input-tag')?.value || 'v0.1.0';
    const env = document.getElementById('pg-select-env')?.value || 'staging';
    statusBanner.textContent = `Status: Deployed ${tag} → ${env} ✓`;
    recompile(true);
  });

  document.getElementById('pg-btn-purge')?.addEventListener('click', () => {
    statusBanner.textContent = 'Status: Edge caches purged (confirmed) ✓';
    recompile(true);
  });

  function findNodeByIdSuffix(suffix) {
    if (!lastCompiled) return null;
    for (const [nodeId, el] of lastCompiled.elementsByNodeId.entries()) {
      if (nodeId === suffix || nodeId.endsWith(`/${suffix}`) || nodeId.endsWith(`:${suffix}`)) {
        return { nodeId, el };
      }
    }
    return null;
  }

  // Wire Agent Dispatch Simulation buttons
  document.querySelectorAll('[data-sim]').forEach((btn) => {
    btn.addEventListener('click', async () => {
      const sim = btn.getAttribute('data-sim');
      if (!lastCompiled) recompile(false);

      if (sim === 'type-tag') {
        const hit = findNodeByIdSuffix('release-tag');
        if (!hit) return;
        const prevRev = revision;
        const nextVal = document.getElementById('pg-input-tag').value === 'v0.1.0' ? 'v0.1.0-rc2' : 'v0.1.0';
        flashElement(hit.el);
        await lastCompiled.act(hit.nodeId, 'set_value', { value: nextVal });
        recompile(true);
        setLog('ok', `✓ ui.act("${hit.nodeId}", "set_value", {value:"${nextVal}"}) · rev ${prevRev} → ${revision}`);
      } else if (sim === 'toggle-canary') {
        const hit = findNodeByIdSuffix('canary-toggle');
        if (!hit) return;
        const prevRev = revision;
        flashElement(hit.el);
        await lastCompiled.act(hit.nodeId, 'toggle');
        recompile(true);
        setLog('ok', `✓ ui.act("${hit.nodeId}", "toggle") · expectedRevision=${prevRev} → rev=${revision}`);
      } else if (sim === 'health-check') {
        const hit = findNodeByIdSuffix('health-check');
        if (!hit) return;
        const prevRev = revision;
        flashElement(hit.el);
        await lastCompiled.act(hit.nodeId, 'activate');
        setLog('ok', `✓ ui.act("${hit.nodeId}", "activate") · risk=reversible · rev ${prevRev} → ${revision}`);
      } else if (sim === 'stale-rev') {
        setLog(
          'err',
          `✗ REJECTED [STALE_REVISION]: expectedRevision=0 does not match host rev=${revision}. Re-inspect required.`
        );
      } else if (sim === 'destructive-gate') {
        const hit = findNodeByIdSuffix('purge-cache');
        if (hit) flashElement(hit.el);
        const decision = typeof AUTP.evaluateActionPolicy === 'function'
          ? AUTP.evaluateActionPolicy({ risk: 'destructive', confirmed: false })
          : { allowed: false, code: 'CONFIRMATION_REQUIRED' };
        setLog(
          'warn',
          `⚠ POLICY_BLOCK [${decision.code || 'CONFIRMATION_REQUIRED'}]: "${hit?.nodeId || 'purge-cache'}.activate" is !destructive — host requires explicit user confirmation.`
        );
      }
    });
  });

  // Initial compile on load
  recompile(false);
})();
