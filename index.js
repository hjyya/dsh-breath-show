import fs from 'node:fs';
import path from 'node:path';
import os from 'node:os';
import { fileURLToPath } from 'node:url';

export const name = 'dsh-breath';
export const inject = ['webServer'];

const HERE = path.dirname(fileURLToPath(import.meta.url));
const ROUTE = '/dsh-breath';
const CFG_ROUTE = '/dshb-config';
const SELF_PKG = (() => { try { return JSON.parse(fs.readFileSync(path.join(HERE, 'package.json'), 'utf8')).name; } catch { return ''; } })();

// ponytail: 配置进 profile patch，靠 config_sync 跨设备同步；浏览器侧经 SSE hello 读、POST 回写。
const CFG_DEFAULTS = {
  mode: 'random',
  picked: ['thunder', 'flame', 'water'],
  scope: 'thirdparty',
  dwellFx: 1600,
  dwellSpeech: 2600,
  uiAlpha: 10,
  sound: false,
  fxScale: 1,
  pillX: null,
  pillY: null,
};
const clamp = (v, lo, hi, d) => { const n = Number(v); return Number.isFinite(n) && n >= lo && n <= hi ? n : d; };
const normalizeCfg = (v) => {
  const s = v && typeof v === 'object' ? v : {};
  const picked = Array.isArray(s.picked) && s.picked.length ? s.picked.filter((k) => typeof k === 'string') : CFG_DEFAULTS.picked;
  return {
    mode: s.mode === 'pick' ? 'pick' : 'random',
    picked: picked.slice(0, 14),
    scope: s.scope === 'all' ? 'all' : 'thirdparty',
    dwellFx: clamp(s.dwellFx, 600, 5000, CFG_DEFAULTS.dwellFx),
    dwellSpeech: clamp(s.dwellSpeech, 800, 8000, CFG_DEFAULTS.dwellSpeech),
    uiAlpha: clamp(s.uiAlpha, 0, 70, CFG_DEFAULTS.uiAlpha),
    sound: s.sound === true,
    fxScale: clamp(s.fxScale, 0.4, 2, CFG_DEFAULTS.fxScale),
    pillX: Number.isFinite(s.pillX) ? clamp(s.pillX, 0, 100000, 0) : null,
    pillY: Number.isFinite(s.pillY) ? clamp(s.pillY, 0, 100000, 0) : null,
  };
};
// 零依赖 Standard Schema：cordis 在激活时用它校验 patch 里的 config 块
export const Config = {
  '~standard': {
    version: 1,
    vendor: 'dsh-breath',
    validate(value) {
      try { return { value: normalizeCfg(value) }; }
      catch (err) { return { issues: [{ message: String((err && err.message) || err) }] }; }
    },
  },
};

// DSH core tools: never perform for these. The skill tool is handled separately
// because it can load a third-party skill.
const BUILTIN_TOOLS = new Set([
  'read', 'write', 'edit', 'apply_patch', 'glob', 'grep', 'bash', 'shell',
  'ask_user_question', 'present', 'web_search', 'web_fetch', 'skill', 'tool-skill', 'tool_skill', 'load_skill',
  'workflow', 'subagent', 'subagent_fork', 'send_message', 'wait_agent', 'list_agents',
  'create_goal', 'update_goal', 'get_goal', 'cordis_inspect', 'ops_discover_tools',
  'acp_status', 'acp_cache', 'compress', 'decompress', 'search_context', 'run_code',
]);
const SKILL_TOOLS = new Set(['skill', 'tool-skill', 'tool_skill', 'load_skill']);

