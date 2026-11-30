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
    h += '<div class="tag-row">' + ui.btn('▶ 走一遍主线（13 步）', 'tour:start', 'btn-primary') +
      ui.btn('✎ 打开批注版', 'anno:on') + '</div>';
    h += '</div></div>';
    h += '</div>';
    return h;
  }};

})();

