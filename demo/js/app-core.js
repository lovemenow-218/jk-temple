/* 寺院数字化平台 · 一期方案原型 —— 内核 */
(function () {
  var DB = window.DB;
  var PAGES = (window.PAGES = window.PAGES || {});
  var state = {
    p: 'cover',
    page: 'cover',
    role: { g: 'g-city', b: 'b-abbot', c: 'c-real' },
    anno: false,
    annoMode: false,   // 批注版：所有设计说明自动打开，顶栏常驻「批注版」标签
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
    anno: { name: '批注版', icon: '✎' },
    x: { name: '说明', icon: '·' }
  };

  var NAV = {
    g: [
      { k: 'ov',   t: '总览',       icon: '▦', items: [{ id: 'g-home', name: '监管工作台' }, { id: 'g-map', name: '辖区总览' }] },
      { k: 'org',  t: '场所与活动', icon: '⛩', items: [{ id: 'g-temple', name: '寺院档案核验', num: '2' }, { id: 'g-act', name: '活动报备审核', num: '3' }] },
      { k: 'fund', t: '资金与预警', icon: '¥', items: [{ id: 'g-cash', name: '资金流水查阅' }, { id: 'g-warn', name: '预警处置', num: '2' }] },
      { k: 'stat', t: '统计',       icon: '▤', items: [{ id: 'g-report', name: '报表与上报' }] }
    ],
    b: [
      { k: 'own',   t: '本寺',       icon: '⛩', items: [{ id: 'b-home', name: '工作台' }, { id: 'b-temple', name: '寺院档案' }] },
      { k: 'dharma',t: '法务',       icon: '☸', items: [{ id: 'b-act', name: '活动与法会' }, { id: 'b-sign', name: '报名与签到' }] },
      { k: 'fin',   t: '财务',       icon: '¥', items: [{ id: 'b-ledger', name: '功德台账', perm: 'finance' }, { id: 'b-report', name: '月度报表', perm: 'finance' }] },
      { k: 'misc',  t: '其他',       icon: '▤', items: [{ id: 'b-asset', name: '物资资产', perm: 'asset' }, { id: 'b-staff', name: '人员备案' }] },
      { k: 'sys',   t: '系统管理',   icon: '⚙', items: [
        { id: 'b-banner', name: '横幅管理', perm: 'banner' },
        { id: 'b-perm',   name: '权限管理', perm: 'admin' },
        { id: 'b-role',   name: '角色管理', perm: 'admin' },
        { id: 'b-menu',   name: '菜单管理', perm: 'admin' }] }
    ],
    c: []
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
    var order = ['cover', 'g', 'b', 'c', 'anno', 'x'];
    var labels = { cover: '封面', g: '民宗监管后台 G', b: '寺院运营后台 B', c: '信众小程序 C', anno: '批注版', x: '范围与说明' };
    for (var i = 0; i < order.length; i++) {
      var k = order[i];
      var on = (state.p === k);
      var dot = (k === 'anno' && state.p === 'anno') ? ' on' : '';
      h += '<button class="plat-tab' + (on ? ' on' : '') + '" data-plat="' + k + '">' + labels[k] +
        (k === 'anno' ? '<span class="tbadge' + dot + '"></span>' : '') + '</button>';
    }
    return h;
  }

  /* 菜单展开状态：默认展开「当前页所在的一级模块」，可点击折叠/展开 */
  function groupOpen(k, nav) {
    if (state.menu && state.menu[k] != null) return state.menu[k];
    for (var i = 0; i < nav.length; i++) {
      if (nav[i].k !== k) continue;
      for (var j = 0; j < nav[i].items.length; j++) if (nav[i].items[j].id === state.page) return true;
    }
    return false;
  }

  function renderSide() {
    var nav = NAV[state.p];
    if (!nav || !nav.length) return '<div class="side" style="display:none"></div>';
    var h = '<aside class="side">';
    h += '<div class="side-head"><div class="side-title">' + (state.p === 'g' ? '民宗事务监管平台' : '寺院运营管理平台') + '</div>' +
      '<div class="side-sub">' + (state.p === 'g' ? '市级民宗局 · 业务后台' : '福州西禅寺 · 内部管理') + '</div></div>';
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
      for (var m = 0; m < vis.length; m++) if (vis[m].id === state.page) activeIn = true;
      h += '<div class="menu-group' + (opened ? ' open' : '') + (activeIn ? ' active' : '') + '" data-group="' + g.k + '">';
      h += '<div class="gt" data-group-head="' + g.k + '"><span class="gi">' + (g.icon || '·') + '</span>' +
        '<span class="gname">' + esc(g.t) + '</span>' +
        (activeIn && !opened ? '<span class="gnum">' + vis.length + '</span>' : '') +
        '<span class="garrow"></span></div>';
      h += '<div class="gbody">';
      for (var n2 = 0; n2 < vis.length; n2++) {
        var it = vis[n2];
        h += '<div class="menu-item' + (state.page === it.id ? ' on' : '') + '" data-page="' + it.id + '">' +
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
    document.body.classList.toggle('anno-on', state.anno);
    document.body.classList.toggle('anno-mode', !!state.annoMode);

    var tabWrap = el('tabs');
    if (tabWrap) tabWrap.innerHTML = renderTabs();

    var sideWrap = el('side-wrap');
    if (sideWrap) sideWrap.innerHTML = renderSide();

    var meta = PAGES[state.page];
    var main = el('main');
    if (!main) return;
    if (!meta) {
      main.innerHTML = '<div class="empty"><div class="ei">·</div>这个页面还没做</div>';
    } else if (meta.perm && !can(meta.perm)) {
      main.innerHTML = denyPage(meta.perm);
    } else {
      main.innerHTML = meta.render();
    }
    bind();
    bindDots();
    // 批注版：静态稿按容器宽度缩放到 1:1 像素，再定位标注点、画连线
    bindHero();
    if (state.page === 'anno' && window.pagesAnno) {
      window.pagesAnno.layout();
      requestAnimationFrame(function () { window.pagesAnno.layout(); });
      setTimeout(function () { if (window.APP.state.page === 'anno') window.pagesAnno.layout(); }, 160);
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
          if (k === 'cover') { state.anno = false; go('cover'); }
          else if (k === 'x') { state.anno = false; go('scope'); }
          else if (k === 'anno') { state.anno = false; state.annoMode = false; go('anno'); }
          else if (k === 'g') { state.anno = false; go('g-home'); }
          else if (k === 'b') { state.anno = false; go('b-home'); }
          else if (k === 'c') { state.anno = false; go('c-home'); }
        };
      })(tabs[i]);
    }
    bindSide();

    var sw = el('annoSw');
    if (sw) {
      sw.checked = state.anno;
      sw.onchange = function () {
        state.anno = this.checked;
        if (!this.checked) state.annoMode = false;
        render();
      };
    }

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
          if (v === 'anno:on') {
            state.annoMode = false; state.anno = false; go('anno');
            return;
          }
          if (v === 'anno:toggle') {
            state.anno = !state.anno; render();
            toast(state.anno ? '设计说明已打开（黄色批注）' : '设计说明已关闭');
            return;
          }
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
    give: '平台不代收：已跳转寺院对公账户信息',
    checkin: '签到成功',
    exportX: '已生成导出文件',
    saveLedger: '已保存，流水待对账',
    reconcile: '已标记为已对账',
    ackWarn: '已处置并留痕',
    scanIn: '签到成功，已计入现场人数',
    copyAcct: '账号已复制'
  };
  function handleAct(v, node) {
    if (REACTIONS[v]) { toast(REACTIONS[v]); return; }
    toast('一期未开放：该操作在此版本未实现');
  }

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
})();
