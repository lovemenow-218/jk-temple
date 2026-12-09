/* B 端寺院运营后台 */
(function () {
  var P = window.PAGES, ui = window.ui, esc = window.esc, DB = window.DB;

  /* 设备监控画面：人流设备画山门现场，消防设备画管网；带录制角标、时间码与扫描线 */
  function monitorScene(d) {
    var fire = d.type.indexOf('消防') >= 0;
    var s = '<div class="cam">';
    s += '<svg viewBox="0 0 640 300" preserveAspectRatio="xMidYMid slice">';
    s += '<defs><linearGradient id="camSky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#2b3a4a"/><stop offset="1" stop-color="#4b5b63"/></linearGradient></defs>';
    s += '<rect width="640" height="300" fill="url(#camSky)"/>';
    if (!fire) {
      s += '<rect x="0" y="205" width="640" height="95" fill="#7d7a70"/>';
      s += '<polygon points="205,205 320,120 435,205" fill="#4a3f3a"/>';
      s += '<rect x="232" y="150" width="176" height="55" fill="#6b5244"/>';
      s += '<rect x="232" y="150" width="14" height="55" fill="#8a6b52"/><rect x="394" y="150" width="14" height="55" fill="#8a6b52"/>';
      s += '<rect x="300" y="172" width="40" height="33" fill="#2f2925"/>';
      s += '<polygon points="214,152 320,104 426,152" fill="#3d3630"/>';
      s += '<polygon points="240,148 320,112 400,148" fill="#4e4339"/>';
      for (var pi = 0; pi < 6; pi++) {
        var px = 268 + pi * 25, py = 218 + (pi % 2) * 12;
        s += '<circle cx="' + px + '" cy="' + (py - 16) + '" r="4" fill="#2d2a26"/>';
        s += '<rect x="' + (px - 4) + '" y="' + (py - 12) + '" width="8" height="16" rx="3" fill="#33302b"/>';
      }
    } else {
      s += '<rect x="0" y="0" width="640" height="300" fill="#39434a"/>';
      s += '<rect x="60" y="50" width="520" height="210" fill="#4b565d" stroke="#6b7880" stroke-width="3"/>';
      s += '<rect x="95" y="88" width="450" height="10" fill="#6e7b83"/>';
      s += '<rect x="300" y="88" width="12" height="150" fill="#66747c"/>';
      s += '<circle cx="215" cy="140" r="16" fill="#d9dde0" stroke="#8d9aa2" stroke-width="3"/>';
      s += '<circle cx="215" cy="140" r="5" fill="#b5bec4"/>';
      s += '<circle cx="430" cy="205" r="26" fill="#e8eaec" stroke="#8d9aa2" stroke-width="4"/>';
      s += '<line x1="430" y1="205" x2="448" y2="190" stroke="#c0392b" stroke-width="3"/>';
      s += '<circle cx="430" cy="205" r="3" fill="#333"/>';
    }
    s += '</svg>';
    s += '<div class="cam-scan"></div>';
    s += '<div class="cam-tl"><span class="cam-rec"></span>REC　' + esc(d.id) + '</div>';
    s += '<div class="cam-tr">' + esc(d.last) + '</div>';
    s += '<div class="cam-bl">' + esc(d.loc) + '　' + esc(d.comm) + '</div>';
    s += '<div class="cam-br">' + esc(d.reading) + '</div>';
    s += '</div>';
    return s;
  }

  P['b-home'] = { plat: 'b', render: function () {
    var r = window.curRole();
    var isFin = window.can('finance');
    var h = '';
    h += ui.pageHead('工作台', '福州西禅寺　|　' + r.name + '　|　' + DB.meta.date,
      ui.btn('新建活动', 'go:b-act-new', 'btn-primary'));
    h += '<div class="grid g4" style="margin-bottom:14px">';
    h += '<div class="metric acc"><div class="ml">待办事项</div><div class="mv">4<small>项</small></div><div class="mh">报备待提交 1，流水待对账 2，证照 1</div></div>';
    h += '<div class="metric"><div class="ml">本月活动</div><div class="mv">6<small>场</small></div><div class="mh">已发布 3 场，待发布 1 场，草稿 2 场</div></div>';
    if (isFin) {
      h += '<div class="metric"><div class="ml">本月功德</div><div class="mv">8.6<small>万元</small></div><div class="mh">较上月 +11.2%</div></div>';
      h += '<div class="metric warn"><div class="ml">待对账</div><div class="mv">2<small>笔</small></div><div class="mh">其中 1 笔为手工登记，需与银行流水核对</div></div>';
    } else {
      h += '<div class="metric" style="opacity:.5"><div class="ml">本月功德 <span class="tag tag-mute">无权限</span></div><div class="mv">—</div><div class="mh">财务数据仅住持与财务可见</div></div>';
      h += '<div class="metric" style="opacity:.5"><div class="ml">待对账 <span class="tag tag-mute">无权限</span></div><div class="mv">—</div><div class="mh">当前身份看不到资金数据</div></div>';
    }
    h += '</div>';

    h += '<div class="row"><div class="col-7">';
    h += '<div class="card"><div class="card-head"><h3>待办</h3></div><div class="card-body tight">';
    h += '<table class="tbl"><thead><tr><th>事项</th><th>类型</th><th>截止</th><th>状态</th><th></th></tr></thead><tbody>';
    h += '<tr><td class="strong">腊八施粥（民俗文化日）</td><td>活动报备</td><td class="num">12-19（提前 7 日）</td><td>' + ui.tag('待报备', 'warn') + '</td><td class="op"><a data-act="go:b-act-new">去报备</a></td></tr>';
    h += '<tr><td class="strong">丙午年新春祈福法会</td><td>活动发布</td><td class="num">—</td><td>' + ui.tag('待发布', 'info') + '</td><td class="op"><a data-act="publishAct">去发布</a></td></tr>';
    if (isFin) {
      h += '<tr><td class="strong">银转 20261126-0093（500 元）</td><td>流水对账</td><td class="num">11-30</td><td>' + ui.tag('待对账', 'warn') + '</td><td class="op"><a data-act="go:b-ledger">去对账</a></td></tr>';
      h += '<tr><td class="strong">现金解款单 0087（3,860.50 元）</td><td>流水对账</td><td class="num">11-30</td><td>' + ui.tag('待对账', 'warn') + '</td><td class="op"><a data-act="go:b-ledger">去对账</a></td></tr>';
    }
    h += '<tr><td class="strong">宗教活动场所登记证</td><td>证照到期</td><td class="num">2028-06-30</td><td>' + ui.tag('正常', 'ok') + '</td><td class="op"><a data-act="go:b-temple">查看</a></td></tr>';
    h += '</tbody></table></div></div>';

    h += '<div class="card"><div class="card-head"><h3>最近活动</h3><div class="card-actions"><a style="font-size:12.5px;color:var(--accent);cursor:pointer" data-act="go:b-act-ledger">活动台账</a><a style="font-size:12.5px;color:var(--accent);cursor:pointer;margin-left:12px" data-act="go:b-act">全部</a></div></div><div class="card-body tight">';
    h += '<table class="tbl"><thead><tr><th>活动</th><th>时间</th><th>报名 / 上限</th><th>状态</th></tr></thead><tbody>';
    for (var i = 0; i < 4; i++) {
      var a = DB.activities[i];
      h += '<tr><td class="strong">' + esc(a.name) + '</td><td class="num">' + esc(a.startAt) + '</td>';
      h += '<td class="num">' + a.enrolled + ' / ' + a.capacity + '</td><td>' + ui.statusTag(a.status, a.statusKey) + '</td></tr>';
    }
    h += '</tbody></table></div></div>';
    h += '</div>';

    h += '<div class="col-5">';
    h += '<div class="card"><div class="card-head"><h3>本寺档案状态</h3></div><div class="card-body">';
    h += '<div class="alert alert-ok" style="margin-bottom:12px"><span class="ai">✓</span><div>已纳管　电子档案号 <span class="mono">JKT-FZ-001</span><br><span class="small">核验通过 2026-11-20</span></div></div>';
    h += ui.kv([['场所级别', '省重点寺院'], ['建筑数量', '4 栋'], ['教职人员', '3 人在职 / 1 人已离寺'], ['对公账户', isFin ? '中国银行 **** 6621' : '<span class="muted">无权限查看</span>']]);
    h += '<div style="margin-top:12px">' + ui.btn('完善档案', 'go:b-temple', 'btn-sm') + '</div>';
    h += '</div></div>';
    h += '</div></div>';
    return h;
  }};

  P['b-temple'] = { plat: 'b', render: function () {
    var t = DB.temples[0];
    var h = ui.pageHead('寺院档案', '一寺一档　|　已完成核验，修改后需重新报备',
      ui.btn('导出档案', 'exportX:templeProfile') + ui.btn('提交变更', 'submitTemple', 'btn-primary'));
    h += '<div class="row"><div class="col-7">';
    h += '<div class="card"><div class="card-head"><h3>基本信息</h3><span class="hint">' + ui.tag('已纳管', 'ok') + '</span></div><div class="card-body">';
    h += '<div class="form"><div class="grid g2" style="gap:14px">';
    h += '<div class="field"><label>场所名称<span class="req">*</span></label><input class="input" value="' + esc(t.name) + '"></div>';
    h += '<div class="field"><label>场所编号</label><input class="input" value="' + t.id + '" readonly></div>';
    h += '<div class="field"><label>所属辖区<span class="req">*</span></label><select class="select"><option>' + esc(t.district) + '</option></select></div>';
    h += '<div class="field"><label>场所级别</label><select class="select"><option>' + esc(t.grade) + '</option></select></div>';
    h += '</div>';
    h += '<div class="field"><label>场所地址<span class="req">*</span></label><input class="input" value="' + esc(t.addr) + '"></div>';
    h += '<div class="grid g2" style="gap:14px">';
    h += '<div class="field"><label>负责人<span class="req">*</span></label><input class="input" value="' + esc(t.legal) + '"></div>';
    h += '<div class="field"><label>联系电话<span class="req">*</span></label><input class="input" value="' + esc(t.legalPhone) + '"></div>';
    h += '<div class="field"><label>始建年代</label><input class="input" value="' + esc(t.founded) + '"></div>';
    h += '<div class="field"><label>占地面积</label><input class="input" value="' + esc(t.area) + '"></div>';
    h += '</div></div>';
    h += '</div></div>';

    h += '<div class="card"><div class="card-head"><h3>证照材料</h3><span class="hint">' + t.certs.length + ' 项</span><div class="card-actions">' + ui.btn('上传证照', 'modal:uploadCert', 'btn-sm') + '</div></div><div class="card-body tight">';
    h += '<table class="tbl"><thead><tr><th>证照名称</th><th>证号</th><th>有效期至</th><th>状态</th><th></th></tr></thead><tbody>';
    for (var i = 0; i < t.certs.length; i++) {
      var c = t.certs[i];
      h += '<tr><td class="strong">' + esc(c.name) + '</td><td class="mono small">' + esc(c.no) + '</td><td class="num">' + esc(c.exp) + '</td><td>' + ui.tag(c.state, 'ok') + '</td><td class="op"><a data-act="modal:certPreview" data-idx="' + i + '">预览</a></td></tr>';
    }
    h += '</tbody></table></div></div>';

    h += '<div class="card"><div class="card-head"><h3>建筑与场地</h3><span class="hint">' + t.buildings.length + ' 处</span></div><div class="card-body tight">';
    h += '<table class="tbl compact"><thead><tr><th>名称</th><th>建成年代</th><th>面积</th><th>风险标注</th><th>最近检查</th></tr></thead><tbody>';
    for (var j = 0; j < t.buildings.length; j++) {
      var b = t.buildings[j];
      h += '<tr><td class="strong">' + esc(b.name) + '</td><td>' + esc(b.year) + '</td><td class="num">' + esc(b.area) + '</td><td>' + esc(b.risk) + '</td><td class="num">' + esc(b.checked) + '</td></tr>';
    }
    h += '</tbody></table></div></div>';
    h += '</div>';

    h += '<div class="col-5">';
    h += '<div class="card"><div class="card-head"><h3>教职人员</h3></div><div class="card-body tight">';
    h += '<table class="tbl compact"><thead><tr><th>姓名</th><th>职务</th><th>状态</th></tr></thead><tbody>';
    for (var k = 0; k < t.staff.length; k++) {
      var s = t.staff[k];
      var ok = s.state.indexOf('在职') >= 0;
      h += '<tr><td class="strong">' + esc(s.name) + '</td><td>' + esc(s.role) + '</td><td>' + ui.tag(s.state, ok ? 'ok' : 'mute') + '</td></tr>';
    }
    h += '</tbody></table></div></div>';
    h += '<div class="card"><div class="card-head"><h3>对公账户</h3></div><div class="card-body">';
    if (window.can('finance')) {
      h += ui.kv([['开户行', '中国银行福州鼓楼支行'], ['账号', '<span class="mono">4188 **** 6621</span>'], ['户名', '福州西禅寺'], ['资金隔离', ui.tag('已隔离', 'ok')]]);
    } else {
      h += '<div class="alert alert-warn"><span class="ai">!</span><div>当前身份（' + esc(window.curRole().name) + '）<b>无权查看</b>对公账户信息。</div></div>';
    }
    h += '</div></div>';
    h += '</div></div>';
    return h;
  }};

  P['b-act'] = { plat: 'b', render: function () {
    var h = ui.pageHead('活动与法会', '创建 → 判断是否需报备 → 报备 → 发布 → 报名 → 签到 → 归档',
      ui.btn('新建活动', 'go:b-act-new', 'btn-primary'));
    h += '<div class="card"><div class="card-body tight">';
    h += '<table class="tbl"><thead><tr><th>活动名称</th><th>类型</th><th>举办时间</th><th>报名 / 上限</th><th>报备</th><th>状态</th><th></th></tr></thead><tbody>';
    for (var i = 0; i < DB.activities.length; i++) {
      var a = DB.activities[i];
      if (a.templeId !== 'JKT-FZ-001') continue;
      var pending = window.__actFormVariant === 'wait' && a.needReport && a.statusKey === 'wait';
      var reportCell = pending ? ui.tag('待审核', 'warn') : a.statusKey === 'reject' ? ui.tag('已退回', 'danger') : (a.statusKey === 'wait' && a.reportNo !== '—') ? ui.tag('待审核', 'warn') : (a.needReport ? (a.reportNo === '—' ? ui.tag('未提交', 'danger') : ui.tag('已通过', 'ok')) : ui.tag('无需报备', 'mute'));
      h += '<tr><td class="strong">' + esc(a.name) + '</td><td>' + esc(a.type) + '</td><td class="num">' + esc(a.startAt) + '</td>';
      h += '<td class="num">' + a.enrolled + ' / ' + a.capacity + '</td><td>' + reportCell + '</td>';
      h += '<td>' + (pending ? ui.statusTag('待审核', 'wait') : ui.statusTag(a.status, a.statusKey)) + '</td>';
      h += '<td class="op"><a data-act="go:b-act-detail">' + (a.statusKey === 'draft' ? '编辑' : '查看') + '</a>' +
        (a.statusKey === 'reject' ? '<a data-act="resubmitAct">补充材料</a>' : '') +
        (a.statusKey === 'ready' ? '<a data-act="publishAct">发布</a>' : '') + '</td></tr>';
    }
    h += '</tbody></table></div></div>';
    return h;
  }};

  /* 活动类型字典（演示）：每个类型标注宗教属性，报备判断按属性加人数阈值联动 */
  window.ACT_TYPE_REL = { '法会': '宗教活动', '禅修': '宗教活动', '日常法务': '宗教活动', '民俗活动': '宗教活动', '公益慈善': '非宗教活动' };

  window.syncActReport = function () {
    if (!window.APP || window.APP.state.page !== 'b-act-new') return;
    var form = document.querySelector('#actNewForm');
    if (!form) return;
    var type = form.querySelector('[data-report-role="type"]').value;
    var num = parseInt(form.querySelector('[data-report-role="num"]').value, 10) || 0;
    var place = form.querySelector('[data-report-role="place"]').value;
    var rel = window.ACT_TYPE_REL[type] || '宗教活动';
    var need = rel === '宗教活动' && num > 100;
    var tag = document.querySelector('#actRelTag');
    if (tag) { tag.className = 'tag ' + (rel === '宗教活动' ? 'tag-info' : 'tag-mute'); tag.textContent = rel; }
    var rt = document.querySelector('#actReportTag');
    if (rt) rt.innerHTML = window.ui.tag(need ? '需事前报备' : '无需报备', need ? 'warn' : 'ok');
    var al = document.querySelector('#actReportAlert');
    if (al) {
      al.className = 'alert ' + (need ? 'alert-warn' : 'alert-ok');
      al.innerHTML = '<span class="ai">' + (need ? '!' : '✓') + '</span><div>按当前填写内容，本场活动<b>' + (need ? '需要事前报备' : '无需事前报备') + '</b>。' + (need ? '提交后进入民宗局审核队列，审核通过方可发布。' : '保存后可直接发布，仍留档可查。') + '</div>';
    }
    var basis = document.querySelector('#actReportBasis');
    if (basis) basis.innerHTML =
      '<div>判断依据：</div>' +
      '<div>活动类型为<b>' + esc(type) + '</b>（' + rel + '）</div>' +
      '<div>预计参加人数 <b>' + num + ' 人</b>（' + (num > 100 ? '超过' : '未超过') + ' 100 人阈值）</div>' +
      '<div>场所为<b>' + esc(place) + '</b>（' + (place === '法堂' ? '室内固定场所' : '室外公共区域') + '）</div>';
    var tl = document.querySelector('#actFlowTl');
    if (tl) tl.innerHTML = need
      ? '<div class="tl-item cur" data-n="1"><div class="tt">提交事前报备</div></div>' +
        '<div class="tl-item" data-n="2"><div class="tt">民宗局审核</div></div>' +
        '<div class="tl-item" data-n="3"><div class="tt">发布到小程序</div></div>' +
        '<div class="tl-item" data-n="4"><div class="tt">报名 / 扫码签到</div></div>' +
        '<div class="tl-item" data-n="5"><div class="tt">活动台账归档</div></div>'
      : '<div class="tl-item cur" data-n="1"><div class="tt">保存并发布</div></div>' +
        '<div class="tl-item" data-n="2"><div class="tt">报名 / 扫码签到</div></div>' +
        '<div class="tl-item" data-n="3"><div class="tt">活动台账归档</div></div>';
    var btn = document.querySelector('[data-act="reportAct"]') || document.querySelector('[data-act="publishAct"]');
    if (btn) { var resub = window.__actFormVariant === 'resubmit'; btn.textContent = need ? (resub ? '重新提交报备' : '提交并报备') : '保存并发布'; btn.setAttribute('data-act', need ? 'reportAct' : 'publishAct'); }
  };

  P['b-act-new'] = { plat: 'b', render: function () {
    var no = window.__actFormVariant === 'no';
    var resub = window.__actFormVariant === 'resubmit';
    var h = '<div class="crumbs"><a style="color:var(--t3);cursor:pointer" data-act="go:b-act">活动与法会</a> / <b>新建活动</b></div>';
    h += ui.pageHead('新建活动', '',
      ui.btn('存草稿', 'toast:已保存为草稿') + (no ? ui.btn('保存并发布', 'publishAct', 'btn-primary') : (resub ? ui.btn('重新提交报备', 'reportAct', 'btn-primary') : ui.btn('提交并报备', 'reportAct', 'btn-primary'))));
    h += '<div class="row"><div class="col-7">';
    h += '<div class="card"><div class="card-head"><h3>活动信息</h3></div><div class="card-body"><div class="form" id="actNewForm">';
    h += '<div class="field"><label>活动名称<span class="req">*</span></label><input class="input" value="' + (no ? '每周诵经共修' : '丙午年新春祈福法会') + '"></div>';
    h += '<div class="grid g2" style="gap:14px">';
    h += '<div class="field"><label>活动类型<span class="req">*</span>　<span class="tag tag-info" id="actRelTag">宗教活动</span></label>' +
      '<select class="select" data-report-role="type">' +
      '<optgroup label="宗教活动"><option' + (no ? '' : ' selected') + '>法会</option><option>禅修</option><option' + (no ? ' selected' : '') + '>日常法务</option><option>民俗活动</option></optgroup>' +
      '<optgroup label="其他活动"><option>公益慈善</option></optgroup>' +
      '</select></div>';
    h += '<div class="field"><label>举办场所<span class="req">*</span></label><select class="select" data-report-role="place"><option' + (no ? '' : ' selected') + '>大雄宝殿前广场</option><option' + (no ? ' selected' : '') + '>法堂</option><option>山门口</option></select></div>';
    h += '<div class="field"><label>开始时间<span class="req">*</span></label><input class="input" value="2026-12-08 09:00"></div>';
    h += '<div class="field"><label>结束时间<span class="req">*</span></label><input class="input" value="2026-12-08 11:30"></div>';
    h += '<div class="field"><label>预计参加人数<span class="req">*</span></label><input class="input" data-report-role="num" value="' + (no ? '80' : '300') + '"></div>';
    h += '<div class="field"><label>是否对外开放报名</label><select class="select"><option>是，小程序开放报名</option><option>否，仅本寺内部</option></select></div>';
    h += '</div>';
    h += '<div class="field"><label>活动内容</label><textarea class="textarea">' + (no ? '每周诵经共修，信众随喜参加，不对外招募。' : '礼《药师宝忏》，祈愿国泰民安、风调雨顺。') + '</textarea></div>';
    h += '<div class="field"><label>活动主图</label><div class="uprow"><div class="upthumb">' +
      '<img src="data:image/svg+xml;charset=utf-8,' + encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" width="120" height="68"><rect width="120" height="68" fill="#8b3a2f"/><circle cx="86" cy="24" r="12" fill="#e8b96a"/><path d="M0 68 L26 38 L52 68 Z" fill="#5e241c"/><path d="M38 68 L68 30 L98 68 Z" fill="#6e2b21"/><path d="M78 68 L104 42 L130 68 Z" fill="#5e241c"/></svg>') + '" alt="活动主图"></div>' +
      '<div class="upmeta"><span class="tag tag-ok">已上传主图</span><div class="tip">建议 16:9，不超过 2MB，支持 jpg/png</div>' +
      '<div class="upops"><button class="btn btn-sm" data-act="toast:已打开图片选择">更换图片</button><button class="btn btn-sm" data-act="toast:已移除主图，将使用默认图">移除</button></div></div></div></div>';
    h += '</div></div></div>';

    h += '<div class="card"><div class="card-head"><h3>安全保障</h3><span class="hint">' + (no ? '预计 80 人，按小型活动准备' : '预计 300 人，按中型活动准备') + '</span></div><div class="card-body"><div class="grid g2" style="gap:14px">';
    h += '<div class="field"><label>现场安保人数</label><input class="input" value="' + (no ? '2' : '8') + '"></div>';
    h += '<div class="field"><label>医疗救护点</label><input class="input" value="山门口 1 处"></div>';
    h += '</div><div class="field" style="margin-top:14px"><label>应急预案</label><textarea class="textarea">' + (no ? '已按日常法务准备现场引导与应急联系。' : '已制定踩踏、火情、极端天气三类应急预案。') + '</textarea></div></div></div>';
    if (!no) {
      h += '<div class="card"><div class="card-head"><h3>报备材料</h3></div><div class="card-body">';
      var mats = ['活动方案', '安全保障方案', '场所证明材料', '负责人承诺书'];
      h += '<div style="font-size:13px;line-height:2.05">';
      for (var mi = 0; mi < mats.length; mi++) {
        h += '<div>✓ ' + mats[mi] + '　' + ui.tag('已上传', 'ok') + '　<a style="color:var(--accent);cursor:pointer" data-act="toast:已打开材料预览">查看</a></div>';
      }
      h += '</div></div></div>';
    }
    h += '</div>';

    h += '<div class="col-5">';
    h += '<div class="card"><div class="card-head"><h3>报备判断</h3><span id="actReportTag">' + (no ? window.ui.tag('无需报备', 'ok') : window.ui.tag('需事前报备', 'warn')) + '</span></div><div class="card-body">';
    h += '<div id="actReportAlert" class="alert ' + (no ? 'alert-ok' : 'alert-warn') + '" style="margin-bottom:12px">'
      + (no
        ? '<span class="ai">✓</span><div>按当前填写内容，本场活动<b>无需事前报备</b>。保存后可直接发布，仍留档可查。</div>'
        : '<span class="ai">!</span><div>按当前填写内容，本场活动<b>需要事前报备</b>。提交后进入民宗局审核队列，审核通过方可发布。</div>')
      + '</div>';
    h += '<div id="actReportBasis" style="font-size:12.5px;line-height:2">';
    h += '<div>判断依据：</div>';
    h += '<div>活动类型为<b>' + (no ? '日常法务' : '法会') + '</b>（宗教活动）</div>';
    h += '<div>预计参加人数 <b>' + (no ? '80' : '300') + ' 人</b>（' + (no ? '未超过' : '超过') + ' 100 人阈值）</div>';
    h += '<div>场所为<b>' + (no ? '法堂' : '大雄宝殿前广场') + '</b>（' + (no ? '室内固定场所' : '室外公共区域') + '）</div>';
    h += '</div>';
    h += '<div class="divider"></div>';
    h += '</div></div>';
    h += '<div class="card"><div class="card-head"><h3>流程预览</h3></div><div class="card-body"><div class="timeline stepper" id="actFlowTl">';
    if (no) {
      h += '<div class="tl-item cur" data-n="1"><div class="tt">保存并发布</div></div>';
      h += '<div class="tl-item" data-n="2"><div class="tt">报名 / 扫码签到</div></div>';
      h += '<div class="tl-item" data-n="3"><div class="tt">活动台账归档</div></div>';
    } else {
      h += '<div class="tl-item cur" data-n="1"><div class="tt">提交事前报备</div></div>';
      h += '<div class="tl-item" data-n="2"><div class="tt">民宗局审核</div></div>';
      h += '<div class="tl-item" data-n="3"><div class="tt">发布到小程序</div></div>';
      h += '<div class="tl-item" data-n="4"><div class="tt">报名 / 扫码签到</div></div>';
      h += '<div class="tl-item" data-n="5"><div class="tt">活动台账归档</div></div>';
    }
    h += '</div></div></div>';
    h += '</div></div>';
    return h;
  }};

  window.MODALS.actEdit = function () {
    var a = DB.activities[0];
    openForm({
      title: '编辑活动',
      submit: '保存修改',
      fields: [
        { key: 'name', label: '活动名称', required: true, value: a.name, span: true },
        { key: 'startAt', label: '开始时间', required: true, value: a.startAt },
        { key: 'endAt', label: '结束时间', value: a.endAt },
        { key: 'place', label: '举办地点', required: true, value: a.place },
        { key: 'capacity', label: '人数上限', type: 'number', required: true, value: a.capacity }
      ],
      onSubmit: function (v) {
        var cap = parseInt(v.capacity, 10);
        if (isNaN(cap) || cap <= 0) { toast('人数上限需填写正整数'); return; }
        a.name = v.name;
        a.startAt = v.startAt;
        a.endAt = v.endAt;
        a.place = v.place;
        a.capacity = cap;
        closeModal();
        toast('活动信息已保存');
        if (window.APP.state.page === 'b-act-detail') window.APP.render();
      }
    });
  };

  window.MODALS.importBank = function () {
    openUpload({
      title: '导入银行流水',
      label: '银行流水文件（.csv 或 .xlsx）',
      accept: '.csv,.xlsx,.xls',
      required: true,
      submit: '解析并导入',
      placeholder: '如：对公账户 2026 年 11 月流水',
      extraFields: [
        { key: 'account', label: '账户', required: true, value: '福州西禅寺对公账户 3500****8821', span: true }
      ],
      onSubmit: function (v) {
        var d = '2026-11-27', no = '银转 20261127-' + (50 + Math.floor(Math.random() * 40));
        DB.ledgers.unshift({
          id: 'GD-2026-' + (1110 + DB.ledgers.length), date: d, kind: '布施', channel: '对公账户转账',
          amount: 1200.00, donor: '吴某某（自愿）', payer: '吴某某', voucher: no,
          note: v.note || '银行流水导入', sync: '待对账'
        });
        DB.ledgers.unshift({
          id: 'GD-2026-' + (1109 + DB.ledgers.length), date: d, kind: '布施', channel: '对公账户转账',
          amount: 880.00, donor: '郑某某（自愿）', payer: '郑某某', voucher: '银转 20261127-0062',
          note: v.note || '银行流水导入', sync: '待对账'
        });
        closeModal();
        toast('已导入 2 笔流水，待对账');
        if (window.APP.state.page === 'b-ledger') window.APP.render();
      }
    });
  };

  window.MODALS.addLedger = function () {
    openForm({
      title: '登记一笔流水',
      submit: '保存',
      fields: [
        { key: 'date', label: '入账日期', type: 'date', required: true, value: '2026-11-27' },
        { key: 'kind', label: '类型', type: 'select', required: true, opts: ['布施', '法会随喜', '其他'], value: '布施' },
        { key: 'channel', label: '渠道', type: 'select', required: true, opts: ['线下功德箱', '对公账户转账'], value: '线下功德箱' },
        { key: 'amount', label: '金额（元）', type: 'number', required: true, value: '' , placeholder: '按实收金额填写' },
        { key: 'payer', label: '交款人', value: '匿名', span: true },
        { key: 'note', label: '备注', type: 'textarea', value: '', placeholder: '如：当日功德箱清点（2 人监点）' }
      ],
      onSubmit: function (v) {
        var amt = parseFloat(v.amount);
        if (isNaN(amt) || amt <= 0) { toast('金额需大于 0'); return; }
        DB.ledgers.unshift({
          id: 'GD-2026-' + (1120 + DB.ledgers.length), date: v.date, kind: v.kind, channel: v.channel,
          amount: amt, donor: v.payer || '匿名', payer: v.payer || '匿名',
          voucher: v.channel === '线下功德箱' ? '现金解款单 0091' : '银转 ' + v.date.replace(/-/g, '') + '-0068',
          note: v.note || '', sync: '待对账'
        });
        closeModal();
        toast('已登记 1 笔，待对账');
        if (window.APP.state.page === 'b-ledger') window.APP.render();
      }
    });
  };

  P['b-act-detail'] = { plat: 'b', render: function () {
    var a = DB.activities[0];
    var h = '<div class="crumbs"><a style="color:var(--t3);cursor:pointer" data-act="go:b-act">活动与法会</a> / <b>' + esc(a.name) + '</b></div>';
    h += ui.pageHead(a.name, a.id + '　|　' + esc(a.startAt), ui.btn('编辑', 'modal:actEdit') + ui.btn('发布到小程序', 'publishAct', 'btn-primary'));
    h += '<div class="steps" style="margin-bottom:16px">';
    h += '<div class="step done"><span class="n">✓</span>创建</div><div class="step-line"></div>';
    h += '<div class="step done"><span class="n">✓</span>报备</div><div class="step-line"></div>';
    h += '<div class="step done"><span class="n">✓</span>审核通过</div><div class="step-line"></div>';
    h += '<div class="step cur"><span class="n">4</span>发布</div><div class="step-line"></div>';
    h += '<div class="step"><span class="n">5</span>报名签到</div><div class="step-line"></div>';
    h += '<div class="step"><span class="n">6</span>归档</div>';
    h += '</div>';
    h += '<div class="row"><div class="col-7">';
    h += '<div class="card"><div class="card-head"><h3>活动信息</h3></div><div class="card-body">';
    h += ui.kv([['活动名称', esc(a.name)], ['活动类型', esc(a.type)], ['举办时间', esc(a.startAt) + ' ~ ' + esc(a.endAt)],
      ['举办地点', esc(a.place)], ['预计人数', a.capacity + ' 人'], ['已报名', a.enrolled + ' 人'],
      ['报备号', '<span class="mono">' + esc(a.reportNo) + '</span>'], ['审核人', esc(a.reviewer)]]);
    h += '</div></div>';
    h += '<div class="card"><div class="card-head"><h3>报名情况</h3><span class="hint">已实名信众可报名，前 5 条</span></div><div class="card-body tight">';
    h += '<table class="tbl compact"><thead><tr><th>姓名</th><th>手机</th><th>报名时间</th><th>签到</th></tr></thead><tbody>';
    for (var i = 0; i < DB.enrollments.length; i++) {
      var e = DB.enrollments[i];
      h += '<tr><td class="strong">' + esc(e.name) + '</td><td class="mono small">' + esc(e.phone) + '</td><td class="num">' + esc(e.at) + '</td><td>' + ui.tag(e.checked ? '已签到' : '未签到', e.checked ? 'ok' : 'mute') + '</td></tr>';
    }
    h += '</tbody></table></div></div>';
    h += '</div><div class="col-5">';
    h += '<div class="card"><div class="card-head"><h3>报备材料</h3></div><div class="card-body">';
    h += '<div style="font-size:13px;line-height:2.05">';
    h += '<div>✓ 活动方案　' + ui.tag('已提交', 'ok') + '</div>';
    h += '<div>✓ 安全保障方案　' + ui.tag('已提交', 'ok') + '</div>';
    h += '<div>✓ 场所证明材料　' + ui.tag('已提交', 'ok') + '</div>';
    h += '<div>✓ 负责人承诺书　' + ui.tag('已提交', 'ok') + '</div>';
    h += '</div></div></div>';
    h += '<div class="alert alert-ok"><span class="ai">✓</span><div>报备已通过，可发布到小程序。发布后信众可在小程序中查看并报名（需实名）。</div></div>';
    h += '</div></div>';
    return h;
  }};

  /* 演示用伪码图：按活动 id 生成固定图形，真实系统由发布活动时生成可扫描二维码 */
  function qrSvg(text, px) {
    var seed = 0;
    for (var i = 0; i < text.length; i++) seed = (seed * 131 + text.charCodeAt(i)) % 2147483647;
    function rnd() { seed = (seed * 1103515245 + 12345) % 2147483648; return seed / 2147483648; }
    var N = 21, grid = [];
    for (var y = 0; y < N; y++) { grid[y] = []; for (var x = 0; x < N; x++) grid[y][x] = rnd() < 0.45; }
    function finder(cx, cy) {
      for (var yy = -1; yy <= 7; yy++) for (var xx = -1; xx <= 7; xx++) {
        var gx = cx + xx, gy = cy + yy;
        if (gx < 0 || gy < 0 || gx >= N || gy >= N) continue;
        grid[gy][gx] = (xx >= 0 && xx <= 6 && yy >= 0 && yy <= 6 &&
          (xx === 0 || xx === 6 || yy === 0 || yy === 6 || (xx >= 2 && xx <= 4 && yy >= 2 && yy <= 4)));
      }
    }
    finder(0, 0); finder(N - 7, 0); finder(0, N - 7);
    var cells = '';
    for (var y2 = 0; y2 < N; y2++) for (var x2 = 0; x2 < N; x2++) {
      if (grid[y2][x2]) cells += '<rect x="' + x2 + '" y="' + y2 + '" width="1" height="1"/>';
    }
    return '<svg class="qr-svg" viewBox="-1 -1 ' + (N + 2) + ' ' + (N + 2) + '" width="' + px + '" height="' + px + '" shape-rendering="crispEdges"><rect x="-1" y="-1" width="' + (N + 2) + '" height="' + (N + 2) + '" fill="#fff"/><g fill="#1d2129">' + cells + '</g></svg>';
  }

  /* 现场二维码：发布活动时自动生成，可下载打印张贴，也可投屏展示动态码 */
  window.MODALS.showQr = function () {
    var a = DB.activities[window.__signIdx || 0];
    var body =
      '<div class="qr-wrap">' + qrSvg('CHECKIN|' + a.id + '|' + a.templeId, 176) + '</div>' +
      '<div class="qr-meta"><b>' + esc(a.name) + '</b><span>' + esc(a.startAt) + ' · ' + esc(a.place) + '</span></div>' +
      '<div class="qr-ways">' +
        '<div class="qr-way"><div class="qw-t">打印张贴</div>' +
        '<div class="qw-d">下载图片打印，贴在活动现场入口。信众扫码进签到页，签到时校验本人已报名、且为活动当天，截图转发给别人签不了。</div>' +
        '<button class="btn" id="qrDownload">下载二维码图片</button></div>' +
        '<div class="qr-way"><div class="qw-t">投屏展示</div>' +
        '<div class="qw-d">现场大屏或平板打开动态码页面，二维码 30 秒自动刷新，防止截图外传，适合有屏幕条件的场地。</div>' +
        '<button class="btn" id="qrScreen">打开投屏页</button></div>' +
      '</div>';
    var footer = '<button class="btn" data-close>关闭</button>';
    openModal('<div class="modal-hd"><h3>现场二维码</h3><button class="modal-x" data-close>×</button></div>' +
      '<div class="modal-bd">' + body + '</div>' +
      '<div class="modal-ft">' + footer + '</div>', { width: 560, onMount: function (mask) {
        var d = mask.querySelector('#qrDownload');
        if (d) d.onclick = function () { toast('已下载现场二维码图片，可打印张贴在活动现场入口'); };
        var s = mask.querySelector('#qrScreen');
        if (s) s.onclick = function () { toast('已打开动态码投屏页，二维码每 30 秒自动刷新'); };
      }});
  };

  /* 报名与签到：先选场次，再进现场 */
  P['b-sign'] = { plat: 'b', render: function () {
    var h = ui.pageHead('报名与签到', '先选场次再进现场；扫码签到，实时人数，超限告警');
    h += '<div class="card"><div class="card-head"><h3>活动场次</h3><span class="hint">已发布与已结束的活动出现在这里</span></div><div class="card-body tight">';
    h += '<table class="tbl"><thead><tr><th>活动名称</th><th>举办时间</th><th>地点</th><th>报名 / 上限</th><th>已签到</th><th>状态</th><th></th></tr></thead><tbody>';
    for (var i = 0; i < DB.activities.length; i++) {
      var a = DB.activities[i];
      if (a.templeId !== 'JKT-FZ-001') continue;
      if (a.statusKey !== 'ready' && a.statusKey !== 'live' && a.statusKey !== 'done') continue;
      var checked = signChecked(a);
      h += '<tr><td class="strong">' + esc(a.name) + '</td><td class="num">' + esc(a.startAt) + '</td><td>' + esc(a.place) + '</td>';
      h += '<td class="num">' + a.enrolled + ' / ' + a.capacity + '</td><td class="num">' + checked + '</td>';
      h += '<td>' + ui.statusTag(a.status, a.statusKey) + '</td>';
      h += '<td class="op"><a data-act="signOpen:' + i + '">' + (a.statusKey === 'done' ? '查看名单' : '进入签到') + '</a><a data-act="signQr:' + i + '">二维码</a></td></tr>';
    }
    h += '</tbody></table></div></div>';
    return h;
  }};

  /* 演示：各场次已签到数与名单行 */
  function signChecked(a) {
    if (a.id === 'ACT-2026-018') return 2;
    return a.statusKey === 'done' ? Math.round(a.enrolled * 0.95) : 0;
  }
  function signRows(a) {
    if (a.id === 'ACT-2026-018') return DB.enrollments;
    var pool = [['王某某', '136****2201'], ['刘某某', '138****7745'], ['张某某', '139****3328'], ['周某某', '135****9014'], ['林某某', '137****6683']];
    var day = a.startAt.slice(0, 10);
    var out = [];
    for (var i = 0; i < pool.length; i++) {
      var checked = a.statusKey === 'done';
      out.push({ name: pool[i][0], phone: pool[i][1], real: true, at: '2026-11-26 0' + (8 + i) + ':1' + i, checked: checked, checkAt: checked ? day + ' 09:' + (10 + i * 3) : '—' });
    }
    return out;
  }

  /* 报名与签到：单场活动现场页（从列表「进入签到」进入） */
  P['b-sign-live'] = { plat: 'b', render: function () {
    var a = DB.activities[window.__signIdx || 0];
    var checked = signChecked(a);
    var since = a.id === 'ACT-2026-018' ? '活动当天 09:03 起签到'
      : a.statusKey === 'done' ? '活动已结束，名单已归档' : '签到未开启，活动当天开始';
    var h = '<div class="crumbs"><a style="color:var(--t3);cursor:pointer" data-act="go:b-sign">报名与签到</a> / <b>' + esc(a.name) + '</b></div>';
    h += ui.pageHead(a.name, esc(a.startAt) + '　|　' + esc(a.place) + '　|　上限 ' + a.capacity + ' 人',
      ui.btn('导出名单', 'exportX:checkinList') + ui.btn('处置工单', 'go:b-order') + ui.btn('现场二维码', 'modal:showQr') + ui.btn('打开扫码', 'checkin', 'btn-primary'));
    h += '<div class="grid g3" style="margin-bottom:14px">';
    h += '<div class="metric acc"><div class="ml">已报名</div><div class="mv">' + a.enrolled + '<small>/ ' + a.capacity + '</small></div><div class="mh">' + esc(a.startAt) + '</div></div>';
    h += '<div class="metric"><div class="ml">已签到</div><div class="mv">' + checked + '<small>人</small></div><div class="mh">' + since + '</div></div>';
    h += '<div class="metric"><div class="ml">实时在场</div><div class="mv">' + checked + '<small>人</small></div><div class="mh">' + (a.enrolled > a.capacity * 0.9 ? '超过上限 90%，注意限流' : '上限 ' + a.capacity + '，安全') + '</div></div>';
    h += '</div>';
    h += '<div class="card"><div class="card-head"><h3>报名名单</h3><span class="hint">' + a.enrolled + ' 条，显示前 5 条</span><div class="card-actions"><span class="tag tag-mute">已实名筛选项</span></div></div><div class="card-body tight">';
    h += '<table class="tbl"><thead><tr><th>姓名</th><th>手机</th><th>实名</th><th>报名时间</th><th>签到时间</th><th>状态</th></tr></thead><tbody>';
    var rows = signRows(a);
    for (var i = 0; i < rows.length; i++) {
      var e = rows[i];
      h += '<tr><td class="strong">' + esc(e.name) + '</td><td class="mono small">' + esc(e.phone) + '</td><td>' + ui.tag('已实名', 'ok') + '</td><td class="num">' + esc(e.at) + '</td><td class="num">' + esc(e.checkAt) + '</td><td>' + ui.tag(e.checked ? '已签到' : '未签到', e.checked ? 'ok' : 'mute') + '</td></tr>';
    }
    h += '</tbody></table></div></div>';
    return h;
  }};

  P['b-ledger'] = { plat: 'b', perm: 'finance', render: function () {
    var h = ui.pageHead('功德台账', '电子功德簿',
      ui.btn('导入银行流水', 'modal:importBank') + ui.btn('登记一笔', 'modal:addLedger', 'btn-primary'));
    h += '<div class="grid g4" style="margin:14px 0">';
    h += '<div class="metric"><div class="ml">本月合计</div><div class="mv">8.6<small>万元</small></div><div class="mh">较上月 +11.2%</div></div>';
    h += '<div class="metric"><div class="ml">本月笔数</div><div class="mv">142<small>笔</small></div><div class="mh">日均 5.3 笔</div></div>';
    h += '<div class="metric"><div class="ml">笔均</div><div class="mv">605<small>元</small></div><div class="mh">含 1 笔 1.2 万元随喜</div></div>';
    h += '<div class="metric warn"><div class="ml">待对账</div><div class="mv">2<small>笔</small></div><div class="mh">需与银行流水核对</div></div>';
    h += '</div>';
    h += '<div class="card"><div class="card-head"><h3>流水明细</h3><span class="hint">' + DB.ledgers.length + ' 笔（示例数据）</span><div class="card-actions">' + ui.btn('按月导出', 'exportX:ledger', 'btn-sm') + '</div></div><div class="card-body tight">';
    h += '<table class="tbl"><thead><tr><th>日期</th><th>类型</th><th>渠道</th><th style="text-align:right">金额（元）</th><th>凭证</th><th>对账</th><th></th></tr></thead><tbody>';
    for (var i = 0; i < DB.ledgers.length; i++) {
      var l = DB.ledgers[i];
      h += '<tr><td class="num">' + esc(l.date) + '</td><td>' + esc(l.kind) + '</td><td>' + esc(l.channel) + '</td>';
      h += '<td class="num strong" style="text-align:right">' + ui.money(l.amount) + '</td>';
      h += '<td class="mono small">' + esc(l.voucher) + '</td>';
      h += '<td>' + ui.tag(l.sync, l.sync === '已对账' ? 'ok' : 'warn') + '</td>';
      h += '<td class="op">' + (l.sync === '待对账' ? '<a data-act="reconcile">对账</a>' : '<a data-act="toast:已打开流水详情">详情</a>') + '</td></tr>';
    }
    h += '</tbody></table></div></div>';
    return h;
  }};

  P['b-report'] = { plat: 'b', perm: 'finance', render: function () {
    var h = ui.pageHead('月度报表', '自动汇总，一键上报民宗局', ui.btn('生成本月报表', 'exportX:report', 'btn-primary'));
    h += '<div class="card"><div class="card-head"><h3>2026 年 11 月</h3><span class="hint">截至 11-27</span></div><div class="card-body">';
    h += '<div class="grid g4">';
    h += '<div class="metric"><div class="ml">收入合计</div><div class="mv">86,420<small>元</small></div></div>';
    h += '<div class="metric"><div class="ml">支出合计</div><div class="mv">31,200<small>元</small></div></div>';
    h += '<div class="metric"><div class="ml">结余</div><div class="mv">55,220<small>元</small></div></div>';
    h += '<div class="metric"><div class="ml">凭证完整率</div><div class="mv">98.6<small>%</small></div></div>';
    h += '</div>';
    h += '<div class="divider"></div>';
    h += '<div class="small muted" style="margin-bottom:10px">收入构成</div>';
    h += '<table class="tbl compact"><thead><tr><th>类型</th><th style="text-align:right">金额（元）</th><th style="text-align:right">占比</th><th>说明</th></tr></thead><tbody>';
    h += '<tr><td class="strong">法会随喜</td><td class="num" style="text-align:right">42,000.00</td><td class="num" style="text-align:right">48.6%</td><td class="small muted">新春祈福法会等</td></tr>';
    h += '<tr><td class="strong">日常布施</td><td class="num" style="text-align:right">31,420.00</td><td class="num" style="text-align:right">36.4%</td><td class="small muted">对公转账 + 功德箱</td></tr>';
    h += '<tr><td class="strong">其他</td><td class="num" style="text-align:right">13,000.00</td><td class="num" style="text-align:right">15.0%</td><td class="small muted">定向捐赠等</td></tr>';
    h += '</tbody></table></div></div>';
    return h;
  }};

  /* 物联网设备接入：本寺设备列表、新增、详情 */
  P['b-device'] = { plat: 'b', render: function () {
    var list = [];
    for (var i = 0; i < DB.devices.length; i++) if (DB.devices[i].temple === '福州西禅寺') list.push(DB.devices[i]);
    var onN = 0, offN = 0, badN = 0;
    for (var j = 0; j < list.length; j++) {
      if (list[j].status === '在线') onN++;
      else if (list[j].status === '离线') offN++;
      else badN++;
    }
    var h = ui.pageHead('设备接入', '人流计数与消防监测　|　实时上报与状态',
      ui.btn('导出设备清单', 'exportX:deviceList') + ui.btn('新增设备', 'modal:addDevice', 'btn-primary'));
    h += '<div class="grid g4" style="margin-bottom:14px">';
    h += '<div class="metric acc"><div class="ml">设备总数</div><div class="mv">' + list.length + '<small>台</small></div></div>';
    h += '<div class="metric"><div class="ml">在线</div><div class="mv">' + onN + '<small>台</small></div></div>';
    h += '<div class="metric warn"><div class="ml">离线</div><div class="mv">' + offN + '<small>台</small></div></div>';
    h += '<div class="metric"><div class="ml">故障</div><div class="mv">' + badN + '<small>台</small></div></div>';
    h += '</div>';
    h += '<div class="card"><div class="card-head"><h3>设备列表</h3><span class="hint">本寺已接入 ' + list.length + ' 台</span></div><div class="card-body tight">';
    h += '<table class="tbl"><thead><tr><th>设备编号</th><th>类型</th><th>安装位置</th><th>绑定对象</th><th>通信方式</th><th>状态</th><th>最后上报</th><th></th></tr></thead><tbody>';
    for (var k = 0; k < list.length; k++) {
      var d = list[k];
      var st = d.status === '在线' ? 'ok' : (d.status === '离线' ? 'warn' : 'danger');
      h += '<tr><td class="mono small">' + esc(d.id) + '</td><td>' + esc(d.type) + '</td><td>' + esc(d.loc) +
        '</td><td class="small">' + esc(d.bind) + '</td><td class="small">' + esc(d.comm) +
        '</td><td>' + ui.tag(d.status, st) + '</td><td class="num small">' + esc(d.last) +
        '</td><td class="op"><a data-act="openDevice:' + k + '">查看详情</a></td></tr>';
    }
    h += '</tbody></table></div></div>';
    return h;
  }};

  window.MODALS.addDevice = function () {
    var pool = DB.iotCandidates || [];
    function joined(id) {
      for (var i = 0; i < DB.devices.length; i++) if (DB.devices[i].id === id) return true;
      return false;
    }
    function pickRows() {
      var h = '', first = false;
      if (!pool.length) return '<tr><td colspan="6" class="small muted">接口未返回可接入设备</td></tr>';
      for (var i = 0; i < pool.length; i++) {
        var c = pool[i], yes = joined(c.id), chk = '';
        if (!yes && !first) { chk = ' checked'; first = true; }
        h += '<tr' + (yes ? ' class="muted"' : '') + '><td><input type="radio" name="iotPick" value="' + esc(c.id) + '"' + (yes ? ' disabled' : '') + chk + '></td>' +
          '<td class="mono small">' + esc(c.id) + '</td><td>' + esc(c.type) + '</td><td class="small">' + esc(c.model) +
          '</td><td class="small">' + esc(c.comm) + '</td><td>' + (yes ? ui.tag('已接入', 'mute') : ui.tag('可接入', 'ok')) + '</td></tr>';
      }
      return h;
    }
    var body = '<div class="small muted" style="display:flex;justify-content:space-between;align-items:center;gap:12px;margin-bottom:10px">' +
      '<span>设备列表来自物联网平台接口，一次接入一台；已接入的设备不可重复选。</span>' +
      '<button class="btn" id="iotRefresh" type="button">重新获取</button></div>' +
      '<table class="tbl"><thead><tr><th></th><th>设备编号</th><th>类型</th><th>型号</th><th>通信方式</th><th>接口状态</th></tr></thead>' +
      '<tbody id="iotPool">' + pickRows() + '</tbody></table>' +
      '<div class="form-row" style="margin-top:14px">' +
      '<div class="form-item"><label>安装位置<i>*</i></label><input class="inp" id="f_loc" placeholder="如 山门入口"></div>' +
      '<div class="form-item"><label>绑定对象</label><select class="inp" id="f_bind"><option>—</option><option>丙午年新春祈福法会</option><option>周末禅修体验</option></select></div>' +
      '</div>';
    var footer = '<button class="btn" data-close>取消</button><button class="btn btn-primary" id="fSubmit">接入选中设备</button>';
    openModal(modalShell('从物联网平台接入设备', body, footer), { width: 780, onMount: function (mask) {
      mask.querySelector('#iotRefresh').onclick = function () {
        mask.querySelector('#iotPool').innerHTML = pickRows();
        toast('已从物联网平台重新获取设备列表');
      };
      mask.querySelector('#fSubmit').onclick = function () {
        var pick = mask.querySelector('input[name="iotPick"]:checked');
        if (!pick) { toast('请先选择一台可接入设备'); return; }
        var loc = mask.querySelector('#f_loc').value.trim();
        if (!loc) { mask.querySelector('#f_loc').classList.add('inp-err'); toast('请填写安装位置'); return; }
        var cand = null;
        for (var i = 0; i < pool.length; i++) if (pool[i].id === pick.value) cand = pool[i];
        if (!cand || joined(cand.id)) { toast('该设备已接入，请重新选择'); return; }
        DB.devices.push({
          id: cand.id, temple: '福州西禅寺', type: cand.type, model: cand.model, loc: loc,
          bind: mask.querySelector('#f_bind').value, comm: cand.comm, status: '在线', last: cand.lastSeen,
          reading: '刚接入，等待首条上报', reports: [], alarms: []
        });
        closeModal();
        toast('设备已接入，等待首条数据上报');
        if (window.APP && window.APP.state.page === 'b-device') window.APP.render();
      };
    } });
  };

  P['b-device-detail'] = { plat: 'b', render: function () {
    var k = window.__devIdx || 0;
    var d = DB.devices[k];
    if (!d) return '<div class="crumbs"><a data-act="go:b-device">设备接入</a> / <b>设备不存在</b></div><div class="card"><div class="card-body">设备已被移除，<a data-act="go:b-device">返回设备列表</a></div></div>';
    var sk = d.status === '在线' ? 'ok' : (d.status === '离线' ? 'warn' : (d.status === '停用' ? 'mute' : 'danger'));
    var h = '<div class="crumbs"><a style="color:var(--t3);cursor:pointer" data-act="go:b-device">设备接入</a> / <b>' + esc(d.id) + '</b></div>';
    h += ui.pageHead(d.id + '　' + ui.tag(d.status, sk), '安装位置 ' + esc(d.loc) + '　|　最后上报 ' + esc(d.last),
      ui.btn('解绑', 'unbindDevice:' + k) + ui.btn(d.status === '停用' ? '启用设备' : '停用设备', 'toggleDevice:' + k, 'btn-primary'));

    h += '<div class="card" style="margin-bottom:14px"><div class="card-head"><h3>监控画面</h3><span class="hint">' + esc(d.type) + '　' + esc(d.model) + '</span></div><div class="card-body"><div class="cam-wrap">' + monitorScene(d) + '</div><div class="reading-big" style="margin-top:12px">' + esc(d.reading) + '</div></div></div>';

    h += '<div class="row"><div class="col-5">';
    h += '<div class="card"><div class="card-head"><h3>设备信息</h3></div><div class="card-body"><div class="kv">' +
      '<div class="k">设备编号</div><div class="v mono">' + esc(d.id) + '</div>' +
      '<div class="k">设备类型</div><div class="v">' + esc(d.type) + '</div>' +
      '<div class="k">设备型号</div><div class="v">' + esc(d.model) + '</div>' +
      '<div class="k">安装位置</div><div class="v">' + esc(d.loc) + '</div>' +
      '<div class="k">绑定对象</div><div class="v">' + esc(d.bind) + '</div>' +
      '<div class="k">通信方式</div><div class="v">' + esc(d.comm) + '</div>' +
      '<div class="k">当前状态</div><div class="v">' + ui.tag(d.status, sk) + '</div>' +
      '</div></div></div>';
    h += '</div><div class="col-7">';
    h += '<div class="card"><div class="card-head"><h3>上报记录</h3><span class="hint">最近 ' + d.reports.length + ' 条</span></div><div class="card-body tight"><table class="tbl"><thead><tr><th>时间</th><th>内容</th></tr></thead><tbody>';
    if (!d.reports.length) h += '<tr><td colspan="2" class="small muted">暂无上报记录</td></tr>';
    for (var i = 0; i < d.reports.length; i++) h += '<tr><td class="num small">' + esc(d.reports[i].at) + '</td><td class="small">' + esc(d.reports[i].text) + '</td></tr>';
    h += '</tbody></table></div></div>';
    h += '<div class="card" style="margin-top:14px"><div class="card-head"><h3>告警记录</h3></div><div class="card-body tight"><table class="tbl"><thead><tr><th>时间</th><th>告警</th><th>状态</th></tr></thead><tbody>';
    if (!d.alarms.length) h += '<tr><td colspan="3" class="small muted">无告警</td></tr>';
    for (var j = 0; j < d.alarms.length; j++) h += '<tr><td class="num small">' + esc(d.alarms[j].at) + '</td><td class="small">' + esc(d.alarms[j].text) + '</td><td>' + ui.tag(d.alarms[j].state, d.alarms[j].state === '待处置' ? 'warn' : 'ok') + '</td></tr>';
    h += '</tbody></table></div></div>';
    h += '</div></div>';
    return h;
  }};

  P['b-asset'] = { plat: 'b', perm: 'asset', render: function () {
    var h = ui.pageHead('物资资产', '出入库登记　|　二期功能，本期仅占位');
    h += '<div class="card"><div class="card-body"><div class="empty"><div class="ei">○</div>物资资产模块属于<b>二期</b>，本期仅保留入口。</div></div></div>';
    return h;
  }};

  window.MODALS.addStaff = function () {
    var t = DB.temples[0];
    openForm({
      title: '新增教职人员',
      submit: '保存并报备',
      fields: [
        { key: 'name', label: '姓名', required: true, value: '' },
        { key: 'role', label: '职务', type: 'select', required: true, opts: ['住持', '监院', '知客', '维那', '僧众'], value: '僧众' },
        { key: 'cert', label: '教职人员证号', required: true, value: '', placeholder: '宗教教职人员证 3501xxxxxx', span: true }
      ],
      onSubmit: function (v) {
        t.staff.push({ name: v.name, role: v.role, cert: v.cert, state: '在职' });
        closeModal();
        toast('已新增「' + v.name + '」，人员信息已同步民宗监管端');
        if (window.APP.state.page === 'b-staff') window.APP.render();
      }
    });
  };

  window.MODALS.staffMove = function (node) {
    var t = DB.temples[0];
    var idx = parseInt(node.getAttribute('data-idx'), 10);
    var s = t.staff[idx];
    if (!s) return;
    openForm({
      title: '人员异动报备：' + s.name,
      submit: '提交报备',
      width: 520,
      fields: [
        { key: 'type', label: '异动类型', type: 'select', required: true, opts: ['离寺', '调入', '职务变更'], value: '职务变更' },
        { key: 'date', label: '生效日期', type: 'date', required: true, value: '2026-11-27' },
        { key: 'role', label: '变更后职务', value: s.role, span: true },
        { key: 'note', label: '异动原因', type: 'textarea', value: '', placeholder: '如：调往XX寺任知客' }
      ],
      onSubmit: function (v) {
        if (v.type === '离寺') s.state = '已离寺，' + v.date + ' 报备';
        else if (v.type === '调入') s.state = '在职';
        else { s.role = v.role || s.role; s.state = '在职'; }
        closeModal();
        toast('异动已报备，已同步民宗监管端');
        if (window.APP.state.page === 'b-staff') window.APP.render();
      }
    });
  };

  P['b-staff'] = { plat: 'b', render: function () {
    var t = DB.temples[0];
    var h = ui.pageHead('人员备案', '教职人员异动需报备，留痕可追溯',
      ui.btn('新增人员', 'modal:addStaff', 'btn-primary'));
    h += '<div class="card"><div class="card-head"><h3>教职人员</h3><span class="hint">' + t.staff.length + ' 人</span></div><div class="card-body tight">';
    h += '<table class="tbl"><thead><tr><th>姓名</th><th>职务</th><th>教职人员证号</th><th>状态</th><th>异动时间</th><th></th></tr></thead><tbody>';
    for (var i = 0; i < t.staff.length; i++) {
      var s = t.staff[i];
      var ok = s.state.indexOf('在职') >= 0;
      h += '<tr><td class="strong">' + esc(s.name) + '</td><td>' + esc(s.role) + '</td><td class="mono small">' + esc(s.cert) + '</td><td>' + ui.tag(s.state, ok ? 'ok' : 'mute') + '</td><td class="num">' + (ok ? '—' : '2026-10-12') + '</td><td class="op"><a data-act="modal:staffMove" data-idx="' + i + '">异动</a></td></tr>';
    }
    h += '</tbody></table></div></div>';
    return h;
  }};

  /* ============ 系统管理：横幅 / 权限 / 角色 / 菜单 ============ */
  var BANNER_SIZES = { '小程序首页主图': '1080×540（2:1）', '活动封面': '750×420', '寺院介绍建筑图': '750×500', '寺院介绍环境图': '750×500' };
  var BANNER_PAGES = { '小程序首页主图': '首页顶部', '活动封面': '活动详情顶部', '寺院介绍建筑图': '寺院介绍', '寺院介绍环境图': '寺院介绍' };

  window.MODALS.addBanner = function () {
    openUpload({
      title: '新增横幅',
      label: '横幅图片',
      accept: 'image/*',
      required: true,
      submit: '提交审核',
      placeholder: '拍摄者或素材来源',
      extraFields: [
        { key: 'pos', label: '投放位置', type: 'select', required: true, opts: Object.keys(BANNER_SIZES), value: '小程序首页主图' },
        { key: 'from', label: '开始日期', type: 'date', required: true, value: '2026-12-01' },
        { key: 'to', label: '结束日期', type: 'date', required: true, value: '2026-12-31' }
      ],
      onSubmit: function (v) {
        var rows = window.__banner || (window.__banner = []);
        var n = rows.length + 1;
        rows.push({
          id: 'BN-' + (n < 10 ? '0' + n : n),
          pos: v.pos, size: BANNER_SIZES[v.pos] || '—', img: v.file.name,
          page: BANNER_PAGES[v.pos] || '—', from: v.from, to: v.to,
          by: '客堂释某某', st: '待审核', k: 'wait'
        });
        closeModal();
        toast('横幅已提交，等待客堂初审、住持终审');
        if (window.APP.state.page === 'b-banner') window.APP.render();
      }
    });
  };

  window.MODALS.editBanner = function (node) {
    var rows = window.__banner || [];
    var idx = parseInt(node.getAttribute('data-idx'), 10);
    var r = rows[idx];
    if (!r) return;
    openForm({
      title: '编辑横幅：' + r.id,
      submit: '保存',
      fields: [
        { key: 'pos', label: '投放位置', type: 'select', required: true, opts: Object.keys(BANNER_SIZES), value: r.pos, span: true },
        { key: 'from', label: '开始日期', type: 'date', required: true, value: r.from === '—' ? '2026-12-01' : r.from },
        { key: 'to', label: '结束日期', type: 'date', required: true, value: r.to === '—' ? '2026-12-31' : r.to }
      ],
      onSubmit: function (v) {
        r.pos = v.pos;
        r.size = BANNER_SIZES[v.pos] || r.size;
        r.page = BANNER_PAGES[v.pos] || r.page;
        r.from = v.from;
        r.to = v.to;
        if (r.st !== '已上架') { r.st = '待审核'; r.k = 'wait'; }
        closeModal();
        toast('横幅已保存');
        if (window.APP.state.page === 'b-banner') window.APP.render();
      }
    });
  };

  P['b-banner'] = { plat: 'b', perm: 'banner', render: function () {
    var rows = window.__banner || (window.__banner = [
      { id: 'BN-01', pos: '小程序首页主图', size: '1080×540（2:1）', img: 'xcs-1.jpg', page: '首页顶部', from: '2026-11-01', to: '2026-12-31', by: '客堂释某某', st: '已上架', k: 'done' },
      { id: 'BN-02', pos: '小程序首页主图', size: '1080×540（2:1）', img: 'xcs-2.jpg', page: '首页顶部', from: '2026-11-01', to: '2026-12-31', by: '客堂释某某', st: '已上架', k: 'done' },
      { id: 'BN-03', pos: '活动封面', size: '750×420', img: '—', page: '活动详情顶部', from: '2026-12-10', to: '2026-12-20', by: '客堂释某某', st: '待审核', k: 'wait' },
      { id: 'BN-04', pos: '寺院介绍建筑图', size: '750×500', img: '—', page: '寺院介绍', from: '—', to: '—', by: '客堂', st: '草稿', k: 'draft' }
    ]);
    var h = ui.pageHead('横幅管理', '小程序端所有可换的图都在这里配：主图、活动封面、寺院照片',
      ui.btn('新增横幅', 'modal:addBanner', 'btn-primary'));
    h += '<div class="card"><div class="card-head"><h3>横幅位</h3></div><div class="card-body tight">';
    h += '<table class="tbl"><thead><tr><th>编号</th><th>位置</th><th>尺寸</th><th>图片</th><th>投放页</th><th>起止</th><th>提交人</th><th>状态</th><th></th></tr></thead><tbody>';
    for (var i = 0; i < rows.length; i++) {
      var r = rows[i];
      h += '<tr><td class="mono small">' + r.id + '</td><td class="strong">' + esc(r.pos) + '</td><td class="num">' + r.size + '</td><td class="small">' + esc(r.img) + '</td><td>' + esc(r.page) + '</td><td class="num small">' + r.from + (r.to !== '—' ? ' ~ ' + r.to : '') + '</td><td>' + esc(r.by) + '</td><td>' + ui.statusTag(r.st, r.k) + '</td><td class="op"><a data-act="modal:editBanner" data-idx="' + i + '">编辑</a></td></tr>';
    }
    h += '</tbody></table></div></div>';
    h += '<div class="card" style="margin-top:14px"><div class="card-head"><h3>小程序端主图预览</h3></div><div class="card-body"><div style="display:flex;gap:14px;flex-wrap:wrap">';
    h += '<div style="width:210px;border-radius:8px;overflow:hidden;border:1px solid var(--line)"><img src="data:image/jpeg;base64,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" style="width:100%;height:105px;object-fit:cover;object-position:center 38%;display:block"></div>';
    h += '<div style="width:210px;border-radius:8px;overflow:hidden;border:1px solid var(--line)"><img src="data:image/jpeg;base64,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" style="width:100%;height:105px;object-fit:cover;display:block"></div>';
    h += '</div></div></div>';
    return h;
  }};

  window.MODALS.permToggle = function (node) {
    var gs = window.__permGroups || [];
    var gi = parseInt(node.getAttribute('data-gi'), 10);
    var pi = parseInt(node.getAttribute('data-pi'), 10);
    var ri = parseInt(node.getAttribute('data-ri'), 10);
    if (!gs[gi] || !gs[gi].pts[pi]) return;
    var marks = gs[gi].pts[pi][1];
    marks[ri] = marks[ri] ? 0 : 1;
    if (window.APP.state.page === 'b-perm') window.APP.render();
  };

  window.MODALS.permSave = function () {
    window.__permSaved = JSON.parse(JSON.stringify(window.__permGroups || []));
    closeModal();
    toast('权限已保存，立即生效');
  };

  window.MODALS.permReset = function () {
    openConfirm({
      title: '恢复默认权限',
      hint: '将把功能点 × 角色的勾选恢复为出厂默认，当前改动会被覆盖。',
      html: '',
      submit: '确认恢复',
      onSubmit: function () {
        window.__permGroups = null;
        closeModal();
        if (window.APP.state.page === 'b-perm') window.APP.render();
        toast('已恢复默认权限');
      }
    });
  };

  P['b-perm'] = { plat: 'b', perm: 'admin', render: function () {
    var h = ui.pageHead('权限管理', '功能点 × 角色：勾选即授权，改完立即生效',
      ui.btn('保存', 'modal:permSave', 'btn-primary') + ui.btn('重置', 'modal:permReset', ''));
    var roles = ['住持', '财务', '客堂', '物资', '教职'];
    var groups = window.__permGroups || (window.__permGroups = [
      { g: '本寺', pts: [['寺院档案查看', [1,1,1,1,1]], ['寺院档案编辑', [1,0,0,0,0]]] },
      { g: '法务', pts: [['活动新建与发布', [1,0,1,0,0]], ['报名与签到查看名单', [1,0,1,0,0]], ['报名与签到导出', [1,0,0,0,0]]] },
      { g: '财务', pts: [['功德台账查看', [1,1,0,0,0]], ['功德台账对账', [1,1,0,0,0]], ['月度报表查看', [1,1,0,0,0]]] },
      { g: '其他', pts: [['物资资产', [1,0,0,1,0]], ['人员备案查看', [1,0,0,0,1]], ['人员备案异动登记', [1,0,0,0,0]]] },
      { g: '系统管理', pts: [['横幅管理', [1,0,1,0,0]], ['权限管理', [1,0,0,0,0]], ['角色管理', [1,0,0,0,0]], ['菜单管理', [1,0,0,0,0]]] }
    ]);
    h += '<div class="card"><div class="card-body tight"><table class="tbl"><thead><tr><th style="width:260px">功能点</th>';
    for (var i = 0; i < roles.length; i++) h += '<th style="text-align:center">' + roles[i] + '</th>';
    h += '</tr></thead><tbody>';
    for (var gi = 0; gi < groups.length; gi++) {
      var gr = groups[gi];
      h += '<tr class="rowgroup"><td colspan="6" style="background:#fafbfc;font-weight:600;color:var(--t2);font-size:12px">' + gr.g + '</td></tr>';
      for (var pi = 0; pi < gr.pts.length; pi++) {
        var pt = gr.pts[pi];
        h += '<tr><td>' + pt[0] + '</td>';
        for (var ri = 0; ri < pt[1].length; ri++) {
          var on = pt[1][ri];
          h += '<td style="text-align:center"><span class="chk tap' + (on ? ' on' : '') + '" data-act="modal:permToggle" data-gi="' + gi + '" data-pi="' + pi + '" data-ri="' + ri + '" style="cursor:pointer">' + (on ? '✓' : '') + '</span></td>';
        }
        h += '</tr>';
      }
    }
    h += '</tbody></table></div></div>';
    return h;
  }};

  window.MODALS.addRole = function () {
    openForm({
      title: '新增角色',
      submit: '提交申请',
      fields: [
        { key: 'name', label: '角色名称', required: true, value: '', placeholder: '如：知客' },
        { key: 'scope', label: '数据范围', type: 'select', required: true, opts: ['全部数据', '财务数据', '法务数据', '资产数据', '本人信息'], value: '法务数据' },
        { key: 'desc', label: '职责说明', type: 'textarea', value: '', placeholder: '这个岗位能看什么、不能看什么' }
      ],
      onSubmit: function (v) {
        var rs = window.__roles || (window.__roles = []);
        var n = rs.length + 1;
        rs.push({ id: 'R-' + (n < 10 ? '0' + n : n), name: v.name, n: 0, scope: v.scope, desc: v.desc, st: '待审批' });
        closeModal();
        toast('角色申请已提交，待住持审批后生效');
        if (window.APP.state.page === 'b-role') window.APP.render();
      }
    });
  };

  window.MODALS.editRole = function (node) {
    var rs = window.__roles || [];
    var idx = parseInt(node.getAttribute('data-idx'), 10);
    var r = rs[idx];
    if (!r) return;
    openForm({
      title: '编辑角色：' + r.name,
      submit: '保存',
      fields: [
        { key: 'name', label: '角色名称', required: true, value: r.name },
        { key: 'scope', label: '数据范围', type: 'select', required: true, opts: ['全部数据', '财务数据', '法务数据', '资产数据', '本人信息'], value: r.scope },
        { key: 'desc', label: '职责说明', type: 'textarea', value: r.desc }
      ],
      onSubmit: function (v) {
        r.name = v.name;
        r.scope = v.scope;
        r.desc = v.desc;
        closeModal();
        toast('角色已保存，权限变更立即生效');
        if (window.APP.state.page === 'b-role') window.APP.render();
      }
    });
  };

  P['b-role'] = { plat: 'b', perm: 'admin', render: function () {
    var rs = window.__roles || (window.__roles = [
      { id: 'R-01', name: '住持 / 场所负责人', n: 1, scope: '全部数据', desc: '可审批内部事项、查看全部资金与报表', st: '启用' },
      { id: 'R-02', name: '财务', n: 1, scope: '财务数据', desc: '台账、对账、月度报表；不能改活动', st: '启用' },
      { id: 'R-03', name: '客堂', n: 2, scope: '法务数据', desc: '活动、报名、签到、横幅；看不到财务', st: '启用' },
      { id: 'R-04', name: '物资管理员', n: 1, scope: '资产数据', desc: '物资出入库（二期功能，本期占位）', st: '启用' },
      { id: 'R-05', name: '教职人员', n: 12, scope: '本人信息', desc: '只看本人信息与法务安排', st: '启用' }
    ]);
    var h = ui.pageHead('角色管理', '角色决定能看见哪些菜单；人跟着岗位走，岗位变了改角色即可',
      ui.btn('新增角色', 'modal:addRole', 'btn-primary'));
    h += '<div class="card"><div class="card-body tight"><table class="tbl"><thead><tr><th>编号</th><th>角色</th><th>人数</th><th>数据范围</th><th>说明</th><th>状态</th><th></th></tr></thead><tbody>';
    for (var i = 0; i < rs.length; i++) {
      var r = rs[i];
      h += '<tr><td class="mono small">' + r.id + '</td><td class="strong">' + esc(r.name) + '</td><td class="num">' + r.n + '</td><td>' + esc(r.scope) + '</td><td class="small">' + esc(r.desc) + '</td><td>' + ui.tag(r.st, 'ok') + '</td><td class="op"><a data-act="modal:editRole" data-idx="' + i + '">编辑</a> <a data-act="go:b-perm">授权</a></td></tr>';
    }
    h += '</tbody></table></div></div>';
    return h;
  }};

  window.MODALS.menuSort = function (node) {
    var gs = window.__menu || [];
    var gi = parseInt(node.getAttribute('data-gi'), 10);
    var ii = parseInt(node.getAttribute('data-ii'), 10);
    var items = gs[gi] && gs[gi].items;
    if (!items || ii <= 0) { toast('已是该分组第一项'); return; }
    var tmp = items[ii - 1];
    items[ii - 1] = items[ii];
    items[ii] = tmp;
    if (window.APP.state.page === 'b-menu') window.APP.render();
    toast('已上移一位');
  };

  window.MODALS.menuToggle = function (node) {
    var gs = window.__menu || [];
    var gi = parseInt(node.getAttribute('data-gi'), 10);
    var ii = parseInt(node.getAttribute('data-ii'), 10);
    var it = gs[gi] && gs[gi].items[ii];
    if (!it) return;
    it[3] = it[3] === '启用' ? '停用' : '启用';
    if (window.APP.state.page === 'b-menu') window.APP.render();
    toast('已' + it[3] + '「' + it[0] + '」');
  };

  window.MODALS.addMenu = function () {
    var gs = window.__menu || [];
    var names = [];
    for (var i = 0; i < gs.length; i++) names.push(gs[i].g);
    openForm({
      title: '新增菜单',
      submit: '保存',
      fields: [
        { key: 'group', label: '所属分组', type: 'select', required: true, opts: names, value: names[0] },
        { key: 'name', label: '菜单名称', required: true, value: '' },
        { key: 'page', label: '页面 ID', required: true, value: '', placeholder: '如 b-notice' },
        { key: 'perm', label: '权限点', value: '', placeholder: '留空表示不需额外权限', span: true }
      ],
      onSubmit: function (v) {
        var target = null;
        for (var k = 0; k < gs.length; k++) if (gs[k].g === v.group) target = gs[k];
        if (!target) return;
        target.items.push([v.name, v.page, v.perm || '', '启用']);
        closeModal();
        toast('菜单已新增并生效');
        if (window.APP.state.page === 'b-menu') window.APP.render();
      }
    });
  };

  P['b-menu'] = { plat: 'b', perm: 'admin', render: function () {
    var groups = window.__menu || (window.__menu = [
      { g: '本寺', items: [['工作台', 'b-home', '默认', '启用'], ['寺院档案', 'b-temple', '', '启用']] },
      { g: '法务', items: [['活动与法会', 'b-act', '', '启用'], ['报名与签到', 'b-sign', '', '启用']] },
      { g: '财务', items: [['功德台账', 'b-ledger', '需 finance 权限', '启用'], ['月度报表', 'b-report', '需 finance 权限', '启用']] },
      { g: '其他', items: [['物资资产', 'b-asset', '需 asset 权限，二期', '启用'], ['人员备案', 'b-staff', '', '启用']] },
      { g: '系统管理', items: [['横幅管理', 'b-banner', '需 banner 权限', '启用'], ['权限管理', 'b-perm', '需 admin 权限', '启用'], ['角色管理', 'b-role', '需 admin 权限', '启用'], ['菜单管理', 'b-menu', '需 admin 权限', '启用']] }
    ]);
    var h = ui.pageHead('菜单管理', '一级分组 + 二级菜单；排序、显隐、权限点都在这里配',
      ui.btn('新增菜单', 'modal:addMenu', 'btn-primary'));
    h += '<div class="card"><div class="card-body tight"><table class="tbl"><thead><tr><th>一级分组</th><th>二级菜单</th><th>页面 ID</th><th>权限点</th><th>状态</th><th>排序</th><th></th></tr></thead><tbody>';
    var order = 1;
    for (var i = 0; i < groups.length; i++) {
      var gr = groups[i];
      for (var j = 0; j < gr.items.length; j++) {
        var it = gr.items[j];
        h += '<tr><td>' + (j === 0 ? '<span class="strong">' + gr.g + '</span>' : '') + '</td><td class="strong">' + esc(it[0]) + '</td><td class="mono small">' + it[1] + '</td><td class="small">' + (it[2] || '—') + '</td><td>' + ui.tag(it[3], it[3] === '启用' ? 'ok' : 'mute') + '</td><td class="num">' + (order++) + '</td><td class="op"><a data-act="modal:menuSort" data-gi="' + i + '" data-ii="' + j + '">上移</a> <a data-act="modal:menuToggle" data-gi="' + i + '" data-ii="' + j + '">' + (it[3] === '启用' ? '隐藏' : '显示') + '</a></td></tr>';
      }
    }
    h += '</tbody></table></div></div>';
    return h;
  }};

  /* 活动台账：活动结束后归档，数据回流寺院后台 */
  P['b-act-ledger'] = { plat: 'b', render: function () {
    var h = ui.pageHead('活动台账', '活动结束 7 日后自动归档，报名与签到数据回流本寺',
      ui.btn('导出台账', 'exportX:actLedger', 'btn-primary'));
    h += '<div class="grid g4" style="margin:14px 0">';
    h += '<div class="metric"><div class="ml">已归档活动</div><div class="mv">4<small>场</small></div><div class="mh">本月</div></div>';
    h += '<div class="metric"><div class="ml">累计实到</div><div class="mv">786<small>人</small></div><div class="mh">签到明细可逐场调阅</div></div>';
    h += '<div class="metric"><div class="ml">报备号对齐</div><div class="mv">4<small>场</small></div><div class="mh">与监管端同一编号</div></div>';
    h += '<div class="metric warn"><div class="ml">待归档</div><div class="mv">1<small>场</small></div><div class="mh">有退费未处理</div></div>';
    h += '</div>';
    h += '<div class="card"><div class="card-head"><h3>归档记录</h3><span class="hint">点「查看明细」看该场的签到与报备材料</span></div><div class="card-body tight">';
    h += '<table class="tbl"><thead><tr><th>活动名称</th><th>报备号</th><th class="num">实到 / 上限</th><th class="num">结束日期</th><th>状态</th><th></th></tr></thead><tbody>';
    h += '<tr><td class="strong">丙午年新春祈福法会</td><td class="mono">BA-2026-1103</td><td class="num">468 / 500</td><td class="num">11-20</td><td>' + ui.tag('已归档', 'ok') + '</td><td class="op"><a data-act="go:b-act-ledger-detail">查看明细</a></td></tr>';
    h += '<tr><td class="strong">盂兰盆法会</td><td class="mono">BA-2026-0987</td><td class="num">318 / 400</td><td class="num">10-25</td><td>' + ui.tag('已归档', 'ok') + '</td><td class="op"><a data-act="go:b-act-ledger-detail">查看明细</a></td></tr>';
    h += '<tr><td class="strong">周末禅修体验（第 12 期）</td><td class="mono">无需报备</td><td class="num">41 / 60</td><td class="num">11-16</td><td>' + ui.tag('已归档', 'ok') + '</td><td class="op"><a data-act="go:b-act-ledger-detail">查看明细</a></td></tr>';
    h += '<tr><td class="strong">腊八施粥（民俗文化日）</td><td class="mono">BA-2026-1201</td><td class="num">— / 300</td><td class="num">12-19</td><td>' + ui.tag('待归档', 'warn') + '</td><td class="op"><a data-act="toast:有 1 笔退费未处理，处理完才能归档">查看原因</a></td></tr>';
    h += '</tbody></table></div></div>';
    return h;
  }};

  P['b-act-ledger-detail'] = { plat: 'b', render: function () {
    var h = ui.pageHead('归档明细', '丙午年新春祈福法会：报名与签到数据回流本寺',
      ui.btn('导出签到明细', 'exportX:checkinList', 'btn-primary'));
    h += '<div class="card"><div class="card-head"><h3>活动信息</h3>' + ui.tag('已归档', 'ok') + '</div><div class="card-body">';
    h += ui.kv([
      ['活动名称', '丙午年新春祈福法会'],
      ['报备号', '<span class="mono">BA-2026-1103</span>'],
      ['举办时间', '2026-11-20 09:00 - 11:30'],
      ['举办地点', '大雄宝殿前广场'],
      ['报名 / 实到', '468 / 468 人'],
      ['归档时间', '11-27 09:00（结束后 7 日）']
    ]);
    h += '</div></div>';
    h += '<div class="card"><div class="card-head"><h3>签到明细</h3><span class="hint">468 条，显示前 5 条</span></div><div class="card-body tight">';
    h += '<table class="tbl"><thead><tr><th>姓名</th><th>实名</th><th class="num">报名时间</th><th class="num">签到时间</th><th>状态</th></tr></thead><tbody>';
    var rows = [['李某某', '12-08 09:12', '11-20 09:03'], ['王某某', '12-08 09:20', '11-20 09:05'], ['张某某', '12-09 10:01', '11-20 09:11'], ['陈某某', '12-10 14:33', '11-20 09:16'], ['林某某', '12-11 08:45', '11-20 09:22']];
    for (var i = 0; i < rows.length; i++) {
      h += '<tr><td class="strong">' + rows[i][0] + '</td><td>' + ui.tag('已实名', 'ok') + '</td><td class="num">' + rows[i][1] + '</td><td class="num">' + rows[i][2] + '</td><td>' + ui.tag('已签到', 'ok') + '</td></tr>';
    }
    h += '</tbody></table></div></div>';
    h += '<div class="card"><div class="card-head"><h3>报备材料</h3></div><div class="card-body">';
    h += '<div style="font-size:13px;line-height:2.05">';
    var mats = ['活动方案', '安全保障方案', '场所证明材料', '负责人承诺书'];
    for (var mi = 0; mi < mats.length; mi++) {
      h += '<div>✓ ' + mats[mi] + '　' + ui.tag('审查通过', 'ok') + '　<a style="color:var(--accent);cursor:pointer" data-act="toast:已打开材料预览">查看</a></div>';
    }
    h += '</div></div></div>';
    return h;
  }};

  /* 处置工单：人流超限告警触发，责任人处置并归档 */
  P['b-order'] = { plat: 'b', render: function () {
    var h = ui.pageHead('处置工单', '人流超限时生成，指派责任人处置后归档',
      ui.btn('生成工单', 'modal:genOrder', 'btn-primary'));
    h += '<div class="grid g3" style="margin:14px 0">';
    h += '<div class="metric danger"><div class="ml">待处置</div><div class="mv">1<small>单</small></div><div class="mh">超限告警自动生成</div></div>';
    h += '<div class="metric"><div class="ml">处置中</div><div class="mv">1<small>单</small></div><div class="mh">已指派责任人</div></div>';
    h += '<div class="metric"><div class="ml">已归档</div><div class="mv">2<small>单</small></div><div class="mh">处置留痕可查</div></div>';
    h += '</div>';
    h += '<div class="card"><div class="card-head"><h3>工单列表</h3><span class="hint">处置必须写说明，归档后不可删</span></div><div class="card-body tight">';
    h += '<table class="tbl"><thead><tr><th>工单号</th><th>来源</th><th>触发情况</th><th class="num">生成时间</th><th>责任人</th><th>状态</th><th></th></tr></thead><tbody>';
    h += '<tr><td class="strong mono">GD-2026-0032</td><td>人流超限告警</td><td>新春祈福法会 峰值 468 / 500（93.6%）</td><td class="num">11-20 09:41</td><td>未指派</td><td>' + ui.tag('待处置', 'danger') + '</td><td class="op"><a data-act="modal:assignOrder">指派</a></td></tr>';
    h += '<tr><td class="strong mono">GD-2026-0031</td><td>人流超限告警</td><td>盂兰盆法会 峰值 388 / 400（97%）</td><td class="num">10-25 10:12</td><td>客堂张某某</td><td>' + ui.tag('处置中', 'warn') + '</td><td class="op"><a data-act="modal:closeOrder">处置归档</a></td></tr>';
    h += '<tr><td class="strong mono">GD-2026-0028</td><td>人流超限告警</td><td>周末禅修 峰值 58 / 60（96.7%）</td><td class="num">11-16 09:20</td><td>客堂李某某</td><td>' + ui.tag('已归档', 'ok') + '</td><td class="op"><a data-act="toast:已打开处置记录">查看</a></td></tr>';
    h += '<tr><td class="strong mono">GD-2026-0025</td><td>活动人流预警</td><td>涌泉寺活动 峰值 468 / 500，核实为误报</td><td class="num">11-20 11:02</td><td>客堂王某某</td><td>' + ui.tag('已归档', 'ok') + '</td><td class="op"><a data-act="toast:已打开处置记录">查看</a></td></tr>';
    h += '</tbody></table></div></div>';
    return h;
  }};

  window.MODALS.genOrder = function () {
    openForm({
      title: '生成处置工单',
      submit: '生成工单',
      fields: [
        { key: 'src', label: '触发来源', required: true, value: '人流超限告警', span: true },
        { key: 'situation', label: '触发情况', required: true, value: '在场人数超过上限 90%', span: true },
        { key: 'owner', label: '责任人', required: true, value: '客堂张某某' }
      ],
      onSubmit: function (v) { toast('已生成工单，指派给 ' + v.owner + '，状态：待处置'); }
    });
  };
  window.MODALS.assignOrder = function () {
    openForm({
      title: '指派责任人',
      submit: '确认指派',
      fields: [
        { key: 'owner', label: '责任人', required: true, value: '客堂张某某' },
        { key: 'note', label: '处置要求', value: '现场加派人手，按上限分流', span: true }
      ],
      onSubmit: function (v) { toast('已指派给 ' + v.owner + '，状态：处置中'); }
    });
  };
  window.MODALS.closeOrder = function () {
    openForm({
      title: '处置并归档',
      submit: '确认归档',
      fields: [
        { key: 'result', label: '处置结果', required: true, value: '已加派人手分流，峰值后回落', span: true },
        { key: 'owner', label: '责任人', value: '客堂张某某' }
      ],
      onSubmit: function (v) { toast('已归档：' + v.result + '；处置留痕不可删除'); }
    });
  };

  /* 活动统计：本寺全部活动按状态汇总，可按发起人筛选 */
  function statActs() {
    var out = [];
    for (var i = 0; i < DB.activities.length; i++) {
      if (DB.activities[i].templeId === 'JKT-FZ-001') out.push({ a: DB.activities[i], i: i });
    }
    return out;
  }
  P['b-act-stat'] = { plat: 'b', render: function () {
    var all = statActs();
    var cnt = { draft: 0, wait: 0, ready: 0, live: 0, done: 0, reject: 0 };
    for (var k = 0; k < all.length; k++) {
      var key = all[k].a.statusKey;
      if (cnt[key] !== undefined) cnt[key]++;
    }
    var h = ui.pageHead('活动统计', '本寺全部活动的状态汇总，可按发起人查看其发起的活动',
      ui.btn('导出统计', 'exportX:actStat', 'btn-primary'));
    h += '<div class="grid g4" style="margin:14px 0">';
    h += '<div class="metric"><div class="ml">活动总数</div><div class="mv">' + all.length + '<small>场</small></div><div class="mh">含草稿与已结束</div></div>';
    h += '<div class="metric"><div class="ml">已发布</div><div class="mv">' + cnt.live + '<small>场</small></div><div class="mh">小程序展示中</div></div>';
    h += '<div class="metric"><div class="ml">已结束</div><div class="mv">' + cnt.done + '<small>场</small></div><div class="mh">待归档</div></div>';
    h += '<div class="metric warn"><div class="ml">待审核 / 待报备</div><div class="mv">' + (cnt.wait + cnt.ready) + '<small>场</small></div><div class="mh">在民宗审核或待发布</div></div>';
    h += '</div>';

    h += '<div class="card"><div class="card-head"><h3>按发起人查看</h3><span class="hint">点姓名看这个人发起了哪些活动</span></div><div class="card-body">';
    var people = [];
    for (var p = 0; p < all.length; p++) {
      var nm = all[p].a.initiator || '—';
      if (people.indexOf(nm) < 0) people.push(nm);
    }
    var cur = window.__statPerson || '全部';
    h += '<div style="display:flex;gap:8px;flex-wrap:wrap">';
    h += '<span class="chip' + (cur === '全部' ? ' on' : '') + '" data-act="statPerson:全部">全部</span>';
    for (var q = 0; q < people.length; q++) {
      h += '<span class="chip' + (cur === people[q] ? ' on' : '') + '" data-act="statPerson:' + esc(people[q]) + '">' + esc(people[q]) + '</span>';
    }
    h += '</div></div></div>';

    var rows = [];
    for (var r = 0; r < all.length; r++) {
      if (cur !== '全部' && (all[r].a.initiator || '—') !== cur) continue;
      rows.push(all[r]);
    }
    h += '<div class="card"><div class="card-head"><h3>活动列表</h3><span class="hint">' + (cur === '全部' ? '全部发起人' : esc(cur)) + '　共 ' + rows.length + ' 场</span></div><div class="card-body tight">';
    h += '<table class="tbl"><thead><tr><th>活动名称</th><th>发起人</th><th>类型</th><th>举办时间</th><th>状态</th><th></th></tr></thead><tbody>';
    for (var m = 0; m < rows.length; m++) {
      var a2 = rows[m].a;
      h += '<tr><td class="strong">' + esc(a2.name) + '</td><td>' + esc(a2.initiator || '—') + '</td><td>' + esc(a2.type) + '</td>';
      h += '<td class="num">' + esc(a2.startAt) + '</td><td>' + ui.statusTag(a2.status, a2.statusKey) + '</td>';
      h += '<td class="op"><a data-act="openStatAct:' + rows[m].i + '">查看</a></td></tr>';
    }
    if (!rows.length) h += '<tr><td colspan="6" class="small muted">该发起人暂无活动</td></tr>';
    h += '</tbody></table></div></div>';
    return h;
  }};

  P['b-act-stat-detail'] = { plat: 'b', render: function () {
    var idx = window.__statActIdx || 0;
    var a = DB.activities[idx] || DB.activities[0];
    var h = ui.pageHead('活动详情', esc(a.initiator || '—') + ' 发起的活动',
      ui.btn('返回统计', 'go:b-act-stat', 'btn-sm'));
    h += '<div class="card"><div class="card-head"><h3>' + esc(a.name) + '</h3>' + ui.statusTag(a.status, a.statusKey) + '</div><div class="card-body">';
    h += ui.kv([
      ['活动编号', '<span class="mono">' + esc(a.id) + '</span>'],
      ['发起人', esc(a.initiator || '—')],
      ['活动类型', esc(a.type)],
      ['举办时间', esc(a.startAt) + ' - ' + esc(a.endAt)],
      ['举办地点', esc(a.place)],
      ['报名 / 上限', a.enrolled + ' / ' + a.capacity + ' 人'],
      ['是否需要报备', a.needReport ? '是' : '否'],
      ['报备号', '<span class="mono">' + esc(a.reportNo) + '</span>'],
      ['活动说明', esc(a.desc)]
    ]);
    h += '</div></div>';

    var same = [];
    for (var i = 0; i < DB.activities.length; i++) {
      if (DB.activities[i].templeId === 'JKT-FZ-001' && (DB.activities[i].initiator || '—') === (a.initiator || '—')) same.push(DB.activities[i]);
    }
    h += '<div class="card"><div class="card-head"><h3>' + esc(a.initiator || '—') + ' 发起的活动</h3><span class="hint">共 ' + same.length + ' 场</span></div><div class="card-body tight">';
    h += '<table class="tbl"><thead><tr><th>活动名称</th><th>举办时间</th><th>状态</th></tr></thead><tbody>';
    for (var j = 0; j < same.length; j++) {
      h += '<tr><td class="strong">' + esc(same[j].name) + '</td><td class="num">' + esc(same[j].startAt) + '</td><td>' + ui.statusTag(same[j].status, same[j].statusKey) + '</td></tr>';
    }
    h += '</tbody></table></div></div>';
    return h;
  }};
})();