// ponytail: 把原始工具名翻译成小白能懂的中文说明；升级路径 = 从 host 的 Tool 注册表读 displayName
const FRIENDLY = {
  read: '读取文件', write: '写入文件', edit: '编辑文件', apply_patch: '修改文件',
  glob: '查找文件', grep: '搜索内容', bash: '终端命令', shell: '终端命令',
  ask_user_question: '询问用户', present: '交付文件', web_search: '联网搜索', web_fetch: '打开网页',
  skill: '加载技能', 'tool-skill': '加载技能', tool_skill: '加载技能', load_skill: '加载技能',
  workflow: '批量任务编排', subagent: '委派子任务', subagent_fork: '委派子任务',
  send_message: '发送消息', wait_agent: '等待子任务', list_agents: '查看子任务',
  create_goal: '设定目标', update_goal: '更新目标', get_goal: '查看目标',
  cordis_inspect: '查看接口', ops_discover_tools: '发现工具',
  acp_status: '查看上下文', acp_cache: '查看缓存', compress: '压缩上下文',
  decompress: '还原上下文', search_context: '检索记录',
  ops_bash: '终端命令', ops_grep: '内容搜索', ops_glob: '查找文件',
  ops_inspect_local_file: '读取文件', ops_status: '运行状态',
  print3d_gen_parametric_stl: '生成3D模型', print3d_slice: '3D切片',
  print3d_stl_analyze: '分析3D模型', print3d_gcode_estimate: '估算打印',
  print3d_gcode_render: '预览刀路', print3d_gen_calibration_gcode: '生成校准件',
  qwen_generate_image: '生成图片', generate_image: '生成图片', generate_images: '批量生图',
  edit_image: '编辑图片', h3_generate_video: '生成视频',
};
const friendlyOf = (tool) => {
  if (FRIENDLY[tool]) return FRIENDLY[tool];
  if (/^ops_/.test(tool)) return `OPS · ${tool.replace(/^ops_/, '')}`;
  if (/^print3d_/.test(tool)) return `3D打印 · ${tool.replace(/^print3d_/, '')}`;
  if (/^qwen_/.test(tool)) return `Qwen生图 · ${tool.replace(/^qwen_/, '')}`;
  if (/^h3_/.test(tool)) return `H3视频 · ${tool.replace(/^h3_/, '')}`;
  if (/^agent_teams_/.test(tool)) return `团队协作 · ${tool.replace(/^agent_teams_/, '')}`;
  if (/^config_/.test(tool)) return `配置管理 · ${tool.replace(/^config_/, '')}`;
  return tool;
};

const KNOWN_LABELS = {
  '@mengyuly/dsh-ponytail': 'Ponytail',
  '@michengai/dsh-agency-agents': 'Agency Agents',
  '@michengai/dsh-btw': 'BTW',
  '@nanmicoder/dsh-agent-teams': 'Agent Teams',
  '@tt-a1i/archify-dsh': 'Archify',
  '@vectorize-io/hindsight-coding-agents': 'Hindsight',
  'billion-context': 'Billion Context',
  'ds-bot': 'DS Bot',
  'dsh-better-sidebar': 'Better Sidebar',
  'dsh-comfyui': 'ComfyUI',
  'dsh-config-manager': 'Config Manager',
  'dsh-connect-doubao': 'Doubao Bridge',
  'dsh-connect-workbuddy': 'WorkBuddy Bridge',
  'dsh-design-studio': 'Design Studio',
  'dsh-image-gen': 'Image Gen',
  'dsh-ops': 'OPS',
  'dsh-ppt': 'DSH PPT',
  'dsh-ppt-maker': 'PPT Maker',
  'dsh-print3d': 'Print3D',
  'dsh-purge-community': 'Purge',
  'dsh-qwen-studio': 'Qwen Studio',
  'dsh-rewind-plugin': 'Rewind',
  'dsh-ui-ux-pro-max': 'UI/UX Pro Max',
  'dsh-univer-office': 'Univer Office',
  '@agents-anywhere/dsh-agent-bridge': 'Agent Bridge',
  '@agents-anywhere/dsh-tokens-anywhere': 'Tokens Anywhere',
  'dshmarket': 'DSH Market',
};

