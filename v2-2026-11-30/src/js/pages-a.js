/* A 端平台管理后台 */
(function () {
  var P = window.PAGES, ui = window.ui, esc = window.esc, DB = window.DB;

  P['a-home'] = { plat: 'a', render: function () {
    var h = ui.pageHead('平台工作台', 'jk-temple 平台运营方', '');
    h += '<div class="grid g4" style="margin-bottom:14px">';
    h += '<div class="metric acc"><div class="ml">纳管寺院</div><div class="mv">' + DB.gov.temples + '<small>家</small></div><div class="mh">已建档 ' + DB.gov.templesDone + ' 家</div></div>';
    h += '<div class="metric"><div class="ml">本月活动</div><div class="mv">' + DB.gov.acts + '<small>场</small></div><div class="mh">各寺院上报</div></div>';
    h += '<div class="metric"><div class="ml">接入设备</div><div class="mv">' + DB.devices.length + '<small>台</small></div><div class="mh">近 30 日有上报</div></div>';
    h += '<div class="metric"><div class="ml">资金台账</div><div class="mv">' + (DB.gov.cashMonth / 10000).toFixed(1) + '<small>万元</small></div><div class="mh">本月各寺上报合计</div></div>';
    h += '</div>';

    h += '<div class="card"><div class="card-head"><h3>寺院接入</h3></div><div class="card-body tight">';
    h += '<table class="tbl"><thead><tr><th>寺院</th><th>场所编号</th><th>主账号</th><th>状态</th></tr></thead><tbody>';
    var tm = DB.temples || [];
    for (var i = 0; i < tm.length; i++) {
      var acct = DB.templeMgmt[tm[i].id] && DB.templeMgmt[tm[i].id].account;
      h += '<tr><td class="strong">' + esc(tm[i].short || tm[i].name) + '</td><td class="mono small">' + esc(tm[i].id) + '</td><td class="small">' + esc(acct ? acct.holder : '—') + '</td><td>' + ui.tag(tm[i].status, 'ok') + '</td></tr>';
    }
    h += '</tbody></table></div></div>';
    h += '<div class="card" style="margin-top:14px"><div class="card-head"><h3>平台运行</h3></div><div class="card-body tight">';
    h += '<table class="tbl"><thead><tr><th>端</th><th>状态</th></tr></thead><tbody>';
    h += '<tr><td>寺院运营后台</td><td>' + ui.tag('正常', 'ok') + '</td></tr>';
    h += '<tr><td>民宗监管后台</td><td>' + ui.tag('正常', 'ok') + '</td></tr>';
    h += '<tr><td>信众微信小程序</td><td>' + ui.tag('正常', 'ok') + '</td></tr>';
    h += '</tbody></table></div></div>';
    return h;
  }};
})();
