// ═══════════════════════════════════
// 分类定义
// ═══════════════════════════════════
var CATEGORIES = [
  { id: 'session',  name: '会话管理' },
  { id: 'config',   name: '配置与外观' },
  { id: 'dev',      name: '开发工作流' },
  { id: 'review',   name: '审查与安全' },
  { id: 'tools',    name: '工具与集成' },
  { id: 'usage',    name: '使用与统计' },
  { id: 'help',     name: '帮助与反馈' },
  { id: 'advanced', name: '高级与其它' },
];

// ═══════════════════════════════════
// 内置指令数据（71条，来自 PDF）
// ═══════════════════════════════════
var BUILTIN_COMMANDS = [
  // ▸ 会话管理
  { name:'/add-dir', desc:'添加工作目录，当前会话期间访问文件，支持 --continue / --resume', cat:'session', tags:['目录','工作区','文件','恢复'] },
  { name:'/agents', desc:'管理 sub-agent 配置', cat:'session', tags:['子代理','agent','配置'] },
  { name:'/branch', desc:'在当前对话点创建分支，/resume 返回。别名: /fork', cat:'session', tags:['分支','fork','分流','分叉'] },
  { name:'/rename', desc:'重命名当前会话并在提示栏显示名称', cat:'session', tags:['重命名','改名','会话名称'] },
  { name:'/exit', desc:'退出 CLI。别名: /quit', cat:'session', tags:['退出','离开','关闭'] },
  { name:'/export', desc:'将当前对话导出为纯文本，可指定文件名', cat:'session', tags:['导出','保存','对话','备份'] },
  { name:'/desktop', desc:'在 Desktop 应用中继续当前会话。别名: /app', cat:'session', tags:['桌面','桌面应用','macOS','Windows'] },
  { name:'/mobile', desc:'显示下载移动应用的二维码。别名: /ios, /android', cat:'session', tags:['手机','移动','二维码','iOS','Android'] },
  { name:'/teleport', desc:'将 Web 上的会话拉入此终端。别名: /tp', cat:'session', tags:['远程','传送','拉取','web'] },
  { name:'/remote-control', desc:'使此会话可通过 claude.ai 远程控制。别名: /rc', cat:'session', tags:['远程','控制','claude.ai'] },
  { name:'/remote-env', desc:'为 --remote 启动的 Web 会话配置默认远程环境', cat:'session', tags:['远程','环境','配置'] },
  { name:'/login', desc:'登录 Anthropic 账户', cat:'session', tags:['登录','账户','认证'] },
  { name:'/logout', desc:'从 Anthropic 账户登出', cat:'session', tags:['登出','退出','账户'] },
  { name:'/resume', desc:'恢复之前的会话（配合 /branch 使用）', cat:'session', tags:['恢复','继续','会话','分支'] },

  // ▸ 配置与外观
  { name:'/config', desc:'打开设置界面调整主题、模型、输出样式。别名: /settings', cat:'config', tags:['设置','配置','偏好','settings'] },
  { name:'/color', desc:'设置提示栏颜色：red, blue, green, yellow, purple, orange, pink, cyan', cat:'config', tags:['颜色','提示栏','外观','配色'] },
  { name:'/theme', desc:'更改颜色主题：auto / light / dark / colorblind-accessible', cat:'config', tags:['主题','配色','明暗','色盲'] },
  { name:'/fast', desc:'切换快速模式开或关', cat:'config', tags:['快速','模式','加速'] },
  { name:'/effort', desc:'设置模型 effort 级别：low, medium, high, xhigh, max', cat:'config', tags:['努力','级别','算力','思考深度'] },
  { name:'/focus', desc:'切换焦点视图，全屏渲染中可用', cat:'config', tags:['聚焦','专注','全屏','免打扰'] },
  { name:'/tui', desc:'设置终端 UI 渲染器：default 或 fullscreen', cat:'config', tags:['终端','UI','渲染','界面','全屏'] },
  { name:'/statusline', desc:'配置 Claude Code 的状态行', cat:'config', tags:['状态栏','底部','信息栏'] },
  { name:'/keybindings', desc:'打开或创建按键绑定配置文件', cat:'config', tags:['快捷键','键盘','绑定','按键','热键'] },
  { name:'/terminal-setup', desc:'配置终端按键绑定，如 Shift+Enter 等', cat:'config', tags:['终端','快捷键','设置'] },
  { name:'/sandbox', desc:'切换沙盒模式，仅在支持的平台上可用', cat:'config', tags:['沙箱','安全','隔离'] },
  { name:'/privacy-settings', desc:'查看和更新隐私设置，Pro / Max 计划可用', cat:'config', tags:['隐私','设置','数据'] },

  // ▸ 开发工作流
  { name:'/diff', desc:'打开交互式 diff 查看器，显示未提交更改和每个 turn 差异', cat:'dev', tags:['差异','对比','diff','更改','修改'] },
  { name:'/plan', desc:'直接从提示进入计划模式，可选描述任务', cat:'dev', tags:['计划','规划','设计','方案'] },
  { name:'/ultraplan', desc:'在 ultraplan 会话中起草计划，浏览器审查后远程执行或送回终端', cat:'dev', tags:['超级计划','远程','审查','浏览器'] },
  { name:'/batch', desc:'跨代码库编排大规模更改，将工作分解为独立单元在隔离 worktree 中执行', cat:'dev', tags:['批量','大规模','编排','代码库','worktree'] },
  { name:'/tasks', desc:'列出和管理后台任务。别名: /bashes', cat:'dev', tags:['任务','后台','管理','进程'] },
  { name:'/schedule', desc:'创建、更新、列出或运行例程。别名: /routines', cat:'dev', tags:['日程','定时','例程','自动化','调度'] },
  { name:'/loop', desc:'在会话保持打开时重复运行提示。别名: /proactive', cat:'dev', tags:['循环','重复','自动','定时'] },
  { name:'/skills', desc:'列出可用技能，按 t 可按 token 数量排序', cat:'dev', tags:['技能','skill','列表','排序'] },
  { name:'/autofix-pr', desc:'监视当前分支 PR，CI 失败时自动推送修复', cat:'dev', tags:['自动修复','PR','CI','监控'] },

  // ▸ 审查与安全
  { name:'/review', desc:'在当前会话中本地审查 pull request', cat:'review', tags:['审查','PR','代码审查','review'] },
  { name:'/pr-comments', desc:'获取并显示 GitHub pull request 的评论', cat:'review', tags:['PR','评论','GitHub','拉取请求'] },
  { name:'/security-review', desc:'分析当前分支上待处理更改的安全漏洞', cat:'review', tags:['安全','漏洞','审查','扫描','分析'] },
  { name:'/ultrareview', desc:'在云沙盒中运行深度多 agent 代码审查', cat:'review', tags:['超级审查','云','沙盒','agent','深度'] },

  // ▸ 工具与集成
  { name:'/mcp', desc:'管理 MCP 服务器连接和 OAuth 认证', cat:'tools', tags:['MCP','服务器','连接','OAuth'] },
  { name:'/ide', desc:'管理 IDE 集成并显示状态', cat:'tools', tags:['IDE','集成','编辑器','VS Code'] },
  { name:'/hooks', desc:'查看工具事件的 hook 配置', cat:'tools', tags:['钩子','hook','事件','触发'] },
  { name:'/reload-plugins', desc:'重新加载所有活动插件以应用待处理的更改', cat:'tools', tags:['插件','重载','重新加载'] },
  { name:'/install-github-app', desc:'为仓库设置 Claude GitHub Actions 应用', cat:'tools', tags:['GitHub','安装','Actions','应用'] },
  { name:'/install-slack-app', desc:'安装 Claude Slack 应用，完成 OAuth 流程', cat:'tools', tags:['Slack','安装','OAuth'] },
  { name:'/setup-bedrock', desc:'交互式向导配置 Amazon Bedrock。别名: /bedrock-setup', cat:'tools', tags:['Bedrock','AWS','Amazon','配置'] },
  { name:'/setup-vertex', desc:'交互式向导配置 Google Vertex AI', cat:'tools', tags:['Vertex','Google','GCP','AI','配置'] },
  { name:'/chrome', desc:'配置 Chrome 中的 Claude 设置', cat:'tools', tags:['Chrome','浏览器','设置'] },
  { name:'/web-setup', desc:'使用本地 gh CLI 凭证连接 GitHub 账户到 Web 版', cat:'tools', tags:['Web','GitHub','凭证','连接'] },

  // ▸ 使用与统计
  { name:'/usage', desc:'显示会话成本、计划使用限制和活动统计。别名: /cost, /stats', cat:'usage', tags:['使用量','成本','花费','统计','费用','消耗'] },
  { name:'/cost', desc:'/usage 的别名，显示会话成本', cat:'usage', tags:['成本','花费','费用','钱','价格'] },
  { name:'/stats', desc:'/usage 的别名，打开统计标签', cat:'usage', tags:['统计','数据','使用量'] },
  { name:'/extra-usage', desc:'配置额外使用量以在达到速率限制时继续工作', cat:'usage', tags:['额外','使用量','限制','配额'] },

  // ▸ 帮助与反馈
  { name:'/feedback', desc:'提交关于 Claude Code 的反馈。别名: /bug', cat:'help', tags:['反馈','意见','bug','报告'] },
  { name:'/doctor', desc:'诊断和验证 Claude Code 安装和设置，按 f 修复问题', cat:'help', tags:['诊断','修复','检查','安装','问题'] },
  { name:'/release-notes', desc:'在交互式版本选择器中查看变更日志', cat:'help', tags:['版本','更新','日志','变更','新功能'] },
  { name:'/powerup', desc:'通过快速互动课程和动画演示发现 Claude Code 功能', cat:'help', tags:['教程','入门','学习','互动','新手'] },
  { name:'/team-onboarding', desc:'从使用历史生成团队入职指南', cat:'help', tags:['团队','入职','指南','培训','新人'] },
  { name:'/fewer-permission-prompts', desc:'扫描转录本，添加常用只读工具调用允许列表', cat:'help', tags:['权限','提示','允许','精简','去重'] },
  { name:'/permissions', desc:'管理工具权限的允许、询问和拒绝规则。别名: /allowed-tools', cat:'help', tags:['权限','允许','拒绝','工具','规则'] },
  { name:'/upgrade', desc:'打开升级页面切换到更高的计划层', cat:'help', tags:['升级','计划','付费','订阅','套餐'] },

  // ▸ 高级与其它
  { name:'/copy', desc:'复制上一个 assistant 响应到剪贴板，传 N 复制倒数第 N 个', cat:'advanced', tags:['复制','剪贴板','历史','响应'] },
  { name:'/claude-api', desc:'加载 Claude API 参考材料。migrate 升级代码，managed-agents-onboard 创建 Managed Agent', cat:'advanced', tags:['API','参考','迁移','managed agents'] },
  { name:'/debug', desc:'启用当前会话的调试日志并排查问题', cat:'advanced', tags:['调试','debug','日志','排查','排错'] },
  { name:'/heapdump', desc:'将 JS 堆快照和内存分析写入桌面，诊断高内存使用', cat:'advanced', tags:['内存','堆','快照','诊断','性能'] },
  { name:'/insights', desc:'生成分析报告：项目领域、交互模式、摩擦点', cat:'advanced', tags:['分析','报告','洞察','统计','会话分析'] },
  { name:'/recap', desc:'按需生成当前会话的一行摘要', cat:'advanced', tags:['摘要','总结','回顾','概览','概括'] },
  { name:'/voice', desc:'切换语音听写：hold / tap / off', cat:'advanced', tags:['语音','听写','输入','说话'] },
  { name:'/stickers', desc:'订购 Claude Code 贴纸', cat:'advanced', tags:['贴纸','周边','订购'] },
  { name:'/passes', desc:'与朋友分享一周免费 Claude Code（符合条件的账户可见）', cat:'advanced', tags:['分享','免费','邀请','朋友','赠送'] },
  { name:'/status', desc:'显示版本、模型、账户和连接状态', cat:'advanced', tags:['状态','版本','模型','账户'] },
];