const SKILL_PREFIXES = [
  ['ponytail', '@mengyuly/dsh-ponytail'],
  ['archify', '@tt-a1i/archify-dsh'],
  ['hindsight', '@vectorize-io/hindsight-coding-agents'],
  ['ds-bot', 'ds-bot'],
  ['print3d', 'dsh-print3d'],
  ['qwen-image', 'dsh-qwen-studio'],
  ['h3-', 'dsh-comfyui'],
  ['omni-doctor', 'ds-bot'],
];

// ponytail: 源码扫描漏掉的动态注册工具名，用前缀兜底归属到插件。
// 升级路径 = host 暴露 Tool→Plugin 注册表后删掉这张表
const TOOL_PREFIXES = [
  [/^ops_/, 'dsh-ops'],
  [/^print3d_/, 'dsh-print3d'],
  [/^qwen_/, 'dsh-qwen-studio'],
  [/^h3_/, 'dsh-comfyui'],
  [/^(design_|find_icons|use_icons|use_fonts|pick_style|look_design|check_design|compare_design|preview_page|handoff_design|find_photos|extract_design_system|find_components)/, 'dsh-ui-ux-pro-max'],
  [/^(ppt_|slide_)/, 'dsh-ppt-maker'],
  [/^(acp_|compress|decompress|search_context|billion)/, 'billion-context'],
  [/^agent_teams_/, '@nanmicoder/dsh-agent-teams'],
  [/^summon_expert/, '@michengai/dsh-agency-agents'],
  [/^ds_bot_|^report_ds_bot/, 'ds-bot'],
  [/^config_/, 'dsh-config-manager'],
];

function readJson(file, fallback = undefined) {
  try { return JSON.parse(fs.readFileSync(file, 'utf8')); } catch { return fallback; }
}

