/* C 端 · 信众微信小程序（手机壳内） */
(function () {
  var P = window.PAGES, ui = window.ui, esc = window.esc, DB = window.DB;

  // 状态栏图标（信号 / Wi-Fi / 电池，矢量绘制，不依赖字体）
  function statusIcons() {
    return '<svg width="18" height="11" viewBox="0 0 18 11" aria-hidden="true">' +
        '<rect x="0" y="7.2" width="3" height="3.8" rx="1"/><rect x="5" y="5.1" width="3" height="5.9" rx="1"/>' +
        '<rect x="10" y="2.6" width="3" height="8.4" rx="1"/><rect x="15" y="0" width="3" height="11" rx="1"/>' +
      '</svg>' +
      '<svg width="16" height="11" viewBox="0 0 16 11" aria-hidden="true">' +
        '<path d="M8 10.3a1.25 1.25 0 1 1 0-2.5 1.25 1.25 0 0 1 0 2.5zM3.55 6.65l1.3 1.3a4.45 4.45 0 0 1 6.3 0l1.3-1.3a6.3 6.3 0 0 0-8.9 0zM.85 3.95l1.3 1.3a8.3 8.3 0 0 1 7.85-2.6 8.3 8.3 0 0 1 3.85 2.6l1.3-1.3a10.1 10.1 0 0 0-14.3 0z"/>' +
      '</svg>' +
      '<svg width="25" height="12" viewBox="0 0 25 12" aria-hidden="true">' +
        '<rect x="0.6" y="0.6" width="20.8" height="10.8" rx="3.4" fill="none" stroke="currentColor" stroke-opacity=".38"/>' +
        '<rect x="2.2" y="2.2" width="15.6" height="7.6" rx="2"/>' +
        '<path d="M23 4.1v3.8c1.1-.32 1.55-.95 1.55-1.9s-.45-1.58-1.55-1.9z" opacity=".42"/>' +
      '</svg>';
  }

  // iPhone 18 Pro 机型模拟：钛金属边框 + 灵动岛 + Home 指示条
  function phone(title, body, opt) {
    opt = opt || {};
    var h = '<div class="phone-wrap">';
    h += '<div class="phone">';
    h += '<span class="ph-key k-act"></span><span class="ph-key k-vol1"></span><span class="ph-key k-vol2"></span>' +
      '<span class="ph-key k-pwr"></span><span class="ph-key k-cam"></span>';
    h += '<div class="ph-screen">';
    h += '<div class="ph-island"><i></i></div>';
    h += '<div class="ph-status"><span class="tm">9:41</span><span class="right">' + statusIcons() + '</span></div>';
    if (title !== null) {
      h += '<div class="ph-nav">' + (opt.back ? '<span class="back" data-act="go:' + opt.back + '">‹</span>' : '<span class="back"></span>') +
        '<span class="title">' + title + '</span></div>';
    }
    h += '<div class="ph-body">' + body + '</div>';
    if (opt.tab) {
      h += '<div class="ph-tabbar">';
      var tabs = [['首页', 'c-home', '⌂'], ['活动', 'c-act', '☰'], ['消息', 'c-msg', '✉'], ['我的', 'c-me', '☺']];
      for (var i = 0; i < tabs.length; i++) {
        var on = opt.tab === tabs[i][1];
        var badge = (tabs[i][1] === 'c-msg' && window.APP.state.role.c === 'c-real') ? '<i class="ph-badge">2</i>' : '';
        h += '<div class="ph-tab' + (on ? ' on' : '') + '" data-act="go:' + tabs[i][1] + '"><span class="ic">' + tabs[i][2] + badge + '</span>' + tabs[i][0] + '</div>';
      }
      h += '</div>';
    }
    h += '<div class="ph-home"><i></i></div>';
    h += '</div>';
    h += '</div>';
    h += '<div class="ph-cap"><b>iPhone 18 Pro</b>6.9 英寸 · 灵动岛</div>';
    h += '</div>';
    return h;
  }
  window.phone = phone;

  // 寺院主图：两张实景图轮播（自动 + 点圆点切换）
  function heroBox() {
    return '<div class="cp-hero-img" id="cpHero">' +
      '<div class="hi-track">' +
      '<img src="img/xcs-1.jpg" alt="西禅寺">' +
      '<img src="img/xcs-2.jpg" alt="西禅寺">' +
      '</div>' +
      '<div class="hi-dots" id="cpHeroDots"><i class="on" data-hero="0"></i><i data-hero="1"></i></div>' +
      '</div>';
  }

  function roleHead(t, sub, acts) {
    return ui.pageHead(t, sub, acts || '');
  }
  function cRoles(cls) {
    return ui.btn('游客', 'setRole:c-guest', 'btn-sm' + (window.APP.state.role.c === 'c-guest' ? ' btn-primary' : '')) +
      ui.btn('未实名', 'setRole:c-anon', 'btn-sm' + (window.APP.state.role.c === 'c-anon' ? ' btn-primary' : '')) +
      ui.btn('已实名', 'setRole:c-real', 'btn-sm' + (window.APP.state.role.c === 'c-real' ? ' btn-primary' : ''));
  }
  function tl(t, d, extra) { // 时间线条目
    return '<div class="cp-tl"><i></i><div><div class="tt">' + t + '</div><div class="td">' + d + '</div>' + (extra || '') + '</div></div>';
  }
  function row(label, right, act) {
    return '<div class="cp-li' + (act ? ' tap' : '') + '"' + (act ? ' data-act="' + act + '"' : '') + '>' +
      label + '<span class="r">' + right + '</span></div>';
  }

  /* ============ 1. 首页 ============ */
  /* 首页只放「今天要办的四件事」+ 内容入口。
     预约/报名/签到是同一件事的三个阶段，只在「活动报名」一个入口里串起来；
     实名、消息、隐私等账户类功能收在「我的」里，不占首页。 */
  P['c-home'] = { plat: 'c', render: function () {
    var real = window.APP.state.role.c === 'c-real';
    var b = '';
    b += '<div class="cp">';
    b += heroBox();
    b += '<div class="cp-title">福州西禅寺</div>';
    b += '<div class="cp-sub">省重点寺院 · 鼓楼区工业路 455 号</div>';
    b += '</div>';

    // 功能宫格：不设标题，两行四列一屏，超出部分左右滑动（微信小程序九宫格的做法）
    var fns = [
      ['c-book', '◷', '入寺预约'],
      ['c-act', '☰', '活动报名'],
      ['c-give', '◇', '自愿布施'],
      ['c-temple', '⌂', '寺院介绍'],
      ['c-lamp', '☼', '祈福灯'],
      ['c-seat', '◫', '名额时段'],
      ['c-checkin', '⛶', '扫码签到'],
      ['c-consult', '☎', '客堂咨询']
    ];
    var pages = Math.ceil(fns.length / 8);
    b += '<div class="cp-fns-wrap">';
    if (pages > 1) b += '<button class="cp-arrow l" data-act="fns:prev" aria-label="上一页">‹</button>';
    b += '<div class="cp-fns" id="cpFns">';
    for (var pg = 0; pg < pages; pg++) {
      b += '<div class="cp-page">';
      for (var fi = pg * 8; fi < Math.min(fns.length, pg * 8 + 8); fi++) {
        b += '<div class="cp-fn" data-act="go:' + fns[fi][0] + '"><span class="ic">' + fns[fi][1] + '</span><span class="lb">' + fns[fi][2] + '</span></div>';
      }
      b += '</div>';
    }
    b += '</div>';
    if (pages > 1) b += '<button class="cp-arrow r" data-act="fns:next" aria-label="下一页">›</button>';
    if (pages > 1) {
      b += '<div class="cp-dots" id="cpDots">';
      for (var dg = 0; dg < pages; dg++) b += '<i class="cp-dot' + (dg === 0 ? ' on' : '') + '"></i>';
      b += '</div>';
    }
    b += '</div>';

    b += '<div class="cp"><div class="cp-sec">近期活动<a class="cp-more" data-act="go:c-act">全部 ›</a></div>';
    b += '<div class="cp-card tap" data-act="go:c-act-detail"><div class="t">丙午年新春祈福法会</div><div class="m">12-08 09:00 · 大雄宝殿前广场<br>报名 186 / 300</div></div>';
    b += '<div class="cp-card tap" data-act="go:c-act-detail"><div class="t">周末禅修体验（第 12 期）</div><div class="m">12-13 08:30 · 法堂<br>报名 41 / 60</div></div>';
    b += '</div>';


    if (!real) {
      b += '<div class="cp"><div class="cp-real">当前身份：' + esc(window.curRole().name) + '　—　活动报名需要实名认证，入寺预约可正常使用。</div></div>';
    }
    b += '<div style="height:14px"></div>';
    return roleHead('信众小程序 · 首页', '入寺预约 · 活动报名 · 文化展示 · 布施引导', cRoles()) + phone(null, b, { tab: 'c-home' });
  }};

  /* ============ 2. 入寺预约 ============ */
  P['c-book'] = { plat: 'c', render: function () {
    var b = '';
    if (window.APP.state.role.c === 'c-guest') {
      b += '<div class="cp"><div class="cp-empty">入寺预约需要微信授权登录<br><br>登录后可查看余量、选择时段</div>';
      b += '<button class="cp-btn" data-act="setRole:c-anon">微信授权登录</button></div>';
      return roleHead('信众小程序 · 入寺预约', '登录后可用', cRoles()) + phone('入寺预约', b, { back: 'c-home' });
    }
    b += '<div class="cp"><div class="cp-sec" style="margin-top:4px">选择日期</div>';
    b += '<div class="cp-list">';
    b += '<div class="cp-li tap on" data-act="toast:已选 12-08 周一">12-08 周一<span class="r" style="color:#07a854">余 120</span></div>';
    b += '<div class="cp-li tap" data-act="toast:已选 12-09 周二">12-09 周二<span class="r" style="color:#07a854">余 200</span></div>';
    b += '<div class="cp-li dim">12-10 周三<span class="r" style="color:#c25f00">已约满</span></div>';
    b += '</div></div>';
    b += '<div class="cp"><div class="cp-sec">选择时段</div><div class="cp-list">';
    b += row('08:00 - 10:00', '余 60', 'toast:已选 08:00 - 10:00');
    b += row('10:00 - 12:00', '余 60', 'toast:已选 10:00 - 12:00');
    b += '</div></div>';
    b += '<div class="cp"><button class="cp-btn" data-act="toast:预约成功，凭二维码入寺">确认预约</button>';
    b += '<div class="cp-tip">入寺预约无需实名 · 同一手机号每日限约 1 次</div></div>';
    return roleHead('信众小程序 · 入寺预约', '按日与时段分名额，约满即止', cRoles()) +
      phone('入寺预约', b, { back: 'c-home' });
  }};

  /* ============ 3. 名额与时段选择 ============ */
  P['c-seat'] = { plat: 'c', render: function () {
    var b = '';
    if (window.APP.state.role.c === 'c-guest') {
      b += '<div class="cp"><div class="cp-empty">登录后可查看余量与分时段<br><br>入寺预约对已登录用户开放</div>';
      b += '<button class="cp-btn" data-act="setRole:c-anon">微信授权登录</button></div>';
      return roleHead('信众小程序 · 名额与时段', '登录后可用', cRoles()) + phone('名额与时段', b, { back: 'c-home' });
    }
    b += '<div class="cp"><div class="cp-sec" style="margin-top:4px">近 3 日余量</div>';
    b += '<div class="cp-bars">';
    b += '<div class="cp-bar"><span class="bl">12-08</span><span class="bt"><i style="width:40%"></i></span><span class="bn">120 / 300</span></div>';
    b += '<div class="cp-bar"><span class="bl">12-09</span><span class="bt"><i style="width:67%"></i></span><span class="bn">200 / 300</span></div>';
    b += '<div class="cp-bar"><span class="bl">12-10</span><span class="bt"><i class="full" style="width:100%"></i></span><span class="bn">0 / 300</span></div>';
    b += '</div></div>';
    b += '<div class="cp"><div class="cp-sec">12-08 分时段</div><div class="cp-list">';
    b += '<div class="cp-li tap on" data-act="toast:已选 08:00 - 10:00">08:00 - 10:00<span class="r">余 60</span></div>';
    b += '<div class="cp-li tap" data-act="toast:已选 10:00 - 12:00">10:00 - 12:00<span class="r">余 60</span></div>';
    b += '<div class="cp-li dim">13:00 - 15:00<span class="r">已约满</span></div>';
    b += '<div class="cp-li tap" data-act="toast:已选 15:00 - 17:00">15:00 - 17:00<span class="r">余 24</span></div>';
    b += '</div></div>';
    b += '<div class="cp"><div class="cp-real">当天总量 300 人 · 单时段上限 60 人。人数接近上限会向寺院与辖区网格员双向提示。</div>';
    b += '<button class="cp-btn" data-act="toast:预约成功，凭二维码入寺">确认这个时段</button></div>';
    return roleHead('信众小程序 · 名额与时段', '按日总量与单时段上限两级控制', cRoles()) +
      phone('名额与时段', b, { back: 'c-home' });
  }};

  /* ============ 4. 活动列表 · 报名 · 签到 三个阶段 ============ */
  P['c-act'] = { plat: 'c', render: function () {
    var real = window.APP.state.role.c === 'c-real';
    var b = '';
    b += '<div class="cp"><div class="cp-sec" style="margin-top:4px">可报名</div>';
    b += '<div class="cp-card tap" data-act="go:c-act-detail"><div class="t">丙午年新春祈福法会</div><div class="m">12-08 09:00 - 11:30<br>大雄宝殿前广场 · 余 114 位</div></div>';
    b += '<div class="cp-card tap" data-act="go:c-act-detail"><div class="t">周末禅修体验（第 12 期）</div><div class="m">12-13 08:30 - 16:00<br>法堂 · 余 19 位</div></div>';
    b += '</div>';
    b += '<div class="cp"><div class="cp-sec">已报名 · 待签到</div>';
    b += '<div class="cp-li tap" data-act="go:c-checkin"><span>丙午年新春祈福法会</span><span class="r">去签到 ›</span></div>';
    b += '</div>';
    b += '<div class="cp"><div class="cp-sec">已结束</div>';
    b += '<div class="cp-card dim"><div class="t">盂兰盆法会</div><div class="m">11-20 · 已结束</div></div>';
    b += '</div>';
    b += '<div class="cp"><div class="cp-tip">报名与签到都要求已实名。' + (real ? '' : '<span class="lnk" data-act="go:c-realname">去实名 ›</span>') + '</div></div>';
    return roleHead('信众小程序 · 活动', '活动列表 → 报名 → 扫码签到，三个阶段在同一条链路里', cRoles()) +
      phone('活动', b, { tab: 'c-act' });
  }};

  /* ============ 5. 活动详情 / 报名 ============ */
  P['c-act-detail'] = { plat: 'c', render: function () {
    var r = window.APP.state.role.c;
    var b = '';
    b += '<div class="cp">';
    b += '<div class="cp-hero">活动主视觉（示例）</div>';
    b += '<div class="cp-title">丙午年新春祈福法会</div>';
    b += '<div class="cp-sub">福州西禅寺 · 大雄宝殿前广场</div>';
    b += '</div>';
    b += '<div class="cp"><div class="cp-list">';
    b += '<div class="cp-li">活动时间<span class="r">12-08 09:00 - 11:30</span></div>';
    b += '<div class="cp-li">报名人数<span class="r">186 / 300</span></div>';
    b += '<div class="cp-li">报名截止<span class="r">12-06 18:00</span></div>';
    b += '<div class="cp-li">费用<span class="r">免费</span></div>';
    b += '</div></div>';
    b += '<div class="cp"><div class="cp-sec">活动介绍</div><div class="cp-p">礼《药师宝忏》，祈愿国泰民安、风调雨顺。请提前 15 分钟到场，着素色宽松衣物，全程止语。</div></div>';
    b += '<div class="cp">';
    if (r === 'c-real') {
      b += '<button class="cp-btn" data-act="enroll">立即报名</button>';
      b += '<div class="cp-tip">已实名认证 · 报名后可凭二维码入场</div>';
    } else if (r === 'c-anon') {
      b += '<button class="cp-btn gray" data-act="needReal">立即报名</button>';
      b += '<div class="cp-tip warn">需完成实名认证后才能报名 · <span class="lnk" data-act="go:c-realname">去实名 ›</span></div>';
    } else {
      b += '<button class="cp-btn gray" data-act="needReal">立即报名</button>';
      b += '<div class="cp-tip warn">请先登录并完成实名认证 · <span class="lnk" data-act="go:c-realname">去实名 ›</span></div>';
    }
    b += '</div>';
    return roleHead('信众小程序 · 活动详情', '报名资格随身份自动判断', cRoles()) +
      phone('活动详情', b, { back: 'c-act' });
  }};

  /* ============ 6. 扫码签到 ============ */
  P['c-checkin'] = { plat: 'c', render: function () {
    var b = '';
    if (window.APP.state.role.c === 'c-guest') {
      b += '<div class="cp"><div class="cp-empty">扫码签到需要登录<br><br>登录后可查看待签到活动</div>';
      b += '<button class="cp-btn" data-act="setRole:c-anon">微信授权登录</button></div>';
      return roleHead('信众小程序 · 扫码签到', '登录后可用', cRoles()) + phone('扫码签到', b, { back: 'c-home' });
    }
    b += '<div class="cp"><div class="cp-sec" style="margin-top:4px">我的待签到</div>';
    b += '<div class="cp-card"><div class="t">丙午年新春祈福法会</div><div class="m">12-08 09:00 · 大雄宝殿前广场<br>已报名 · 待签到</div></div>';
    b += '</div>';
    b += '<div class="cp"><div class="cp-sec">扫码签到</div>';
    b += '<div class="cp-scan"><div class="cp-qr"></div><div class="cp-scan-t">把寺院现场二维码放进框内</div></div>';
    b += '<button class="cp-btn" data-act="checkin">模拟扫到二维码</button>';
    b += '<div class="cp-tip">二维码 30 秒刷新一次 · 同一活动每人只计一次</div></div>';
    b += '<div class="cp"><div class="cp-sec">签到说明</div><div class="cp-p">签到成功后现场人数实时上报寺院与监管端；人数超过上限 90% 时自动推送提示。</div></div>';
    return roleHead('信众小程序 · 扫码签到', '现场扫码签到，实时上报在场人数', cRoles()) +
      phone('扫码签到', b, { back: 'c-home' });
  }};

  /* ============ 7. 祈福灯（仅文化展示） ============ */
  P['c-lamp'] = { plat: 'c', render: function () {
    var b = '';
    b += '<div class="cp"><div class="cp-lamp-hd">祈福灯 · 文化展示</div>';
    b += '<div class="cp-lamp">' +
      '<div class="lm" style="left:18%"><i style="animation-delay:0s"></i><span>国泰民安</span></div>' +
      '<div class="lm" style="left:44%"><i style="animation-delay:.8s"></i><span>风调雨顺</span></div>' +
      '<div class="lm" style="left:70%"><i style="animation-delay:1.6s"></i><span>阖家安康</span></div>' +
      '</div>';
    b += '<div class="cp-tip" style="text-align:left;padding:0 2px">灯为寺院文化展示，不含任何付费、打赏、排行或积分功能。</div></div>';
    b += '<div class="cp"><div class="cp-sec">关于祈福灯</div><div class="cp-p">寺院在法会期间于殿前点灯，线上仅作文化展示与介绍，供信众了解，不提供线上点灯付费服务。</div></div>';
    return roleHead('信众小程序 · 祈福灯', '寺院文化展示内容', cRoles()) +
      phone('祈福灯', b, { back: 'c-home' });
  }};

  /* ============ 8. 寺院介绍 ============ */
  P['c-temple'] = { plat: 'c', render: function () {
    var t = DB.temples[0];
    var b = '';
    b += '<div class="cp">' + heroBox() + '<div class="cp-title">' + esc(t.name) + '</div><div class="cp-sub">' + esc(t.grade) + ' · ' + esc(t.district) + '</div></div>';
    b += '<div class="cp"><div class="cp-sec">寺院简介</div><div class="cp-p">创建于唐咸通八年（867 年），福州五大禅林之一。现占地约 120 亩，有大雄宝殿、天王殿、法堂、藏经阁等建筑。</div></div>';
    b += '<div class="cp"><div class="cp-list">';
    b += '<div class="cp-li">开放时间<span class="r">07:00 - 17:00</span></div>';
    b += '<div class="cp-li">地址<span class="r">鼓楼区工业路 455 号</span></div>';
    b += '<div class="cp-li tap" data-act="toast:正在拨打 0591-8888 0001（示例）">客堂咨询<span class="r">0591-8888 0001 ›</span></div>';
    b += '<div class="cp-li tap" data-act="toast:已打开地图导航">导航前往<span class="r">›</span></div>';
    b += '</div></div>';
    b += '<div class="cp"><div class="cp-sec">建筑与文化</div><div class="cp-list">';
    for (var i = 0; i < t.buildings.length; i++) {
      var bd = t.buildings[i];
      b += '<div class="cp-li">' + esc(bd.name) + '<span class="r">' + esc(bd.year) + ' · ' + esc(bd.area) + '</span></div>';
    }
    b += '</div></div>';
    b += '<div class="cp"><div class="cp-sec">寺院公告</div><div class="cp-list">';
    b += '<div class="cp-li">丙午年新春祈福法会<span class="r">12-08 起报名</span></div>';
    b += '<div class="cp-li">大雄宝殿修缮完工<span class="r">11-20</span></div>';
    b += '<div class="cp-li">冬季开放时间调整<span class="r">11-01</span></div>';
    b += '</div></div>';
    b += '<div class="cp"><div class="cp-sec">近期活动</div>';
    b += '<div class="cp-card tap" data-act="go:c-act-detail"><div class="t">丙午年新春祈福法会</div><div class="m">12-08 09:00 · 大雄宝殿前广场</div></div>';
    b += '</div>';
    return roleHead('信众小程序 · 寺院介绍', '内容来自监管核验的寺院档案', cRoles()) +
      phone('寺院介绍', b, { back: 'c-home' });
  }};

  /* ============ 8.5 客堂咨询 ============ */
  P['c-consult'] = { plat: 'c', render: function () {
    var b = '';
    b += '<div class="cp"><div class="cp-sec" style="margin-top:4px">联系方式</div><div class="cp-list">';
    b += '<div class="cp-li tap" data-act="toast:正在拨打 0591-8888 0001（示例）"><span>客堂电话</span><span class="r">0591-8888 0001 ›</span></div>';
    b += '<div class="cp-li">客堂位置<span class="r">山门东侧 · 天王殿旁</span></div>';
    b += '<div class="cp-li">接待时间<span class="r">07:00 - 17:00</span></div>';
    b += '</div></div>';

    b += '<div class="cp"><div class="cp-sec">常见问题</div><div class="cp-list">';
    b += '<div class="cp-faq tap" data-act="toast:第一次入寺，衣着整洁即可，殿内请勿拍照">入寺有什么礼仪要求<span class="r">›</span></div>';
    b += '<div class="cp-faq tap" data-act="toast:活动报名需完成实名认证，入寺预约不需要">活动报名要什么条件<span class="r">›</span></div>';
    b += '<div class="cp-faq tap" data-act="toast:寺院周边有公共停车场，节假日建议公共交通">开车来有地方停车吗<span class="r">›</span></div>';
    b += '<div class="cp-faq tap" data-act="toast:法会安排见「活动」页，临时调整以客堂公告为准">法会时间在哪里看<span class="r">›</span></div>';
    b += '</div></div>';

    b += '<div class="cp"><div class="cp-real">涉及教义讲解、仪轨指导等事项，请到客堂当面咨询或致电客堂，平台不受理线上问答。</div></div>';
    b += '<div style="height:14px"></div>';
    return roleHead('信众小程序 · 客堂咨询', '联系方式与常见问题', cRoles()) +
      phone('客堂咨询', b, { back: 'c-home' });
  }};

  /* ============ 9. 自愿布施 ============ */
  P['c-give'] = { plat: 'c', render: function () {
    var b = '';
    b += '<div class="cp"><div class="cp-give"><div class="g1">自愿布施 · 随喜功德</div><div class="g2">本平台不代收任何款项<br>布施直接进入寺院对公账户</div></div></div>';
    b += '<div class="cp"><div class="cp-sec">方式一 · 银行转账</div>';
    b += '<div class="cp-list">';
    b += '<div class="cp-li">户名<span class="r">福州西禅寺</span></div>';
    b += '<div class="cp-li">开户行<span class="r">中国银行福州鼓楼支行</span></div>';
    b += '<div class="cp-li tap" data-act="toast:账号已复制">账号<span class="r">4188 **** 6621　复制</span></div>';
    b += '</div>';
    b += '<div class="cp-tip" style="text-align:left;margin-top:8px">长按复制账号，转账备注可填写"功德"</div></div>';
    b += '<div class="cp"><div class="cp-sec">方式二 · 现场功德箱</div>';
    b += '<div class="cp-p">寺院山门内设有功德箱，开放时间 07:00 - 17:00。现场布施由寺院二人以上共同开箱清点。</div></div>';
    b += '<div class="cp"><div class="cp-real"><b>合规说明：</b>依据《宗教事务条例》及宗教活动场所财务管理相关规定，本平台<b>不提供在线收款、不代收捐赠、不设网络功德箱</b>。所有布施均直接进入寺院单位银行结算账户或线下功德箱。</div></div>';
    return roleHead('信众小程序 · 自愿布施', '自愿布施，平台不代收任何款项', cRoles()) +
      phone('自愿布施', b, { back: 'c-home' });
  }};

  /* ============ 10. 我的记录 ============ */
  P['c-records'] = { plat: 'c', render: function () {
    var real = window.APP.state.role.c === 'c-real';
    var b = '';
    if (!real) {
      b += '<div class="cp"><div class="cp-real">个人记录仅已实名信众可查看。当前身份：' + esc(window.curRole().name) + '。<span class="lnk" data-act="go:c-realname">去实名 ›</span></div></div>';
      b += '<div class="cp"><div class="cp-empty">完成实名后可查看本人的预约、报名与布施记录</div></div>';
    } else {
      b += '<div class="cp"><div class="cp-sec" style="margin-top:4px">入寺预约</div><div class="cp-list">';
      b += '<div class="cp-li">12-08 08:00 - 10:00<span class="r" style="color:#07a854">待入寺</span></div>';
      b += '<div class="cp-li">11-16 08:00 - 10:00<span class="r">已入寺</span></div>';
      b += '</div></div>';
      b += '<div class="cp"><div class="cp-sec">活动报名</div><div class="cp-list">';
      b += '<div class="cp-li tap" data-act="go:c-act-detail">丙午年新春祈福法会<span class="r" style="color:#07a854">已报名</span></div>';
      b += '<div class="cp-li">盂兰盆法会<span class="r">已结束</span></div>';
      b += '</div></div>';
      b += '<div class="cp"><div class="cp-sec">布施记录</div><div class="cp-list">';
      b += '<div class="cp-li tap" data-act="go:c-receipt">2026-11-20 对公转账<span class="r">¥ 500.00 ›</span></div>';
      b += '<div class="cp-li tap" data-act="go:c-receipt">2026-10-05 现场功德箱<span class="r">¥ 100.00 ›</span></div>';
      b += '</div></div>';
    }
    return roleHead('信众小程序 · 我的记录', '查看本人的预约、报名与布施记录', cRoles()) +
      phone('我的记录', b, { back: 'c-home' });
  }};

  /* ============ 11. 电子捐赠凭证 ============ */
  P['c-receipt'] = { plat: 'c', render: function () {
    var b = '';
    b += '<div class="cp"><div class="cp-receipt">';
    b += '<div class="rh">电子捐赠凭证</div>';
    b += '<div class="rl"><span>凭证编号</span><b>FZ-XCS-20261120-0093</b></div>';
    b += '<div class="rl"><span>捐赠人</span><b>' + esc(window.curRole().name) + '</b></div>';
    b += '<div class="rl"><span>收款单位</span><b>福州西禅寺</b></div>';
    b += '<div class="rl"><span>金额</span><b class="amt">¥ 500.00</b></div>';
    b += '<div class="rl"><span>方式</span><b>对公账户转账</b></div>';
    b += '<div class="rl"><span>时间</span><b>2026-11-20 10:24</b></div>';
    b += '<div class="rfoot">本凭证由寺院根据到账信息开具，平台不代收、不代开</div>';
    b += '</div></div>';
    b += '<div class="cp"><button class="cp-btn ghost" data-act="toast:已保存到相册">保存凭证</button></div>';
    return roleHead('信众小程序 · 捐赠凭证', '凭证由寺院根据到账信息开具', cRoles()) +
      phone('电子凭证', b, { back: 'c-records' });
  }};

  /* ============ 12. 实名认证 ============ */
  P['c-realname'] = { plat: 'c', render: function () {
    var r = window.APP.state.role.c;
    var b = '';
    if (r === 'c-real') {
      b += '<div class="cp"><div class="cp-ok">✓ 已完成实名认证</div>';
      b += '<div class="cp-list">';
      b += '<div class="cp-li">姓名<span class="r">陈 * 航</span></div>';
      b += '<div class="cp-li">证件号<span class="r">3501**********0218</span></div>';
      b += '<div class="cp-li">手机号<span class="r">138****6621</span></div>';
      b += '<div class="cp-li">认证时间<span class="r">2026-10-02</span></div>';
      b += '</div></div>';
      b += '<div class="cp"><div class="cp-p muted">实名信息仅用于活动报名核验，加密存储于本地服务器，不向第三方提供。</div></div>';
    } else {
      b += '<div class="cp"><div class="cp-sec" style="margin-top:4px">填写实名信息</div>';
      b += '<div class="cp-list">';
      b += '<div class="cp-li">姓名<span class="r">请填写 ›</span></div>';
      b += '<div class="cp-li">身份证号<span class="r">请填写 ›</span></div>';
      b += '<div class="cp-li">手机号<span class="r">138****6621</span></div>';
      b += '</div>';
      b += '<button class="cp-btn" data-act="setRole:c-real">提交认证</button>';
      b += '<div class="cp-tip">认证通过后可报名活动、查看个人记录</div></div>';
      b += '<div class="cp"><div class="cp-real">活动报名需完成实名认证。</div></div>';
    }
    return roleHead('信众小程序 · 实名认证', '实名信息仅用于活动报名核验', cRoles()) +
      phone('实名认证', b, { back: 'c-home' });
  }};

  /* ============ 13. 消息提醒 ============ */
  P['c-msg'] = { plat: 'c', render: function () {
    var b = '';
    b += '<div class="cp"><div class="cp-sec" style="margin-top:4px">通知</div>';
    b += '<div class="cp-tl-wrap">';
    b += tl('报名成功', '丙午年新春祈福法会 · 12-08 09:00', '<div class="cp-mini">凭二维码入场，可提前 15 分钟到</div>');
    b += tl('活动即将开始', '明天 09:00 开始，记得带好身份证件', '');
    b += tl('预约提醒', '12-08 入寺预约 08:00 - 10:00，别忘记', '');
    b += tl('实名认证通过', '现在可以报名活动了', '');
    b += '</div></div>';
    b += '<div class="cp"><div class="cp-sec">订阅设置</div><div class="cp-list">';
    b += '<div class="cp-li">活动通知<span class="r">已开启</span></div>';
    b += '<div class="cp-li">预约提醒<span class="r">已开启</span></div>';
    b += '<div class="cp-li">寺院公告<span class="r">已开启</span></div>';
    b += '</div></div>';
    return roleHead('信众小程序 · 消息', '活动通知、预约提醒、寺院公告', cRoles()) +
      phone('消息', b, { tab: 'c-msg' });
  }};

  /* ============ 14. 隐私与账号 ============ */
  P['c-privacy'] = { plat: 'c', render: function () {
    var b = '';
    b += '<div class="cp"><div class="cp-sec" style="margin-top:4px">隐私授权</div><div class="cp-list">';
    b += '<div class="cp-li">微信授权登录<span class="r">已授权</span></div>';
    b += '<div class="cp-li">手机号授权<span class="r">已授权</span></div>';
    b += '<div class="cp-li">通知授权<span class="r">已授权</span></div>';
    b += '</div></div>';
    b += '<div class="cp"><div class="cp-sec">个人信息</div><div class="cp-list">';
    b += '<div class="cp-li tap" data-act="go:c-realname">实名信息<span class="r">已认证 · 脱敏展示 ›</span></div>';
    b += '<div class="cp-li tap" data-act="toast:已导出个人数据">导出我的数据<span class="r">›</span></div>';
    b += '</div></div>';
    b += '<div class="cp"><div class="cp-sec">账号</div><div class="cp-list">';
    b += '<div class="cp-li tap danger" data-act="toast:注销需二次确认，7 日内可撤销">注销账号并删除数据<span class="r">›</span></div>';
    b += '</div></div>';
    b += '<div class="cp"><div class="cp-p muted">个人信息加密存储于本地服务器，不向第三方提供；注销后 7 日内可撤销，超期删除。</div></div>';
    return roleHead('信众小程序 · 隐私与账号', '授权管理、信息脱敏与账号注销', cRoles()) +
      phone('隐私与账号', b, { back: 'c-home' });
  }};

  /* ============ 15. 我的 ============ */
  P['c-me'] = { plat: 'c', render: function () {
    var real = window.APP.state.role.c === 'c-real';
    var b = '';
    b += '<div class="cp"><div style="display:flex;align-items:center;gap:12px;padding:6px 0">';
    b += '<div class="cp-avatar">☺</div>';
    b += '<div><div class="cp-uname">' + esc(window.curRole().name) + '</div><div class="cp-uphone">138****6621</div></div>';
    b += '</div></div>';
    b += '<div class="cp"><div class="cp-list">';
    b += '<div class="cp-li tap" data-act="go:c-records"><span>我的记录</span><span class="r">预约 · 报名 · 布施 ›</span></div>';
    b += '<div class="cp-li tap" data-act="go:c-realname">实名认证<span class="r"' + (real ? ' style="color:#07a854"' : '') + '>' + (real ? '已认证' : '未认证') + '</span></div>';
    b += '<div class="cp-li tap" data-act="go:c-privacy">隐私与账号<span class="r">›</span></div>';
    b += '</div></div>';
    b += '<div class="cp"><div class="cp-real"><b>隐私保护：</b>实名信息仅用于活动报名核验，加密存储于本地服务器，不向第三方提供。可随时申请注销账号并删除个人数据。</div></div>';
    return roleHead('信众小程序 · 我的', '记录查询与隐私管理', cRoles()) +
      phone('我的', b, { tab: 'c-me' });
  }};
})();