// ═══════════════════════════════════
// 状态
// ═══════════════════════════════════
var activeFilter = 'all';
var searchQuery = '';

function getCustomCommands() {
  try { return JSON.parse(localStorage.getItem('cc_custom_cmds') || '[]'); }
  catch(e) { return []; }
}
function saveCustomCommands(cmds) { localStorage.setItem('cc_custom_cmds', JSON.stringify(cmds)); }
function getAllCommands() {
  return BUILTIN_COMMANDS.concat(getCustomCommands());
}

// ═══════════════════════════════════
// 渲染分类筛选栏
// ═══════════════════════════════════
function buildFilterBar() {
  var bar = document.getElementById('filterBar');
  var html = '<span class="filter-chip' + (activeFilter === 'all' ? ' active' : '') + '" data-cat="all">全部</span>';
  CATEGORIES.forEach(function(cat) {
    html += '<span class="filter-chip' + (activeFilter === cat.id ? ' active' : '') + '" data-cat="' + cat.id + '">' + cat.name + '</span>';
  });
  bar.innerHTML = html;

  // 绑定点击事件
  bar.querySelectorAll('.filter-chip').forEach(function(chip) {
    chip.addEventListener('click', function() {
      setFilter(this.dataset.cat);
    });
  });
}

// ═══════════════════════════════════
// 搜索匹配
// ═══════════════════════════════════
function highlight(text, query) {
  if (!query) return text;
  var escaped = query.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
  var re = new RegExp('(' + escaped + ')', 'gi');
  return text.replace(re, '<span class="match-highlight">$1</span>');
}

