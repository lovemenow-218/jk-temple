/* B 端 · 寺院运营后台 */
(function () {
  var P = window.PAGES, ui = window.ui, esc = window.esc, DB = window.DB;

  P['b-home'] = { plat: 'b', render: function () {
    var r = window.curRole();
    var isFin = window.can('finance');
    var h = '';
    h += ui.pageHead('工作台', '福州西禅寺　|　' + r.name + '　|　' + DB.meta.date,
      ui.btn('新建活动', 'go:b-act-new', 'btn-primary'));
    h += '<div class="grid g4" style="margin-bottom:14px">';
    h += '<div class="metric acc"><div class="ml">待办事项</div><div class="mv">4<small>项</small></div><div class="mh">报备待提交 1 · 流水待对账 2 · 证照 1</div></div>';
    h += '<div class="metric"><div class="ml">本月活动</div><div class="mv">6<small>场</small></div><div class="mh">已发布 3 · 待发布 1 · 草稿 2</div></div>';
    if (isFin) {
      h += '<div class="metric"><div class="ml">本月功德</div><div class="mv">8.6<small>万元</small></div><div class="mh">较上月 +11.2%</div></div>';
      h += '<div class="metric warn"><div class="ml">待对账</div><div class="mv">2<small>笔</small></div><div class="mh">其中 1 笔为手工登记，需与银行流水核对</div></div>';
    } else {
      h += '<div class="metric" style="opacity:.5"><div class="ml">本月功德 <span class="tag tag-mute">无权限</span></div><div class="mv">—</div><div class="mh">财务数据仅住持与财务可见</div></div>';
      h += '<div class="metric" style="opacity:.5"><div class="ml">待对账 <span class="tag tag-mute">无权限</span></div><div class="mv">—</div><div class="mh">当前身份看不到资金数据</div></div>';
    }
    h += '</div>';

    h += '<div class="row"><div class="col-7">';
    h += '<div class="card"><div class="card-head"><h3>待办</h3><span class="hint">按截止时间排序</span></div><div class="card-body tight">';
    h += '<table class="tbl"><thead><tr><th>事项</th><th>类型</th><th>截止</th><th>状态</th><th></th></tr></thead><tbody>';
    h += '<tr><td class="strong">腊八施粥 · 民俗文化日</td><td>活动报备</td><td class="num">12-19（提前 7 日）</td><td>' + ui.tag('待报备', 'warn') + '</td><td class="op"><a data-act="go:b-act-new">去报备</a></td></tr>';
    h += '<tr><td class="strong">丙午年新春祈福法会</td><td>活动发布</td><td class="num">—</td><td>' + ui.tag('报备已通过 · 待发布', 'info') + '</td><td class="op"><a data-act="publishAct">去发布</a></td></tr>';
    if (isFin) {
      h += '<tr><td class="strong">银转 20261126-0093（500 元）</td><td>流水对账</td><td class="num">11-30</td><td>' + ui.tag('待对账', 'warn') + '</td><td class="op"><a data-act="go:b-ledger">去对账</a></td></tr>';
      h += '<tr><td class="strong">现金解款单 0087（3,860.50 元）</td><td>流水对账</td><td class="num">11-30</td><td>' + ui.tag('待对账', 'warn') + '</td><td class="op"><a data-act="go:b-ledger">去对账</a></td></tr>';
    }
    h += '<tr><td class="strong">宗教活动场所登记证</td><td>证照到期</td><td class="num">2028-06-30</td><td>' + ui.tag('正常', 'ok') + '</td><td class="op"><a data-act="go:b-temple">查看</a></td></tr>';
    h += '</tbody></table></div></div>';

    h += '<div class="card"><div class="card-head"><h3>最近活动</h3><div class="card-actions"><a style="font-size:12.5px;color:var(--accent);cursor:pointer" data-act="go:b-act">全部</a></div></div><div class="card-body tight">';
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
      ui.btn('导出档案', 'exportX') + ui.btn('提交变更', 'submitTemple', 'btn-primary'));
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

    h += '<div class="card"><div class="card-head"><h3>证照材料</h3><span class="hint">' + t.certs.length + ' 项</span><div class="card-actions">' + ui.btn('上传证照', 'toast:一期未开放：上传入口已预留', 'btn-sm') + '</div></div><div class="card-body tight">';
    h += '<table class="tbl"><thead><tr><th>证照名称</th><th>证号</th><th>有效期至</th><th>状态</th><th></th></tr></thead><tbody>';
    for (var i = 0; i < t.certs.length; i++) {
      var c = t.certs[i];
      h += '<tr><td class="strong">' + esc(c.name) + '</td><td class="mono small">' + esc(c.no) + '</td><td class="num">' + esc(c.exp) + '</td><td>' + ui.tag(c.state, 'ok') + '</td><td class="op"><a data-act="toast:一期未开放：证照预览未实现">预览</a></td></tr>';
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
    h += '<div class="card"><div class="card-head"><h3>教职人员</h3><span class="hint">异动留痕</span></div><div class="card-body tight">';
    h += '<table class="tbl compact"><thead><tr><th>姓名</th><th>职务</th><th>状态</th></tr></thead><tbody>';
    for (var k = 0; k < t.staff.length; k++) {
      var s = t.staff[k];
      var ok = s.state.indexOf('在职') >= 0;
      h += '<tr><td class="strong">' + esc(s.name) + '</td><td>' + esc(s.role) + '</td><td>' + ui.tag(s.state, ok ? 'ok' : 'mute') + '</td></tr>';
    }
    h += '</tbody></table></div></div>';
    h += '<div class="card"><div class="card-head"><h3>对公账户</h3></div><div class="card-body">';
    if (window.can('finance')) {
      h += ui.kv([['开户行', '中国银行福州鼓楼支行'], ['账号', '<span class="mono">4188 **** 6621</span>'], ['户名', '福州西禅寺'], ['资金隔离', ui.tag('已隔离 · 平台不代收', 'ok')]]);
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
      var reportCell = a.needReport ? (a.reportNo === '—' ? ui.tag('未提交', 'danger') : ui.tag(a.reportNo, 'ok')) : ui.tag('无需报备', 'mute');
      h += '<tr><td class="strong">' + esc(a.name) + '</td><td>' + esc(a.type) + '</td><td class="num">' + esc(a.startAt) + '</td>';
      h += '<td class="num">' + a.enrolled + ' / ' + a.capacity + '</td><td>' + reportCell + '</td>';
      h += '<td>' + ui.statusTag(a.status, a.statusKey) + '</td>';
      h += '<td class="op"><a data-act="go:b-act-detail">' + (a.statusKey === 'draft' ? '编辑' : '查看') + '</a>' +
        (a.statusKey === 'ready' ? '<a data-act="publishAct">发布</a>' : '') + '</td></tr>';
    }
    h += '</tbody></table></div></div>';
    return h;
  }};

  P['b-act-new'] = { plat: 'b', render: function () {
    var h = '<div class="crumbs"><a style="color:var(--t3);cursor:pointer" data-act="go:b-act">活动与法会</a> / <b>新建活动</b></div>';
    h += ui.pageHead('新建活动', '填写后系统自动判断是否需要事前报备',
      ui.btn('存草稿', 'toast:已保存为草稿') + ui.btn('提交并判断报备', 'reportAct', 'btn-primary'));
    h += '<div class="row"><div class="col-7">';
    h += '<div class="card"><div class="card-head"><h3>活动信息</h3></div><div class="card-body"><div class="form">';
    h += '<div class="field"><label>活动名称<span class="req">*</span></label><input class="input" value="丙午年新春祈福法会"></div>';
    h += '<div class="grid g2" style="gap:14px">';
    h += '<div class="field"><label>活动类型<span class="req">*</span></label><select class="select"><option>法会</option><option>禅修</option><option>民俗活动</option><option>日常法务</option><option>公益慈善</option></select></div>';
    h += '<div class="field"><label>举办场所<span class="req">*</span></label><select class="select"><option>大雄宝殿前广场</option><option>法堂</option><option>山门口</option></select></div>';
    h += '<div class="field"><label>开始时间<span class="req">*</span></label><input class="input" value="2026-12-08 09:00"></div>';
    h += '<div class="field"><label>结束时间<span class="req">*</span></label><input class="input" value="2026-12-08 11:30"></div>';
    h += '<div class="field"><label>预计参加人数<span class="req">*</span></label><input class="input" value="300"></div>';
    h += '<div class="field"><label>是否对外开放报名</label><select class="select"><option>是，小程序开放报名</option><option>否，仅本寺内部</option></select></div>';
    h += '</div>';
    h += '<div class="field"><label>活动内容</label><textarea class="textarea">礼《药师宝忏》，祈愿国泰民安、风调雨顺。</textarea></div>';
    h += '</div></div></div>';

    h += '<div class="card"><div class="card-head"><h3>安全保障</h3><span class="hint">预计 300 人，按中型活动准备</span></div><div class="card-body"><div class="grid g2" style="gap:14px">';
    h += '<div class="field"><label>现场安保人数</label><input class="input" value="8"></div>';
    h += '<div class="field"><label>医疗救护点</label><input class="input" value="山门口 1 处"></div>';
    h += '</div><div class="field" style="margin-top:14px"><label>应急预案</label><textarea class="textarea">已制定踩踏、火情、极端天气三类应急预案。</textarea></div></div></div>';
    h += '</div>';

    h += '<div class="col-5">';
    h += '<div class="card"><div class="card-head"><h3>报备判断</h3><span class="tag tag-warn">需事前报备</span></div><div class="card-body">';
    h += '<div class="alert alert-warn" style="margin-bottom:12px"><span class="ai">!</span><div>按当前填写内容，本场活动<b>需要事前报备</b>。提交后进入民宗局审核队列，审核通过方可发布。</div></div>';
    h += '<div style="font-size:12.5px;line-height:2">';
    h += '<div>判断依据：</div>';
    h += '<div>· 活动类型为<b>法会</b>（宗教活动）</div>';
    h += '<div>· 预计参加人数 <b>300 人</b>（超过 100 人阈值）</div>';
    h += '<div>· 场所为<b>大雄宝殿前广场</b>（室外公共区域）</div>';
    h += '</div>';
    h += '<div class="divider"></div>';
    h += '<div class="small muted">如需调整判断规则（阈值、活动类型清单），由民宗局在监管端统一配置，寺院端不可修改。</div>';
    h += '</div></div>';
    h += '<div class="card"><div class="card-head"><h3>流程预览</h3></div><div class="card-body"><div class="timeline">';
    h += '<div class="tl-item cur"><div class="tt">① 提交事前报备</div><div class="td">当前</div></div>';
    h += '<div class="tl-item"><div class="tt">② 民宗局审核</div><div class="td">一般 1-3 个工作日</div></div>';
    h += '<div class="tl-item"><div class="tt">③ 发布到小程序</div><div class="td">审核通过后自动解锁</div></div>';
    h += '<div class="tl-item"><div class="tt">④ 报名 / 扫码签到</div><div class="td">实时人数上报</div></div>';
    h += '<div class="tl-item"><div class="tt">⑤ 活动台账归档</div><div class="td">结束后自动生成</div></div>';
    h += '</div></div></div>';
    h += '</div></div>';
    return h;
  }};

  P['b-act-detail'] = { plat: 'b', render: function () {
    var a = DB.activities[0];
    var h = '<div class="crumbs"><a style="color:var(--t3);cursor:pointer" data-act="go:b-act">活动与法会</a> / <b>' + esc(a.name) + '</b></div>';
    h += ui.pageHead(a.name, a.id + '　|　' + esc(a.startAt), ui.btn('编辑', 'toast:一期未开放：编辑未实现') + ui.btn('发布到小程序', 'publishAct', 'btn-primary'));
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
    h += '<div class="card"><div class="card-head"><h3>报名情况</h3><span class="hint">已实名信众可报名 · 前 5 条</span></div><div class="card-body tight">';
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

  P['b-sign'] = { plat: 'b', render: function () {
    var h = ui.pageHead('报名与签到', '扫码签到 · 实时人数 · 超限告警',
      ui.btn('导出名单', 'exportX') + ui.btn('打开扫码', 'checkin', 'btn-primary'));
    h += '<div class="grid g3" style="margin-bottom:14px">';
    h += '<div class="metric acc"><div class="ml">已报名</div><div class="mv">186<small>/ 300</small></div><div class="mh">丙午年新春祈福法会</div></div>';
    h += '<div class="metric"><div class="ml">已签到</div><div class="mv">2<small>人</small></div><div class="mh">活动当天 09:03 起签到</div></div>';
    h += '<div class="metric"><div class="ml">实时在场</div><div class="mv">2<small>人</small></div><div class="mh">上限 300，安全</div></div>';
    h += '</div>';
    h += '<div class="card"><div class="card-head"><h3>报名名单</h3><span class="hint">186 条，显示前 5 条</span><div class="card-actions"><span class="tag tag-mute">已实名筛选项</span></div></div><div class="card-body tight">';
    h += '<table class="tbl"><thead><tr><th>姓名</th><th>手机</th><th>实名</th><th>报名时间</th><th>签到时间</th><th>状态</th></tr></thead><tbody>';
    for (var i = 0; i < DB.enrollments.length; i++) {
      var e = DB.enrollments[i];
      h += '<tr><td class="strong">' + esc(e.name) + '</td><td class="mono small">' + esc(e.phone) + '</td><td>' + ui.tag('已实名', 'ok') + '</td><td class="num">' + esc(e.at) + '</td><td class="num">' + esc(e.checkAt) + '</td><td>' + ui.tag(e.checked ? '已签到' : '未签到', e.checked ? 'ok' : 'mute') + '</td></tr>';
    }
    h += '</tbody></table></div></div>';
    h += '<div class="alert alert-info" style="margin-top:14px"><span class="ai">i</span><div><b>防重复计数：</b>同一用户同一活动只计一次签到；二维码 30 秒刷新一次，防止截图转发。人数超上限 90% 时自动向寺院负责人与辖区网格员双向推送预警。</div></div>';
    return h;
  }};

  P['b-ledger'] = { plat: 'b', perm: 'finance', render: function () {
    var h = ui.pageHead('功德台账', '电子功德簿　|　平台不代收、不沉淀资金',
      ui.btn('导入银行流水', 'toast:一期未开放：支持模板导入') + ui.btn('登记一笔', 'saveLedger', 'btn-primary'));
    h += '<div class="alert alert-info"><span class="ai">i</span><div><b>资金不进平台。</b>信众的布施直接进入寺院对公账户或线下功德箱，本系统只做<b>记账与对账</b>，不提供在线收款、不做资金归集。</div></div>';
    h += '<div class="grid g4" style="margin:14px 0">';
    h += '<div class="metric"><div class="ml">本月合计</div><div class="mv">8.6<small>万元</small></div><div class="mh">较上月 +11.2%</div></div>';
    h += '<div class="metric"><div class="ml">本月笔数</div><div class="mv">142<small>笔</small></div><div class="mh">日均 5.3 笔</div></div>';
    h += '<div class="metric"><div class="ml">笔均</div><div class="mv">605<small>元</small></div><div class="mh">含 1 笔 1.2 万元随喜</div></div>';
    h += '<div class="metric warn"><div class="ml">待对账</div><div class="mv">2<small>笔</small></div><div class="mh">需与银行流水核对</div></div>';
    h += '</div>';
    h += '<div class="card"><div class="card-head"><h3>流水明细</h3><span class="hint">' + DB.ledgers.length + ' 笔（示例数据）</span><div class="card-actions">' + ui.btn('按月导出', 'exportX', 'btn-sm') + '</div></div><div class="card-body tight">';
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
    var h = ui.pageHead('月度报表', '自动汇总，一键上报民宗局', ui.btn('生成本月报表', 'exportX', 'btn-primary'));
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

  P['b-asset'] = { plat: 'b', perm: 'asset', render: function () {
    var h = ui.pageHead('物资资产', '出入库登记　|　二期功能，本期仅占位');
    h += '<div class="card"><div class="card-body"><div class="empty"><div class="ei">·</div>物资资产模块属于<b>二期</b>，一期不做。<br><span class="small">保留入口是为了说明"我们知道有这块"，避免会上被当成遗漏。</span></div></div></div>';
    return h;
  }};

  P['b-staff'] = { plat: 'b', render: function () {
    var t = DB.temples[0];
    var h = ui.pageHead('人员备案', '教职人员异动需报备，留痕可追溯',
      ui.btn('新增人员', 'toast:一期未开放：新增未实现', 'btn-primary'));
    h += '<div class="card"><div class="card-head"><h3>教职人员</h3><span class="hint">' + t.staff.length + ' 人</span></div><div class="card-body tight">';
    h += '<table class="tbl"><thead><tr><th>姓名</th><th>职务</th><th>教职人员证号</th><th>状态</th><th>异动时间</th><th></th></tr></thead><tbody>';
    for (var i = 0; i < t.staff.length; i++) {
      var s = t.staff[i];
      var ok = s.state.indexOf('在职') >= 0;
      h += '<tr><td class="strong">' + esc(s.name) + '</td><td>' + esc(s.role) + '</td><td class="mono small">' + esc(s.cert) + '</td><td>' + ui.tag(s.state, ok ? 'ok' : 'mute') + '</td><td class="num">' + (ok ? '—' : '2026-10-12') + '</td><td class="op"><a data-act="toast:一期未开放：异动报备流程未实现">异动</a></td></tr>';
    }
    h += '</tbody></table></div></div>';
    h += '<div class="alert alert-info" style="margin-top:14px"><span class="ai">i</span><div>人员离寺、调入、职务变更均需在系统中登记，系统自动同步至民宗监管端。这是"异动留痕"的最小实现——<b>不做考勤，只做变化</b>。</div></div>';
    return h;
  }};

  /* ============ 系统管理：横幅 / 权限 / 角色 / 菜单 ============ */
  P['b-banner'] = { plat: 'b', perm: 'banner', render: function () {
    var rows = [
      { id: 'BN-01', pos: '小程序首页主图', size: '1080×540（2:1）', img: 'xcs-1.jpg', page: '首页 · 顶部', from: '2026-11-01', to: '2026-12-31', by: '客堂 · 释某某', st: '已上架', k: 'done' },
      { id: 'BN-02', pos: '小程序首页主图', size: '1080×540（2:1）', img: 'xcs-2.jpg', page: '首页 · 顶部', from: '2026-11-01', to: '2026-12-31', by: '客堂 · 释某某', st: '已上架', k: 'done' },
      { id: 'BN-03', pos: '活动封面', size: '750×420', img: '—', page: '活动详情 · 顶部', from: '2026-12-10', to: '2026-12-20', by: '客堂 · 释某某', st: '待审核', k: 'wait' },
      { id: 'BN-04', pos: '寺院介绍 · 建筑图', size: '750×500', img: '—', page: '寺院介绍', from: '—', to: '—', by: '客堂', st: '草稿', k: 'draft' }
    ];
    var h = ui.pageHead('横幅管理', '小程序端所有可换的图都在这里配：主图、活动封面、寺院照片',
      ui.btn('新增横幅', 'toast:一期未开放：上传与审核在二期', 'btn-primary'));
    h += '<div class="alert alert-info" style="margin-bottom:14px"><span class="ai">i</span><div>尺寸按位置固定，<b>传错比例的图会被裁掉</b>，所以每个位置都写明比例与像素。上架前需审核：宗教题材图片由客堂初审、住持终审，<b>审核记录留痕</b>。</div></div>';
    h += '<div class="card"><div class="card-head"><h3>横幅位</h3><span class="hint">按位置分组，同一位置可挂多条，按排序轮播</span></div><div class="card-body tight">';
    h += '<table class="tbl"><thead><tr><th>编号</th><th>位置</th><th>尺寸</th><th>图片</th><th>投放页</th><th>起止</th><th>提交人</th><th>状态</th><th></th></tr></thead><tbody>';
    for (var i = 0; i < rows.length; i++) {
      var r = rows[i];
      h += '<tr><td class="mono small">' + r.id + '</td><td class="strong">' + esc(r.pos) + '</td><td class="num">' + r.size + '</td><td class="small">' + esc(r.img) + '</td><td>' + esc(r.page) + '</td><td class="num small">' + r.from + (r.to !== '—' ? ' ~ ' + r.to : '') + '</td><td>' + esc(r.by) + '</td><td>' + ui.statusTag(r.st, r.k) + '</td><td class="op"><a data-act="toast:一期未开放：编辑与排序在二期">编辑</a></td></tr>';
    }
    h += '</tbody></table></div></div>';
    h += '<div class="card" style="margin-top:14px"><div class="card-head"><h3>小程序端主图预览</h3><span class="hint">150px 高 · 2:1 · 两图轮播</span></div><div class="card-body"><div style="display:flex;gap:14px;flex-wrap:wrap">';
    h += '<div style="width:210px;border-radius:8px;overflow:hidden;border:1px solid var(--line)"><img src="img/xcs-1.jpg" style="width:100%;height:105px;object-fit:cover;object-position:center 38%;display:block"></div>';
    h += '<div style="width:210px;border-radius:8px;overflow:hidden;border:1px solid var(--line)"><img src="img/xcs-2.jpg" style="width:100%;height:105px;object-fit:cover;display:block"></div>';
    h += '</div><div class="small" style="color:var(--t3);margin-top:10px">实际渲染 150px 高；这里按 210×105 等比缩略预览。<b>图再大也不加高</b>——banner 高过 150px，首屏就只剩图。</div></div></div>';
    return h;
  }};

  P['b-perm'] = { plat: 'b', perm: 'admin', render: function () {
    var h = ui.pageHead('权限管理', '功能点 × 角色：勾选即授权，改完立即生效',
      ui.btn('保存', 'toast:已保存（示例）', 'btn-primary') + ui.btn('重置', 'toast:已恢复默认', ''));
    var roles = ['住持', '财务', '客堂', '物资', '教职'];
    var groups = [
      { g: '本寺', pts: [['寺院档案 · 查看', [1,1,1,1,1]], ['寺院档案 · 编辑', [1,0,0,0,0]]] },
      { g: '法务', pts: [['活动 · 新建与发布', [1,0,1,0,0]], ['报名与签到 · 查看名单', [1,0,1,0,0]], ['报名与签到 · 导出', [1,0,0,0,0]]] },
      { g: '财务', pts: [['功德台账 · 查看', [1,1,0,0,0]], ['功德台账 · 对账', [1,1,0,0,0]], ['月度报表 · 查看', [1,1,0,0,0]]] },
      { g: '其他', pts: [['物资资产', [1,0,0,1,0]], ['人员备案 · 查看', [1,0,0,0,1]], ['人员备案 · 异动登记', [1,0,0,0,0]]] },
      { g: '系统管理', pts: [['横幅管理', [1,0,1,0,0]], ['权限管理', [1,0,0,0,0]], ['角色管理', [1,0,0,0,0]], ['菜单管理', [1,0,0,0,0]]] }
    ];
    h += '<div class="alert alert-info" style="margin-bottom:14px"><span class="ai">i</span><div><b>「看不到」比「点不动」干净</b>：没有权限的功能点，菜单直接不出现，页面地址也被拦截。财务数据是硬边界——客堂、教职人员无论如何都看不到。</div></div>';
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
          h += '<td style="text-align:center"><span class="chk' + (on ? ' on' : '') + '">' + (on ? '✓' : '') + '</span></td>';
        }
        h += '</tr>';
      }
    }
    h += '</tbody></table></div></div>';
    return h;
  }};

  P['b-role'] = { plat: 'b', perm: 'admin', render: function () {
    var rs = [
      { id: 'R-01', name: '住持 / 场所负责人', n: 1, scope: '全部数据', desc: '可审批内部事项、查看全部资金与报表', st: '启用' },
      { id: 'R-02', name: '财务', n: 1, scope: '财务数据', desc: '台账、对账、月度报表；不能改活动', st: '启用' },
      { id: 'R-03', name: '客堂', n: 2, scope: '法务数据', desc: '活动、报名、签到、横幅；看不到财务', st: '启用' },
      { id: 'R-04', name: '物资管理员', n: 1, scope: '资产数据', desc: '物资出入库（二期功能，本期占位）', st: '启用' },
      { id: 'R-05', name: '教职人员', n: 12, scope: '本人信息', desc: '只看本人信息与法务安排', st: '启用' }
    ];
    var h = ui.pageHead('角色管理', '角色决定能看见哪些菜单；人跟着岗位走，岗位变了改角色即可',
      ui.btn('新增角色', 'toast:一期未开放：新增角色在二期', 'btn-primary'));
    h += '<div class="card"><div class="card-body tight"><table class="tbl"><thead><tr><th>编号</th><th>角色</th><th>人数</th><th>数据范围</th><th>说明</th><th>状态</th><th></th></tr></thead><tbody>';
    for (var i = 0; i < rs.length; i++) {
      var r = rs[i];
      h += '<tr><td class="mono small">' + r.id + '</td><td class="strong">' + esc(r.name) + '</td><td class="num">' + r.n + '</td><td>' + esc(r.scope) + '</td><td class="small">' + esc(r.desc) + '</td><td>' + ui.tag(r.st, 'ok') + '</td><td class="op"><a data-act="toast:一期未开放：角色编辑在二期">编辑</a> <a data-act="toast:一期未开放：权限矩阵见「权限管理」">授权</a></td></tr>';
    }
    h += '</tbody></table></div></div>';
    h += '<div class="alert alert-info" style="margin-top:14px"><span class="ai">i</span><div>角色是<b>预置的固定岗位</b>，一期不做自定义角色——自定义角色会让权限变得没人说得清。岗位对不上时，先改人，不改系统。</div></div>';
    return h;
  }};

  P['b-menu'] = { plat: 'b', perm: 'admin', render: function () {
    var groups = [
      { g: '本寺', items: [['工作台', 'b-home', '默认', '启用'], ['寺院档案', 'b-temple', '', '启用']] },
      { g: '法务', items: [['活动与法会', 'b-act', '', '启用'], ['报名与签到', 'b-sign', '', '启用']] },
      { g: '财务', items: [['功德台账', 'b-ledger', '需 finance 权限', '启用'], ['月度报表', 'b-report', '需 finance 权限', '启用']] },
      { g: '其他', items: [['物资资产', 'b-asset', '需 asset 权限 · 二期', '启用'], ['人员备案', 'b-staff', '', '启用']] },
      { g: '系统管理', items: [['横幅管理', 'b-banner', '需 banner 权限', '启用'], ['权限管理', 'b-perm', '需 admin 权限', '启用'], ['角色管理', 'b-role', '需 admin 权限', '启用'], ['菜单管理', 'b-menu', '需 admin 权限', '启用']] }
    ];
    var h = ui.pageHead('菜单管理', '一级分组 + 二级菜单；排序、显隐、权限点都在这里配',
      ui.btn('新增菜单', 'toast:一期未开放：新增菜单在二期', 'btn-primary'));
    h += '<div class="card"><div class="card-body tight"><table class="tbl"><thead><tr><th>一级分组</th><th>二级菜单</th><th>页面 ID</th><th>权限点</th><th>状态</th><th>排序</th><th></th></tr></thead><tbody>';
    var order = 1;
    for (var i = 0; i < groups.length; i++) {
      var gr = groups[i];
      for (var j = 0; j < gr.items.length; j++) {
        var it = gr.items[j];
        h += '<tr><td>' + (j === 0 ? '<span class="strong">' + gr.g + '</span>' : '') + '</td><td class="strong">' + esc(it[0]) + '</td><td class="mono small">' + it[1] + '</td><td class="small">' + (it[2] || '—') + '</td><td>' + ui.tag(it[3], 'ok') + '</td><td class="num">' + (order++) + '</td><td class="op"><a data-act="toast:一期未开放：拖拽排序在二期">排序</a> <a data-act="toast:一期未开放：显隐开关在二期">显隐</a></td></tr>';
      }
    }
    h += '</tbody></table></div></div>';
    h += '<div class="alert alert-info" style="margin-top:14px"><span class="ai">i</span><div>菜单<b>只配显隐和权限点，不改业务逻辑</b>。页面本身在代码里，配置层不给改页面的能力——那是二次开发，不是配置。</div></div>';
    return h;
  }};
})();
