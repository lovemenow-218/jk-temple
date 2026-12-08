/* G 端民宗监管后台 */
(function () {
  var P = window.PAGES, ui = window.ui, esc = window.esc, DB = window.DB;

  P['g-home'] = { plat: 'g', render: function () {
    var g = DB.gov;
    var h = '';
    h += ui.pageHead('监管工作台', '福州市鼓楼区　|　2026-11-27 星期五', 
      ui.btn('导出今日快报', 'exportX:todayBrief') + ui.btn('新建检查任务', 'modal:newTask', 'btn-primary'));

    h += '<div class="grid g4" style="margin-bottom:14px">';
    h += '<div class="metric acc"><div class="ml">纳管寺院</div><div class="mv">' + g.templesDone + '<small>/ ' + g.temples + ' 家</small></div><div class="mh">待审核 2 家，已退回 1 家</div></div>';
    h += '<div class="metric"><div class="ml">本月活动</div><div class="mv">' + g.acts + '<small>场</small></div><div class="mh">待审核报备 1 场，进行中 5 场</div></div>';
    h += '<div class="metric warn"><div class="ml">待处置预警</div><div class="mv">' + g.warn + '<small>条</small></div><div class="mh">其中资金类 1 条（大额异动）</div></div>';
    h += '<div class="metric"><div class="ml">本月功德资金</div><div class="mv">' + (g.cashMonth / 10000).toFixed(1) + '<small>万元</small></div><div class="mh">各寺上报台账合计</div></div>';
    h += '</div>';

    h += '<div class="row"><div class="col-7">';
    h += '<div class="card"><div class="card-head"><h3>待我处理</h3></div><div class="card-body tight">';
    h += '<table class="tbl"><thead><tr><th>事项</th><th>来源</th><th>提交时间</th><th>状态</th><th></th></tr></thead><tbody>';
    var _tk = window.__tasks || [];
    for (var _i = 0; _i < _tk.length; _i++) {
      var _t = _tk[_i];
      h += '<tr><td class="strong">' + esc(_t.temple) + ' ' + esc(_t.type) + '检查</td><td>' + esc(_t.temple) +
        '</td><td class="num">' + esc(_t.date.slice(5)) + '</td><td>' + ui.tag('待检查', 'info') +
        '</td><td class="op"><a data-act="toast:检查任务编号 JKT-CHK-' + (1000 + _i) + '">查看</a></td></tr>';
    }
    h += '<tr><td class="strong">药师佛圣诞祈福法会事前报备</td><td>福州西禅寺</td><td class="num">11-25 18:00</td><td>' + ui.tag('待审核', 'warn') + '</td><td class="op"><a data-act="openGAct:6">审核</a></td></tr>';
    h += '<tr><td class="strong">福州开元寺场所档案核验</td><td>福州开元寺</td><td class="num">11-26 16:40</td><td>' + ui.tag('待审核', 'warn') + '</td><td class="op"><a data-act="go:g-temple-detail">核验</a></td></tr>';
    h += '<tr><td class="strong">大额资金异动预警（5 万元）</td><td>福州西禅寺</td><td class="num">11-24 18:02</td><td>' + ui.tag('待处置', 'danger') + '</td><td class="op"><a data-act="go:g-warn">处置</a></td></tr>';
    h += '<tr><td class="strong">腊八施粥民俗活动报备</td><td>福州西禅寺</td><td class="num">—</td><td>' + ui.tag('寺院未提交', 'mute') + '</td><td class="op"><a data-act="toast:已向寺院发送催办提醒">催办</a></td></tr>';
    h += '</tbody></table></div></div>';

    h += '<div class="card"><div class="card-head"><h3>辖区动态</h3></div><div class="card-body">';
    h += '<div class="timeline">';
    h += '<div class="tl-item done"><div class="tt">福州涌泉寺 盂兰盆法会 已归档</div><div class="td">11-20 11:00　实到 468 人 / 上限 500 人　无异常　<a style="color:var(--accent);cursor:pointer" data-act="go:g-archive">查看台账</a></div></div>';
    h += '<div class="tl-item done"><div class="tt">福州西禅寺 场所档案 核验通过</div><div class="td">11-20 15:22　核验人：李某某　电子档案号 JKT-FZ-001</div></div>';
    h += '<div class="tl-item cur"><div class="tt">福州西禅寺 新春祈福法会 报备待审</div><div class="td">11-25 10:12　已等待 49 小时</div></div>';
    h += '<div class="tl-item"><div class="tt">福州地藏寺 场所档案 已退回</div><div class="td">11-24 09:30　原因：消防验收意见书缺失</div></div>';
    h += '</div></div></div>';
    h += '</div>';

    h += '<div class="col-5">';
    h += '<div class="card"><div class="card-head"><h3>报备审核时效</h3><span class="hint">本月</span></div><div class="card-body">';
    h += '<div class="kv"><div class="k">平均响应</div><div class="v">6.4 小时</div><div class="k">最长等待</div><div class="v" style="color:#c25f00">49 小时（西禅寺新春祈福法会）</div><div class="k">超 24h 未审</div><div class="v">1 件</div><div class="k">本月通过率</div><div class="v">92%（23 报 21 过 2 退）</div></div>';
    h += '</div></div>';
    h += '<div class="card"><div class="card-head"><h3>本月上报事项</h3></div><div class="card-body">';
    h += '<div class="kv"><div class="k">应报</div><div class="v">23 场活动</div><div class="k">已报</div><div class="v">20 场（87%）</div><div class="k">未报</div><div class="v" style="color:#cb2634">3 场</div><div class="k">说明</div><div class="v small muted">未报的 3 场均为"无需报备"类型，系统自动标注，不构成违规。</div></div>';
    h += '</div></div>';
    h += '</div></div>';
    return h;
  }};

  P['g-map'] = { plat: 'g', render: function () {
    var h = ui.pageHead('辖区总览', '福州市 10 家试点寺院分布与状态');
    h += '<div class="card"><div class="card-body tight"><div class="ph" style="height:300px;border:0;border-radius:0">辖区地图</div></div></div>';
    h += '<div class="grid g3" style="margin-top:14px">';
    var ds = [{ n: '鼓楼区', t: 4, a: 9 }, { n: '晋安区', t: 3, a: 7 }, { n: '台江区', t: 2, a: 4 }, { n: '仓山区', t: 1, a: 3 }];
    for (var i = 0; i < ds.length; i++) {
      h += '<div class="card"><div class="card-body"><div style="font-size:15px;font-weight:600">' + ds[i].n + '</div><div class="small muted" style="margin-top:6px">纳管寺院 ' + ds[i].t + ' 家，本月活动 ' + ds[i].a + ' 场</div></div></div>';
    }
    h += '</div>';
    return h;
  }};

  /* 设备预警：监管端只读，接告警、看处置留痕，不维护设备、不看监控画面 */
  P['g-device'] = { plat: 'g', render: function () {
    var all = DB.devices || [];
    var onN = 0, offN = 0, badN = 0, alarms = [], doneN = 0;
    for (var i = 0; i < all.length; i++) {
      var d = all[i];
      if (d.status === '在线') onN++;
      else if (d.status === '离线') offN++;
      else badN++;
      for (var j = 0; j < d.alarms.length; j++) {
        alarms.push({ d: d, a: d.alarms[j] });
        if (d.alarms[j].state === '已处置') doneN++;
      }
    }
    alarms.sort(function (x, y) { return x.a.state === y.a.state ? 0 : (x.a.state === '待处置' ? -1 : 1); });
    var rate = all.length ? (onN / all.length * 100).toFixed(1) : '0.0';
    var h = ui.pageHead('设备预警', '辖区设备告警接收与处置留痕　|　只读',
      ui.btn('导出设备台账', 'exportX:deviceLedger'));
    h += '<div class="grid g4" style="margin-bottom:14px">';
    h += '<div class="metric acc"><div class="ml">接入设备</div><div class="mv">' + all.length + '<small>台</small></div><div class="mh">覆盖 ' + (all.length ? '3' : '0') + ' 家寺院</div></div>';
    h += '<div class="metric"><div class="ml">在线率</div><div class="mv">' + rate + '<small>%</small></div><div class="mh">在线 ' + onN + ' 台</div></div>';
    h += '<div class="metric warn"><div class="ml">离线设备</div><div class="mv">' + offN + '<small>台</small></div></div>';
    h += '<div class="metric"><div class="ml">故障设备</div><div class="mv">' + badN + '<small>台</small></div></div>';
    h += '</div>';

    h += '<div class="row"><div class="col-7">';
    h += '<div class="card"><div class="card-head"><h3>设备台账</h3><span class="hint">全区 ' + all.length + ' 台</span></div><div class="card-body tight">';
    h += '<table class="tbl"><thead><tr><th>设备编号</th><th>寺院</th><th>类型</th><th>安装位置</th><th>状态</th><th>最后上报</th></tr></thead><tbody>';
    for (var k = 0; k < all.length; k++) {
      var x = all[k];
      var st = x.status === '在线' ? 'ok' : (x.status === '离线' ? 'warn' : 'danger');
      h += '<tr><td class="mono small">' + esc(x.id) + '</td><td>' + esc(x.temple) + '</td><td>' + esc(x.type) +
        '</td><td class="small">' + esc(x.loc) + '</td><td>' + ui.tag(x.status, st) +
        '</td><td class="num small">' + esc(x.last) + '</td></tr>';
    }
    h += '</tbody></table></div></div>';
    h += '</div><div class="col-5">';
    h += '<div class="card"><div class="card-head"><h3>告警与处置留痕</h3><span class="hint">待处置 ' + alarms.length + ' / 已处置 ' + doneN + '</span></div><div class="card-body tight">';
    h += '<table class="tbl"><thead><tr><th>寺院</th><th>告警</th><th>状态</th><th>处置留痕</th></tr></thead><tbody>';
    if (!alarms.length) h += '<tr><td colspan="4" class="small muted">暂无告警记录</td></tr>';
    for (var m = 0; m < alarms.length; m++) {
      var a = alarms[m].a;
      var trace = a.state === '已处置' ? esc(a.doneAt || '—') + '<br><span class="muted">' + esc(a.by || '寺院处置') + '</span>' : '<span class="muted">待寺院处置</span>';
      h += '<tr><td class="small">' + esc(alarms[m].d.temple) + '</td><td class="small">' + esc(a.text) +
        '</td><td>' + ui.tag(a.state, a.state === '已处置' ? 'ok' : 'warn') + '</td><td class="small">' + trace + '</td></tr>';
    }
    h += '</tbody></table></div></div>';
    h += '<div class="card" style="margin-top:14px"><div class="card-head"><h3>按类型分布</h3></div><div class="card-body"><div class="kv">';
    var cnt = {};
    for (var q = 0; q < all.length; q++) cnt[all[q].type] = (cnt[all[q].type] || 0) + 1;
    h += '<div class="k">人流计数</div><div class="v">' + (cnt['人流计数'] || 0) + ' 台</div>';
    h += '<div class="k">消防监测</div><div class="v">' + (cnt['消防监测'] || 0) + ' 台</div>';
    h += '</div></div></div>';
    h += '</div></div>';
    return h;
  }};

  P['g-temple'] = { plat: 'g', render: function () {
    var h = ui.pageHead('寺院档案核验', '一寺一档：证照、建筑、教职人员三类底数',
      ui.btn('导出寺院名录', 'exportX:templeList'));
    var waitT = 0;
    for (var w = 0; w < DB.temples.length; w++) if (DB.temples[w].statusKey === 'wait') waitT++;
    h += '<div class="card"><div class="card-head"><h3>待审核 ' + waitT + '</h3></div><div class="card-body tight">';
    h += '<table class="tbl"><thead><tr><th>寺院</th><th>所属辖区</th><th>级别</th><th>提交时间</th><th>证照</th><th>状态</th><th></th></tr></thead><tbody>';
    for (var i = 0; i < DB.temples.length; i++) {
      var t = DB.temples[i];
      h += '<tr><td class="strong">' + esc(t.name) + '</td><td>' + esc(t.district) + '</td><td>' + esc(t.grade) + '</td><td class="num">' + esc(t.registeredAt) + '</td>';
      h += '<td>' + t.certs.length + ' 项' + (t.statusKey === 'reject' ? ' ' + ui.tag('1 项缺失', 'danger') : '') + '</td>';
      h += '<td>' + ui.statusTag(t.status, t.statusKey) + '</td>';
      h += '<td class="op"><a data-act="go:g-temple-detail">查看</a></td></tr>';
    }
    h += '</tbody></table></div></div>';
    return h;
  }};

  window.MODALS.uploadCert = function () {
    var t = DB.temples[0];
    openUpload({
      title: '上传证照',
      label: '证照扫描件（PDF 或图片）',
      accept: '.pdf,.jpg,.jpeg,.png',
      required: true,
      submit: '上传并提交核验',
      placeholder: '如：2026 年度消防检查记录',
      extraFields: [
        { key: 'cname', label: '证照名称', required: true, value: '', placeholder: '如：建设工程消防验收意见书' },
        { key: 'cno', label: '证号', required: true, value: '', placeholder: '按证照原文填写' },
        { key: 'cexp', label: '有效期至', type: 'date', value: '2030-12-31' }
      ],
      onSubmit: function (v) {
        t.certs.push({ name: v.cname, no: v.cno, exp: v.cexp || '长期', state: '待核验' });
        closeModal();
        toast('已上传「' + v.cname + '」，等待民宗局核验');
        if (window.APP.state.page === 'g-temple-detail') window.APP.render();
      }
    });
  };

  window.MODALS.certPreview = function (node) {
    var t = DB.temples[0];
    var idx = parseInt(node.getAttribute('data-idx'), 10);
    var c = t.certs[idx];
    if (!c) return;
    var html = '<div style="border:1px solid var(--line);border-radius:8px;background:#fafbfc;' +
      'padding:38px 20px;text-align:center;margin-bottom:16px">' +
      '<div style="font-size:34px;color:var(--t4);line-height:1">▤</div>' +
      '<div class="small muted" style="margin-top:8px">' + esc(c.name) + ' 扫描件</div></div>' +
      '<div class="kv">' +
      '<div class="k">证照名称</div><div class="v">' + esc(c.name) + '</div>' +
      '<div class="k">证号</div><div class="v mono">' + esc(c.no) + '</div>' +
      '<div class="k">有效期至</div><div class="v">' + esc(c.exp) + '</div>' +
      '<div class="k">状态</div><div class="v">' + ui.tag(c.state, c.state === '有效' ? 'ok' : 'warn') + '</div>' +
      '<div class="k">所属寺院</div><div class="v">' + esc(t.name) + '（' + t.id + '）</div>' +
      '</div>';
    openPreview({ title: '证照预览', html: html, width: 520 });
  };

  window.MODALS.approveTemple = function () {
    var t = DB.temples[2];
    var html = '<div class="kv">' +
      '<div class="k">场所名称</div><div class="v">' + esc(t.name) + '</div>' +
      '<div class="k">场所编号</div><div class="v mono">' + t.id + '</div>' +
      '<div class="k">所在地</div><div class="v">' + esc(t.district) + '</div>' +
      '<div class="k">证照材料</div><div class="v">' + t.certs.length + ' 项，均已核对</div>' +
      '</div>';
    openConfirm({
      title: '核验通过并纳管',
      hint: '通过后生成电子档案，该寺编号将作为活动报备、资金台账、安全管理等模块的唯一标识。',
      html: html,
      submit: '确认通过',
      onSubmit: function () {
        t.status = '已纳管';
        t.statusKey = 'done';
        t.registeredAt = '2026-11-27';
        t.verifiedBy = '福州市民宗局李某某';
        closeModal();
        toast('已核验通过，电子档案已生成并纳管');
        if (window.APP.state.page === 'g-temple-detail' || window.APP.state.page === 'g-temple') window.APP.render();
      }
    });
  };

  window.MODALS.rejectTemple = function () {
    openForm({
      title: '退回补充材料',
      submit: '确认退回',
      fields: [
        { key: 'reason', label: '退回原因', type: 'select', required: true, span: true,
          opts: ['证照缺失或不清晰', '消防验收意见书过期', '负责人信息与登记证不一致', '建筑安全材料不完整'], value: '证照缺失或不清晰' },
        { key: 'note', label: '具体说明', type: 'textarea', value: '', placeholder: '写清缺哪一项、要求什么时候补齐' }
      ],
      onSubmit: function (v) {
        var t = DB.temples[2];
        t.status = '已退回';
        t.statusKey = 'reject';
        t.rejectReason = v.reason;
        closeModal();
        toast('已退回，已通知寺院补充「' + v.reason + '」');
        if (window.APP.state.page === 'g-temple-detail' || window.APP.state.page === 'g-temple') window.APP.render();
      }
    });
  };

  window.MODALS.rejectAct = function () {
    var a = DB.activities[window.__gActIdx || 0];
    openForm({
      title: '退回报备',
      submit: '确认退回',
      fields: [
        { key: 'reason', label: '退回原因', type: 'select', required: true, span: true,
          opts: ['安全保障方案不完整', '活动方案与实际不符', '场所证明材料过期', '负责人承诺书缺签字'], value: '安全保障方案不完整' },
        { key: 'mats', label: '需补充的材料', type: 'checks', required: true, span: true,
          opts: ['活动方案', '安全保障方案', '场所证明材料', '负责人承诺书'], value: ['安全保障方案'] },
        { key: 'note', label: '具体说明', type: 'textarea', value: '', placeholder: '写清哪份材料缺什么、要求什么时候补齐' }
      ],
      onSubmit: function (v) {
        a.status = '已退回'; a.statusKey = 'reject';
        a.rejectReason = v.reason; a.rejectMats = v.mats;
        a.rejectAt = '2026-11-27 15:30';
        closeModal();
        toast('已退回，已通知寺院补充「' + (v.mats || []).join('、') + '」');
        if (window.APP && window.APP.state.page === 'g-act-detail') window.APP.render();
      }
    });
  };

  P['g-temple-detail'] = { plat: 'g', render: function () {
    var t = DB.temples[2];
    var h = '<div class="crumbs"><a style="color:var(--t3);cursor:pointer" data-act="go:g-temple">寺院档案核验</a> / <b>' + esc(t.name) + '</b></div>';
    h += ui.pageHead(t.name, t.id + '　|　' + t.district + '　|　' + t.grade,
      ui.btn('退回补充', 'modal:rejectTemple') + ui.btn('核验通过并纳管', 'modal:approveTemple', 'btn-primary'));
    h += '<div class="row"><div class="col-7">';
    h += '<div class="card"><div class="card-head"><h3>基本信息</h3></div><div class="card-body">';
    h += ui.kv([['场所名称', esc(t.name)], ['场所编号', '<span class="mono">' + t.id + '</span>'], ['所属辖区', esc(t.district)],
      ['场所地址', esc(t.addr)], ['负责人', esc(t.legal) + '　' + esc(t.legalPhone)], ['始建年代', esc(t.founded)],
      ['占地面积', esc(t.area)], ['场所级别', '<span class="tag tag-purple">' + esc(t.grade) + '</span>']]);
    h += '</div></div>';
    h += '<div class="card"><div class="card-head"><h3>证照材料</h3><span class="hint">' + t.certs.length + ' 项</span></div><div class="card-body tight">';
    h += '<table class="tbl compact"><thead><tr><th>证照名称</th><th>证号</th><th>有效期至</th><th>状态</th></tr></thead><tbody>';
    for (var i = 0; i < t.certs.length; i++) {
      var c = t.certs[i];
      h += '<tr><td class="strong">' + esc(c.name) + '</td><td class="mono">' + esc(c.no) + '</td><td class="num">' + esc(c.exp) + '</td><td>' + ui.tag(c.state, 'ok') + '</td></tr>';
    }
    h += '</tbody></table></div></div>';
    h += '</div>';

    h += '<div class="col-5">';
    h += '<div class="card"><div class="card-head"><h3>核验清单</h3></div><div class="card-body">';
    h += '<div style="font-size:13px;line-height:2.1">';
    h += '<div>✓ 宗教活动场所登记证　' + ui.tag('已核', 'ok') + '</div>';
    h += '<div>✓ 统一社会信用代码证　' + ui.tag('已核', 'ok') + '</div>';
    h += '<div>✓ 场所主要负责人身份　' + ui.tag('已核', 'ok') + '</div>';
    h += '<div>✓ 建筑安全与消防材料　' + ui.tag('已核', 'ok') + '</div>';
    h += '</div>';
    h += '</div></div>';
    h += '<div class="card"><div class="card-head"><h3>办理轨迹</h3></div><div class="card-body"><div class="timeline">';
    h += '<div class="tl-item done"><div class="tt">寺院提交档案</div><div class="td">2026-11-26 16:40　提交人：释某某（住持）</div></div>';
    h += '<div class="tl-item cur"><div class="tt">民宗局核验中</div><div class="td">当前节点　办理人：李某某</div></div>';
    h += '<div class="tl-item"><div class="tt">生成电子档案并纳管</div><div class="td">待完成</div></div>';
    h += '</div></div></div>';
    h += '</div></div>';
    return h;
  }};

  /* ============ 寺院管理：场所账号与在册人员（按场所编号归集） ============ */
  function mgmtOf(t) { return (DB.templeMgmt || {})[t.id] || { account: { status: '待核验', phone: '—', openedAt: '—', holder: t.legal }, people: [], logs: [] }; }

  P['g-temple-manage'] = { plat: 'g', render: function () {
    var h = ui.pageHead('寺院管理', '按场所维度管理主账号、住持与在册人员；人员名册监管只读',
      ui.btn('新增寺院', 'modal:addTemple', 'btn-primary'));
    var done = 0, opened = 0, people = 0;
    for (var q = 0; q < DB.temples.length; q++) {
      var tq = DB.temples[q], mq = mgmtOf(tq);
      if (tq.statusKey === 'done') done++;
      if (mq.account.status === '已开通') opened++;
      people += mq.people.length;
    }
    h += '<div class="grid g4" style="margin:14px 0">';
    h += '<div class="metric"><div class="ml">纳管寺院</div><div class="mv">' + done + '<small>家</small></div><div class="mh">本辖区已核验建档</div></div>';
    h += '<div class="metric"><div class="ml">主账号已开通</div><div class="mv">' + opened + '<small>家</small></div><div class="mh">档案核验通过后系统生成</div></div>';
    h += '<div class="metric warn"><div class="ml">待核验 / 停用</div><div class="mv">' + (DB.temples.length - opened) + '<small>家</small></div><div class="mh">暂不能登录寺院端</div></div>';
    h += '<div class="metric"><div class="ml">在册人员</div><div class="mv">' + people + '<small>人</small></div><div class="mh">住持 / 教职人员 / 工作人员</div></div>';
    h += '</div>';
    h += '<div class="card"><div class="card-head"><h3>寺院名录</h3><span class="hint">点「管理」查看该寺账号与在册人员</span></div><div class="card-body tight">';
    h += '<table class="tbl"><thead><tr><th>场所编号</th><th>寺院名称</th><th>所属辖区</th><th>档案状态</th><th>主账号</th><th>住持</th><th>开通时间</th><th></th></tr></thead><tbody>';
    for (var i = 0; i < DB.temples.length; i++) {
      var t = DB.temples[i], m = mgmtOf(t);
      h += '<tr><td class="mono small">' + esc(t.id) + '</td><td class="strong">' + esc(t.name) + '</td><td>' + esc(t.district) + '</td>';
      h += '<td>' + ui.statusTag(t.status, t.statusKey) + '</td>';
      h += '<td>' + ui.tag(m.account.status, m.account.status === '已开通' ? 'ok' : m.account.status === '停用' ? 'danger' : 'warn') + '</td>';
      h += '<td>' + esc(m.account.holder === '—' ? '—' : m.account.holder) + '</td><td class="num">' + esc(m.account.openedAt) + '</td>';
      h += '<td class="op"><a data-act="openMgmt:' + i + '">管理</a></td></tr>';
    }
    h += '</tbody></table></div></div>';
    return h;
  }};

  P['g-temple-manage-detail'] = { plat: 'g', render: function () {
    var i = window.__mgmtIdx || 0, t = DB.temples[i], m = mgmtOf(t), a = m.account;
    var h = '<div class="crumbs"><a style="color:var(--t3);cursor:pointer" data-act="go:g-temple-manage">寺院管理</a> / <b>' + esc(t.name) + '</b></div>';
    h += ui.pageHead(t.name, t.id + '　|　' + t.district + '　|　' + t.grade,
      ui.btn('住持变更', 'modal:changeHolder') + ui.btn(a.status === '停用' ? '恢复账号' : '停用账号', 'modal:toggleAccount', 'btn-primary'));
    h += '<div class="row"><div class="col-7">';
    h += '<div class="card"><div class="card-head"><h3>场所与账号</h3></div><div class="card-body">';
    h += ui.kv([['场所名称', esc(t.name)], ['场所编号', '<span class="mono">' + esc(t.id) + '</span>'],
      ['所属辖区', esc(t.district)], ['场所地址', esc(t.addr)],
      ['电子档案号', t.statusKey === 'done' ? '<span class="mono">' + esc(t.id) + '</span>' : '— 未生成 —'],
      ['档案状态', ui.statusTag(t.status, t.statusKey)],
      ['主账号状态', ui.tag(a.status, a.status === '已开通' ? 'ok' : a.status === '停用' ? 'danger' : 'warn')],
      ['绑定手机', '<span class="mono">' + esc(a.phone) + '</span>'],
      ['账号开通时间', esc(a.openedAt)], ['当前住持', esc(a.holder)]]);
    h += '</div></div>';
    h += '<div class="card"><div class="card-head"><h3>在册人员</h3><span class="hint">' + m.people.length + ' 人，监管只读；手机号脱敏</span></div><div class="card-body tight">';
    h += '<table class="tbl compact"><thead><tr><th>姓名</th><th>类别</th><th>职务</th><th>教职人员证号</th><th>手机号</th><th>账号状态</th><th>备案状态</th></tr></thead><tbody>';
    if (!m.people.length) h += '<tr><td colspan="7" class="muted" style="text-align:center">该场所暂无在册人员</td></tr>';
    for (var k = 0; k < m.people.length; k++) {
      var p = m.people[k];
      h += '<tr><td class="strong">' + esc(p.name) + '</td><td>' + esc(p.kind) + '</td><td>' + esc(p.role) + '</td>';
      h += '<td class="mono small">' + esc(p.cert) + '</td><td class="mono small">' + esc(p.phone) + '</td>';
      h += '<td>' + ui.tag(p.acct, p.acct === '已开通' ? 'ok' : 'warn') + '</td><td>' + ui.tag(p.state, p.state === '在职' ? 'ok' : 'mute') + '</td></tr>';
    }
    h += '</tbody></table></div></div>';
    h += '</div><div class="col-5">';
    h += '<div class="card"><div class="card-head"><h3>业务概览</h3></div><div class="card-body">';
    h += '<div class="small muted" style="line-height:2">本场所报备活动 3 场、功德台账月报 1 份、预警处置 0 条；<br>业务数据按场所编号归集，与其他寺院互不可见。</div>';
    h += '</div></div>';
    h += '<div class="card"><div class="card-head"><h3>办理轨迹</h3></div><div class="card-body"><div class="timeline">';
    for (var g = 0; g < m.logs.length; g++) {
      h += '<div class="tl-item ' + (g === 0 ? 'cur' : 'done') + '"><div class="tt">' + esc(m.logs[g].t) + '</div><div class="td">' + esc(m.logs[g].d) + '</div></div>';
    }
    h += '</div></div></div>';
    h += '</div></div>';
    return h;
  }};

  window.MODALS.addTemple = function () {
    openForm({
      title: '新增寺院（录入档案）',
      submit: '提交核验',
      width: 620,
      fields: [
        { key: 'name', label: '场所名称', required: true, value: '', placeholder: '按场所登记证原文填写' },
        { key: 'regno', label: '场所登记证号', required: true, value: '', placeholder: '闽宗场字第 xxxx 号' },
        { key: 'grade', label: '场所级别', type: 'select', opts: ['一般寺院', '省重点寺院', '全国重点寺院'], value: '一般寺院' },
        { key: 'district', label: '所属辖区', type: 'select', opts: ['鼓楼区', '台江区', '仓山区', '晋安区', '马尾区', '长乐区'], value: '鼓楼区' },
        { key: 'addr', label: '详细地址', required: true, span: true, value: '', placeholder: '用于现场核查与监管派单' },
        { key: 'legal', label: '负责人姓名', required: true, value: '', placeholder: '与教职人员证一致' },
        { key: 'cert', label: '教职人员证号', required: true, value: '', placeholder: '宗教教职人员证 xxxxxxxx' },
        { key: 'phone', label: '负责人手机', required: true, value: '', placeholder: '主账号核验码发送号码' },
        { key: 'note', label: '录入说明', type: 'textarea', value: '', placeholder: '写清信息来源，如日常排查发现、名录初始化' }
      ],
      onSubmit: function (v) {
        var id = 'JKT-FZ-' + String(DB.temples.length + 1).padStart(3, '0');
        DB.temples.push({
          id: id, name: v.name, short: v.name.slice(-3), grade: v.grade, district: v.district, addr: v.addr,
          legal: v.legal, legalPhone: v.phone, founded: '—', area: '—',
          status: '待审核', statusKey: 'wait', registeredAt: '2026-12-04', verifiedBy: '—',
          certs: [{ name: '宗教活动场所登记证', no: v.regno, exp: '—', state: '待核验' }],
          buildings: [], staff: [], finance: { account: '未登记', accountName: '—', isolated: false }
        });
        DB.templeMgmt[id] = {
          account: { status: '待核验', phone: '138****' + v.phone.slice(-4), openedAt: '—', holder: v.legal },
          people: [{ name: v.legal, kind: '住持', role: '场所负责人', cert: v.cert, phone: '138****' + v.phone.slice(-4), acct: '待核验', state: '待核验' }],
          logs: [{ t: '监管录入场所档案', d: '2026-12-04 10:50　核验通过后生成电子档案号与主账号' }]
        };
        closeModal();
        toast('已录入「' + v.name + '」，进入待核验队列；核验通过后生成档案号与主账号');
        if (window.APP.state.page === 'g-temple-manage') window.APP.render();
      }
    });
  };

  window.MODALS.changeHolder = function () {
    var i = window.__mgmtIdx || 0, t = DB.temples[i], m = mgmtOf(t);
    openForm({
      title: '住持变更 · ' + t.name,
      submit: '提交核验',
      fields: [
        { key: 'name', label: '新住持姓名', required: true, value: '', placeholder: '与教职人员证一致' },
        { key: 'cert', label: '教职人员证号', required: true, value: '', placeholder: '宗教教职人员证 xxxxxxxx' },
        { key: 'phone', label: '核验手机', required: true, value: '', placeholder: '主账号核验码发送号码' },
        { key: 'why', label: '变更原因', type: 'select', opts: ['离任移交', '岗位调整', '其他'], value: '离任移交' },
        { key: 'at', label: '生效日期', type: 'date', value: '2026-12-04' },
        { key: 'note', label: '说明', type: 'textarea', value: '', placeholder: '写明交接情况与备案材料' }
      ],
      onSubmit: function (v) {
        m.account.holder = v.name;
        m.account.phone = '138****' + v.phone.slice(-4);
        m.people.unshift({ name: v.name, kind: '住持', role: '场所负责人', cert: v.cert, phone: m.account.phone, acct: m.account.status, state: '待核验' });
        m.logs.unshift({ t: '住持变更 · ' + v.name, d: v.at + '　' + v.why + '，新住持备案核验通过后重新绑定主账号' });
        t.legal = v.name;
        closeModal();
        toast('住持变更已提交核验，通过后重新绑定主账号');
        if (window.APP.state.page === 'g-temple-manage-detail') window.APP.render();
      }
    });
  };

  window.MODALS.toggleAccount = function () {
    var i = window.__mgmtIdx || 0, t = DB.temples[i], m = mgmtOf(t), off = m.account.status === '停用';
    openConfirm({
      title: off ? '恢复主账号' : '停用主账号',
      hint: off ? '恢复后住持可用原账号登录寺院端，人员备案与数据权限不变。' : '停用后该寺院全部账号无法登录，已报备活动不受影响；需写明原因并留痕。',
      html: '<div class="form-row"><div class="form-item"><label>操作原因<i>*</i></label>' +
        '<input class="inp" id="acctWhy" value="' + (off ? '整改完成，恢复使用' : '场所整改中，暂停平台权限') + '"></div></div>' +
        '<div class="form-row"><div class="form-item"><label>经办人</label><input class="inp" id="acctBy" value="鼓楼区民宗局 李某某"></div></div>',
      submit: off ? '确认恢复' : '确认停用',
      onSubmit: function (mask) {
        var why = mask.querySelector('#acctWhy').value.trim() || '未填写原因';
        var by = mask.querySelector('#acctBy').value.trim() || '—';
        m.account.status = off ? '已开通' : '停用';
        for (var k = 0; k < m.people.length; k++) m.people[k].acct = off ? '已开通' : '停用';
        m.logs.unshift({ t: off ? '主账号恢复' : '主账号停用', d: '2026-12-04 10:50　' + by + '　' + why });
        closeModal();
        toast(off ? '主账号已恢复，住持可正常登录' : '主账号已停用，该寺院账号无法登录');
        if (window.APP.state.page === 'g-temple-manage-detail') window.APP.render();
      }
    });
  };

  window.MODALS.batchApprove = function () {
    var waits = [], i;
    for (i = 0; i < DB.activities.length; i++) {
      if (DB.activities[i].status === '待审核') waits.push(DB.activities[i]);
    }
    if (!waits.length) { toast('当前没有待审核的报备'); return; }
    var html = '<table class="tbl compact"><thead><tr><th>活动</th><th>寺院</th><th>举办时间</th></tr></thead><tbody>';
    for (i = 0; i < waits.length; i++) {
      html += '<tr><td class="strong">' + esc(waits[i].name) + '</td><td>' + esc(waits[i].temple) +
        '</td><td class="num">' + esc(waits[i].startAt) + '</td></tr>';
    }
    html += '</tbody></table>';
    openConfirm({
      title: '批量通过报备',
      hint: '以下 ' + waits.length + ' 场活动的报备将一次性通过，通过后寺院可自行发布活动。',
      html: html,
      submit: '确认通过 ' + waits.length + ' 场',
      onSubmit: function () {
        for (var k = 0; k < waits.length; k++) {
          waits[k].status = '待发布';
          waits[k].statusKey = 'ready';
          waits[k].reviewer = '鼓楼区民宗局李某某';
          waits[k].reviewAt = '2026-11-27 16:30';
        }
        closeModal();
        toast('已通过 ' + waits.length + ' 场活动报备');
        if (window.APP.state.page === 'g-act') window.APP.render();
      }
    });
  };

  P['g-act'] = { plat: 'g', render: function () {
    var h = ui.pageHead('活动报备审核', '事前报备 → 审核 → 发布 → 事后归档',
      ui.btn('批量通过', 'modal:batchApprove', 'btn'));
    var waitN = 0;
    for (var wi = 0; wi < DB.activities.length; wi++) if (DB.activities[wi].status === '待审核') waitN++;
    h += '<div class="card"><div class="card-head"><h3>待审核 ' + waitN + '</h3></div><div class="card-body tight">';
    h += '<table class="tbl"><thead><tr><th>活动名称</th><th>寺院</th><th>举办时间</th><th>预计人数</th><th>报备号</th><th>提交</th><th>状态</th><th></th></tr></thead><tbody>';
    for (var i = 0; i < DB.activities.length; i++) {
      var a = DB.activities[i];
      var over24 = a.id === 'ACT-2026-023';
      h += '<tr><td class="strong">' + esc(a.name) + '</td><td>' + esc(a.temple) + '</td><td class="num">' + esc(a.startAt) + '</td>';
      h += '<td class="num">' + a.capacity + ' 人</td><td class="mono">' + esc(a.reportNo) + '</td>';
      h += '<td class="num">' + esc(a.reportAt) + (over24 ? ' <span class="tag tag-danger">超 24h</span>' : '') + '</td>';
      h += '<td>' + ui.statusTag(a.status, a.statusKey) + '</td>';
      h += '<td class="op"><a data-act="openGAct:' + i + '">' + (a.status === '待审核' ? '审核' : '查看') + '</a></td></tr>';
    }
    h += '</tbody></table></div></div>';
    return h;
  }};

  P['g-act-detail'] = { plat: 'g', render: function () {
    var a = DB.activities[window.__gActIdx || 0];
    var st = a.statusKey;
    var headTag = st === 'wait' ? ui.tag('待审核', 'warn') : st === 'reject' ? ui.tag('已退回', 'danger') : ui.tag('已通过', 'ok');
    var headBtn = st === 'wait' ? ui.btn('退回', 'modal:rejectAct') + ui.btn('审核通过', 'approveAct', 'btn-primary') : '';
    var h = '<div class="crumbs"><a style="color:var(--t3);cursor:pointer" data-act="go:g-act">活动报备审核</a> / <b>' + esc(a.name) + '</b></div>';
    h += ui.pageHead(a.name, a.temple + '　|　报备号 ' + a.reportNo + '　|　' + headTag, headBtn);
    h += '<div class="row"><div class="col-7">';
    h += '<div class="card"><div class="card-head"><h3>活动信息</h3></div><div class="card-body">';
    h += ui.kv([['活动类型', esc(a.type)], ['举办时间', esc(a.startAt) + ' ~ ' + esc(a.endAt)], ['举办地点', esc(a.place)],
      ['预计人数', a.capacity + ' 人'], ['活动内容', esc(a.desc)], ['是否需报备', ui.tag('需事前报备', 'warn')]]);
    h += '</div></div>';
    h += '<div class="card"><div class="card-head"><h3>安全保障措施</h3></div><div class="card-body">';
    h += '<div style="font-size:13px;line-height:2">';
    h += '<div>✓ 现场安保人员 <b>8</b> 名（含 1 名负责人）</div>';
    h += '<div>✓ 消防器材检查：2026-11-24 已完成</div>';
    h += '<div>✓ 医疗救护点：山门口设置 1 处，联系鼓楼区医院</div>';
    h += '<div>✓ 人流控制：分时段入场，单时段上限 120 人</div>';
    h += '<div>✓ 应急预案：已制定，含踩踏、火情、极端天气三类</div>';
    h += '</div></div></div>';
    h += '<div class="card"><div class="card-head"><h3>报备材料</h3></div><div class="card-body">';
    h += '<div style="font-size:13px;line-height:2.05">';
    var mats = ['活动方案', '安全保障方案', '场所证明材料', '负责人承诺书'];
    for (var mi = 0; mi < mats.length; mi++) {
      var mk = a.rejectMats && a.rejectMats.indexOf(mats[mi]) >= 0;
      h += '<div>✓ ' + mats[mi] + '　' + (mk ? ui.tag('需补充', 'danger') : ui.tag('审查通过', 'ok')) + '　<a style="color:var(--accent);cursor:pointer" data-act="toast:已打开材料预览">查看</a></div>';
    }
    h += '</div></div></div>';
    if (st === 'reject') {
      h += '<div class="card"><div class="card-head"><h3>退回意见</h3></div><div class="card-body">';
      h += ui.kv([['退回原因', esc(a.rejectReason)], ['需补充材料', esc((a.rejectMats || []).join('、'))], ['退回时间', esc(a.rejectAt)], ['报备号', '<span class="mono">' + esc(a.reportNo) + '</span>（不变）']]);
      h += '</div></div>';
    }
    h += '</div>';
    h += '<div class="col-5">';
    if (st === 'wait') {
      h += '<div class="card"><div class="card-head"><h3>审核意见</h3></div><div class="card-body">';
      h += '<div class="field"><label>审核结论</label><div style="display:flex;gap:8px;margin-bottom:10px">' +
        '<span class="tag tag-ok" style="padding:5px 12px;cursor:pointer">通过</span>' +
        '<span class="tag tag-danger" style="padding:5px 12px;cursor:pointer">退回补充</span></div></div>';
      h += '<div class="field"><label>意见（退回时必填）</label><textarea class="textarea" placeholder="例：安全保障方案需补充医疗救护人员配置"></textarea></div>';
      h += '</div></div>';
    }
    h += '<div class="card"><div class="card-head"><h3>办理轨迹</h3></div><div class="card-body"><div class="timeline">';
    h += '<div class="tl-item done"><div class="tt">寺院提交事前报备</div><div class="td">' + esc(a.reportAt) + '　释某某</div></div>';
    if (st === 'wait') {
      h += '<div class="tl-item cur"><div class="tt">监管审核中（已等待 49 小时）</div><div class="td">当前节点</div></div>';
      h += '<div class="tl-item"><div class="tt">寺院发布活动</div><div class="td">待完成</div></div>';
    } else if (st === 'reject') {
      h += '<div class="tl-item cur"><div class="tt">已退回，待寺院补充材料</div><div class="td">' + esc(a.rejectAt) + '</div></div>';
      h += '<div class="tl-item"><div class="tt">寺院重新提交报备</div><div class="td">报备号不变</div></div>';
    } else if (st === 'done') {
      h += '<div class="tl-item done"><div class="tt">监管审核通过</div><div class="td">' + esc(a.reportAt) + '　' + esc(a.reviewer) + '</div></div>';
      h += '<div class="tl-item done"><div class="tt">发布到小程序</div><div class="td">' + esc(a.publishedAt) + '</div></div>';
      h += '<div class="tl-item done"><div class="tt">活动台账归档</div><div class="td">活动结束后 7 日归档</div></div>';
    } else {
      h += '<div class="tl-item done"><div class="tt">监管审核通过</div><div class="td">' + esc(a.reportAt) + '　' + esc(a.reviewer) + '</div></div>';
      h += '<div class="tl-item cur"><div class="tt">寺院发布活动</div><div class="td">待完成</div></div>';
    }
    h += '</div></div></div>';
    h += '</div></div>';
    return h;
  }};

  P['g-cash'] = { plat: 'g', render: function () {
    var h = ui.pageHead('资金流水查阅', '',
      ui.btn('导出流水', 'exportX:ledger'));
    h += '<div class="grid g3" style="margin:14px 0">';
    h += '<div class="metric"><div class="ml">本月合计（全市）</div><div class="mv">' + (DB.gov.cashMonth / 10000).toFixed(1) + '<small>万元</small></div><div class="mh">较上月 +12.4%</div></div>';
    h += '<div class="metric"><div class="ml">已对账笔数</div><div class="mv">1,284<small>笔</small></div><div class="mh">待对账 6 笔</div></div>';
    h += '<div class="metric warn"><div class="ml">大额异动</div><div class="mv">1<small>笔</small></div><div class="mh">单笔 ≥ 5 万元，已触发预警</div></div>';
    h += '</div>';
    h += '<div class="card"><div class="card-head"><h3>流水明细</h3><div class="card-actions"><span class="tag tag-mute">只读</span></div></div><div class="card-body tight">';
    h += '<table class="tbl"><thead><tr><th>日期</th><th>寺院</th><th>类型</th><th>渠道</th><th>金额（元）</th><th>凭证号</th><th>备注</th></tr></thead><tbody>';
    for (var i = 0; i < DB.ledgers.length; i++) {
      var l = DB.ledgers[i];
      h += '<tr><td class="num">' + esc(l.date) + '</td><td>福州西禅寺</td><td>' + esc(l.kind) + '</td><td>' + esc(l.channel) + '</td>';
      h += '<td class="num strong" style="text-align:right">' + ui.money(l.amount) + (l.flag ? ' ' + ui.tag('大额', 'danger') : '') + '</td>';
      h += '<td class="mono small">' + esc(l.voucher) + '</td><td class="small muted">' + esc(l.note || '—') + '</td></tr>';
    }
    h += '</tbody></table></div></div>';
    return h;
  }};

  P['g-warn'] = { plat: 'g', render: function () {
    var h = ui.pageHead('预警处置', '大额异动、证照到期、活动超期未报',
      ui.btn('查看归档', 'go:g-archive', ''));
    h += '<div class="card"><div class="card-head"><h3>待处置 2</h3></div><div class="card-body tight">';
    h += '<table class="tbl"><thead><tr><th>预警类型</th><th>对象</th><th>触发规则</th><th>发生时间</th><th>状态</th><th></th></tr></thead><tbody>';
    h += '<tr><td class="strong">大额资金异动</td><td>福州西禅寺</td><td>单笔 ≥ 50,000 元 <span class="small muted">（规则可配置）</span></td><td class="num">11-24 18:02</td><td>' + ui.tag('待处置', 'danger') + '</td><td class="op"><a data-act="ackWarn">处置</a></td></tr>';
    h += '<tr><td class="strong">证照即将到期</td><td>福州地藏寺</td><td>宗教活动场所登记证 30 天内到期</td><td class="num">11-24 09:00</td><td>' + ui.tag('待处置', 'warn') + '</td><td class="op"><a data-act="ackWarn">处置</a></td></tr>';
    h += '<tr><td class="strong">活动超期未报</td><td>福州西禅寺</td><td>活动开始前 7 日仍未提交报备</td><td class="num">11-26 08:00</td><td>' + ui.tag('已自动撤销', 'mute') + '</td><td class="op"><a data-act="toast:已查看处理记录">查看</a></td></tr>';
    h += '</tbody></table></div></div>';
    h += '<div class="card"><div class="card-head"><h3>处置记录</h3></div><div class="card-body"><div class="timeline">';
    h += '<div class="tl-item done"><div class="tt">福州西禅寺证照到期预警</div><div class="td">11-10 处置：寺院已提交换证材料，预警关闭</div></div>';
    h += '<div class="tl-item done"><div class="tt">福州涌泉寺活动人流预警</div><div class="td">11-20 处置：现场峰值 468 人，未超限，误报关闭</div></div>';
    h += '</div></div></div>';
    return h;
  }};

  P['g-report'] = { plat: 'g', render: function () {
    var h = ui.pageHead('报表与上报', '按上级民宗部门模板生成，支持月度/季度',
      ui.btn('生成月报', 'exportX:report', 'btn-primary'));
    h += '<div class="grid g2" style="margin-top:14px">';
    var rs = [
      { n: '场所变动月报', d: '新增/注销/变更场所数、证照到期情况', t: '每月 5 日前' },
      { n: '活动备案统计', d: '活动场次、类型分布、参加人数、报备率', t: '每月 5 日前' },
      { n: '资金台账汇总', d: '分寺院收支合计（口径：寺院上报数）', t: '每季度' },
      { n: '安全隐患处置', d: '预警数、处置率、超期未处置（二期）', t: '每季度' }
    ];
    for (var i = 0; i < rs.length; i++) {
      h += '<div class="card"><div class="card-head"><h3>' + rs[i].n + '</h3><span class="hint">' + rs[i].t + '</span></div><div class="card-body"><div class="small muted" style="margin-bottom:10px">' + rs[i].d + '</div>' + ui.btn('导出 Excel', 'exportX:report', 'btn-sm') + '</div></div>';
    }
    h += '</div>';
    return h;
  }};

  /* 事后追溯与归档：监管端按活动调阅完整归档材料 */
  P['g-archive'] = { plat: 'g', render: function () {
    var h = ui.pageHead('事后追溯与归档', '按活动调阅报备、审核、签到与工单材料',
      ui.btn('导出归档清单', 'exportX:archiveList', 'btn-primary'));
    h += '<div class="grid g4" style="margin:14px 0">';
    h += '<div class="metric"><div class="ml">已归档活动</div><div class="mv">12<small>场</small></div><div class="mh">本月</div></div>';
    h += '<div class="metric"><div class="ml">报备号对齐</div><div class="mv">12<small>场</small></div><div class="mh">与寺院端同一编号</div></div>';
    h += '<div class="metric"><div class="ml">处置工单</div><div class="mv">4<small>单</small></div><div class="mh">超限与预警已归档</div></div>';
    h += '<div class="metric"><div class="ml">待归档</div><div class="mv">1<small>场</small></div><div class="mh">寺院有退费未处理</div></div>';
    h += '</div>';
    h += '<div class="card"><div class="card-head"><h3>归档活动</h3><span class="hint">点「调阅」查看该场全流程材料</span></div><div class="card-body tight">';
    h += '<table class="tbl"><thead><tr><th>活动名称</th><th>寺院</th><th>报备号</th><th class="num">实到 / 上限</th><th class="num">归档时间</th><th>状态</th><th></th></tr></thead><tbody>';
    h += '<tr><td class="strong">丙午年新春祈福法会</td><td>福州西禅寺</td><td class="mono">BA-2026-1103</td><td class="num">468 / 500</td><td class="num">11-27 09:00</td><td>' + ui.tag('已归档', 'ok') + '</td><td class="op"><a data-act="go:g-archive-detail">调阅</a></td></tr>';
    h += '<tr><td class="strong">盂兰盆法会</td><td>福州涌泉寺</td><td class="mono">BA-2026-0987</td><td class="num">318 / 400</td><td class="num">11-02 10:00</td><td>' + ui.tag('已归档', 'ok') + '</td><td class="op"><a data-act="go:g-archive-detail">调阅</a></td></tr>';
    h += '<tr><td class="strong">腊八施粥（民俗文化日）</td><td>福州西禅寺</td><td class="mono">BA-2026-1201</td><td class="num">— / 300</td><td class="num">—</td><td>' + ui.tag('待归档', 'warn') + '</td><td class="op"><a data-act="toast:寺院有 1 笔退费未处理">查看原因</a></td></tr>';
    h += '</tbody></table></div></div>';
    return h;
  }};

  P['g-archive-detail'] = { plat: 'g', render: function () {
    var h = ui.pageHead('归档调阅', '丙午年新春祈福法会：全流程材料',
      ui.btn('导出归档材料', 'exportX:archiveDetail', 'btn-primary'));
    h += '<div class="card"><div class="card-head"><h3>报备与审核</h3>' + ui.tag('已归档', 'ok') + '</div><div class="card-body">';
    h += ui.kv([
      ['报备号', '<span class="mono">BA-2026-1103</span>'],
      ['寺院', '福州西禅寺'],
      ['报备提交', '11-25 10:12'],
      ['审核结果', '11-26 通过'],
      ['审核人', '鼓楼区民宗局 王某某'],
      ['发布', '11-26 发布到小程序'],
      ['实到人数', '468 / 上限 500']
    ]);
    h += '</div></div>';
    h += '<div class="card"><div class="card-head"><h3>归档材料</h3></div><div class="card-body"><div class="timeline">';
    h += '<div class="tl-item done"><div class="tt">报备材料</div><div class="td">活动方案等 4 份，逐份审查结论留档　<a style="color:var(--accent);cursor:pointer" data-act="toast:已打开材料预览">调阅</a></div></div>';
    h += '<div class="tl-item done"><div class="tt">签到明细</div><div class="td">468 条实名签到记录，含报名时间、签到时间</div></div>';
    h += '<div class="tl-item done"><div class="tt">处置工单</div><div class="td">GD-2026-0032 人流超限告警，已加派人手分流，处置人 客堂张某某</div></div>';
    h += '<div class="tl-item done"><div class="tt">名单导出</div><div class="td">寺院端已导出报名与签到名单，CSV 留档</div></div>';
    h += '</div></div></div>';
    return h;
  }};
})();