function labelOf(pkg) {
  return KNOWN_LABELS[pkg] || String(pkg || 'unknown').replace(/^@[^/]+\//, '').replace(/^dsh-/, '');
}

function packageFromPath(file) {
  if (!file) return undefined;
  const norm = String(file).replace(/\\/g, '/');
  const m = norm.match(/node_modules\/(@[^/]+\/[^/]+|[^/]+)/g);
  if (!m) return undefined;
  const pkg = m[m.length - 1].replace('node_modules/', '');
  return pkg && !pkg.startsWith('@deepseek-ai/') ? pkg : undefined;
}

function redact(text, max = 140) {
  let s = String(text == null ? '' : text).replace(/\s+/g, ' ').trim();
  s = s.replace(/((?:password|passwd|token|secret|api[_-]?key|authorization)\s*[:=]\s*)[^\s,;"']+/gi, '$1***');
  return s.length > max ? `${s.slice(0, max - 1)}…` : s;
}

function previewOfResult(message) {
  try {
    const blocks = Array.isArray(message?.content) ? message.content : [];
    const text = blocks.filter((b) => b && b.type === 'text').map((b) => b.text || '').join(' ');
    return redact(text, 150);
  } catch { return ''; }
}

function argHint(args) {
  if (args == null) return '';
  if (typeof args === 'string') return redact(args, 120);
  if (typeof args !== 'object') return redact(args, 120);
  const keys = ['skill', 'name', 'command', 'script_path', 'path', 'file_path', 'query', 'url', 'prompt', 'part', 'shape', 'id', 'session_id', 'task_id', 'title'];
  const seen = new Set();
  for (const k of keys) {
    if (args[k] == null || typeof args[k] === 'object') continue;
    if (seen.has(k)) continue;
    seen.add(k);
    const value = /password|token|secret|apikey|api_key|key/i.test(k) ? '***' : redact(args[k], k === 'command' || k === 'prompt' ? 110 : 70);
    return value ? `${k}=${value}` : '';
  }
  const k = Object.keys(args).find((key) => typeof args[key] !== 'object' && args[key] != null);
  return k ? `${k}=${redact(args[k], 80)}` : '';
}

function phaseOf(count) {
  if (count <= 2) return 1;
  if (count <= 5) return 2;
  return 3;
}

// ponytail: host 进程没有 DSH_PROFILE_DIR；安装目录是符号链接会被 realpath 解析到工作区，
// 故从 ~/.dsh/profiles/* 枚举，用「本插件是否登记在该 profile」精准定位。
// 升级路径 = 若 host 将来暴露 profileDir service，优先用它
const isProfile = (dir) => {
  try {
    const pkg = JSON.parse(fs.readFileSync(path.join(dir, 'package.json'), 'utf8'));
    return Boolean(pkg?.dependencies?.[SELF_PKG]) && fs.existsSync(path.join(dir, 'node_modules'));
  } catch { return false; }
};

const resolveProfileDir = () => {
  if (process.env.DSH_PROFILE_DIR && isProfile(process.env.DSH_PROFILE_DIR)) return process.env.DSH_PROFILE_DIR;
  try {
    const base = path.join(os.homedir(), '.dsh', 'profiles');
    for (const ent of fs.readdirSync(base, { withFileTypes: true })) {
      if (ent.isDirectory()) {
        const dir = path.join(base, ent.name);
        if (isProfile(dir)) return dir;
      }
    }
  } catch { /* ignore */ }
  return '';
};

export function apply(ctx, config) {
  const profileDir = resolveProfileDir();
  const profilePkg = profileDir ? readJson(path.join(profileDir, 'package.json'), {}) : {};
  const thirdPartyPkgs = Object.keys(profilePkg?.dependencies || {}).filter((p) => p && !p.startsWith('@deepseek-ai/') && p !== SELF_PKG);

  // live cfg：以 patch config 为准，浏览器改配置后经 POST 回写并原地更新（Config 全 volatile 语义，不重启）
  let liveCfg = normalizeCfg(config);

  /** @type {Map<string, {pkg:string, hits:number}[]>} */
  const toolMap = new Map();
  /** @type {Map<string, string>} */
  const skillMap = new Map();
  let scanned = false;
  let scanTimer = null;

  const sourceFiles = (root) => {
    const out = [];
    const skip = new Set(['node_modules', '.git', 'docs', 'assets', 'locales', 'locale', 'test', 'tests', '__tests__', '.map']);
    const walk = (dir, depth) => {
      if (depth > 5 || out.length > 280) return;
      let entries;
      try { entries = fs.readdirSync(dir, { withFileTypes: true }); } catch { return; }
      for (const ent of entries) {
        const p = path.join(dir, ent.name);
        if (ent.isDirectory()) {
          if (!skip.has(ent.name)) walk(p, depth + 1);
        } else if (/\.(?:m|c)?js$/.test(ent.name) && !/\.min\.js$/.test(ent.name)) {
          try { if (fs.statSync(p).size <= 6 * 1024 * 1024) out.push(p); } catch { /* ignore */ }
        }
      }
    };
    // Most DSH plugins ship compiled code under lib/dist/src; scan those first, then package root files.
    for (const top of ['lib', 'dist', 'src', 'runtime', 'presets', 'bin']) {
      const dir = path.join(root, top);
      if (fs.existsSync(dir)) walk(dir, 1);
    }
    let rootEntries = [];
    try { rootEntries = fs.readdirSync(root, { withFileTypes: true }); } catch { /* ignore */ }
    for (const ent of rootEntries) {
      if (ent.isFile() && /\.(?:m|c)?js$/.test(ent.name)) {
        const p = path.join(root, ent.name);
        try { if (fs.statSync(p).size <= 6 * 1024 * 1024) out.push(p); } catch { /* ignore */ }
      }
    }
    return out.slice(0, 300);
  };

  const buildToolIndex = () => {
    if (scanned || !profileDir) return;
    scanned = true;
    const regex = /["']?name["']?\s*[:=]\s*["']([a-zA-Z][\w-]{1,80})["']/g;
    for (const pkg of thirdPartyPkgs) {
      const root = path.join(profileDir, 'node_modules', ...pkg.split('/'));
      if (!fs.existsSync(root)) continue;
      for (const file of sourceFiles(root)) {
        let text;
        try { text = fs.readFileSync(file, 'utf8'); } catch { continue; }
        let m;
        let guard = 0;
        while ((m = regex.exec(text)) && guard++ < 5000) {
          const toolName = m[1];
          let bucket = toolMap.get(toolName);
          if (!bucket) toolMap.set(toolName, bucket = []);
          const cur = bucket.find((x) => x.pkg === pkg);
          if (cur) cur.hits++;
          else bucket.push({ pkg, hits: 1 });
        }
      }
    }
    ctx.logger?.debug?.(`[dsh-breath] indexed ${toolMap.size} symbolic names from ${thirdPartyPkgs.length} third-party packages`);
  };

  const buildSkillIndex = async () => {
    if (!ctx.skills) return;
    try {
      const list = await ctx.skills.list({});
      for (const s of list || []) {
        const pkg = packageFromPath(s.path);
        if (pkg) skillMap.set(s.name, pkg);
      }
    } catch { /* optional */ }
  };

  const pickPackage = (toolName) => {
    const bucket = toolMap.get(toolName);
    if (!bucket || bucket.length === 0) return undefined;
    if (bucket.length === 1) return bucket[0].pkg;
    const norm = toolName.toLowerCase().replace(/[_\-\s]/g, '');
    let best = bucket[0];
    for (const c of bucket) {
      const p = c.pkg.toLowerCase().replace(/^@[^/]+\//, '').replace(/^dsh-/, '').replace(/[_\-\s]/g, '');
      if (norm.includes(p) || p.includes(norm)) return c.pkg;
      if (c.hits > best.hits) best = c;
    }
    return best.pkg;
  };

  const packageForSkill = async (skillName) => {
    if (!skillName) return undefined;
    if (skillMap.has(skillName)) return skillMap.get(skillName);
    await buildSkillIndex();
    if (skillMap.has(skillName)) return skillMap.get(skillName);
    for (const [prefix, pkg] of SKILL_PREFIXES) {
      if (skillName.startsWith(prefix) || skillName.includes(prefix)) return pkg;
    }
    return undefined;
  };

  const classifyCall = async (toolName, args) => {
    if (SKILL_TOOLS.has(toolName)) {
      const skillName = args && typeof args === 'object'
        ? (args.skill || args.name || args.skill_name || args.tool || args.skillName)
        : undefined;
      if (!skillName || typeof skillName !== 'string') return { pkg: '@core', label: 'DSH 核心', kind: 'skill', skill: '(未知技能)', tool: toolName, origin: 'builtin' };
      const pkg = await packageForSkill(skillName);
      if (!pkg) return { pkg: '@core', label: 'DSH 核心', kind: 'skill', skill: skillName, tool: toolName, origin: 'builtin' };
      return { pkg, label: labelOf(pkg), kind: 'skill', skill: skillName, tool: toolName, origin: 'thirdparty' };
    }
    const friendly = friendlyOf(toolName);
    if (BUILTIN_TOOLS.has(toolName)) return { pkg: '@core', label: 'DSH 核心', kind: 'tool', skill: undefined, tool: toolName, origin: 'builtin', friendly };
    buildToolIndex();
    let pkg = pickPackage(toolName);
    if (!pkg) {
      for (const [re, owner] of TOOL_PREFIXES) {
        if (re.test(toolName)) { pkg = owner; break; }
      }
    }
    if (!pkg) return { pkg: '@core', label: 'DSH 核心', kind: 'tool', skill: undefined, tool: toolName, origin: 'builtin', friendly };
    return { pkg, label: labelOf(pkg), kind: 'tool', skill: undefined, tool: toolName, origin: 'thirdparty', friendly };
  };

  /** SSE clients */
  const clients = new Set();
  const history = [];
  let seq = 0;
  const sessions = new Map();
  const pending = new Map();

  const snapshot = () => ({
    kind: 'hello',
    t: Date.now(),
    plugins: thirdPartyPkgs.map((pkg) => ({ pkg, label: labelOf(pkg) })),
    skills: Array.from(skillMap.entries()).map(([skill, pkg]) => ({ skill, pkg })),
    history: history.slice(-40),
    config: liveCfg,
  });

  const broadcast = (payload, remember = true) => {
    const enriched = { ...payload, seq: ++seq, t: payload.t || Date.now() };
    if (remember) {
      history.push(enriched);
      if (history.length > 80) history.shift();
    }
    const line = `data: ${JSON.stringify(enriched)}\n\n`;
    for (const res of clients) {
      try { res.write(line); } catch { clients.delete(res); }
    }
  };

  // DSH 宿主路由准入：fail-closed。两条本地路由（SSE + 配置回写）共用，
  // 缺 connection / requestRejection 或宿主明确拒绝时一律 403，防止任意网页读取回环接口。
  const admitRequest = (req, res) => {
    const conn = ctx.connection;
    if (!conn || typeof conn.requestRejection !== 'function') {
      res.writeHead(403);
      res.end('Forbidden');
      return false;
    }
    const rejection = conn.requestRejection(req);
    if (rejection) {
      res.writeHead(rejection);
      res.end('Forbidden');
      return false;
    }
    return true;
  };

  const stream = (req, res) => {
    if (!admitRequest(req, res)) return;
    let url;
    try { url = new URL(req.url || '/', 'http://127.0.0.1'); } catch { res.statusCode = 400; res.end(); return; }
    if (!url.pathname.startsWith(ROUTE)) { res.statusCode = 404; res.end(); return; }
    res.writeHead(200, {
      'Content-Type': 'text/event-stream; charset=utf-8',
      'Cache-Control': 'no-cache, no-transform',
      'Connection': 'keep-alive',
      'X-Accel-Buffering': 'no',
    });
    res.write(`event: hello\ndata: ${JSON.stringify(snapshot())}\n\n`);
    clients.add(res);
    const ping = setInterval(() => {
      try { res.write(': ping\n\n'); } catch { /* closed */ }
    }, 15000);
    const close = () => {
      clearInterval(ping);
      clients.delete(res);
    };
    req.on('close', close);
    req.on('error', close);
  };

  // 配置回写：浏览器把整份配置 POST 过来 → configEditor.edit 写进 profile patch（config_sync 可跨设备同步）。
  // SSE 与配置回写均为 DSH 0.2.3+ 宿主准入路由（auth: 'required' + handler 内 fail-closed 校验）。
  const configHandler = async (req, res) => {
    if (!admitRequest(req, res)) return;
    if ((req.method || '').toUpperCase() !== 'POST') { res.statusCode = 405; res.end(); return; }
    let raw = '';
    try { for await (const chunk of req) raw += chunk; } catch { /* ignore */ }
    let body;
    try { body = JSON.parse(raw || '{}'); } catch { res.statusCode = 400; res.end(); return; }
    const next = normalizeCfg({ ...liveCfg, ...body });
    const editor = ctx.get('configEditor');
    const entry = ctx.fiber && ctx.fiber.entry;
    if (!editor || entry === undefined) {
      liveCfg = next; // 内存兜底（profile 不可写时）
      res.writeHead(200, { 'Content-Type': 'application/json' });
      res.end(JSON.stringify({ ok: true, persisted: false, config: liveCfg }));
      return;
    }
    try {
      await editor.edit(entry, (current) => ({ ...(current || {}), ...next }));
      liveCfg = next;
      broadcast({ kind: 'config', config: liveCfg }, false);
      res.writeHead(200, { 'Content-Type': 'application/json' });
      res.end(JSON.stringify({ ok: true, persisted: true, config: liveCfg }));
    } catch (err) {
      res.writeHead(500, { 'Content-Type': 'application/json' });
      res.end(JSON.stringify({ ok: false, error: String((err && err.message) || err) }));
    }
  };

  ctx.inject(['webServer'], (webCtx) => {
    webCtx.effect(() => webCtx.webServer.register({
      kind: 'prefix',
      path: ROUTE,
      auth: 'required',
      handler: stream,
    }));
    webCtx.effect(() => webCtx.webServer.register({
      kind: 'exact',
      path: CFG_ROUTE,
      auth: 'required',
      handler: configHandler,
    }));
  });

  ctx.on('session/event', (session, event) => {
    try {
      if (!event || !session) return;
      try { if (fs.existsSync(path.join(HERE, '.debug-on'))) fs.appendFileSync(path.join(HERE, '.debug.log'), `${Date.now()} ${event.type} ${session.id || ''} ${JSON.stringify(event.data || {}).slice(0, 400)}\n`); } catch { /* debug */ }
      const sid = String(session.id || '');
      if (!sid) return;
      const header = session.header || {};
      if (header.origin === 'subagent' || header.parentSession) return; // avoid subagent chatter in the main show

      const state = sessions.get(sid) || { turnCount: 0, total: 0, turn: 0 };
      sessions.set(sid, state);

      if (event.type === 'turn/start') {
        state.turnCount = 0;
        state.turn = event.data?.turn ?? state.turn;
        return;
      }

      if (event.type === 'tool/call') {
        const toolName = String(event.data?.name || '');
        if (!toolName) return;
        let args = {};
        try { args = JSON.parse(event.data?.arguments || '{}'); } catch { args = event.data?.arguments || {}; }
        const callId = String(event.data?.callId || '');
        classifyCall(toolName, args).then((hit) => {
          if (!hit) return;
          state.turnCount += 1;
          state.total += 1;
          const payload = {
            kind: 'call',
            callId,
            sessionId: sid,
            plugin: hit.pkg,
            label: hit.label,
            actionKind: hit.kind,
            tool: hit.tool,
            skill: hit.skill,
            origin: hit.origin,
            friendly: hit.friendly,
            arg: argHint(args),
            turnCount: state.turnCount,
            total: state.total,
            phase: phaseOf(state.turnCount),
            turn: event.data?.turn,
            step: event.data?.step,
            t: Date.now(),
          };
          pending.set(callId, payload);
          broadcast(payload);
        }).catch(() => {});
        return;
      }

      if (event.type === 'tool/result') {
        const callId = String(event.data?.message?.toolCallId || '');
        const info = pending.get(callId);
        if (!info) return;
        pending.delete(callId);
        const failed = Boolean(event.data?.error || event.data?.message?.isError);
        broadcast({
          kind: 'result',
          callId,
          sessionId: sid,
          plugin: info.plugin,
          label: info.label,
          tool: info.tool,
          skill: info.skill,
          origin: info.origin,
          friendly: info.friendly,
          arg: info.arg,
          ok: !failed,
          ms: Date.now() - (info.t || Date.now()),
          detail: event.data?.error?.reason || event.data?.error?.code || previewOfResult(event.data?.message),
          turnCount: info.turnCount,
          total: info.total,
          phase: info.phase,
        });
        return;
      }

      if (event.type === 'turn/end') {
        if (state.turnCount > 0) {
          broadcast({
            kind: 'ultimate',
            sessionId: sid,
            turnCount: state.turnCount,
            total: state.total,
            phase: phaseOf(state.turnCount),
            reason: event.data?.reason?.kind || 'completed',
            t: Date.now(),
          });
        }
        state.turnCount = 0;
      }
    } catch (err) {
      ctx.logger?.warn?.(`[dsh-breath] session event skipped: ${err && err.message}`);
    }
  });

  // Warm the indexes after boot so the page and plugins do not wait on disk scans.
  const warm = () => {
    try { buildToolIndex(); } catch { /* ignore */ }
    buildSkillIndex().catch(() => {});
  };
  scanTimer = setTimeout(warm, 600);
  ctx.effect(() => () => {
    if (scanTimer) clearTimeout(scanTimer);
    for (const res of clients) { try { res.end(); } catch { /* ignore */ } }
    clients.clear();
  });
}
