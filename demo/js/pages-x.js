/* 封面 与 范围说明 */
(function () {
  var P = window.PAGES, ui = window.ui, esc = window.esc, DB = window.DB;

  P['cover'] = { plat: 'cover', render: function () {
    var h = '<div class="cover">';
    h += '<div style="font-size:12px;color:var(--t3);letter-spacing:1.2px;margin-bottom:14px">' + esc(DB.meta.org) + '　·　' + esc(DB.meta.version) + '</div>';
    h += '<h1>寺院数字化平台<br>一期方案原型</h1>';
    h += '<div class="lead">三个端在同一个文件里，点上面的标签就能切。<br>' +
      '一期做 3 条主线 —— 寺院档案、法会活动、功德台账，外加一层权限与审核的地基。</div>';
    h += '<div class="meta"><span>示例数据全部虚构</span><span>共 39 屏</span><span>' + esc(DB.meta.date) + '</span><span>内部评审用</span></div>';
    h += '<div class="cover-cards">';
    h += '<div class="cover-card" data-act="go:g-home"><div class="cc-n">PLATFORM G</div><div class="cc-t">民宗监管后台</div>' +
      '<div class="cc-d">市/区县民宗局、街道网格员使用。档案核验、活动报备审核、资金流水只读查阅、预警处置。</div>' +
      '<div class="cc-s">4 个角色 · 9 屏 →</div></div>';
    h += '<div class="cover-card" data-act="go:b-home"><div class="cc-n">PLATFORM B</div><div class="cc-t">寺院运营后台</div>' +
      '<div class="cc-d">住持、财务、客堂使用。一寺一档、法会全流程、电子功德簿。权限不同，看到的菜单不同。</div>' +
      '<div class="cc-s">5 个角色 · 14 屏 →</div></div>';
    h += '<div class="cover-card" data-act="go:c-home"><div class="cc-n">PLATFORM C</div><div class="cc-t">信众微信小程序</div>' +
      '<div class="cc-d">游客、未实名、已实名三种身份。入寺预约、活动报名、寺院介绍、自愿布施引导。</div>' +
      '<div class="cc-s">3 种身份 · 16 屏 →</div></div>';
    h += '</div>';

    h += '<div class="card" style="margin-top:26px"><div class="card-head"><h3>三个端的分工</h3><span class="hint">一期就这三条</span></div><div class="card-body">';
    h += '<div class="grid g3">';
    h += '<div><div style="font-size:12.5px;font-weight:600;margin-bottom:6px">G · 民宗监管</div><div class="small muted" style="line-height:1.75">市、区县民宗局与街道网格员使用，管档案核验、活动报备审核、资金流水查阅与预警处置。</div></div>';
    h += '<div><div style="font-size:12.5px;font-weight:600;margin-bottom:6px">B · 寺院运营</div><div class="small muted" style="line-height:1.75">住持、财务、客堂使用，管一寺一档、法会全流程、电子功德簿，按岗位开放不同菜单。</div></div>';
    h += '<div><div style="font-size:12.5px;font-weight:600;margin-bottom:6px">C · 信众小程序</div><div class="small muted" style="line-height:1.75">游客、未实名、已实名三种身份，覆盖入寺预约、活动报名、文化展示、布施引导与个人记录。</div></div>';
    h += '</div>';
    h += '<div class="divider"></div>';
    h += '<div class="tag-row">' + ui.btn('▶ 走一遍主线（14 步）', 'tour:start', 'btn-primary') +
      ui.btn('✎ 打开批注版', 'anno:on') +
      ui.btn('直接看范围说明', 'go:scope') + '</div>';
    h += '</div></div>';
    h += '</div>';
    return h;
  }};

  P['scope'] = { plat: 'x', render: function () {
    var h = ui.pageHead('一期范围与边界', '做什么、不做什么、还没定的 —— 一页看完',
      ui.btn('导出这一页', 'exportX', 'btn-sm'));
    h += '<div class="alert alert-info"><span class="ai">i</span><div>本原型每一屏都只做<b>一期范围内</b>的功能；二期功能不在一期交付物中。</div></div>';

    h += '<div class="row" style="margin-top:14px"><div class="col-7">';
    h += '<div class="card"><div class="card-head"><h3>一期做什么</h3><span class="hint">3 条主线 + 1 层地基</span></div><div class="card-body tight">';
    h += '<table class="tbl"><thead><tr><th>主线</th><th>包含</th><th>为什么是一期</th></tr></thead><tbody>';
    h += '<tr><td class="strong">① 寺院档案</td><td class="small">一寺一档、证照、建筑、教职人员异动、辖区隔离</td><td class="small">所有模块的数据源头。没有档案，报备和资金监管都无从谈起。</td></tr>';
    h += '<tr><td class="strong">② 法会活动</td><td class="small">创建、自动判断报备、审核、发布、报名、扫码签到、归档</td><td class="small">唯一一条<b>串起三端</b>的链路：寺院创建 → 监管审核 → 信众报名。做通它，三端才叫打通。</td></tr>';
    h += '<tr><td class="strong">③ 功德台账</td><td class="small">对公账户引导、电子功德簿、对账、只读监管、报表</td><td class="small">甲方最关心钱，但一期<b>只记账、不碰钱</b>。风险可控，价值可见。</td></tr>';
    h += '<tr><td class="strong">地基</td><td class="small">权限体系、角色、菜单、横幅位、三级审核、加密脱敏、合规资质</td><td class="small">不是功能，是前提。少一样，上面三条都跑不起来。<b>后台的系统管理（权限 / 角色 / 菜单 / 横幅）属于这一层</b>。</td></tr>';
    h += '</tbody></table></div></div>';

    h += '<div class="card"><div class="card-head"><h3>一期明确不做</h3><span class="hint">范围外，不在本期交付</span></div><div class="card-body">';
    h += '<div class="grid g2" style="gap:10px 18px;font-size:12.5px;line-height:1.9">';
    var no = [
      ['物联网硬件对接', '烟感、监控、人流计数 —— 需要硬件采购与实施，一期不碰'],
      ['在线支付 / 网络功德箱', '涉及支付牌照、资金存管、清分对账，法规也不允许'],
      ['僧俗在线咨询', '内容审核与宗教政策风险极高，需要专门团队'],
      ['银行系统直连', '需银行侧立项，周期以季度计'],
      ['锦书心愿 / 云台祈福 / 走字屏', '偏文化消费属性，与监管主线无关'],
      ['物资资产、安全巡检', '纯内部管理，二期'],
      ['完整数据可视化大屏', '先把数据采上来，再谈大屏；否则大屏上全是空数'],
      ['会员、积分、社区运营', '没有内容运营能力，做出来是空壳']
    ];
    for (var i = 0; i < no.length; i++) {
      h += '<div><span style="color:#cb2634">✕</span> <b>' + no[i][0] + '</b><br><span class="muted small" style="padding-left:14px">' + no[i][1] + '</span></div>';
    }
    h += '</div></div></div>';
    h += '</div>';

    h += '<div class="col-5">';
    h += '<div class="card"><div class="card-head"><h3>需要拍板的 5 件事</h3><span class="tag tag-warn">未决</span></div><div class="card-body">';
    var qs = [
      ['一期主要给哪一端看？', 'G 监管 / B 寺院 / C 信众，还是三端同时上？决定验收标准。'],
      ['资金只登记还是走支付？', '走支付需 +2~3 个月工期与法务，建议一期只记账。'],
      ['互联网宗教信息服务许可证谁办？', '没有它小程序<b>无法上架</b>，办理一般 2~3 个月，必须现在开跑。'],
      ['民宗局月报模板拿到了吗？', '没有模板，报表做多细都可能返工。'],
      ['试点 10 家寺院名单与对接人？', '一寺一档的录入工作量在这里，不在开发。']
    ];
    for (var j = 0; j < qs.length; j++) {
      h += '<div style="padding:9px 0' + (j ? ';border-top:1px solid var(--line2)' : '') + '">';
      h += '<div style="font-size:12.5px;font-weight:600;line-height:1.5">' + (j + 1) + '. ' + qs[j][0] + '</div>';
      h += '<div class="small muted" style="margin-top:3px;line-height:1.65">' + qs[j][1] + '</div></div>';
    }
    h += '</div></div>';

    h += '<div class="card"><div class="card-head"><h3>原型与流程图的差别</h3></div><div class="card-body">';
    h += '<div class="small" style="line-height:1.9">';
    h += '<div><b>流程图</b>：说清系统怎么运转，但确认不了"点哪个按钮"。</div>';
    h += '<div style="margin-top:8px"><b>本原型</b>：给的是界面，每一屏都能点，评审时能当场指出哪里不对。</div>';
    h += '<div style="margin-top:8px" class="muted">差别不在做得好不好看，在于<b>评审时能确认什么</b>：流程图确认理解，原型确认范围。</div>';
    h += '</div></div></div>';
    h += '</div></div>';
    return h;
  }};
})();