function matchesCommand(cmd, query) {
  var q = query.toLowerCase();
  var keywords = q.split(/\s+/).filter(Boolean);
  if (keywords.length === 0) return true;

  var searchText = [
    cmd.name.toLowerCase(),
    cmd.desc.toLowerCase(),
  ].concat((cmd.tags || []).map(function(t) { return t.toLowerCase(); })).join(' ');

  return keywords.every(function(kw) { return searchText.indexOf(kw) !== -1; });
}

// ═══════════════════════════════════
// 渲染指令列表
// ═══════════════════════════════════
function renderCommands() {
  var container = document.getElementById('content');
  var commands = getAllCommands();

  // 分类筛选
  if (activeFilter !== 'all') {
    commands = commands.filter(function(c) { return c.cat === activeFilter; });
  }

  // 搜索筛选
  var query = searchQuery.trim();
  if (query) {
    commands = commands.filter(function(c) { return matchesCommand(c, query); });
  }

  // 按分类分组
  var grouped = {};
  CATEGORIES.forEach(function(cat) { grouped[cat.id] = []; });
  commands.forEach(function(c) {
    if (!grouped[c.cat]) grouped[c.cat] = [];
    grouped[c.cat].push(c);
  });

  // 更新计数
  document.getElementById('cmdCount').textContent = commands.length;

  // 空状态
  if (commands.length === 0) {
    container.innerHTML = '<div class="empty-state"><div class="empty-icon">🔍</div><div>没有匹配的指令</div><div class="empty-hint">试试其他关键词，或点击 ➕ 添加自定义指令</div></div>';
    return;
  }

  var html = '';
  CATEGORIES.forEach(function(cat) {
    var items = grouped[cat.id];
    if (!items || items.length === 0) return;

    html += '<div class="category-group">';
    html += '<div class="cat-header" data-cat="' + cat.id + '">';
    html += '<span class="cat-title">' + cat.name + ' <span class="cat-count">(' + items.length + ')</span></span>';
    html += '<span class="cat-arrow">▼</span>';
    html += '</div>';
    html += '<div class="cat-body" data-cat="' + cat.id + '">';

    items.forEach(function(cmd) {
      html += '<div class="cmd-item" data-name="' + encodeHTML(cmd.name) + '" data-cat="' + cmd.cat + '">';
      html += '<div class="cmd-left">';
      html += '<span class="cmd-name">' + highlight(cmd.name, query) + '</span>';
      html += '<span class="cmd-desc">' + highlight(cmd.desc, query) + '</span>';
      if (cmd.source === 'custom') html += '<span class="custom-badge">自定</span>';
      html += '</div>';
      html += '<span class="cmd-copy-hint">📋 复制</span>';
      if (cmd.source === 'custom') html += '<button class="del-btn" title="删除">✕</button>';
      html += '</div>';
    });

    html += '</div></div>';
  });

  container.innerHTML = html;

  // 绑定事件
  bindItemEvents(container);
}

