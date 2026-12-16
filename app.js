(() => {
  'use strict';

  const I18N = {
    en: {
      'nav.spec': 'Specification',
      'nav.workbench': 'Compiler',
      'nav.benchmarks': 'Benchmarks',
      'nav.sdks': 'SDKs',
      'nav.paper': 'Paper',
      'hero.title': '<span class="hl">Semantic UI trees</span><br/>for AI agents.',
      'hero.tagline': 'Beyond pixels and flat tools.',
      'hero.lead':
        'AUTP is an open, transport-agnostic host contract that projects a live application into a revisioned semantic UI tree. Agents inspect hierarchy on demand and dispatch node-scoped actions with declared risk classes and optimistic concurrency checks.',
      'hero.ctaCompiler': 'Open Live Compiler',
      'hero.ctaInstall': 'Install SDKs',
      'hero.ctaOrg': 'autp-protocol on GitHub →',
      'strip.s1': 'Pooled Desktop completion across 5 frontier models (vs. 53–60% baselines)',
      'strip.s2': 'Unmodified Web completion with @autp/dom + local ui.capture',
      'strip.s3': 'Pooled input token reduction vs. AXTree (up to 4.5× per model)',
      'strip.s4': 'Incremental adoption from zero-edit HTML/ARIA to lazy providers',
      'spec.title': 'Five primitives and three adoption tiers',
      'spec.sub':
        'Instead of coupling agents to screenshot coordinates, raw DOM dumps, or flat tool lists detached from UI state, AUTP defines a minimal host contract that maps onto MCP, JSON-RPC 2.0, or in-process bridges.',
      'spec.primLabel': 'Protocol primitives',
      'spec.thMethod': 'Method',
      'spec.thPurpose': 'Role',
      'spec.pCap': 'Negotiate protocol version, risk policy mode, and optional capture support.',
      'spec.pInspect': 'Return the active semantic tree (Compact DSL or JSON) with current <code>rev</code> and lazy <code>*hasMore</code> markers.',
      'spec.pQuery': 'Filter or drill into a specific subtree by node ref, kind, or text without dumping the full UI.',
      'spec.pAct': 'Execute a declared node action guarded by <code>expectedRevision</code> and host risk policy (<code>read</code> / <code>reversible</code> / <code>confirm</code> / <code>destructive</code>).',
      'spec.pCapture': 'Optional node-scoped pixel capture for opaque <code>&lt;canvas&gt;</code> or WebGL regions only.',
      'spec.tierLabel': 'Progressive adoption',
      'spec.t0': 'Zero-framework HTML/ARIA compiler (<code>@autp/dom</code>). Discovers controls, labels, portals, and dialogs out of the box.',
      'spec.t1': 'Declarative shell bindings for domain-specific commands, custom shortcuts, and explicit risk classes.',
      'spec.t2': 'Lazy non-DOM subtree providers for virtualized grids, editors, and selective <code>ui.capture</code> surfaces.',
      'spec.attrLabel': 'Zero-JS HTML attributes',
      'spec.aId': 'Stable semantic node identifier',
      'spec.aRisk': 'Declare confirm or destructive risk',
      'spec.aRedact': 'Mask sensitive input values',
      'spec.aIgnore': 'Omit decorative DOM subtrees',
      'play.title': 'See the page the way an agent does',
      'play.desc':
        'A live demo running the real <code>@autp/dom</code> compiler in your browser. On the left is an ordinary web page; AUTP turns it into the short text on the right, which is exactly what an AI agent reads. The buttons below play the agent: they operate the page through AUTP and show how outdated or risky actions get blocked.',
      'play.leftTitle': 'Your app',
      'play.leftHint': 'An ordinary web page. Try editing the form.',
      'play.fieldTag': 'Release Tag',
      'play.fieldEnv': 'Environment',
      'play.fieldSecret': 'Deploy Token',
      'play.fieldCanary': 'Enable 10% Canary Rollout',
      'play.rightTitle': 'What the agent reads',
      'play.rightHint': 'AUTP compiles the page into this text tree, live.',
      'play.revTip': 'Version number: goes up every time the page changes',
      'play.ratioTip': 'Size of the text the agent reads vs. the raw HTML',
      'play.agentActions': 'Act as the agent',
      'play.actHint': 'Each button sends one AUTP command. The last two show safety checks.',
      'play.btnStale': 'Act on an outdated view (rev=0)',
      'play.btnPolicy': 'Press a destructive button',
      'play.logReady': 'Click a command above. The result shows up here.',
      'log.ok': 'Done. The page changed and the version went up.',
      'log.okSame': 'Done. The button was pressed.',
      'log.stale': 'Blocked: the agent was looking at an outdated version of the page.',
      'log.policy': 'Blocked: this action is marked destructive and needs a human to confirm.',
      'bench.title': 'AUTP-Bench v0.1 evaluation',
      'bench.desc':
        'Interface-controlled evaluation over 90 deterministic tasks (60 multi-pane Desktop workbench tasks and 30 unmodified offline Web tasks) verified by state and DOM oracles.',
      'bench.t1Cap': 'Table 1 · Pooled completion across 5 frontier models',
      'bench.t2Cap': 'Table 2 · Cumulative adoption tiers (Local Qwen3.5-9B, 60 Desktop tasks)',
      'bench.thTrack': 'Track',
      'bench.thInterface': 'Interface',
      'bench.thSr': 'Success',
      'bench.thNotes': 'Tokens vs. AX',
      'bench.deskCell': 'Desktop<br/><span class="t-muted">60 tasks</span>',
      'bench.webCell': 'Unmodified Web<br/><span class="t-muted">30 tasks</span>',
      'bench.thTier': 'Tier Configuration',
      'bench.thSolved': 'Solved',
      'bench.thSteps': 'Mean Steps',
      'bench.provenance':
        'Source: AUTP-Bench v0.1 frozen suite (<code>paper/core/arxiv-v1</code>). Per-model frontier Desktop success reaches up to 96.7%.',
      'sdk.title': 'TypeScript, Python, and Rust implementations',
      'sdk.sub':
        'Zero-dependency core packages sharing the canonical JSON Schema (<code>ui-tree.schema.json</code>), Compact DSL serializer, tree diff, and risk policy engine.',
      'eco.title': 'Repositories and publication',
      'eco.autpDesc': 'AUTP v0.1 specification (EN/ZH), JSON Schema, @autp/dom compiler, and TypeScript, Python, and Rust SDKs.',
      'eco.benchDesc': '90-task interface-controlled Desktop and Web benchmark suite, deterministic oracles, and publication snapshots.',
      'eco.tanoDesc': 'Reference multi-pane desktop workbench implementing Level 0–2 AUTP adoption for the Desktop track.',
      'eco.copyBib': 'BibTeX',
      'common.copy': 'Copy',
      'common.copied': 'Copied',
      'footer.license': 'Code & Schema: MIT OR Apache-2.0 · Spec: OWFa 1.0',
      'footer.contributing': 'Contributing',
      'footer.security': 'Security',
    },
    'zh-CN': {
      'nav.spec': '协议规范',
      'nav.workbench': '实时编译',
      'nav.benchmarks': '基准评测',
      'nav.sdks': 'SDK',
      'nav.paper': '论文',
      'hero.title': '<span class="hl">语义界面树</span><br/>专为 AI Agent 设计',
      'hero.tagline': '超越像素与扁平工具',
      'hero.lead':
        'AUTP 是一套开放、传输无关的宿主协议，将实时应用投影为带版本号的语义界面树。Agent 可按需感知层级结构，并在风险分级与乐观并发校验下执行节点级语义动作。',
      'hero.ctaCompiler': '打开实时编译器',
      'hero.ctaInstall': '安装 SDK',
      'hero.ctaOrg': '前往 GitHub 组织 →',
      'strip.s1': '5 个前沿模型桌面端汇总成功率（基线 53–60%）',
      'strip.s2': '零改源码 Web 端汇总成功率（@autp/dom + 局部 ui.capture）',
      'strip.s3': '对比 AXTree 的汇总输入 Token 节省倍数（单模型最高 4.5×）',
      'strip.s4': '从零改源码 HTML/ARIA 到延迟提供者的三层渐进接入',
      'spec.title': '五大原语与三层渐进接入',
      'spec.sub':
        'AUTP 不依赖截屏坐标、冗余 DOM 转储或脱离界面上下文的扁平工具列表，而是定义了一套最小宿主契约，可映射到 MCP、JSON-RPC 2.0 或进程内桥接。',
      'spec.primLabel': '协议原语',
      'spec.thMethod': '方法',
      'spec.thPurpose': '职责',
      'spec.pCap': '协商协议版本、宿主风险策略模式以及是否支持局部视觉捕获。',
      'spec.pInspect': '返回当前语义界面树（Compact DSL 或 JSON），附带版本号 <code>rev</code> 与按需展开标记 <code>*hasMore</code>。',
      'spec.pQuery': '按节点引用、类型或文本检索并下钻局部子树，避免全量转储。',
      'spec.pAct': '在 <code>expectedRevision</code> 与风险策略（<code>read</code> / <code>reversible</code> / <code>confirm</code> / <code>destructive</code>）约束下执行节点动作。',
      'spec.pCapture': '仅面向不透明 <code>&lt;canvas&gt;</code> 或 WebGL 区域的可选节点级像素捕获。',
      'spec.tierLabel': '渐进式接入层级',
      'spec.t0': '零框架 HTML/ARIA 编译器（<code>@autp/dom</code>），开箱自动发现控件、标签与浮层弹窗。',
      'spec.t1': '面向业务命令、快捷键与显式风险分级的轻薄声明式绑定。',
      'spec.t2': '面向虚拟化列表、编辑器及局部 <code>ui.capture</code> 表面的延迟非 DOM 子树提供者。',
      'spec.attrLabel': '零 JS 的 HTML 属性标注',
      'spec.aId': '稳定语义节点标识',
      'spec.aRisk': '声明 confirm 或 destructive 风险',
      'spec.aRedact': '自动脱敏敏感输入值',
      'spec.aIgnore': '忽略装饰性 DOM 子树',
      'play.title': '看看 Agent 眼中的网页',
      'play.desc':
        '这是一个现场演示，页面里直接运行着真实的 <code>@autp/dom</code> 编译器。左边是一个普通网页；AUTP 把它编译成右边这段简短的文本，这正是 AI Agent 读到的内容。下方按钮扮演 Agent：通过 AUTP 操作网页，并演示过期或危险的操作如何被拦截。',
      'play.leftTitle': '你的网页',
      'play.leftHint': '一个普通网页，可以直接改改表单试试。',
      'play.fieldTag': '发布标签',
      'play.fieldEnv': '目标环境',
      'play.fieldSecret': '部署密钥',
      'play.fieldCanary': '启用 10% 灰度发布',
      'play.rightTitle': 'Agent 读到的内容',
      'play.rightHint': 'AUTP 把网页实时编译成这棵文本树。',
      'play.revTip': '版本号：网页每变化一次就加 1',
      'play.ratioTip': 'Agent 读到的文本与原始 HTML 的大小对比',
      'play.agentActions': '扮演 Agent',
      'play.actHint': '每个按钮发送一条 AUTP 指令，最后两个演示安全拦截。',
      'play.btnStale': '基于过期界面操作 (rev=0)',
      'play.btnPolicy': '尝试点击危险按钮',
      'play.logReady': '点击上方任一指令，结果会显示在这里。',
      'log.ok': '已执行：网页发生了变化，版本号随之增加。',
      'log.okSame': '已执行：按钮已被点击。',
      'log.stale': '已拦截：Agent 看到的是过期版本的网页。',
      'log.policy': '已拦截：这是危险操作，需要人工确认。',
      'bench.title': 'AUTP-Bench v0.1 评测结果',
      'bench.desc':
        '覆盖 90 个确定性任务（60 个多面板桌面工作台任务与 30 个零改源码离线 Web 任务），全部由状态与 DOM Oracle 校验。',
      'bench.t1Cap': '表 1 · 5 个前沿模型汇总任务成功率',
      'bench.t2Cap': '表 2 · 渐进接入层级消融（本地 Qwen3.5-9B，60 个桌面任务）',
      'bench.thTrack': '赛道',
      'bench.thInterface': '交互接口',
      'bench.thSr': '成功率',
      'bench.thNotes': '对比 AX Token 开销',
      'bench.deskCell': '桌面端<br/><span class="t-muted">60 任务</span>',
      'bench.webCell': '零改 Web<br/><span class="t-muted">30 任务</span>',
      'bench.thTier': '接入层级配置',
      'bench.thSolved': '通过数',
      'bench.thSteps': '平均步数',
      'bench.provenance':
        '数据来源：AUTP-Bench v0.1 冻结评测集（<code>paper/core/arxiv-v1</code>）。单模型桌面端最高成功率达 96.7%。',
      'sdk.title': 'TypeScript、Python 与 Rust 实现',
      'sdk.sub':
        '零依赖核心包共享统一 JSON Schema（<code>ui-tree.schema.json</code>）、Compact DSL 渲染器、树差分与风险策略引擎。',
      'eco.title': '代码仓库与论文',
      'eco.autpDesc': 'AUTP v0.1 中英文规范、JSON Schema、@autp/dom 编译器及 TypeScript / Python / Rust SDK。',
      'eco.benchDesc': '90 任务双轴桌面与 Web 基准套件、确定性 Oracle 与论文复现快照。',
      'eco.tanoDesc': '多面板桌面工作台，作为 Level 0–2 渐进接入与桌面赛道的参考宿主实现。',
      'eco.copyBib': '复制 BibTeX',
      'common.copy': '复制',
      'common.copied': '已复制',
      'footer.license': '代码与 Schema：MIT OR Apache-2.0 · 规范：OWFa 1.0',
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
      if (dict[key]) el.innerHTML = dict[key];
    });
    document.querySelectorAll('[data-i18n-title]').forEach((el) => {
      const key = el.getAttribute('data-i18n-title');
      if (dict[key]) el.title = dict[key];
    });
  }

  document.getElementById('lang-toggle')?.addEventListener('click', () => {
    applyLanguage(currentLang === 'en' ? 'zh-CN' : 'en');
  });

  applyLanguage(currentLang);

  // Theme
  document.getElementById('theme-toggle')?.addEventListener('click', () => {
    const next = document.documentElement.getAttribute('data-theme') === 'light' ? 'dark' : 'light';
    document.documentElement.setAttribute('data-theme', next);
    localStorage.setItem('autp-theme', next);
  });

  // Header shadow on scroll
  const header = document.querySelector('.site-header');
  const onScroll = () => header?.classList.toggle('scrolled', window.scrollY > 8);
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  // SDK Tabs
  const REGISTRY_META = {
    ts: 'npm · JSR · 0.1.0-alpha.2',
    py: 'PyPI · 0.1.0a1 · zero deps',
    rs: 'crates.io · 0.1.0-alpha.1 · serde',
  };
  const registryEl = document.getElementById('sdk-registry-meta');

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
      if (registryEl && REGISTRY_META[target]) {
        registryEl.textContent = REGISTRY_META[target];
      }
    });
  });

  function copyText(text, btn) {
    navigator.clipboard?.writeText(text).then(() => {
      const prev = btn.textContent;
      btn.textContent = I18N[currentLang]['common.copied'];
      setTimeout(() => { btn.textContent = prev; }, 1400);
    });
  }

  document.querySelectorAll('.copy-btn[data-copy]').forEach((btn) => {
    btn.addEventListener('click', () => copyText(btn.getAttribute('data-copy') || '', btn));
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

  // Live @autp/dom Compiler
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

  function escapeHtml(str) {
    return str.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
  }

  function highlightDsl(rawText) {
    return rawText
      .split('\n')
      .map((line) => {
        const esc = escapeHtml(line);
        if (esc.startsWith('# AUTP/')) return `<span class="t-head">${esc}</span>`;
        return esc
          .replace(/(\[n\d+\])/g, '<span class="t-ref">$1</span>')
          .replace(/(!destructive)/g, '<span class="t-err">$1</span>')
          .replace(/(!confirm)/g, '<span class="t-warn">$1</span>')
          .replace(/(\*hasMore)/g, '<span class="t-flag">$1</span>')
          .replace(/(redacted=true)/g, '<span class="t-warn">$1</span>');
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
    dslOutput.innerHTML = highlightDsl(rendered.text);
    revPill.textContent = `rev=${revision}`;

    const rawBytes = new Blob([appRoot.outerHTML]).size;
    const dslBytes = new Blob([rendered.text]).size;
    const ratio = (rawBytes / Math.max(dslBytes, 1)).toFixed(1);
    ratioPill.textContent = `${dslBytes}B vs ${rawBytes}B HTML (${ratio}×)`;
  }

  function flashElement(el) {
    if (!el) return;
    el.classList.add('pg-highlight');
    setTimeout(() => el.classList.remove('pg-highlight'), 650);
  }

  function setLog(kind, msg, humanKey) {
    const cls = kind === 'ok' ? 't-ok' : kind === 'warn' ? 't-warn' : 't-err';
    const human = humanKey ? I18N[currentLang][humanKey] : '';
    dispatchLog.innerHTML = (human ? `<div class="log-human">${escapeHtml(human)}</div>` : '')
      + `<span class="${cls}">${escapeHtml(msg)}</span>`;
  }

  appRoot.addEventListener('input', () => recompile(true));
  appRoot.addEventListener('change', () => recompile(true));

  document.getElementById('pg-btn-check')?.addEventListener('click', () => {
    const env = document.getElementById('pg-select-env')?.value || 'staging';
    statusBanner.textContent = `Health check passed (${env})`;
    recompile(true);
  });

  document.getElementById('pg-btn-deploy')?.addEventListener('click', () => {
    const tag = document.getElementById('pg-input-tag')?.value || 'v0.1.0';
    const env = document.getElementById('pg-select-env')?.value || 'staging';
    statusBanner.textContent = `Deployed ${tag} → ${env}`;
    recompile(true);
  });

  document.getElementById('pg-btn-purge')?.addEventListener('click', () => {
    statusBanner.textContent = 'Edge caches purged';
    recompile(true);
  });

  function findNode(suffix) {
    if (!lastCompiled) return null;
    for (const [nodeId, el] of lastCompiled.elementsByNodeId.entries()) {
      if (nodeId === suffix || nodeId.endsWith(`/${suffix}`) || nodeId.endsWith(`:${suffix}`)) {
        return { nodeId, el };
      }
    }
    return null;
  }

  document.querySelectorAll('[data-sim]').forEach((btn) => {
    btn.addEventListener('click', async () => {
      const sim = btn.getAttribute('data-sim');
      if (!lastCompiled) recompile(false);

      try {
        if (sim === 'type-tag') {
          const hit = findNode('release-tag');
          if (!hit) return;
          const prevRev = revision;
          const nextVal = document.getElementById('pg-input-tag').value === 'v0.1.0' ? 'v0.1.0-rc2' : 'v0.1.0';
          flashElement(hit.el);
          await lastCompiled.act(hit.nodeId, 'set_value', { value: nextVal });
          recompile(true);
          setLog('ok', `ok · ui.act("${hit.nodeId}", "set_value", {value:"${nextVal}"}) · rev ${prevRev} → ${revision}`, 'log.ok');
        } else if (sim === 'toggle-canary') {
          const hit = findNode('canary-toggle');
          if (!hit) return;
          const prevRev = revision;
          flashElement(hit.el);
          await lastCompiled.act(hit.nodeId, 'toggle');
          recompile(true);
          setLog('ok', `ok · ui.act("${hit.nodeId}", "toggle") · rev ${prevRev} → ${revision}`, 'log.ok');
        } else if (sim === 'health-check') {
          const hit = findNode('health-check');
          if (!hit) return;
          const prevRev = revision;
          flashElement(hit.el);
          await lastCompiled.act(hit.nodeId, 'activate');
          setLog('ok', `ok · ui.act("${hit.nodeId}", "activate") · rev ${prevRev} → ${revision}`, 'log.okSame');
        } else if (sim === 'stale-rev') {
          setLog('err', `STALE_REVISION · expectedRevision=0 != host rev=${revision}`, 'log.stale');
        } else if (sim === 'destructive-gate') {
          const hit = findNode('purge-cache');
          if (hit) flashElement(hit.el);
          const decision = typeof AUTP.evaluateActionPolicy === 'function'
            ? AUTP.evaluateActionPolicy({ risk: 'destructive', confirmed: false })
            : { allowed: false, code: 'CONFIRMATION_REQUIRED' };
          setLog('warn', `POLICY_BLOCK [${decision.code || 'CONFIRMATION_REQUIRED'}] · ${hit?.nodeId || 'purge-cache'}.activate requires explicit confirmation`, 'log.policy');
        }
      } catch (err) {
        setLog('err', `error · ${err?.message || String(err)}`);
      }
    });
  });

  recompile(false);
})();
