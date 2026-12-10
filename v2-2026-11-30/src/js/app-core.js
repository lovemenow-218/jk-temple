/* 寺院数字化平台一期方案原型 —— 内核 */
(function () {
  var DB = window.DB;
  var PAGES = (window.PAGES = window.PAGES || {});
  var state = {
    p: 'cover',
    page: 'cover',
    role: { g: 'g-city', b: 'b-abbot', c: 'c-real', a: 'a-admin' },
    annoMode: false,   // 批注版：进入批注 tab 时置 true
    tour: -1,
    menu: {},          // 一级菜单展开状态 {模块key:true/false}
    history: []
  };
  window.APP = { state: state, PAGES: PAGES, go: go, setRole: setRole, render: render };

  function el(id) { return document.getElementById(id); }
  function esc(s) {
    return String(s == null ? '' : s).replace(/&/g, '&amp;').replace(/</g, '&lt;')
      .replace(/>/g, '&gt;').replace(/"/g, '&quot;');
  }
  window.esc = esc;

  function toast(msg) {
    var t = el('toast');
    if (!t) return;
    t.textContent = msg;
    t.classList.add('on');
    clearTimeout(t._tm);
    t._tm = setTimeout(function () { t.classList.remove('on'); }, 2200);
  }
  window.toast = toast;

  function curRole() {
    var list = DB.roles[state.p] || [];
    for (var i = 0; i < list.length; i++) if (list[i].id === state.role[state.p]) return list[i];
    return list[0] || { name: '—', desc: '' };
  }
  window.curRole = curRole;

  function setRole(id) {
    state.role[state.p] = id;
    render();
  }

  function go(page, opt) {
    opt = opt || {};
    if (page !== state.page) state.history.push(state.page);
    state.page = page;
    if (opt.p) state.p = opt.p;
    var meta = PAGES[page];
    if (meta && meta.plat) state.p = meta.plat;
    render();
    var main = el('main');
    if (main) main.scrollTop = 0;
    window.scrollTo(0, 0);
  }

  /* ---------- 平台定义 ---------- */
  var PLATS = {
    cover: { name: '封面', icon: '' },
    g: { name: '民宗监管后台', icon: 'G' },
    b: { name: '寺院运营后台', icon: 'B' },
    c: { name: '信众小程序', icon: 'C' },
    a: { name: '平台管理后台', icon: 'A' },
    anno: { name: '批注版', icon: '✎' }
  };

  var NAV = {
    g: [
      { k: 'ov',   t: '总览',       icon: '▦', items: [{ id: 'g-home', name: '监管工作台' }, { id: 'g-map', name: '辖区总览' }, { id: 'g-device', name: '设备预警' }] },
      { k: 'org',  t: '场所与活动', icon: '⛩', items: [{ id: 'g-temple', name: '寺院档案核验', num: '2' }, { id: 'g-temple-manage', name: '寺院管理' }, { id: 'g-act', name: '活动报备审核', num: '3' }] },
      { k: 'fund', t: '资金与预警', icon: '¥', items: [{ id: 'g-cash', name: '资金流水查阅' }, { id: 'g-warn', name: '预警处置', num: '1' }] },
      { k: 'stat', t: '统计',       icon: '▤', items: [{ id: 'g-report', name: '报表与上报' }, { id: 'g-archive', name: '事后追溯与归档' }] }
    ],
    b: [
      { k: 'own',   t: '本寺',       icon: '⛩', items: [{ id: 'b-home', name: '工作台' }, { id: 'b-temple', name: '寺院档案' }] },
      { k: 'device',t: '设备管理',   icon: '◉', items: [{ id: 'b-device', name: '设备接入' }] },
      { k: 'dharma',t: '法务',       icon: '☸', items: [{ id: 'b-act', name: '活动与法会' }, { id: 'b-sign', name: '报名与签到' }, { id: 'b-act-ledger', name: '活动台账' }, { id: 'b-act-stat', name: '活动统计' }, { id: 'b-order', name: '处置工单' }] },
      { k: 'fin',   t: '财务',       icon: '¥', items: [{ id: 'b-ledger', name: '功德台账', perm: 'finance' }, { id: 'b-report', name: '月度报表', perm: 'finance' }] },
      { k: 'misc',  t: '其他',       icon: '▤', items: [{ id: 'b-asset', name: '物资资产', perm: 'asset' }, { id: 'b-staff', name: '人员备案' }] },
      { k: 'sys',   t: '系统管理',   icon: '⚙', items: [
        { id: 'b-banner', name: '横幅管理', perm: 'banner' },
        { id: 'b-perm',   name: '权限管理', perm: 'admin' },
        { id: 'b-role',   name: '角色管理', perm: 'admin' },
        { id: 'b-menu',   name: '菜单管理', perm: 'admin' }] }
    ],
    c: [],
    a: [
      { k: 'ov', t: '总览', icon: '▦', items: [{ id: 'a-home', name: '平台工作台' }] }
    ]
  };

  /* 角色可见性 */
  function can(perm) {
    var r = state.role[state.p];
    if (!perm) return true;
    if (perm === 'finance') return r === 'b-abbot' || r === 'b-finance';
    if (perm === 'asset') return r === 'b-abbot' || r === 'b-asset';
    if (perm === 'admin') return r === 'b-abbot';
    if (perm === 'banner') return r === 'b-abbot' || r === 'b-hall';
    return true;
  }
  window.can = can;

  /* ---------- 渲染壳 ---------- */
  function renderTabs() {
    var h = '';
    var order = ['cover', 'g', 'b', 'c', 'a', 'anno'];
    var labels = { cover: '封面', g: '民宗监管后台 G', b: '寺院运营后台 B', c: '信众小程序 C', a: '平台管理后台 A', anno: '批注版' };
    var flows = (window.ANNO_DATA && window.ANNO_DATA.flows) || [];
    for (var fi = 0; fi < flows.length; fi++) {
      order.push(flows[fi].id);
      labels[flows[fi].id] = flows[fi].tab;
    }
    for (var i = 0; i < order.length; i++) {
      var k = order[i];
      var on = (state.p === k);
      var dot = (k === 'anno' && state.p === 'anno') ? ' on' : '';
      var isFlow = !!PAGES[k] && PAGES[k].plat === 'anno' && k !== 'anno';
      h += '<button class="plat-tab' + (on ? ' on' : '') + (isFlow ? ' flow-tab' : '') + '" data-plat="' + k + '">' + labels[k] +
        (k === 'anno' ? '<span class="tbadge' + dot + '"></span>' : '') + '</button>';
    }
    return h;
  }

  /* 菜单展开状态：默认展开「当前页所在的一级模块」，可点击折叠/展开 */
  /* 详情页归到所属列表项，保证侧栏高亮与展开落在正确模块 */
  var PAGE_PARENT = { 'b-device-detail': 'b-device', 'b-act-stat-detail': 'b-act-stat' };
  function pageKey() { return PAGE_PARENT[state.page] || state.page; }
  function groupOpen(k, nav) {
    if (state.menu && state.menu[k] != null) return state.menu[k];
    for (var i = 0; i < nav.length; i++) {
      if (nav[i].k !== k) continue;
      for (var j = 0; j < nav[i].items.length; j++) if (nav[i].items[j].id === pageKey()) return true;
    }
    return false;
  }

  function renderSide() {
    var nav = NAV[state.p];
    if (!nav || !nav.length) return '<div class="side" style="display:none"></div>';
    var h = '<aside class="side">';
    var sideTitles = { g: ['民宗事务监管平台', '市级民宗局业务后台'], b: ['寺院运营管理平台', '福州西禅寺内部管理'], a: ['jk-temple 管理平台', '平台运营方管理后台'] };
    var st = sideTitles[state.p] || sideTitles.b;
    h += '<div class="side-head"><div class="side-title">' + st[0] + '</div>' +
      '<div class="side-sub">' + st[1] + '</div></div>';
    h += '<div class="role-box"><label>当前登录身份</label><select id="roleSel">';
    var roles = DB.roles[state.p] || [];
    for (var i = 0; i < roles.length; i++) {
      h += '<option value="' + roles[i].id + '"' + (roles[i].id === state.role[state.p] ? ' selected' : '') + '>' + esc(roles[i].name) + '</option>';
    }
    h += '</select><div class="who">' + esc(curRole().desc) + '</div></div>';
    h += '<nav class="menu">';
    for (var j = 0; j < nav.length; j++) {
      var g = nav[j];
      var vis = [];
      for (var k = 0; k < g.items.length; k++) if (can(g.items[k].perm)) vis.push(g.items[k]);
      if (!vis.length) continue;
      var opened = groupOpen(g.k, nav);
      var activeIn = false;
      for (var m = 0; m < vis.length; m++) if (vis[m].id === pageKey()) activeIn = true;
      h += '<div class="menu-group' + (opened ? ' open' : '') + (activeIn ? ' active' : '') + '" data-group="' + g.k + '">';
      h += '<div class="gt" data-group-head="' + g.k + '"><span class="gi">' + (g.icon || '') + '</span>' +
        '<span class="gname">' + esc(g.t) + '</span>' +
        (activeIn && !opened ? '<span class="gnum">' + vis.length + '</span>' : '') +
        '<span class="garrow"></span></div>';
      h += '<div class="gbody">';
      for (var n2 = 0; n2 < vis.length; n2++) {
        var it = vis[n2];
        h += '<div class="menu-item' + (pageKey() === it.id ? ' on' : '') + '" data-page="' + it.id + '">' +
          '<span class="mi">' + esc(it.name) + '</span>' +
          (it.num ? '<span class="num">' + it.num + '</span>' : '') + '</div>';
      }
      h += '</div></div>';
    }
    // 被权限隐藏的菜单提示
    var hidden = 0;
    for (var n = 0; n < nav.length; n++) for (var q = 0; q < nav[n].items.length; q++) if (!can(nav[n].items[q].perm)) hidden++;
    if (hidden) h += '<div class="menu-lock">已按当前身份隐藏 ' + hidden + ' 个菜单</div>';
    h += '</nav></aside>';
    return h;
  }

  function renderSide2() {
    var wrap = el('side-wrap');
    if (wrap) { wrap.innerHTML = renderSide(); bindSide(); }
  }
  window.renderSide2 = renderSide2;

  // 寺院主图轮播：自动 + 点圆点
  var heroTimer = null, heroIdx = 0;
  function heroGo(i) {
    var wrap = el('cpHero'); if (!wrap) return;
    var tr = wrap.querySelector('.hi-track'); if (!tr) return;
    var n = tr.children.length; if (!n) return;
    heroIdx = (i + n) % n;
    tr.style.transform = 'translateX(' + (-heroIdx * (100 / n)) + '%)';
    var dots = wrap.querySelectorAll('.hi-dots i');
    for (var k = 0; k < dots.length; k++) dots[k].classList.toggle('on', k === heroIdx);
  }
  function bindHero() {
    if (heroTimer) { clearInterval(heroTimer); heroTimer = null; }
    var wrap = el('cpHero'); if (!wrap) { heroIdx = 0; return; }
    heroIdx = 0; heroGo(0);
    var dots = wrap.querySelectorAll('.hi-dots i');
    for (var k = 0; k < dots.length; k++) {
      dots[k].onclick = (function (idx) { return function () { heroGo(idx); restart(); }; })(k);
    }
    function restart() {
      if (heroTimer) clearInterval(heroTimer);
      heroTimer = setInterval(function () { heroGo(heroIdx + 1); }, 4200);
    }
    restart();
  }

  function render() {
    setTimeout(bindDots, 0);
    document.body.setAttribute('data-p', state.p);
    document.body.classList.toggle('anno-mode', !!state.annoMode);

    var tabWrap = el('tabs');
    if (tabWrap) tabWrap.innerHTML = renderTabs();

    var sideWrap = el('side-wrap');
    if (sideWrap) sideWrap.innerHTML = renderSide();

    var meta = PAGES[state.page];
    var main = el('main');
    if (!main) return;
    if (!meta) {
      main.innerHTML = '<div class="empty"><div class="ei">○</div>这个页面还没做</div>';
    } else if (meta.perm && !can(meta.perm)) {
      main.innerHTML = denyPage(meta.perm);
    } else {
      main.innerHTML = meta.render();
    }
    bind();
    bindDots();
    bindHero();
    // 批注版：静态稿按容器宽度缩放到 1:1 像素，再定位标注点、画连线
    var _meta = PAGES[state.page];
    if (_meta && _meta.plat === 'anno' && window.pagesAnno) {
      var _page = state.page;
      var fn = (_page === 'anno') ? window.pagesAnno.layout : (window.pagesAnno.flowLayout || window.pagesAnno.layout);
      fn();
      requestAnimationFrame(function () { fn(); });
      setTimeout(function () { if (window.APP.state.page === _page) fn(); }, 160);
    }
  }

  var PERM_LABEL = { finance: '财务数据（功德台账 / 月度报表）', asset: '物资资产' };
  function denyPage(perm) {
    var h = '<div class="deny"><div class="di">🔒</div><h2>无权访问</h2>' +
      '<p>当前身份「' + esc(curRole().name) + '」没有' + esc(PERM_LABEL[perm] || perm) + '的查看权限。</p>' +
      '<div class="note2">该角色在菜单中不可见此项，直接访问地址同样被拦截。<br>' +
      '权限依据《信众微信小程序权限清单》与寺院岗位分工：客堂、教职人员不可见财务数据。</div>' +
      '<div style="margin-top:16px">' + window.ui.btn('返回工作台', 'home', 'btn-sm') + '</div></div>';
    return h;
  }

  /* 侧栏单独绑定：折叠一级菜单只重绘侧栏，主区不闪 */
  function bindSide() {
    var i;
    var heads = document.querySelectorAll('[data-group-head]');
    for (i = 0; i < heads.length; i++) {
      heads[i].onclick = (function (hd) {
        return function () {
          var k = hd.getAttribute('data-group-head');
          state.menu[k] = !hd.parentNode.classList.contains('open');
          renderSide2();
        };
      })(heads[i]);
    }
    var menus = document.querySelectorAll('[data-page]');
    for (i = 0; i < menus.length; i++) {
      menus[i].onclick = (function (m) {
        return function () { go(m.getAttribute('data-page')); };
      })(menus[i]);
    }
    var sel = el('roleSel');
    if (sel) sel.onchange = function () { setRole(this.value); toast('已切换为：' + curRole().name); };
  }

  function fnsGo(dir) {
    var box = document.getElementById('cpFns');
    if (!box) return;
    var w = box.clientWidth;
    var cur = Math.round(box.scrollLeft / w);
    var max = box.children.length - 1;
    var t = Math.min(max, Math.max(0, cur + dir));
    if (box.scrollTo) box.scrollTo({ left: t * w, behavior: 'smooth' });
    else box.scrollLeft = t * w;
    syncDots(t);
  }

  function syncDots(i) {
    var dots = document.getElementById('cpDots');
    if (!dots) return;
    for (var k = 0; k < dots.children.length; k++) dots.children[k].className = 'cp-dot' + (k === i ? ' on' : '');
    var prev = document.querySelector('.cp-arrow.l'), next = document.querySelector('.cp-arrow.r');
    if (prev) prev.classList.toggle('off', i <= 0);
    if (next) next.classList.toggle('off', i >= dots.children.length - 1);
  }

  function bindDots() {
    var box = document.getElementById('cpFns'), dots = document.getElementById('cpDots');
    if (!box || !dots || box.__bound) return;
    box.__bound = true;
    box.addEventListener('scroll', function () {
      syncDots(Math.round(box.scrollLeft / box.clientWidth));
    });
    syncDots(Math.round(box.scrollLeft / box.clientWidth));
  }

  function bind() {
    var i, n;
    var tabs = document.querySelectorAll('[data-plat]');
    for (i = 0; i < tabs.length; i++) {
      tabs[i].onclick = (function (t) {
        return function () {
          var k = t.getAttribute('data-plat');
          state.p = k;
          state.annoMode = (k === 'anno');
          if (k === 'cover') { go('cover'); }
          else if (k === 'anno') { state.annoMode = false; go('anno'); }
          else if (k === 'g') { go('g-home'); }
          else if (k === 'b') { go('b-home'); }
          else if (k === 'c') { go('c-home'); }
          else if (k === 'a') { go('a-home'); }
          else if (PAGES[k] && PAGES[k].plat === 'anno') { state.annoMode = false; go(k); }
        };
      })(tabs[i]);
    }
    bindSide();

    var tourOn = el('tourOn');
    if (tourOn) tourOn.onclick = function () { tourStart(state.tour < 0 ? 0 : state.tour); };
    var tn = el('tourNext');
    if (tn) tn.onclick = function () { tourStep(1); };
    var tp = el('tourPrev');
    if (tp) tp.onclick = function () { tourStep(-1); };
    var tx = el('tourExit');
    if (tx) tx.onclick = function () { tourEnd(); };

    var acts = document.querySelectorAll('[data-act]');
    for (i = 0; i < acts.length; i++) {
      acts[i].onclick = (function (a) {
        return function (e) {
          e.preventDefault();
          var v = a.getAttribute('data-act');
          if (v.indexOf('go:') === 0) { go(v.slice(3)); return; }
          if (v.indexOf('toast:') === 0) { toast(v.slice(6)); return; }
          if (v === 'tour:start') { tourStart(0); return; }
          if (v === 'anno:on') { state.annoMode = false; go('anno'); return; }
          if (v === 'home') { go(state.p === 'g' ? 'g-home' : (state.p === 'b' ? 'b-home' : 'g-home')); return; }
          if (v === 'fns:next' || v === 'fns:prev') { fnsGo(v === 'fns:next' ? 1 : -1); return; }
          handleAct(v, a);
        };
      })(acts[i]);
    }
  }

  /* 页面内动作统一处理（仅做提示与页面跳转） */
  var REACTIONS = {
    submitTemple: '已提交，等待民宗局核验（真实系统会写入待审队列）',
    approveTemple: '已核验通过，电子档案已生成（一寺一档）',
    rejectTemple: '已退回寺院补充材料',
    reportAct: '已提交事前报备，等待监管审核',
    approveAct: '报备已通过，活动可发布',
    publishAct: '已发布，小程序端立即可见',
    enroll: '报名成功，凭二维码入场',
    needReal: '需先完成实名认证才能报名',
    give: '已跳转寺院对公账户信息',
    checkin: '签到成功',
    saveLedger: '已保存，流水待对账',
    reconcile: '已标记为已对账',
    ackWarn: '已处置并留痕',
    scanIn: '签到成功，已计入现场人数',
    copyAcct: '账号已复制',
    toggleDevice: '设备状态已变更',
    unbindDevice: '已解绑，设备停止向本寺上报数据'
  };

  /* ---------- 弹层 ---------- */
  var _mask = null;
  function openModal(html, opts) {
    opts = opts || {};
    closeModal();
    _mask = document.createElement('div');
    _mask.className = 'mask';
    _mask.innerHTML = '<div class="modal" style="max-width:' + (opts.width || 580) + 'px">' + html + '</div>';
    (window.__modalMount || document.body).appendChild(_mask);
    _mask.onclick = function (e) { if (e.target === _mask) closeModal(); };
    // 关闭按钮：data-close
    var cs = _mask.querySelectorAll('[data-close]');
    for (var i = 0; i < cs.length; i++) cs[i].onclick = closeModal;
    var _thisMask = _mask;
    requestAnimationFrame(function () { if (_thisMask && _thisMask.parentNode) _thisMask.classList.add('on'); });
    var f = _mask.querySelector('[data-autofocus]');
    if (f) f.focus();
    if (opts.onMount) opts.onMount(_mask);
    return _mask;
  }
  function closeModal() {
    if (_mask && _mask.parentNode) _mask.parentNode.removeChild(_mask);
    _mask = null;
  }
  window.closeModal = closeModal;
  window.openModal = openModal;

  /* 把某个弹窗渲染进指定容器（批注版静态稿复用真实弹窗 DOM），渲染完断开全局引用 */
  window.renderModalInto = function (key, node, host) {
    var prev = window.__modalMount;
    window.__modalMount = host;
    try { openActModal(key, node || { getAttribute: function () { return '0'; } }); } catch (e) {}
    window.__modalMount = prev;
    _mask = null;
    var m = host.querySelector('.mask');
    if (m) { m.style.position = 'absolute'; m.style.pointerEvents = 'none'; m.classList.add('on'); }
    return m;
  };

  function modalShell(title, body, footer) {
    return '<div class="modal-hd"><h3>' + title + '</h3><button class="modal-x" data-close>×</button></div>' +
      '<div class="modal-bd">' + body + '</div>' +
      '<div class="modal-ft">' + footer + '</div>';
  }
  window.modalShell = modalShell;

  /* ---------- 真实下载 ---------- */
  function saveFile(filename, text) {
    var blob = new Blob(['\ufeff' + text], { type: 'text/csv;charset=utf-8' });
    var url = URL.createObjectURL(blob);
    var a = document.createElement('a');
    a.href = url;
    a.download = filename;
    a.style.display = 'none';
    document.body.appendChild(a);
    a.click();
    setTimeout(function () {
      document.body.removeChild(a);
      URL.revokeObjectURL(url);
    }, 100);
  }
  function csvCell(v) {
    var s = String(v == null ? '' : v).replace(/<[^>]+>/g, '').replace(/\s+/g, ' ').trim();
    return /[",\n]/.test(s) ? '"' + s.replace(/"/g, '""') + '"' : s;
  }
  function downloadTableRows(filename, rows) {
    var out = [];
    for (var i = 0; i < rows.length; i++) {
      var line = [];
      for (var j = 0; j < rows[i].length; j++) line.push(csvCell(rows[i][j]));
      out.push(line.join(','));
    }
    saveFile(filename, out.join('\r\n'));
    toast('已导出 ' + filename);
  }
  function todayStamp() {
    return '20261127';
  }
  /* 找不到定制配置时，导出当前页面上第一张表的表头与数据 */
  function exportCurrentTable(name) {
    var tbl = document.querySelector('#main table');
    if (!tbl) { toast('当前页面没有可导出的数据'); return; }
    var rows = [];
    var trs = tbl.querySelectorAll('tr');
    for (var i = 0; i < trs.length; i++) {
      var cells = trs[i].querySelectorAll('th,td');
      if (!cells.length) continue;
      // 末列是操作列，导不出去
      var line = [];
      for (var j = 0; j < cells.length; j++) {
        if (cells[j].classList.contains('op')) continue;
        line.push(cells[j].textContent);
      }
      rows.push(line);
    }
    downloadTableRows(name + '-' + todayStamp() + '.csv', rows);
  }

  function handleAct(v, node) {
    if (v.indexOf('modal:') === 0) { openActModal(v.slice(6), node); return; }
    if (v === 'lampEdit') { window.__lampEdit = 1; go('c-lamp-write'); return; }
    if (v === 'lampSubmit') {
      var ed = window.__lampEdit === 1;
      window.__lampEdit = 0;
      toast(ed ? '心愿已修改，殿前祈福屏同步更新' : '心愿已写上，殿前祈福屏同步展示');
      go('c-lamp');
      return;
    }
    if (v === 'exportX' || v.indexOf('exportX:') === 0) {
      doExport(v.indexOf('exportX:') === 0 ? v.slice(8) : '');
      return;
    }
    if (v.indexOf('openGAct:') === 0) { window.__gActIdx = parseInt(v.slice(9), 10) || 0; go('g-act-detail'); return; }
    if (v.indexOf('openMgmt:') === 0) { window.__mgmtIdx = parseInt(v.slice(9), 10) || 0; go('g-temple-manage-detail'); return; }
    if (v.indexOf('signOpen:') === 0) { window.__signIdx = parseInt(v.slice(9), 10) || 0; go('b-sign-live'); return; }
    if (v.indexOf('signQr:') === 0) { window.__signIdx = parseInt(v.slice(7), 10) || 0; openActModal('showQr', node); return; }
    if (v.indexOf('openDevice:') === 0) { window.__devIdx = parseInt(v.slice(11), 10) || 0; go('b-device-detail'); return; }
    if (v.indexOf('statPerson:') === 0) { window.__statPerson = v.slice(11); if (window.APP && window.APP.state.page === 'b-act-stat') window.APP.render(); return; }
    if (v.indexOf('openStatAct:') === 0) { window.__statActIdx = parseInt(v.slice(12), 10) || 0; go('b-act-stat-detail'); return; }
    if (v.indexOf('toggleDevice:') === 0) {
      var di = parseInt(v.slice(13), 10) || 0;
      if (DB.devices[di]) DB.devices[di].status = DB.devices[di].status === '停用' ? '在线' : '停用';
      toast(REACTIONS.toggleDevice);
      if (window.APP && (window.APP.state.page === 'b-device-detail' || window.APP.state.page === 'b-device')) window.APP.render();
      return;
    }
    if (v.indexOf('unbindDevice:') === 0) {
      var ui2 = parseInt(v.slice(13), 10) || 0;
      if (DB.devices[ui2]) DB.devices[ui2].status = '已解绑';
      toast(REACTIONS.unbindDevice);
      if (window.APP && window.APP.state.page === 'b-device') window.APP.render();
      go('b-device');
      return;
    }
    if (v === 'resubmitAct') { window.__actFormVariant = 'resubmit'; go('b-act-new'); return; }
    if (v === 'approveAct') {
      var ga = DB.activities[window.__gActIdx || 0];
      ga.status = '待发布'; ga.statusKey = 'ready';
      if (!ga.reviewer || ga.reviewer === '—') ga.reviewer = '鼓楼区民宗局 王某某';
      if (window.APP && window.APP.state.page === 'g-act-detail') window.APP.render();
      toast(REACTIONS.approveAct);
      return;
    }
    if (REACTIONS[v]) { toast(REACTIONS[v]); return; }
    toast('该操作暂不可用');
  }

  /* 各页面的导出内容 */
  function doExport(kind) {
    var g = DB.gov;
    if (kind === 'todayBrief') {
      var rows = [['福州市鼓楼区今日快报', '2026-11-27'],
        [], ['指标', '数值'],
        ['纳管寺院', g.templesDone + ' / ' + g.temples + ' 家'],
        ['待审核档案', g.templesWait + ' 家'],
        ['已退回档案', g.templesReject + ' 家'],
        ['本月活动', g.acts + ' 场'],
        ['待审核报备', g.actsWait + ' 场'],
        ['进行中活动', g.actsLive + ' 场'],
        ['待处置预警', g.warn + ' 条'],
        ['本月功德资金（各寺上报台账合计）', (g.cashMonth / 10000).toFixed(1) + ' 万元'],
        [], ['待我处理', '来源寺院', '提交时间', '状态']];
      var tk = window.__tasks || [];
      for (var ti = 0; ti < tk.length; ti++) {
        rows.push([tk[ti].temple + tk[ti].type + '检查', tk[ti].temple, tk[ti].date, '待检查']);
      }
      rows.push(['丙午年新春祈福法会事前报备', '福州西禅寺', '11-25 10:12', '待审核']);
      rows.push(['福州开元寺场所档案核验', '福州开元寺', '11-26 16:40', '待审核']);
      rows.push(['腊八施粥民俗活动报备', '福州西禅寺', '—', '寺院未提交']);
      downloadTableRows('今日快报-' + todayStamp() + '.csv', rows);
      return;
    }
    if (kind === 'templeList') {
      var rows2 = [['寺院编号', '寺院名称', '级别', '所在区', '档案状态', '纳管时间']];
      var t = DB.temples || [];
      if (!t.length) { exportCurrentTable('寺院名录'); return; }
      for (var i = 0; i < t.length; i++) {
        rows2.push([t[i].id, t[i].name, t[i].grade || '—', t[i].district || '—', t[i].status || '—', t[i].registeredAt || '—']);
      }
      downloadTableRows('寺院名录-' + todayStamp() + '.csv', rows2);
      return;
    }
    if (kind === 'actStat') {
      var sr = [['活动编号', '活动名称', '发起人', '类型', '举办时间', '报名 / 上限', '是否报备', '报备号', '状态']];
      var sa = DB.activities || [];
      for (var si = 0; si < sa.length; si++) {
        if (sa[si].templeId !== 'JKT-FZ-001') continue;
        sr.push([sa[si].id, sa[si].name, sa[si].initiator || '—', sa[si].type, sa[si].startAt,
          sa[si].enrolled + ' / ' + sa[si].capacity, sa[si].needReport ? '是' : '否', sa[si].reportNo, sa[si].status]);
      }
      downloadTableRows('活动统计-' + todayStamp() + '.csv', sr);
      return;
    }
    if (kind === 'deviceList' || kind === 'deviceLedger') {
      var dr = [['设备编号', '寺院', '设备类型', '型号', '安装位置', '绑定对象', '通信方式', '状态', '最后上报']];
      var dv = DB.devices || [];
      for (var di = 0; di < dv.length; di++) {
        if (kind === 'deviceList' && dv[di].temple !== '福州西禅寺') continue;
        dr.push([dv[di].id, dv[di].temple, dv[di].type, dv[di].model, dv[di].loc,
          dv[di].bind, dv[di].comm, dv[di].status, dv[di].last]);
      }
      downloadTableRows('设备' + (kind === 'deviceList' ? '清单' : '台账') + '-' + todayStamp() + '.csv', dr);
      return;
    }
    if (kind === 'ledger') {
      var rows3 = [['凭证号', '日期', '类型', '渠道', '金额（元）', '交款人', '备注', '对账状态']];
      var L = DB.ledgers || [];
      for (var k = 0; k < L.length; k++) {
        rows3.push([L[k].id, L[k].date, L[k].kind, L[k].channel, L[k].amount,
          L[k].payer || L[k].donor || '—', L[k].note || '', L[k].sync || '—']);
      }
      downloadTableRows('资金流水-' + todayStamp() + '.csv', rows3);
      return;
    }
    if (kind === 'report') {
      var rows4 = [['报表名称', '周期', '上报时限', '本期数据'],
        ['场所变动月报', '月报', '每月 5 日前', '新增 1 家、核销 0 家'],
        ['活动备案统计', '月报', '每月 5 日前', '报备 23 场、通过 20 场'],
        ['资金台账汇总', '季报', '每季度末', '本季 386.5 万元'],
        ['安全隐患处置', '季报', '每季度末', '告警 6 条、处置 6 条']];
      downloadTableRows('报表-' + todayStamp() + '.csv', rows4);
      return;
    }
    if (kind === 'templeProfile') {
      var tp = (DB.temples || [])[0] || {};
      var rows6 = [['项目', '内容'],
        ['寺院编号', tp.id || '—'], ['寺院名称', tp.name || '—'], ['级别', tp.grade || '—'],
        ['所在区', tp.district || '—'], ['地址', tp.addr || '—'], ['负责人', tp.legal || '—'],
        ['负责人电话', tp.legalPhone || '—'], ['始建年代', tp.founded || '—'], ['占地面积', tp.area || '—'],
        ['档案状态', tp.status || '—'], ['纳管时间', tp.registeredAt || '—'], ['核验单位', tp.verifiedBy || '—'],
        [], ['证照名称', '证号', '有效期至']];
      var cs = tp.certs || [];
      for (var q = 0; q < cs.length; q++) rows6.push([cs[q].name, cs[q].no, cs[q].exp || '长期']);
      downloadTableRows('寺院档案-' + (tp.short || '本寺') + '-' + todayStamp() + '.csv', rows6);
      return;
    }
    if (kind === 'checkinList') {
      var rows5 = [['序号', '姓名', '手机号', '报名时间', '签到时间', '状态']];
      var D = DB.enrollments || [];
      for (var m = 0; m < D.length; m++) {
        rows5.push([m + 1, D[m].name, D[m].phone, D[m].at, D[m].checkAt || '—', D[m].checked ? '已签到' : '未签到']);
      }
      if (rows5.length === 1) { exportCurrentTable('报名名单'); return; }
      downloadTableRows('报名名单-' + todayStamp() + '.csv', rows5);
      return;
    }
    exportCurrentTable('导出数据');
  }
  window.doExport = doExport;

  /* 弹层里的动作 */
  window.MODALS = window.MODALS || {};
  function openActModal(key, node) {
    if (key === 'newTask') return newTaskModal();
    var fn = window.MODALS[key];
    if (fn) { fn(node); return; }
    toast('该操作暂不可用');
  }

  /* 新建检查任务 */
  function newTaskModal() {
    var t = DB.temples || [];
    var opts = '';
    for (var i = 0; i < t.length; i++) opts += '<option>' + esc(t[i].name) + '</option>';
    if (!opts) opts = '<option>福州西禅寺</option><option>福州开元寺</option><option>福州涌泉寺</option>';
    var body =
      '<div class="form-row">' +
      '<div class="form-item"><label>检查日期<i>*</i></label><input class="inp" type="date" id="ntDate" value="2026-11-27" data-autofocus></div>' +
      '<div class="form-item"><label>检查类型<i>*</i></label><select class="inp" id="ntType">' +
      '<option>消防安全</option><option>建筑安全</option><option>活动安全</option><option>人员与证照</option></select></div>' +
      '</div>' +
      '<div class="form-row">' +
      '<div class="form-item"><label>被检查寺院<i>*</i></label><select class="inp" id="ntTemple">' + opts + '</select></div>' +
      '<div class="form-item"><label>检查负责人<i>*</i></label><input class="inp" id="ntOwner" value="李某某"></div>' +
      '</div>' +
      '<div class="form-row"><div class="form-item"><label>检查组成员</label>' +
      '<input class="inp" id="ntTeam" placeholder="多人用顿号分隔"></div></div>' +
      '<div class="form-row"><div class="form-item"><label>检查事项说明</label>' +
      '<textarea class="inp" id="ntNote" rows="3" placeholder="本次检查的重点内容"></textarea></div></div>';
    var footer = '<button class="btn" data-close>取消</button>' +
      '<button class="btn btn-primary" id="ntSubmit">创建检查任务</button>';
    openModal(modalShell('新建检查任务', body, footer), { width: 580, onMount: function (mask) {
      mask.querySelector('#ntSubmit').onclick = function () {
        var date = mask.querySelector('#ntDate');
        var owner = mask.querySelector('#ntOwner');
        var ok = true;
        if (!date.value) { date.classList.add('inp-err'); ok = false; } else date.classList.remove('inp-err');
        if (!owner.value.trim()) { owner.classList.add('inp-err'); ok = false; } else owner.classList.remove('inp-err');
        if (!ok) { toast('请填写检查日期和负责人'); return; }
        var task = {
          date: date.value,
          type: mask.querySelector('#ntType').value,
          temple: mask.querySelector('#ntTemple').value,
          owner: owner.value.trim(),
          team: mask.querySelector('#ntTeam').value.trim(),
          note: mask.querySelector('#ntNote').value.trim()
        };
        (window.__tasks = window.__tasks || []).unshift(task);
        closeModal();
        toast('检查任务已创建，已通知 ' + task.temple);
        if (state.page === 'g-home') render();
      };
    } });
  }
  window.newTaskModal = newTaskModal;

  /* ---------- 通用表单弹窗 ---------- */
  function fieldHTML(f) {
    var req = f.required ? '<i>*</i>' : '';
    var id = 'f_' + f.key;
    if (f.type === 'checks') {
      var cb = '';
      for (var ci = 0; ci < (f.opts || []).length; ci++) {
        cb += '<label style="display:inline-flex;align-items:center;gap:6px;font-weight:normal"><input type="checkbox" name="f_' + f.key + '" value="' + esc(f.opts[ci]) + '"' + ((f.value || []).indexOf(f.opts[ci]) >= 0 ? ' checked' : '') + '> ' + esc(f.opts[ci]) + '</label>';
      }
      return '<div class="form-item" style="flex:1 0 100%"><label>' + f.label + req + '</label><div style="display:flex;gap:14px;flex-wrap:wrap;padding:6px 0">' + cb + '</div></div>';
    }
    if (f.type === 'select') {
      var op = '';
      for (var i = 0; i < (f.opts || []).length; i++) {
        var o = f.opts[i];
        var v = typeof o === 'object' ? o.v : o;
        var lb = typeof o === 'object' ? o.t : o;
        op += '<option value="' + esc(v) + '"' + (String(f.value) === String(v) ? ' selected' : '') + '>' + esc(lb) + '</option>';
      }
      return '<div class="form-item"' + (f.span ? ' style="flex:1 0 100%"' : '') + '><label>' + f.label + req +
        '</label><select class="inp" id="' + id + '">' + op + '</select></div>';
    }
    if (f.type === 'textarea') {
      return '<div class="form-item" style="flex:1 0 100%"><label>' + f.label + req +
        '</label><textarea class="inp" id="' + id + '" rows="' + (f.rows || 3) + '" placeholder="' +
        esc(f.placeholder || '') + '">' + esc(f.value || '') + '</textarea></div>';
    }
    return '<div class="form-item"' + (f.span ? ' style="flex:1 0 100%"' : '') + '><label>' + f.label + req +
      '</label><input class="inp" id="' + id + '" type="' + (f.type || 'text') + '" value="' + esc(f.value || '') +
      '" placeholder="' + esc(f.placeholder || '') + '"' + (f.autofocus ? ' data-autofocus' : '') + '></div>';
  }
  /* cfg: {title, fields, submit, onSubmit(values, mask) -> true 表示关闭} */
  function openForm(cfg) {
    var rows = '', i, j;
    var buf = [];
    for (i = 0; i < cfg.fields.length; i++) {
      var f = cfg.fields[i];
      buf.push(fieldHTML(f));
      // 每两个一行，span / textarea 独占一行
      if (f.span || f.type === 'textarea' ||
        i === cfg.fields.length - 1 ||
        (cfg.fields[i + 1] && (cfg.fields[i + 1].span || cfg.fields[i + 1].type === 'textarea'))) {
        rows += '<div class="form-row">' + buf.join('') + '</div>';
        buf = [];
      }
    }
    if (buf.length) rows += '<div class="form-row">' + buf.join('') + '</div>';
    var footer = '<button class="btn" data-close>取消</button>' +
      '<button class="btn btn-primary" id="fSubmit">' + (cfg.submit || '保存') + '</button>';
    openModal(modalShell(cfg.title, rows, footer), { width: cfg.width || 580, onMount: function (mask) {
      mask.querySelector('#fSubmit').onclick = function () {
        var vals = {}, bad = null;
        for (var k = 0; k < cfg.fields.length; k++) {
          var fd = cfg.fields[k];
          if (fd.type === 'checks') {
            var cbs = mask.querySelectorAll('input[name="f_' + fd.key + '"]:checked');
            var arr = [];
            for (var cc = 0; cc < cbs.length; cc++) arr.push(cbs[cc].value);
            if (fd.required && !arr.length) { if (!bad) bad = fd.label; }
            vals[fd.key] = arr;
            continue;
          }
          var elx = mask.querySelector('#f_' + fd.key);
          if (!elx) continue;
          var v = elx.value.trim();
          if (fd.required && !v) {
            elx.classList.add('inp-err');
            if (!bad) bad = fd.label;
          } else elx.classList.remove('inp-err');
          vals[fd.key] = v;
        }
        if (bad) { toast('请填写' + bad); return; }
        if (cfg.onSubmit) cfg.onSubmit(vals, mask);
      };
    } });
  }
  window.openForm = openForm;

  /* ---------- 通用上传弹窗 ---------- */
  function openUpload(cfg) {
    var extra = '';
    if (cfg.extraFields) {
      var buf = [];
      for (var fi = 0; fi < cfg.extraFields.length; fi++) {
        var f = cfg.extraFields[fi];
        buf.push(fieldHTML(f));
        if (f.span || f.type === 'textarea' || fi === cfg.extraFields.length - 1) {
          extra += '<div class="form-row">' + buf.join('') + '</div>';
          buf = [];
        }
      }
    }
    var body = '<div class="form-row"><div class="form-item" style="flex:1 0 100%">' +
      '<label>' + (cfg.label || '选择文件') + (cfg.required ? '<i>*</i>' : '') + '</label>' +
      '<input class="inp" type="file" id="upFile"' + (cfg.accept ? ' accept="' + cfg.accept + '"' : '') + '></div></div>' +
      extra +
      '<div class="form-row"><div class="form-item" style="flex:1 0 100%"><label>说明</label>' +
      '<input class="inp" id="upNote" placeholder="' + esc(cfg.placeholder || '') + '"></div></div>' +
      '<div id="upInfo" class="small muted" style="margin-top:4px"></div>';
    var footer = '<button class="btn" data-close>取消</button>' +
      '<button class="btn btn-primary" id="upSubmit">' + (cfg.submit || '上传') + '</button>';
    openModal(modalShell(cfg.title, body, footer), { width: 540, onMount: function (mask) {
      var inp = mask.querySelector('#upFile');
      var info = mask.querySelector('#upInfo');
      inp.onchange = function () {
        if (!inp.files || !inp.files[0]) { info.textContent = ''; return; }
        var f = inp.files[0];
        info.textContent = '已选择：' + f.name + '（' + (f.size / 1024).toFixed(0) + ' KB）';
      };
      mask.querySelector('#upSubmit').onclick = function () {
        if (!inp.files || !inp.files[0]) {
          inp.classList.add('inp-err');
          toast('请先选择文件');
          return;
        }
        var vals = {}, bad = null;
        for (var k = 0; k < (cfg.extraFields || []).length; k++) {
          var fd = cfg.extraFields[k];
          var elx = mask.querySelector('#f_' + fd.key);
          if (!elx) continue;
          var v = elx.value.trim();
          if (fd.required && !v) { elx.classList.add('inp-err'); if (!bad) bad = fd.label; }
          else elx.classList.remove('inp-err');
          vals[fd.key] = v;
        }
        if (bad) { toast('请填写' + bad); return; }
        vals.file = inp.files[0];
        vals.note = mask.querySelector('#upNote').value.trim();
        if (cfg.onSubmit) cfg.onSubmit(vals, mask);
      };
    } });
  }
  window.openUpload = openUpload;

  /* ---------- 二次确认 ---------- */
  function openConfirm(cfg) {
    var body = (cfg.hint ? '<div class="small muted" style="margin-bottom:10px">' + cfg.hint + '</div>' : '') + cfg.html;
    var footer = '<button class="btn" data-close>取消</button>' +
      '<button class="btn btn-primary" id="cOk">' + (cfg.submit || '确认') + '</button>';
    openModal(modalShell(cfg.title, body, footer), { width: cfg.width || 520, onMount: function (mask) {
      mask.querySelector('#cOk').onclick = function () {
        if (cfg.onSubmit) cfg.onSubmit(mask);
      };
    } });
  }
  window.openConfirm = openConfirm;

  /* ---------- 内容预览 ---------- */
  function openPreview(cfg) {
    var body = cfg.html + (cfg.footerNote ? '<div class="small muted" style="margin-top:12px">' + cfg.footerNote + '</div>' : '');
    var footer = '<button class="btn btn-primary" data-close>关闭</button>';
    openModal(modalShell(cfg.title, body, footer), { width: cfg.width || 560 });
  }
  window.openPreview = openPreview;


  /* ---------- 引导脚本 ---------- */
  function tourStart(i) {
    state.tour = Math.max(0, Math.min(DB.tour.length - 1, i || 0));
    tourApply();
  }
  function tourStep(d) {
    if (state.tour < 0) { tourStart(0); return; }
    state.tour += d;
    if (state.tour >= DB.tour.length) { tourEnd(); return; }
    if (state.tour < 0) state.tour = 0;
    tourApply();
  }
  function tourApply() {
    var s = DB.tour[state.tour];
    state.p = s.p;
    go(s.page, { p: s.p });
    var bar = el('tourbar');
    if (bar) bar.classList.add('on');
    var info = el('tourInfo');
    if (info) info.innerHTML = '<b>' + esc(s.t) + '</b>　' + esc(s.d);
    var st = el('tourStep');
    if (st) st.textContent = (state.tour + 1) + ' / ' + DB.tour.length;
  }
  function tourEnd() {
    state.tour = -1;
    var bar = el('tourbar');
    if (bar) bar.classList.remove('on');
  }
  window.tourStart = tourStart;

  /* ---------- 通用片段 ---------- */
  window.ui = {
    tag: function (text, kind) {
      return '<span class="tag tag-' + (kind || 'mute') + '">' + esc(text) + '</span>';
    },
    statusTag: function (s, k) {
      var map = { done: 'ok', live: 'info', ready: 'info', wait: 'warn', reject: 'danger', draft: 'mute' };
      return '<span class="tag tag-' + (map[k] || 'mute') + '">' + (k === 'live' || k === 'warn' ? '<i class="dot-t"></i>' : '') + esc(s) + '</span>';
    },
    kv: function (rows) {
      var h = '<div class="kv">';
      for (var i = 0; i < rows.length; i++) h += '<div class="k">' + esc(rows[i][0]) + '</div><div class="v">' + rows[i][1] + '</div>';
      return h + '</div>';
    },
    anno: function (t) { return '<div class="anno">' + t + '</div>'; },
    pageHead: function (title, sub, actions) {
      return '<div class="page-head"><div><h1 class="page-title">' + title + '</h1>' +
        (sub ? '<div class="page-sub">' + sub + '</div>' : '') + '</div>' +
        (actions ? '<div class="page-actions">' + actions + '</div>' : '') + '</div>';
    },
    btn: function (text, act, cls) {
      return '<button class="btn ' + (cls || '') + '" data-act="' + act + '">' + text + '</button>';
    },
    money: function (n) {
      return n.toLocaleString('zh-CN', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
    }
  };

  window.addEventListener('DOMContentLoaded', function () {
    render();
    if (location.hash === '#tour') tourStart(0);
  });

  /* 新建活动表单：类型/人数/场所变化时联动报备判断 */
  document.addEventListener('change', function (e) {
    var el = e.target;
    if (el && el.getAttribute && el.getAttribute('data-report-role') && typeof window.syncActReport === 'function') {
      window.syncActReport();
    }
  });
})();