function bindItemEvents(container) {
  // 分类折叠
  container.querySelectorAll('.cat-header').forEach(function(header) {
    header.addEventListener('click', function() {
      this.classList.toggle('collapsed');
      this.nextElementSibling.classList.toggle('hidden');
    });
  });

  // 指令复制
  container.querySelectorAll('.cmd-item').forEach(function(item) {
    item.addEventListener('click', function(e) {
      // 不拦截删除按钮
      if (e.target.classList.contains('del-btn')) return;
      copyCommand(this, this.dataset.name);
    });
  });

  // 删除自定义指令
  container.querySelectorAll('.del-btn').forEach(function(btn) {
    btn.addEventListener('click', function(e) {
      e.stopPropagation();
      var name = this.parentElement.dataset.name;
      deleteCommand(name);
    });
  });
}

function encodeHTML(str) {
  return str.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
}

// ═══════════════════════════════════
// 筛选
// ═══════════════════════════════════
function setFilter(catId) {
  activeFilter = catId;
  buildFilterBar();
  renderCommands();
}

// ═══════════════════════════════════
// 搜索（防抖）
// ═══════════════════════════════════
var searchTimer;
document.getElementById('searchInput').addEventListener('input', function() {
  clearTimeout(searchTimer);
  var self = this;
  searchTimer = setTimeout(function() {
    searchQuery = self.value;
    renderCommands();
  }, 150);
});

