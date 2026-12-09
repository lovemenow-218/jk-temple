(function () {
  var curTab = 'g';
  var ROLES = {
    g: { name: '民宗监管后台 G', d: '市级民宗局：档案核验、活动报备审核、资金查阅与预警处置。' },
    b: { name: '寺院运营后台 B', d: '寺院内部：档案、法务、财务、人员、横幅与权限。' },
    c: { name: '信众微信小程序 C', d: '信众端：预约、报名、签到、凭证与个人设置。' }
  };
  var P = window.PAGES;
  var DATA = window.ANNO_DATA || { groups: {}, screens: [], flows: [] };
  var SCREENS = DATA.screens || [];
  var GROUPS = DATA.groups || {};
  var FLOWS = DATA.flows || [];
  var PAGE_MAP = {}, CODE_MAP = {};
  for (var i = 0; i < SCREENS.length; i++) { PAGE_MAP[SCREENS[i].page] = SCREENS[i]; CODE_MAP[SCREENS[i].code] = SCREENS[i]; }

  function escAttr(t) { return String(t).replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;'); }


  /* 一屏 = 一个页面；layers 里是这一页的弹窗 / 动作 / 提示 */
  function layersOf(s) {
    var out = [{ id: 'page', kind: 'page', label: '页面', notes: s.notes || [] }];
    var ls = s.layers || [];
    for (var k = 0; k < ls.length; k++) {
      var l = ls[k];
      out.push({ id: 'L' + (k + 1), kind: l.kind, key: l.key, act: l.act, text: l.text, label: l.label || l.cap, notes: l.notes || [] });
    }
    return out;
  }

  /* 把真实页面渲染成字符串（临时切 state，渲染完还原） */
  function renderMock(s) {
    var st = window.APP.state, meta = window.PAGES[s.page];
    if (!meta) return '<div style="padding:40px;color:#c00">没有这个页面：' + s.page + '</div>';
    var plat = meta.plat, savedP = st.p, savedPage = st.page, savedRole = st.role[plat], html;
    var savedVariant = window.__actFormVariant;
    window.__actFormVariant = s.variant || '';
    if (s.resetIdx) { window.__gActIdx = 0; window.__signIdx = 0; window.__mgmtIdx = 0; window.__devIdx = 0; window.__statActIdx = 0; window.__statPerson = '全部'; }
    st.p = plat; st.page = s.page;
    if (s.asRole && s.asRole[plat]) st.role[plat] = s.asRole[plat];
    try { html = meta.render(); } catch (e) { html = '<div style="padding:40px;color:#c00">渲染失败：' + s.page + '</div>'; }
    st.p = savedP; st.page = savedPage; st.role[plat] = savedRole;
    window.__actFormVariant = savedVariant;
    return html;
  }

  /* 静态稿的外壳：顶栏 + 侧栏（截图中必须像真的后台，而不是一块内容） */
  var RAIL = {
    g: { t: '民宗事务监管平台', items: [
      ['总览', '监管工作台', 'g-home'], ['总览', '辖区总览', 'g-map'], ['总览', '设备预警', 'g-device'],
      ['场所与活动', '寺院档案核验', 'g-temple'], ['场所与活动', '寺院管理', 'g-temple-manage'], ['场所与活动', '活动报备审核', 'g-act'],
      ['资金与预警', '资金流水查阅', 'g-cash'], ['资金与预警', '预警处置', 'g-warn'],
      ['统计', '报表与上报', 'g-report']] },
    b: { t: '寺院运营管理平台', items: [
      ['本寺', '工作台', 'b-home'], ['本寺', '寺院档案', 'b-temple'],
      ['设备管理', '设备接入', 'b-device'],
      ['法务', '活动与法会', 'b-act'], ['法务', '报名与签到', 'b-sign'], ['法务', '活动统计', 'b-act-stat'],
      ['财务', '功德台账', 'b-ledger'], ['财务', '月度报表', 'b-report'],
      ['其他', '物资资产', 'b-asset'], ['其他', '人员备案', 'b-staff'],
      ['系统管理', '横幅管理', 'b-banner'], ['系统管理', '权限管理', 'b-perm'],
      ['系统管理', '角色管理', 'b-role'], ['系统管理', '菜单管理', 'b-menu']] }
  };

  function chromeHTML(s) {
    var r = RAIL[s.role];
    if (!r) return '';
    var h = '<div class="a-tbar"><span class="lg">寺</span><span class="bn">寺院数字化综合管理平台</span>' +
      '<span class="tg on">' + (s.role === 'g' ? '民宗监管后台 G' : '寺院运营后台 B') + '</span></div>';
    h += '<div class="a-rail"><div class="rt">' + r.t + '</div>' +
      '<div class="a-rsel">当前登录身份　▾</div><div class="a-rbody">';
    var last = '';
    for (var i = 0; i < r.items.length; i++) {
      var it = r.items[i];
      if (it[0] !== last) { h += '<div class="rgt">' + it[0] + '</div>'; last = it[0]; }
      h += '<div class="ri' + (it[2] === s.page ? ' on' : '') + '">' + it[1] + '</div>';
    }
    h += '</div></div>';
    return h;
  }

  function layerBar(s) {
    var ls = layersOf(s);
    var h = '<div class="a-layers">';
    for (var i = 0; i < ls.length; i++) {
      var l = ls[i], n = l.notes.length;
      h += '<button class="a-lay' + (i === 0 ? ' on' : '') + (l.kind === 'modal' ? ' k-modal' : l.kind === 'toast' ? ' k-toast' : l.kind === 'action' ? ' k-act' : '') + '" data-lay="' + l.id + '">' +
        l.label + (n ? '<i>' + n + '</i>' : '') + '</button>';
    }
    h += '</div>';
    return h;
  }

  function notesHTML(s) {
    var ls = layersOf(s), h = '<div class="a-notes">', idx = 0;
    for (var i = 0; i < ls.length; i++) {
      var l = ls[i];
      for (var j = 0; j < l.notes.length; j++) {
        var n = l.notes[j];
        idx++;
        h += '<div class="a-note' + (i === 0 ? ' on' : '') + '" data-layer="' + l.id + '"' + (n.on ? ' data-on="' + escAttr(n.on) + '"' : '') + '>' +
          '<span class="a-idx">' + (j + 1) + '</span><p>' + n.html + '</p></div>';
      }
    }
    h += '</div>';
    return h;
  }

  function screenHTML(s) {
    var isPhone = s.role === 'c';
    var ls = layersOf(s);
    var h = '<div class="arow" data-screen="' + s.code + '" data-role="' + s.role + '" data-layer="page" id="scr-' + s.code + '">';
    h += '<div class="a-tip">' + s.tip + '</div>';
    h += '<div class="a-screen' + (isPhone ? ' c' : '') + '">';
    h += '<div class="a-cap"><b>' + s.code + '</b>　' + s.cap + (s.group ? '<span class="a-gp">' + s.group + '</span>' : '') + '</div>';
    h += layerBar(s);
    if (isPhone) {
      var mh = renderMock(s);
      var pi = mh.indexOf('<div class="phone-wrap">');
      if (pi > 0) mh = mh.slice(pi);
      h += '<div class="a-frame c"><div class="a-view" data-w="phone"><div class="a-mock mk-c">' + mh + hostsHTML(ls) + '</div></div></div>';
    } else {
      h += '<div class="a-frame"><div class="a-bbar"><i></i><i></i><i></i><span class="addr">' + escAttr(s.addr || '') + '</span></div>' +
        '<div class="a-view" data-w="web"><div class="a-mock mk-' + s.role + '">' + chromeHTML(s) + '<div class="a-inner">' + renderMock(s) + '</div>' + hostsHTML(ls) + '</div></div></div>';
    }
    h += '</div>';
    h += notesHTML(s);
    h += '</div>';
    return h;
  }

  function hostsHTML(ls) {
    var h = '';
    for (var i = 1; i < ls.length; i++) {
      var l = ls[i];
      if (l.kind === 'modal') h += '<div class="a-layerhost" data-host="' + l.id + '"></div>';
      else h += '<div class="a-layerhost a-layerhost-t" data-host="' + l.id + '"></div>';
    }
    return h;
  }

  var PANES = {};
  function regScreen(s) { PANES[s.code] = s; }
  for (var _si = 0; _si < SCREENS.length; _si++) PANES[SCREENS[_si].code] = SCREENS[_si];

  /* 流程视图里的单步卡片：一屏 + 该步聚焦的那一层 */
  function flowStepHTML(st, idx, flow) {
    var s = CODE_MAP[st.code];
    if (!s) return '';
    if (st.variant) {
      var sc = {};
      for (var sk in s) sc[sk] = s[sk];
      sc.variant = st.variant;
      s = sc;
    }
    var isPhone = s.role === 'c';
    var ls = layersOf(s), pick = st.layer || 'page', sel = null, i;
    for (i = 0; i < ls.length; i++) if (ls[i].id === pick) sel = ls[i];
    if (!sel) sel = ls[0];
    var h = '<div class="fstep" data-screen="' + s.code + '" data-role="' + s.role + '" data-layer="' + sel.id + '" data-fstep="' + (idx + 1) + '">';
    h += '<div class="fhd"><span class="fno">' + (idx + 1) + '</span><span class="fti">' + st.title + '</span>' +
      '<span class="fcode">' + s.code + ' ' + s.cap + '</span>' +
      (sel.id !== 'page' ? '<span class="fbadge k-' + sel.kind + '">' + sel.label + '</span>' : '') +
      '<span class="fwho">' + (st.who || '') + '</span></div>';
    if (st.tip) h += '<div class="a-tip">' + st.tip + '</div>';
    h += '<div class="fbody' + (isPhone ? ' c' : '') + '"><div class="fshot">';
    if (isPhone) {
      var mh = renderMock(s), pi = mh.indexOf('<div class="phone-wrap">');
      if (pi > 0) mh = mh.slice(pi);
      h += '<div class="a-frame c"><div class="a-view" data-w="phone"><div class="a-mock mk-c">' + mh + hostsHTML(ls) + '</div></div></div>';
    } else {
      h += '<div class="a-frame"><div class="a-bbar"><i></i><i></i><i></i><span class="addr">' + escAttr(s.addr || '') + '</span></div>' +
        '<div class="a-view" data-w="web"><div class="a-mock mk-' + s.role + '">' + chromeHTML(s) + '<div class="a-inner">' + renderMock(s) + '</div>' + hostsHTML(ls) + '</div></div></div>';
    }
    h += '</div><div class="a-notes">';
    var stepNotes = (st.notes && st.notes.length) ? st.notes : sel.notes;
    for (i = 0; i < stepNotes.length; i++) {
      var n = stepNotes[i];
      h += '<div class="a-note on" data-layer="' + sel.id + '"' + (n.on ? ' data-on="' + escAttr(n.on) + '"' : '') + '>' +
        '<span class="a-idx">' + (i + 1) + '</span><p>' + n.html + '</p></div>';
    }
    if (!stepNotes.length) h += '<div class="a-note on"><p>这一步没有额外规则。</p></div>';
    h += '</div></div>';
    var prev = flow.steps[idx - 1], next = flow.steps[idx + 1];
    h += '<div class="fnav">' +
      (prev ? '<button class="fbtn" data-fjump="' + flow.id + ':' + idx + '">← 上一步：' + prev.title + '</button>' : '<span></span>') +
      (next ? '<button class="fbtn primary" data-fjump="' + flow.id + ':' + (idx + 2) + '">下一步：' + next.title + ' →</button>'
            : '<button class="fbtn" data-fback="' + flow.id + '">回流程总览</button>') +
      '</div>';
    h += '</div>';
    return h;
  }

  function flowPageHTML(flow) {
    var h = '<div class="flow-page" data-flow="' + flow.id + '">';
    h += '<div class="flow-nav"><div class="nv-t">步骤导航</div><div class="fn-list">';
    for (var i = 0; i < flow.steps.length; i++) {
      var st = flow.steps[i], sc = CODE_MAP[st.code];
      h += '<button class="fn-item' + (i === 0 ? ' on' : '') + '" data-fjump="' + flow.id + ':' + (i + 1) + '">' +
        '<b>' + (i + 1) + '</b><span>' + st.title.replace(/^[①-⑳]\s*/, '') + '</span>' +
        (sc ? '<em>' + sc.role.toUpperCase() + ' ' + sc.code + '</em>' : '') + '</button>';
    }
    h += '</div></div>';
    h += '<div class="flow-main">';
    h += '<div class="anno-hd"><h1>' + flow.tab + '</h1><div class="sub">' + flow.sub + '</div>' +
      '<div class="meta"><span>共 ' + flow.steps.length + ' 步</span><span>每步一屏</span><span>跨 G / B / C 三端</span></div></div>';
    h += '<div class="fsteps">';
    for (i = 0; i < flow.steps.length; i++) h += flowStepHTML(flow.steps[i], i, flow);
    h += '</div></div></div>';
    return h;
  }

  for (var fi = 0; fi < FLOWS.length; fi++) {
    (function (flow) {
      P[flow.id] = { plat: 'anno', render: function () { return flowPageHTML(flow); } };
    })(FLOWS[fi]);
  }

  window.ANNO_FLOW = {
    jump: function (id, n) {
      var host = document.querySelector('.flow-page[data-flow="' + id + '"]');
      if (!host) return;
      var st = host.querySelector('.fstep[data-fstep="' + n + '"]');
      if (!st) return;
      st.removeAttribute('data-layoff');
      st.scrollIntoView({ behavior: 'smooth', block: 'start' });
      st.classList.remove('a-flash'); void st.offsetWidth; st.classList.add('a-flash');
      setTimeout(function () { st.classList.remove('a-flash'); }, 1700);
      var fnItems = host.querySelectorAll('.fn-item');
      for (i = 0; i < fnItems.length; i++) fnItems[i].classList.toggle('on', fnItems[i].getAttribute('data-fjump') === id + ':' + n);
      flowLayout();
    },
    back: function (id) {
      var host = document.querySelector('.flow-page[data-flow="' + id + '"]');
      if (host) host.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  function navHTML(role) {
    var gs = GROUPS[role] || [], h = '';
    h += '<div class="nav-group on" data-navrole="' + role + '">';
    for (var i = 0; i < gs.length; i++) {
      var g = gs[i], cnt = 0, sg = '', j, k;
      for (j = 0; j < g.screens.length; j++) {
        var s = g.screens[j], ls = layersOf(s);
        cnt += 1;
        sg += '<button class="nav-item" data-jump="' + s.code + '"><b>' + s.code + '</b><span>' + s.cap + '</span></button>';
        for (k = 1; k < ls.length; k++) {
          sg += '<button class="nav-item nav-sub" data-jump="' + s.code + '" data-lay="' + ls[k].id + '" data-kind="' + ls[k].kind + '"><i></i><span>' + ls[k].label + '</span></button>';
        }
      }
      h += '<div class="nav-grp on" data-grp="' + role + i + '">' +
        '<button class="nav-gt2" data-gtoggle="' + role + i + '"><span class="gt-i">' + (g.icon || '▸') + '</span><span class="gt-t">' + g.t + '</span><span class="gt-n">' + cnt + '</span></button>' +
        '<div class="nav-subs">' + sg + '</div></div>';
    }
    h += '</div>';
    return h;
  }

  P['anno'] = { plat: 'anno', render: function () {
    var i, j, total = 0, noteTotal = 0, modalTotal = 0, layerTotal = 0, flowStepTotal = 0;
    for (i = 0; i < SCREENS.length; i++) { regScreen(SCREENS[i]); total++; noteTotal += (SCREENS[i].notes || []).length; var lls = layersOf(SCREENS[i]); for (j = 1; j < lls.length; j++) { noteTotal += lls[j].notes.length; layerTotal++; if (lls[j].kind === 'modal') modalTotal++; } }
    for (i = 0; i < FLOWS.length; i++) flowStepTotal += FLOWS[i].steps.length;
    var order = ['g', 'b', 'c'], shortName = { g: '监管', b: '寺院', c: '信众' };
    var h = '<div class="anno-page">';
    h += '<div class="anno-nav"><div class="nv-t">功能导航</div><div class="nv-roles">';
    for (i = 0; i < order.length; i++) {
      h += '<button class="arole-btn' + (order[i] === 'g' ? ' on' : '') + '" data-anrole="' + order[i] + '">' + shortName[order[i]] + '</button>';
    }
    h += '</div>';
    for (i = 0; i < order.length; i++) h += navHTML(order[i]);
    h += '</div>';
    h += '<div class="anno-main">';
    h += '<div class="anno-hd"><h1>批注版逐屏功能说明</h1>' +
      '<div class="sub">每一个页面、每一个弹窗、每一句提示，都标清楚谁能操作、什么条件、点了发生什么、失败怎么提示。</div>' +
      '<div class="meta"><span>共 ' + total + ' 屏</span><span>' + noteTotal + ' 条批注</span><span>' + modalTotal + ' 个弹窗</span><span>' + (layerTotal - modalTotal) + ' 个动作 / 提示</span><span>3 条流程 ' + flowStepTotal + ' 步</span></div></div>';
    for (i = 0; i < order.length; i++) {
      var r = order[i];
      h += '<div class="arole' + (i === 0 ? ' on' : '') + '" data-arole-panel="' + r + '"><div class="arole-hd"><h2>' + ROLES[r].name + '</h2><div class="d">' + ROLES[r].d + '</div></div>';
      for (j = 0; j < SCREENS.length; j++) if (SCREENS[j].role === r) h += screenHTML(SCREENS[j]);
      h += '</div>';
    }
    h += '</div></div>';
    return h;
  }};

  /* 用 Range 在文本节点里精确定位锚词，返回它的矩形；同一段文字里的多个锚词也能分开 */
  function findAnchorRect(root, txt, skip) {
    var walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT, null, false);
    var node, best = null;
    while ((node = walker.nextNode())) {
      if (!node.nodeValue || node.nodeValue.indexOf(txt) < 0) continue;
      var p = node.parentNode;
      if (!p || /^(SCRIPT|STYLE)$/.test(p.tagName)) continue;
      if (p.className && typeof p.className === 'string' && /(^|\s)(anno|ph-note|amarks)(\s|$)/.test(p.className)) continue;
      var interactive = p.closest ? p.closest('.a-jump,button,.a-lay') : null;
      var tagEl = p.closest ? p.closest('.tag') : null;
      var base = interactive ? 0 : (tagEl ? 1 : (/page-sub|page-title/.test(String(p.className || '')) ? 3 : 2));
      var rank = base + (node.nodeValue.trim() === txt ? 0 : 4);
      var at = node.nodeValue.indexOf(txt), rg = document.createRange();
      rg.setStart(node, at); rg.setEnd(node, at + txt.length);
      var rects = rg.getClientRects();
      if (!rects.length) continue;
      var r = rects[0];
      if (skip && Math.abs(r.top - skip.top) < 2 && Math.abs(r.left - skip.left) < 2) continue;
      if (!best || rank < best.rank || (rank === best.rank && (r.top < best.top || (r.top === best.top && r.left < best.left)))) {
        best = { top: r.top, left: r.left, right: r.right, bottom: r.bottom, width: r.width, height: r.height, rank: rank };
      }
    }
    if (best) return best;
    var bestEl = null, bestLen = 1e9, all = root.querySelectorAll('*');
    for (var i = 0; i < all.length; i++) {
      var el = all[i];
      if (/^(SCRIPT|STYLE)$/.test(el.tagName)) continue;
      if (el.className && typeof el.className === 'string' && /(^|\s)(anno|ph-note|amarks)(\s|$)/.test(el.className)) continue;
      var t = el.textContent || '';
      if (t.indexOf(txt) < 0) continue;
      if (t.length < bestLen) { bestEl = el; bestLen = t.length; }
    }
    if (!bestEl) return null;
    var er = bestEl.getBoundingClientRect();
    return { top: er.top, left: er.left, right: er.right, bottom: er.bottom, width: er.width, height: er.height };
  }

  function findByText(root, txt) {
    var best = null, bestLen = 1e9, all = root.querySelectorAll('*');
    for (var i = 0; i < all.length; i++) {
      var el = all[i];
      if (/^(SCRIPT|STYLE)$/.test(el.tagName)) continue;
      if (el.className && typeof el.className === 'string' && /(^|\s)(anno|ph-note|amarks)(\s|$)/.test(el.className)) continue;
      var t = el.textContent || '';
      if (t.indexOf(txt) < 0) continue;
      if (t.length < bestLen) { best = el; bestLen = t.length; }
    }
    return best;
  }

  function applyLayer(row, layId) {
    var s = PANES[row.getAttribute('data-screen')];
    if (!s) return;
    row.setAttribute('data-layer', layId);
    var bars = row.querySelectorAll('.a-lay');
    for (var i = 0; i < bars.length; i++) bars[i].classList.toggle('on', bars[i].getAttribute('data-lay') === layId);
    var notes = row.querySelectorAll('.a-note');
    for (i = 0; i < notes.length; i++) notes[i].classList.toggle('on', notes[i].getAttribute('data-layer') === layId);
    var hosts = row.querySelectorAll('.a-layerhost');
    for (i = 0; i < hosts.length; i++) {
      var on = hosts[i].getAttribute('data-host') === layId;
      hosts[i].style.display = on ? 'block' : 'none';
      if (on) mountLayer(s, hosts[i], layId);
    }
    layoutRow(row);
  }

  function mountLayer(s, host, layId) {
    if (host.getAttribute('data-mounted') === '1') return;
    host.setAttribute('data-mounted', '1');
    var ls = layersOf(s), l = null, i;
    for (i = 0; i < ls.length; i++) if (ls[i].id === layId) l = ls[i];
    if (!l) return;
    if (l.kind === 'modal' && l.key && window.renderModalInto) {
      try { window.renderModalInto(l.key.replace(/^modal:/, ''), { getAttribute: function () { return '0'; } }, host); } catch (e) { host.innerHTML = '<div class="a-toast">弹窗渲染失败</div>'; }
    } else {
      host.innerHTML = '<div class="a-toast' + (l.kind === 'action' ? ' a-toast-act' : '') + '">' + (l.text || l.label) + '</div>';
    }
  }

  /* 在 mock 里把按钮接上：go:xxx 跳到另一屏；modal:/toast:/exportX: 切到本屏对应浮层 */
  function bigrams(str) {
    var out = [], i;
    for (i = 0; i < str.length - 1; i++) out.push(str.substr(i, 2));
    return out;
  }
  function overlapScore(x, y) {
    var bx = bigrams(x), by = bigrams(y), i, j, hit = 0;
    for (i = 0; i < bx.length; i++) {
      for (j = 0; j < by.length; j++) if (bx[i] === by[j]) { hit++; break; }
    }
    return hit;
  }

  /* 在 mock 里把按钮接上：go:xxx 跳到另一屏；modal:/toast:/exportX: 切到本屏对应浮层 */
  function findLayerFor(s, actText, btnText) {
    var ls = layersOf(s), i, l;
    var key = actText.indexOf('modal:') === 0 ? actText.slice(6) : null;
    if (key) {
      for (i = 0; i < ls.length; i++) { l = ls[i]; if (l.kind === 'modal' && String(l.key || '').replace(/^modal:/, '') === key) return l; }
    }
    var bt = (btnText || '').replace(/\s+/g, '');
    var best = null, bestScore = 0;
    if (bt) {
      for (i = 1; i < ls.length; i++) {
        l = ls[i];
        if (key && l.kind !== 'modal') continue;
        var lb = String(l.label || l.cap || '').replace(/\s+/g, '');
        if (!lb) continue;
        var score = (bt === lb) ? 99 : (bt.indexOf(lb) >= 0 || lb.indexOf(bt) >= 0) ? 60 + Math.min(bt.length, lb.length) : overlapScore(bt, lb);
        if (score > bestScore) { bestScore = score; best = l; }
      }
    }
    if (best && bestScore >= 1) return best;
    /* 实在对不上：按按钮类型落到本屏同族浮层，保证点了有反应 */
    if (key) { for (i = 1; i < ls.length; i++) if (ls[i].kind === 'modal') return ls[i]; }
    if (actText.indexOf('toast:') === 0) { for (i = 1; i < ls.length; i++) if (ls[i].kind === 'toast') return ls[i]; }
    for (i = 1; i < ls.length; i++) if (ls[i].kind === 'action') return ls[i];
    for (i = 1; i < ls.length; i++) if (ls[i].kind === 'toast') return ls[i];
    return null;
  }

  function markJumps(row) {
    if (row.getAttribute('data-jumps') === '1') return;
    row.setAttribute('data-jumps', '1');
    var code = row.getAttribute('data-screen'), role = row.getAttribute('data-role');
    var s = PANES[code];
    var mock = row.querySelector('.a-mock');
    if (!mock) return;
    var acts = mock.querySelectorAll('[data-act]');
    for (var i = 0; i < acts.length; i++) {
      var a = acts[i], v = a.getAttribute('data-act') || '';
      if (v.indexOf('go:') === 0) {
        var page = v.slice(3), t = PAGE_MAP[page];
        if (!t || t.role !== role) continue;
        if (t.code === code) {
          /* 点的是当前页自己的入口：滚动回本卡顶部，不做页面跳转 */
          a.removeAttribute('data-act'); a.onclick = null;
          a.setAttribute('data-jump', code);
          a.classList.add('a-jump');
          continue;
        }
        a.removeAttribute('data-act'); a.onclick = null;
        a.setAttribute('data-jump', t.code);
        a.setAttribute('title', '跳到 ' + t.code + ' ' + t.cap);
        a.classList.add('a-jump');
        continue;
      }
      if (!s) continue;
      var lay = findLayerFor(s, v, a.textContent);
      if (!lay) continue;
      a.removeAttribute('data-act'); a.onclick = null;
      a.setAttribute('data-jump', code);
      a.setAttribute('data-lay', lay.id);
      a.setAttribute('title', '看「' + (lay.label || lay.cap) + '」的批注');
      a.classList.add('a-jump');
    }
  }

  function drawBox(row, view, mock, notes) {
    var phone = view.getAttribute('data-w') === 'phone';
    var mockW = phone ? 397 : 1440;
    var scale = view.clientWidth / mockW;
    if (!scale || scale <= 0) scale = 1;
    mock.style.transform = 'scale(' + scale + ')';
    view.style.height = Math.ceil(mock.scrollHeight * scale) + 'px';
    var old = view.querySelector('.amarks');
    if (old) old.parentNode.removeChild(old);
    var oldSvg = row.querySelector('svg.alinks');
    if (oldSvg) oldSvg.parentNode.removeChild(oldSvg);
    var marks = document.createElement('div');
    marks.className = 'amarks';
    view.appendChild(marks);
    var svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
    svg.setAttribute('class', 'alinks');
    row.appendChild(svg);
    var vr = view.getBoundingClientRect(), rr = row.getBoundingClientRect();
    var placed = [];
    for (var i = 0; i < notes.length; i++) {
      var note = notes[i], key = note.getAttribute('data-on'), idxEl = note.querySelector('.a-idx'), anchor = null;
      if (!key) continue;
      var host = note.getAttribute('data-layer');
      var ar = null;
      if (host && host !== 'page') {
        var hh = row.querySelector('.a-layerhost[data-host="' + host + '"]');
        if (hh) ar = findAnchorRect(hh, key);
      }
      if (!ar) ar = findAnchorRect(mock, key);
      if (!ar || !ar.width || !ar.height) continue;
      var mk = document.createElement('span');
      mk.className = 'mk';
      mk.textContent = idxEl.textContent;
      var mx = ar.right - vr.left + 5, my = ar.top - vr.top + ar.height / 2 - 9;
      if (mx + 18 > vr.width - 2) mx = ar.left - vr.left - 23;
      if (mx < 2) mx = 2;
      if (my < 0) my = 0;
      if (my > view.clientHeight - 18) my = Math.max(0, view.clientHeight - 18);
      for (var g = 0; g < 30; g++) {
        var hit = -1;
        for (var k = 0; k < placed.length; k++) {
          if (Math.abs(mx - placed[k].x) < 18 && Math.abs(my - placed[k].y) < 18) { hit = k; break; }
        }
        if (hit < 0) break;
        my = placed[hit].y + 20;
        if (my > view.clientHeight - 18) my = Math.max(0, view.clientHeight - 18);
      }
      placed.push({ x: mx, y: my });
      mk.style.left = mx + 'px'; mk.style.top = my + 'px';
      marks.appendChild(mk);
      var ir = idxEl.getBoundingClientRect();
      var x1 = mx + 18 + (vr.left - rr.left), y1 = my + 9 + (vr.top - rr.top);
      var x2 = ir.left - rr.left, y2 = ir.top + ir.height / 2 - rr.top;
      var dx = Math.max(30, Math.min(90, (x2 - x1) * 0.45));
      var path = document.createElementNS('http://www.w3.org/2000/svg', 'path');
      path.setAttribute('d', 'M ' + x1 + ',' + y1 + ' C ' + (x1 + dx) + ',' + y1 + ' ' + (x2 - dx) + ',' + y2 + ' ' + x2 + ',' + y2);
      path.setAttribute('stroke', '#dfa63f'); path.setAttribute('stroke-width', '1'); path.setAttribute('fill', 'none');
      path.setAttribute('opacity', '.55');
      svg.appendChild(path);
      var c = document.createElementNS('http://www.w3.org/2000/svg', 'circle');
      c.setAttribute('cx', x1); c.setAttribute('cy', y1); c.setAttribute('r', '2.4');
      c.setAttribute('fill', '#dfa63f'); c.setAttribute('opacity', '.75');
      svg.appendChild(c);
    }
  }

  // 所有静态稿行都先把按钮接上（不依赖该端面板是否可见）
  function markAll() {
    var rows = document.querySelectorAll('.arow[data-screen], .fstep[data-screen]');
    for (var i = 0; i < rows.length; i++) markJumps(rows[i]);
  }

  function layoutRow(row) {
    markJumps(row);
    var view = row.querySelector('.a-view'), mock = row.querySelector('.a-mock');
    if (!view || !mock) return;
    drawBox(row, view, mock, row.querySelectorAll('.a-note.on'));
  }

  /* 流程页：每步一张卡，图 + 该步聚焦层，只画该步的批注 */
  function flowLayout() {
    markAll();
    var steps = document.querySelectorAll('.fstep');
    for (var i = 0; i < steps.length; i++) {
      (function (st) {
        var s = PANES[st.getAttribute('data-screen')];
        if (!s) return;
        var layId = st.getAttribute('data-layer');
        var view = st.querySelector('.a-view'), mock = st.querySelector('.a-mock');
        if (!view || !mock) return;
        var hosts = st.querySelectorAll('.a-layerhost');
        var layOff = st.getAttribute('data-layoff') === '1';
        for (var k = 0; k < hosts.length; k++) {
          var on = hosts[k].getAttribute('data-host') === layId;
          hosts[k].style.display = (on && !layOff) ? 'block' : 'none';
          if (on && !layOff) mountLayer(s, hosts[k], layId);
        }
        drawBox(st, view, mock, st.querySelectorAll('.a-notes .a-note.on'));
      })(steps[i]);
    }
  }

  function layout() {
    markAll();
    var panels = document.querySelectorAll('.arole.on .arow');
    for (var i = 0; i < panels.length; i++) layoutRow(panels[i]);
  }

  var rz;
  window.addEventListener('resize', function () { clearTimeout(rz); rz = setTimeout(layout, 140); });

  function jumpTo(code, layId) {
    var sc = CODE_MAP[code];
    if (sc && sc.role) {
      var onPanel = document.querySelector('.arole.on');
      if (!onPanel || onPanel.getAttribute('data-arole-panel') !== sc.role) switchRole(sc.role);
    }
    var panels = document.querySelectorAll('.arole.on'), row = null, i;
    for (i = 0; i < panels.length; i++) {
      var caps = panels[i].querySelectorAll('.a-cap b');
      for (var j = 0; j < caps.length; j++) {
        if (caps[j].textContent === code) { row = caps[j].closest('.arow'); break; }
      }
      if (row) break;
    }
    if (!row) return;
    if (layId) applyLayer(row, layId);
    row.scrollIntoView({ behavior: 'smooth', block: 'start' });
    row.classList.remove('a-flash');
    void row.offsetWidth;
    row.classList.add('a-flash');
    setTimeout(function () { row.classList.remove('a-flash'); }, 1700);
    var items = document.querySelectorAll('.nav-item');
    for (i = 0; i < items.length; i++) items[i].classList.toggle('on', items[i].getAttribute('data-jump') === code && (!layId || items[i].getAttribute('data-lay') === layId));
  }

  function switchRole(k) {
    curTab = k;
    var a = document.querySelectorAll('[data-anrole]');
    for (var i = 0; i < a.length; i++) a[i].classList.toggle('on', a[i].getAttribute('data-anrole') === k);
    var p = document.querySelectorAll('[data-arole-panel]');
    for (i = 0; i < p.length; i++) p[i].classList.toggle('on', p[i].getAttribute('data-arole-panel') === k);
    setTimeout(layout, 30);
  }

  document.addEventListener('click', function (e) {
    var t = e.target;
    var lay = t.closest ? t.closest('[data-lay]') : null;
    var jump = t.closest ? t.closest('[data-jump]') : null;
    var role = t.closest ? t.closest('[data-anrole]') : null;
    var tog = t.closest ? t.closest('[data-gtoggle]') : null;
    if (tog) {
      var gid = tog.getAttribute('data-gtoggle');
      var grp = document.querySelector('.nav-grp[data-grp="' + gid + '"]');
      if (grp) grp.classList.toggle('on');
      return;
    }
    /* 流程步骤里的弹窗按钮：确认类跳下一步，取消/关闭收起弹窗；点浮层标签重新展开 */
    var layBtn = t.closest ? t.closest('.a-layerhost button') : null;
    if (layBtn) {
      var hstep = layBtn.closest('.fstep');
      if (hstep) {
        e.preventDefault();
        var blbl = (layBtn.textContent || '').replace(/\s+/g, '');
        var isClose = layBtn.hasAttribute('data-close') || layBtn.classList.contains('modal-x') || blbl === '取消' || blbl === '关闭';
        if (isClose) {
          hstep.setAttribute('data-layoff', '1');
        } else {
          var hflow = hstep.closest('.flow-page');
          var hnext = parseInt(hstep.getAttribute('data-fstep'), 10) + 1;
          if (hflow && window.ANNO_FLOW) window.ANNO_FLOW.jump(hflow.getAttribute('data-flow'), hnext);
          return;
        }
        flowLayout();
        return;
      }
    }
    var fbg = t.closest ? t.closest('.fbadge') : null;
    if (fbg) {
      var bstep = fbg.closest('.fstep');
      if (bstep && bstep.getAttribute('data-layoff') === '1') {
        bstep.removeAttribute('data-layoff');
        flowLayout();
      }
      return;
    }
    if (lay && lay.closest('.a-layers')) {
      e.preventDefault();
      var row = lay.closest('.arow');
      if (row) applyLayer(row, lay.getAttribute('data-lay'));
      return;
    }
    var fj = t.closest ? t.closest('[data-fjump]') : null;
    if (fj) {
      e.preventDefault();
      var spec = fj.getAttribute('data-fjump').split(':');
      if (window.ANNO_FLOW) window.ANNO_FLOW.jump(spec[0], parseInt(spec[1], 10));
      return;
    }
    var fb = t.closest ? t.closest('[data-fback]') : null;
    if (fb) {
      e.preventDefault();
      if (window.ANNO_FLOW) window.ANNO_FLOW.back(fb.getAttribute('data-fback'));
      return;
    }
    if (jump) {
      e.preventDefault();
      var fp = jump.closest ? jump.closest('.flow-page') : null;
      if (fp && window.ANNO_FLOW) {
        var jcode = jump.getAttribute('data-jump'), jlay = jump.getAttribute('data-lay');
        var curSt = jump.closest('.fstep'), curN = curSt ? parseInt(curSt.getAttribute('data-fstep'), 10) : 0;
        var stSteps = fp.querySelectorAll('.fstep[data-screen="' + jcode + '"]'), pick = 0, si;
        if (jlay) {
          for (si = 0; si < stSteps.length && !pick; si++) {
            if (stSteps[si].getAttribute('data-layer') === jlay) pick = parseInt(stSteps[si].getAttribute('data-fstep'), 10);
          }
        }
        if (!pick && curSt && curSt.getAttribute('data-screen') === jcode) pick = curN;
        for (si = 0; si < stSteps.length && !pick; si++) {
          var nn = parseInt(stSteps[si].getAttribute('data-fstep'), 10);
          if (nn > curN) pick = nn;
        }
        if (!pick && stSteps.length) pick = parseInt(stSteps[0].getAttribute('data-fstep'), 10);
        if (pick) { window.ANNO_FLOW.jump(fp.getAttribute('data-flow'), pick); return; }
        var annoTab = document.querySelector('[data-plat="anno"]');
        if (annoTab) {
          annoTab.click();
          setTimeout(function () { jumpTo(jcode, jlay); }, 150);
          return;
        }
      }
      jumpTo(jump.getAttribute('data-jump'), jump.getAttribute('data-lay'));
      return;
    }
    if (role) { e.preventDefault(); switchRole(role.getAttribute('data-anrole')); return; }
  });

  /* 手动滚动时同步左侧导航高亮：取视口上缘最近的那屏/那一步 */
  function syncNavOnScroll() {
    var top = 120;
    var steps = document.querySelectorAll('.fstep[data-fstep]');
    if (steps.length) {
      var best = null, bestD = 1e9, i;
      for (i = 0; i < steps.length; i++) {
        var d = Math.abs(steps[i].getBoundingClientRect().top - top);
        if (d < bestD) { bestD = d; best = steps[i]; }
      }
      if (!best) return;
      var host = best.closest('.flow-page'), n = best.getAttribute('data-fstep');
      var items = host.querySelectorAll('.fn-item'), k;
      for (k = 0; k < items.length; k++) items[k].classList.toggle('on', items[k].getAttribute('data-fjump') === host.getAttribute('data-flow') + ':' + n);
      return;
    }
    var rows = document.querySelectorAll('.arole.on .arow[data-screen]');
    if (!rows.length) return;
    var near = null, nd = 1e9, j;
    for (j = 0; j < rows.length; j++) {
      var dd = Math.abs(rows[j].getBoundingClientRect().top - top);
      if (dd < nd) { nd = dd; near = rows[j]; }
    }
    if (!near) return;
    var code = near.getAttribute('data-screen'), lay = near.getAttribute('data-layer') || 'page';
    var navs = document.querySelectorAll('.nav-item'), m;
    for (m = 0; m < navs.length; m++) {
      var nc = navs[m].getAttribute('data-jump'), nl = navs[m].getAttribute('data-lay') || 'page';
      navs[m].classList.toggle('on', nc === code && (lay === 'page' || nl === lay));
    }
  }
  var scrollTimer = null;
  function onScroll() {
    if (scrollTimer) clearTimeout(scrollTimer);
    scrollTimer = setTimeout(syncNavOnScroll, 80);
  }
  window.addEventListener('scroll', onScroll, { passive: true });
  var mainEl = document.getElementById('main');
  if (mainEl) mainEl.addEventListener('scroll', onScroll, { passive: true });

  window.pagesAnno = { layout: layout, flowLayout: flowLayout, count: SCREENS.length, switchRole: switchRole, jumpTo: jumpTo, applyLayer: applyLayer };
})();