// ═══════════════════════════════════
// 复制到剪贴板
// ═══════════════════════════════════
function copyCommand(el, name) {
  navigator.clipboard.writeText(name).then(function() {
    el.classList.add('copied');
    var hint = el.querySelector('.cmd-copy-hint');
    if (hint) hint.textContent = '✅ 已复制!';
    showToast('已复制: ' + name);
    setTimeout(function() {
      el.classList.remove('copied');
      if (hint) hint.textContent = '📋 复制';
    }, 1500);
  }).catch(function() {
    showToast('复制失败，请手动选择');
  });
}

function showToast(msg) {
  var t = document.getElementById('toast');
  t.textContent = msg;
  t.style.display = 'block';
  // 重新触发动画
  t.style.animation = 'none';
  t.offsetHeight; // reflow
  t.style.animation = '';
  setTimeout(function() { t.style.display = 'none'; }, 1600);
}

// ═══════════════════════════════════
// 添加 / 删除自定义指令
// ═══════════════════════════════════
document.getElementById('addBtn').addEventListener('click', openAddModal);
document.getElementById('btnCancel').addEventListener('click', closeAddModal);
document.getElementById('btnSave').addEventListener('click', addCommand);
document.getElementById('addModal').addEventListener('click', function(e) {
  if (e.target === this) closeAddModal();
});

function openAddModal() {
  document.getElementById('addModal').style.display = 'flex';
  document.getElementById('addName').value = '';
  document.getElementById('addDesc').value = '';
  var sel = document.getElementById('addCategory');
  sel.innerHTML = CATEGORIES.map(function(c) { return '<option value="' + c.id + '">' + c.name + '</option>'; }).join('');
  document.getElementById('addName').focus();
}

function closeAddModal() {
  document.getElementById('addModal').style.display = 'none';
}

function addCommand() {
  var name = document.getElementById('addName').value.trim();
  var desc = document.getElementById('addDesc').value.trim();
  var cat = document.getElementById('addCategory').value;

  if (!name) { showToast('请输入指令名称'); return; }
  if (name.charAt(0) !== '/') { showToast('指令名应以 / 开头'); return; }
  if (!desc) { showToast('请输入功能说明'); return; }

  var all = getAllCommands();
  if (all.some(function(c) { return c.name === name; })) {
    showToast('指令 ' + name + ' 已存在');
    return;
  }

  var customs = getCustomCommands();
  customs.push({ name: name, desc: desc, cat: cat, tags: [], source: 'custom' });
  saveCustomCommands(customs);

  closeAddModal();
  renderCommands();
  buildFilterBar();
  showToast('已添加: ' + name);
}

function deleteCommand(name) {
  if (!confirm('确定要删除自定义指令 "' + name + '" 吗？')) return;
  var customs = getCustomCommands().filter(function(c) { return c.name !== name; });
  saveCustomCommands(customs);
  renderCommands();
  buildFilterBar();
  showToast('已删除: ' + name);
}

// ═══════════════════════════════════
// 键盘快捷键
// ═══════════════════════════════════
document.addEventListener('keydown', function(e) {
  // Ctrl+K 聚焦搜索
  if ((e.ctrlKey || e.metaKey) && e.key === 'k') {
    e.preventDefault();
    document.getElementById('searchInput').focus();
  }
  // Esc 关闭弹窗
  if (e.key === 'Escape') {
    closeAddModal();
  }
});

// ═══════════════════════════════════
// Electron 窗口控制
// ═══════════════════════════════════
if (window.electronAPI) {
  window.electronAPI.onMaximizeChange(function(isMaximized) {
    var btn = document.getElementById('maxBtn');
    if (btn) btn.textContent = isMaximized ? '❐' : '□';
  });
}

// ═══════════════════════════════════
// 初始化
// ═══════════════════════════════════
buildFilterBar();
renderCommands();
