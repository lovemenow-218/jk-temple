/* 批注版 · 静态标注稿（每屏一张静态画面 + 右侧编号批注 + 连线） */
(function () {
  var P = window.PAGES;
  var svgNS = 'http://www.w3.org/2000/svg';
  var curTab = 'g';

  var ROLES = {
    g: { name: '民宗监管后台 G',
      d: '市 / 区县民宗局、街道网格员使用。这一端只解决一件事：<b>异常的时候查得到</b>。所以它的第一屏是待办清单，不是数据大屏。' },
    b: { name: '寺院运营后台 B',
      d: '住持、财务、客堂使用。这一端要把三件日常事情做顺：<b>档案别丢、活动别漏报、账目对得上</b>。权限不同，看到的菜单不同。' },
    c: { name: '信众微信小程序 C',
      d: '游客、未实名、已实名三种身份，覆盖甲方《权限清单》的全部 <b>12 个三级功能点</b>，但首页只放高频入口，其余按使用场景分布在各页。' }
  };

  var SCREENS = [
    /* ---------------- G 端 ---------------- */
    { role: 'g', code: 'A1', page: 'g-home', cap: '监管工作台', addr: 'https://mzj.fuzhou.gov.cn/workbench',
      tip: '监管人员首页。顶部四项指标显示本辖区纳管寺院、本月活动、待处置预警和本月功德资金，下方是待我处理清单、辖区动态、报备审核时效和本月上报情况。',
      notes: [
        { on: '纳管寺院', k: '四项指标', html: '依次显示：纳管寺院（已纳管家数 / 辖区总家数，下方标注待审核、已退回家数）、本月活动场次（含待审核报备与进行中场次）、待处置预警条数（其中资金类条数）、本月功德资金合计。四项都只统计当前账号辖区范围内的数据。' },
        { on: '待我处理', k: '待办清单', html: '活动报备、场所档案核验、资金预警、寺院未提交的催办四类事项混在一张表里，按紧急程度排序。每行显示事项名称、来源寺院、提交时间、状态和对应操作；审核、核验、处置进入各自处理页，催办向寺院发送提醒。' },
        { on: '49 小时', k: '等待时长', html: '等待时长从寺院提交时刻起算。超过 24 小时未处理的报备标「超 24h」，并计入右侧超 24h 未审件数；辖区动态里同一条报备显示同一计时。' },
        { on: '辖区动态', k: '辖区动态', html: '按时间倒序列出本辖区最近发生的事项，包括活动归档、档案核验通过、报备待审、档案退回，每条显示事项、时间、结果和办理人。已归档的活动可打开活动台账，查看实到人数和异常情况。' }
      ] },
    { role: 'g', code: 'A2', page: 'g-temple-detail', cap: '场所档案核验 · 一寺一档', addr: 'https://mzj.fuzhou.gov.cn/temple/JKT-FZ-005',
      tip: '场所档案核验页，一寺一档。监管人员在这里核对寺院提交的基本信息、证照材料和四项核验项，核验通过后生成电子档案并纳入辖区管理。',
      notes: [
        { on: '证照材料', k: '证照与有效期', html: '列出寺院提交的全部证照，显示证照名称、证号、有效期至和状态。有效期已过的证照标异常；宗教活动场所登记证到期前 30 天触发到期预警。' },
        { on: '核验清单', k: '四项核验', html: '核验项固定为四项：宗教活动场所登记证、统一社会信用代码证、场所主要负责人身份、建筑安全与消防材料。逐项标记已核后才可点「核验通过并纳管」，核验项不开放增删。' },
        { on: '电子档案', k: '核验结果', html: '核验通过后生成电子档案，寺院编号作为该寺在活动报备、资金台账、安全管理等模块中的唯一标识。点「退回补充」必须填写退回原因，寺院修改后重新进入待审核队列，编号不变。' },
        { on: '办理轨迹', k: '办理轨迹', html: '记录寺院提交、民宗局核验、生成电子档案并纳管三个节点，每个节点显示时间和办理人。轨迹只追加，不修改。' }
      ] },
    { role: 'g', code: 'A3', page: 'g-act-detail', cap: '活动报备审核', addr: 'https://mzj.fuzhou.gov.cn/activity/ACT-2026-018',
      tip: '活动事前报备审核页。监管人员查看活动信息、安全保障措施和报备号，给出通过或退回补充的结论；审核通过后寺院才可发布活动。',
      notes: [
        { on: '安全保障措施', k: '五项固定项', html: '安保人员及负责人、消防器材检查、医疗救护点、人流控制方案、应急预案五项必须填写，缺项不能提交审核意见。' },
        { on: '审核结论', k: '两个结论', html: '审核结论只有「通过」和「退回补充」两个选项。选退回时意见栏必填，不填不能提交；选通过时意见栏可以不填。' },
        { on: '退回时必填', k: '退回后流程', html: '退回后活动状态变为已退回，寺院修改内容重新提交后回到待审核，报备号不变，办理轨迹追加一条退回记录。' },
        { on: '已等待 49 小时', k: '审核时效', html: '等待时长从寺院提交报备的时刻起算，出现在本页办理轨迹和监管工作台的待办清单里。超过 24 小时未审核的报备在列表中标红。' }
      ] },
    { role: 'g', code: 'A4', page: 'g-cash', cap: '资金流水查阅（只读）', addr: 'https://mzj.fuzhou.gov.cn/fund',
      tip: '资金流水查阅页，只读。数据来自寺院登记的台账或导入的银行流水，监管人员可按辖区查看流水明细、对账情况和大额异动，不能修改任何金额。',
      notes: [
        { on: '只读。平台不代收', k: '数据来源', html: '本页数字来自寺院自行登记的台账或导入的银行流水，<b>不是平台收取的资金</b>。平台不代收、不沉淀、不改寺院原始账，这句口径常驻页面顶部，导出流水也带这句。' },
        { on: '流水明细', k: '明细字段', html: '每条流水显示日期、寺院、类型、渠道、金额、凭证号和备注，按时间倒序排列，默认按当前账号辖区过滤，不能跨辖区查看。' },
        { on: '大额', k: '大额标记', html: '单笔 5 万元及以上的流水标「大额」，同时生成一条资金异动预警进入监管待处置清单。流水标记和预警用同一个阈值，在一处配置。' },
        { on: '待对账', k: '对账情况', html: '已对账和待对账笔数来自寺院台账与银行流水的比对结果，待对账笔数不为 0 时在指标卡下方单独提示。' }
      ] },
    { role: 'g', code: 'A5', page: 'g-report', cap: '报表与上报', addr: 'https://mzj.fuzhou.gov.cn/report',
      tip: '报表与上报页。按上级民宗部门要求生成四类报表，每张报表可单独导出 Excel。',
      notes: [
        { on: '按上级民宗部门模板生成', k: '报表模板', html: '月报和季报的格式由<b>省民宗委统一下发模板</b>决定。当前未拿到模板，四类报表先用通用格式输出；模板下发后只调表头与字段，属于配置调整，不改流程。' },
        { on: '场所变动月报', k: '报表周期', html: '四类报表按上报周期分组：场所变动月报、活动备案统计为每月 5 日前；资金台账汇总、安全隐患处置为每季度。周期按上级要求配置。' },
        { on: '导出 Excel', k: '导出', html: '每张报表可单独导出 Excel，导出内容与页面展示一致；表头按上级模板对齐，未拿到模板期间使用通用表头。' }
      ] },

    /* ---------------- B 端 ---------------- */
    { role: 'b', code: 'B1', page: 'b-home', cap: '寺院工作台', addr: 'https://oa.xichansi.org.cn/home', asRole: { b: 'b-hall' },
      tip: '这一屏用「客堂」身份截的：财务菜单与财务指标同时消失。权限不靠讲，靠能不能看见。',
      notes: [
        { on: '待办', k: '一个工作台', html: '报备、对账、证照三类待办混在一张表里，按截止时间排。<b>寺院只有一个工作台，不该有四个入口</b>。' },
        { on: '无权限', k: '不隐藏，显示“—”', html: '没有权限时指标卡不删掉，显示“—”并标注无权限：让人知道<b>有这个数，只是我看不到</b>。这比直接隐藏更少争议。' },
        { on: '本寺档案状态', k: '常驻', html: '档案状态卡常驻右下角。档案是所有业务的根，<b>不能藏进二级菜单</b>。' },
        { on: '最近活动', k: '只给四条', html: '只显示 4 条 + “全部”。寺院活动量本来就不大，<b>做完整列表反而增加维护负担</b>。' }
      ] },
    { role: 'b', code: 'B2', page: 'b-act-new', cap: '新建活动 · 报备判断', addr: 'https://oa.xichansi.org.cn/activity/new',
      tip: '整个原型最值得讲的一屏：不是让寺院自己判断要不要报备，是系统告诉他。这是把合规从“人的自觉”变成“系统的规则”。',
      notes: [
        { on: '报备判断', k: '核心价值', html: '右边这块是<b>这套系统相对 Excel 的真正价值</b>。Excel 只能记账，它能替人做判断并留下依据。' },
        { on: '判断依据', k: '可解释', html: '判断依据逐条列出来（类型 / 人数 / 场所）。<b>结论必须能解释，否则寺院不服</b>，还得打电话问。' },
        { on: '超过 100 人阈值', k: '规则归属', html: '阈值和类型清单<b>由民宗局在监管端统一配置</b>，寺院端只读。规则的所有权决定系统的公信力——不能让寺院自己定要不要报。' },
        { on: '流程预览', k: '预期管理', html: '5 步预览写在这里，让人提前知道“要等 1-3 个工作日”，减少催问，也减少“怎么还没好”的误会。' }
      ] },
    { role: 'b', code: 'B3', page: 'b-act-detail', cap: '活动详情 · 全流程', addr: 'https://oa.xichansi.org.cn/activity/ACT-2026-018',
      tip: '用步骤条把“报备 → 审核 → 发布”的先后关系做成界面，而不是制度。没通过审核，发布按钮就是灰的。',
      notes: [
        { on: '审核通过', k: '先后关系', html: '6 步步骤条，当前步高亮，未到的步灰掉。<b>制度写进界面，比写进文件有效</b>。' },
        { on: '报备材料', k: '清单化', html: '报备材料 4 项清单化，缺一项不让提交。材料清单固定，<b>退回率会明显下降</b>。' },
        { on: '报名情况', k: '一屏看完', html: '报名名单直接嵌在详情里，寺院不用跳两个页面看人数。<b>能少一次跳转就少一次</b>。' }
      ] },
    { role: 'b', code: 'B4', page: 'b-ledger', cap: '功德台账', addr: 'https://oa.xichansi.org.cn/ledger',
      tip: '给他们一个电子功德簿，不是给他们一个收款码。前者不碰钱、不要牌照；后者要牌照、要清分备付金，一期做不了也不该做。',
      notes: [
        { on: '平台不代收、不沉淀资金', k: '一句话说清', html: '顶部的合规口径：<b>不代收、不沉淀、不做资金归集</b>。寺院的钱走寺院自己的对公账户，平台只做查阅与对账。' },
        { on: '对账', k: '日结靠这一列', html: '对账状态单独一列 + 行内动作。财务每天就干这一件事，<b>不要把对账藏进详情页</b>。' },
        { on: '凭证', k: '等宽字体', html: '凭证号用等宽字体，方便抄写和核对。<b>细节决定财务愿不愿意用</b>。' },
        { on: '待对账', k: '只讲这个数', html: '四个指标中，「待对账 2 笔」是唯一的异常信号，直接指向对账动作。' }
      ] },
    { role: 'b', code: 'B5', page: 'b-staff', cap: '人员备案', addr: 'https://oa.xichansi.org.cn/staff',
      tip: '不做考勤，只做变化。甲方一定会说“顺便把考勤也做了吧”——一期坚决不做：考勤是纯内部管理，跟监管无关。',
      notes: [
        { on: '教职人员证号', k: '留痕不是花名册', html: '记的是<b>证号和状态变化</b>，不是排班和考勤。花名册是静态的，异动留痕才是监管要的。' },
        { on: '异动', k: '行内动作', html: '异动动作放在行内，一点就报，不用进详情页。<b>路径越短，越不会被绕过</b>。' },
        { on: '已离寺', k: '不删除', html: '离寺的人不删除，只改状态并记录时间。留痕的意义在于<b>能查过去</b>，删掉就查不了了。' }
      ] },
    { role: 'b', code: 'B6', page: 'b-banner', cap: '横幅管理 · 图从哪来', addr: 'https://oa.xichansi.org.cn/system/banner', asRole: { b: 'b-hall' },
      tip: '小程序里所有能换的图都在这里配：主图、活动封面、寺院照片。尺寸跟着位置固定，传错比例会被裁。',
      notes: [
        { on: '尺寸', k: '按位置定死', html: '每个横幅位<b>只有一个合法尺寸</b>（首页主图 1080×540 即 2:1）。定死比例，上传时就能拦，不用等上线才发现被裁得难看。' },
        { on: '待审核', k: '图片要审', html: '宗教题材图片<b>客堂初审、住持终审</b>，审核记录留痕。寺院自己不能绕过审核直接上架——这是内容合规的底线。' },
        { on: '小程序端主图预览', k: '所见即所得', html: '后台直接给出小程序端的实际效果。<b>不让运营“传完再看”</b>，传之前就知道成片长什么样。' },
        { on: '小程序端主图预览', k: '图不抢功能', html: '主图在小程序里固定 150px 高。运营常想“图做大一点好看”，<b>但 banner 一高，首屏就只剩图没有功能了</b>。预览区按真实高度显示，改尺寸前先看效果。' }
      ] },
    { role: 'b', code: 'B7', page: 'b-perm', cap: '权限管理 · 功能点授权', addr: 'https://oa.xichansi.org.cn/system/perm', asRole: { b: 'b-abbot' },
      tip: '权限的呈现方式：没有权限的功能点，菜单里根本不出现，地址也被拦。不是“点不动”，是“看不见”。',
      notes: [
        { on: '功能点', k: '按功能点授权', html: '授权粒度是<b>功能点</b>（查看 / 编辑 / 导出分开），不是按页面。按页面授权最后一定变成“整页全开”。' },
        { on: '财务', k: '硬边界', html: '财务四项对客堂、教职人员<b>全灰</b>。这条不是配置出来的，是写死在规则里的硬边界——可配置的权限，迟早会被配开。' },
        { on: '勾选即授权', k: '看不见优于点不动', html: '没权限就<b>不出现菜单</b>，比灰掉按钮更干净：少一个“为什么点不动”的追问。这里勾的是菜单与功能点，勾完保存即时生效。' }
      ] },
    { role: 'b', code: 'B8', page: 'b-menu', cap: '菜单管理 · 分组与排序', addr: 'https://oa.xichansi.org.cn/system/menu', asRole: { b: 'b-abbot' },
      tip: '菜单只配分组、显隐、排序和权限点，不改业务逻辑。配置层不提供“改页面”的能力。',
      notes: [
        { on: '一级分组', k: '固定五个', html: '本寺 / 法务 / 财务 / 其他 / 系统管理，<b>分组固定不开放自定义</b>。允许随便加分组，三个月后菜单会变成一锅粥。' },
        { on: '权限点', k: '菜单挂权限', html: '每条菜单挂一个权限点，<b>菜单显隐和权限是同一件事</b>，不做两套配置——两套配置必然对不上。' },
        { on: '排序', k: '边界', html: '这里能配的只有「看不看得见、排第几、叫什么」。<b>能配页面长什么样的，叫二次开发，不叫配置</b>，一期坚决不做。' }
      ] },

    /* ---------------- C 端 ---------------- */
    { role: 'c', code: 'C1', page: 'c-home', cap: '小程序首页 · 信息分层', addr: '', asRole: { c: 'c-anon' },
      tip: '首页不设「常用功能」标题，直接一屏八格；主图固定 150px 高，只做氛围不抢功能。消息升为底部第四个 tab，记录、实名、隐私都收进「我的」。',
      notes: [
        { on: '福州西禅寺', k: '主图只做 150px', html: '主图是寺院实景两图轮播，固定 <b>150px 高、2:1 横图</b>（源图 1080×540，缩到 700 宽、40KB 左右）。图片再好看也不给更高——<b>banner 一旦超过 150px，首屏就只剩图没有功能</b>。真实项目里图由寺院提供、监管审核后上架，不做自由上传。' },
        { on: '入寺预约', k: '八格一屏', html: '一屏八格刚好放满：预约、报名、布施、寺院介绍、祈福灯、名额时段、签到、客堂咨询。<b>不设「更多」二级页，也不做翻页</b>——一屏能放下就不该让用户滑。' },
        { on: '近期活动', k: '复访理由', html: '活动直接放首页，这是信众<b>唯一会主动回来的理由</b>。只给两条 + 「全部」，不做长列表。' },
        { on: '祈福灯', k: '只做文化展示', html: '祈福灯明确<b>不含付费、打赏、排行、积分</b>。放在宫格里是入口，页面本身没有任何付费动作。' },
        { on: '当前身份', k: '按身份裁剪', html: '身份提示只在未实名时出现，已实名用户不打扰。<b>同一个页面，按身份裁剪内容</b>。' },
        { on: '消息', k: '升为一级 tab', html: '消息从宫格里挪到底部 tab，带未读数。<b>通知是典型的「有事才来」，放 tab 比放宫格更符合习惯</b>。' },
        { on: '我的', k: '低频归「我的」', html: '我的记录、实名认证、隐私与账号都收进「我的」。<b>首页只留会被反复点的入口</b>，管理的、查询的、一次性的都往下收。名额与时段已在首页宫格，不在「我的」里再放一次——同一入口两处出现，用户会以为这是两件不同的事。' },
        { on: '祈福灯', k: '图由后台下发', html: '小程序里所有能换的图（首页主图、活动封面、寺院照片）都在<b>后台「横幅管理」里配</b>，小程序端只读。<b>审批过的图才能上架</b>，不在代码里写死。' }
      ] },
    { role: 'c', code: 'C2', page: 'c-act-detail', cap: '活动详情 · 报名门槛', addr: '', asRole: { c: 'c-anon' },
      tip: '报名资格随身份变化，不用弹错误框。错误框会让人流失，引导不会。',
      notes: [
        { on: '立即报名', k: '三种状态', html: '同一个按钮三种形态：已实名＝实心红、未实名＝灰 + 去实名、游客＝灰 + 先登录。<b>这是产品设计，不是异常</b>。' },
        { on: '需完成实名认证后才能报名', k: '引导而非报错', html: '用一行引导文字代替弹窗。<b>弹窗拦人，引导留人</b>；实名门槛来自甲方的《权限清单》。' },
        { on: '活动时间', k: '四行说清', html: '时间、人数、截止、费用，四行说清楚，不多不少。信息越多，报名率越低。' },
        { on: '活动介绍', k: '内容都审过', html: '介绍文案由寺院填写、监管审核后发布。<b>C 端看到的内容都是审过的</b>，这是平台对信众的承诺。' }
      ] },
    { role: 'c', code: 'C3', page: 'c-seat', cap: '名额与时段 · 限流', addr: '', asRole: { c: 'c-real' },
      tip: '这是流程图里的“预约限流”：按日、按时段两级名额，约满即止。它的监管价值是人流可预测。',
      notes: [
        { on: '12-08', k: '两级名额', html: '按日 + 按时段两级名额。<b>大年初一有多少人来，提前一周就知道了</b>——这是这套系统给监管的第一个硬收益。' },
        { on: '已约满', k: '置灰不隐藏', html: '约满不隐藏、直接置灰：让人知道“今天满了”，而不是以为“没有这个入口”。<b>空状态比错误状态更伤人</b>。' },
        { on: '当天总量 300 人', k: '规则写在按钮下', html: '限流规则写在按钮下面，不藏在用户协议里。<b>用户看得见的规则才叫规则</b>。' }
      ] },
    { role: 'c', code: 'C4', page: 'c-give', cap: '自愿布施 · 合规底线', addr: '', asRole: { c: 'c-real' },
      tip: '全项目合规风险最高的一屏。以后谁提“加个在线支付”，拿这屏给他看。',
      notes: [
        { on: '本平台不代收任何款项', k: '先立规矩', html: '首屏先立规矩，再给方式。<b>顺序反过来，就变成了推广收款</b>。' },
        { on: '方式一', k: '只有两种', html: '银行转账 + 现场功德箱，<b>没有任何支付按钮</b>。有按钮就等于平台收款，性质完全变了。' },
        { on: '合规说明', k: '直接给依据', html: '这段引用《宗教事务条例》和场所财务管理规定，是可以直接给评审看的依据，不是角落里的免责声明。' }
      ] },
    { role: 'c', code: 'C5', page: 'c-act', cap: '活动 · 报名与签到一条链路', addr: '', asRole: { c: 'c-real' },
      tip: '签到不是给信众用的功能，是给监管采数据的功能——现场人数从这里实时上去。',
      notes: [
        { on: '已报名 · 待签到', k: '状态替代入口', html: '报名之后不需要另找「签到」入口，它就在同一个列表里。<b>按状态给下一步，而不是按功能给菜单</b>。' },
        { on: '可报名', k: '列表即入口', html: '活动列表同时承担三件事：看有什么、点进去报名、看自己的状态。<b>入口越少，路径越短</b>。' },
        { on: '报名与签到都要求已实名', k: '门槛一次说清', html: '实名要求集中写一次，不在每个按钮上重复。<b>规则说一遍，比到处弹窗有效</b>。' }
      ] },
    { role: 'c', code: 'C6', page: 'c-records', cap: '我的记录 · 权限边界', addr: '',
      tip: '个人记录只对已实名开放。权限提示要说清“为什么不能看”和“怎么才能看”。',
      notes: [
        { on: '入寺预约', k: '三类记录分开', html: '预约、报名、布施三组分开。三类记录的时间维度和用途完全不同，混在一起没人看得懂。' },
        { on: '布施记录', k: '可追溯', html: '每一笔布施都能点进电子凭证：金额、时间、方式、凭证编号。<b>可查的账，才叫对公账户</b>。' },
        { on: '2026-11-20 对公转账', k: '不含他人数据', html: '只显示本人的记录，看不到他人、也看不到寺院汇总。脱敏不是隐藏，是<b>只给你自己的</b>。' }
      ] }
  ];

  /* 功能入口 → 批注卡片。只在本端内跳：目标页有卡片、且同端，才放行 */
  var PAGE_MAP = {};
  for (var pi = 0; pi < SCREENS.length; pi++) PAGE_MAP[SCREENS[pi].page] = SCREENS[pi];

  function markJumps(row) {
    if (row.getAttribute('data-jumps-marked')) return;
    row.setAttribute('data-jumps-marked', '1');
    var code = row.getAttribute('data-screen');
    var role = row.getAttribute('data-role');
    var mock = row.querySelector('.a-mock');
    if (!mock) return;
    var links = mock.querySelectorAll('[data-act^="go:"]');
    for (var i = 0; i < links.length; i++) {
      var a = links[i];
      var page = a.getAttribute('data-act').slice(3);
      var target = PAGE_MAP[page];
      if (!target || target.role !== role || target.code === code) continue;
      a.removeAttribute('data-act');
      a.onclick = null;
      a.setAttribute('data-jump', target.code);
      a.setAttribute('title', '跳到 ' + target.code + ' ' + target.cap);
      if (a.classList) a.classList.add('a-jump'); else a.className += ' a-jump';
    }
  }

  /* 渲染某一屏的静态稿：临时切到该端身份，渲染完还原 */
  function renderMock(s) {
    var st = window.APP.state;
    var meta = P[s.page];
    var plat = meta.plat;
    var savedP = st.p, savedPage = st.page, savedRole = st.role[plat];
    st.p = plat; st.page = s.page;
    if (s.asRole && s.asRole[plat]) st.role[plat] = s.asRole[plat];
    var html = '';
    try { html = meta.render(); } catch (e) { html = '<div style="padding:40px;color:#c00">渲染失败：' + s.page + '</div>'; }
    st.p = savedP; st.page = savedPage; st.role[plat] = savedRole;
    return html;
  }

  function escAttr(t) { return String(t).replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;'); }

  /* 静态稿的外壳：顶栏 + 侧栏（截图中必须像真的后台，而不是"一块内容"） */
  var RAIL = {
    g: { t: '民宗事务监管平台', s: '市级民宗局 · 业务后台', items: [
      ['总览', '监管工作台', 'g-home'], ['总览', '辖区总览', 'g-map'],
      ['场所与活动', '寺院档案核验', 'g-temple'], ['场所与活动', '活动报备审核', 'g-act'],
      ['资金与预警', '资金流水查阅', 'g-cash'], ['资金与预警', '预警处置', 'g-warn'],
      ['统计', '报表与上报', 'g-report']] },
    b: { t: '寺院运营管理平台', s: '福州西禅寺 · 内部管理', items: [
      ['本寺', '工作台', 'b-home'], ['本寺', '寺院档案', 'b-temple'],
      ['法务', '活动与法会', 'b-act'], ['法务', '报名与签到', 'b-sign'],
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

  function screenHTML(s) {
    var isPhone = s.role === 'c';
    var h = '<div class="arow" data-screen="' + s.code + '" data-role="' + s.role + '">';
    h += '<div class="a-tip">' + s.tip + '</div>';
    h += '<div class="a-screen' + (isPhone ? ' c' : '') + '">';
    h += '<div class="a-cap"><b>' + s.code + '</b>　' + s.cap + '</div>';
    if (isPhone) {
      var mh = renderMock(s);
      var pi = mh.indexOf('<div class="phone-wrap">');
      if (pi > 0) mh = mh.slice(pi);
      h += '<div class="a-frame c"><div class="a-view" data-w="phone"><div class="a-mock mk-c">' + mh + '</div></div></div>';
    } else {
      h += '<div class="a-frame"><div class="a-bbar"><i></i><i></i><i></i><span class="addr">' + escAttr(s.addr) + '</span></div>' +
        '<div class="a-view" data-w="web"><div class="a-mock mk-' + s.role + '">' + chromeHTML(s) + '<div class="a-inner">' + renderMock(s) + '</div></div></div></div>';
    }
    h += '</div>';
    h += '<div class="a-notes">';
    for (var i = 0; i < s.notes.length; i++) {
      var n = s.notes[i];
      h += '<div class="a-note"' + (n.on ? ' data-on="' + escAttr(n.on) + '"' : '') + '>' +
        '<span class="a-idx">' + (i + 1) + '</span><p>' +
        (n.k ? '<span class="k">' + n.k + '</span>' : '') + n.html + '</p></div>';
    }
    h += '</div></div>';
    return h;
  }

  P['anno'] = { plat: 'anno', render: function () {
    var total = SCREENS.length, noteCount = 0, i, j;
    for (i = 0; i < SCREENS.length; i++) noteCount += SCREENS[i].notes.length;
    var order = ['g', 'b', 'c'];
    var shortName = { g: '监管', b: '寺院', c: '信众' };
    var h = '<div class="anno-page">';

    h += '<div class="anno-nav"><div class="nv-t">页面导航</div><div class="nv-roles">';
    for (i = 0; i < order.length; i++) {
      var nk = order[i];
      h += '<button class="arole-btn' + (nk === curTab ? ' on' : '') + '" data-anrole="' + nk + '">' + shortName[nk] + '</button>';
    }
    h += '</div>';
    for (i = 0; i < order.length; i++) {
      var nr = order[i];
      h += '<div class="nav-group' + (nr === curTab ? ' on' : '') + '" data-navrole="' + nr + '">';
      h += '<div class="nav-gt">' + ROLES[nr].name + '</div>';
      for (j = 0; j < SCREENS.length; j++) {
        if (SCREENS[j].role !== nr) continue;
        var label = SCREENS[j].cap.replace(/^[ABC]\d+\s*/, '');
        h += '<button class="nav-item" data-jump="' + SCREENS[j].code + '"><b>' + SCREENS[j].code + '</b>' + label + '</button>';
      }
      h += '</div>';
    }
    h += '</div>';

    h += '<div class="anno-main">';
    h += '<div class="anno-hd"><h1>批注版 · 静态标注稿</h1>';
    h += '<div class="sub">每屏右侧的编号批注对应画面上的同号圆点：<b>圆点标在哪，这条规则就管哪</b>。可交互的流程见上方 G / B / C 三个端。</div>';
    h += '<div class="meta"><span>共 ' + total + ' 屏</span><span>' + noteCount + ' 条批注</span></div></div>';

    h += '<div class="arolebar">';
    for (i = 0; i < order.length; i++) {
      var k = order[i];
      h += '<button class="arole-btn' + (k === curTab ? ' on' : '') + '" data-anrole="' + k + '">' + ROLES[k].name + '</button>';
    }
    h += '</div>';

    for (i = 0; i < order.length; i++) {
      var role = order[i];
      h += '<div class="arole' + (role === curTab ? ' on' : '') + '" data-arole-panel="' + role + '">';
      h += '<div class="arole-hd"><h2>' + ROLES[role].name + '</h2><div class="d">' + ROLES[role].d + '</div></div>';
      for (j = 0; j < SCREENS.length; j++) if (SCREENS[j].role === role) h += screenHTML(SCREENS[j]);
      h += '</div>';
    }
    h += '</div></div>';
    return h;
  }};

  /* ---------- 布局：缩放静态稿、定位标注点、画连线 ---------- */
  function findByText(root, txt) {
    var all = root.querySelectorAll('*'), best = null, bestLen = 1e9;
    for (var i = 0; i < all.length; i++) {
      var el = all[i];
      if (el.tagName === 'SCRIPT' || el.tagName === 'STYLE') continue;
      if (el.classList && (el.classList.contains('anno') || el.classList.contains('ph-note'))) continue;
      var t = el.textContent || '';
      if (t.indexOf(txt) < 0) continue;
      if (t.length < bestLen) { best = el; bestLen = t.length; }
    }
    return best;
  }

  function layoutRow(row) {
    markJumps(row);
    var view = row.querySelector('.a-view');
    var mock = row.querySelector('.a-mock');
    if (!view || !mock) return;
    var phone = view.getAttribute('data-w') === 'phone';
    var mockW = phone ? 434 : 1440;
    var scale = view.clientWidth / mockW;
    mock.style.transform = 'scale(' + scale + ')';
    view.style.height = Math.ceil(mock.scrollHeight * scale) + 'px';

    var oldSvg = row.querySelector('svg.alinks');
    if (oldSvg) oldSvg.parentNode.removeChild(oldSvg);
    var oldMarks = view.querySelector('.amarks');
    if (oldMarks) oldMarks.parentNode.removeChild(oldMarks);

    var marks = document.createElement('div');
    marks.className = 'amarks';
    view.appendChild(marks);

    var rowRect = row.getBoundingClientRect();
    var viewRect = view.getBoundingClientRect();
    var svg = document.createElementNS(svgNS, 'svg');
    svg.setAttribute('class', 'alinks');
    row.appendChild(svg);

    var notes = row.querySelectorAll('.a-note');
    for (var i = 0; i < notes.length; i++) {
      var note = notes[i];
      var key = note.getAttribute('data-on');
      if (!key) continue;
      var anchor = findByText(mock, key);
      if (!anchor) continue;
      var ar = anchor.getBoundingClientRect();
      if (!ar.width && !ar.height) continue;

      var mk = document.createElement('span');
      mk.className = 'mk';
      mk.textContent = String(i + 1);
      var mx = ar.right - viewRect.left + 5;
      var my = ar.top - viewRect.top + ar.height / 2 - 9;
      if (mx > viewRect.width - 20) mx = ar.left - viewRect.left - 23;
      if (mx < 0) mx = 2;
      if (my < 0) my = 0;
      if (my > viewRect.height - 18) my = viewRect.height - 18;
      mk.style.left = mx + 'px';
      mk.style.top = my + 'px';
      marks.appendChild(mk);

      var idxEl = note.querySelector('.a-idx');
      var ir = idxEl.getBoundingClientRect();
      var x1 = mx + 18 + (viewRect.left - rowRect.left);
      var y1 = my + 9 + (viewRect.top - rowRect.top);
      var x2 = ir.left - rowRect.left;
      var y2 = ir.top + ir.height / 2 - rowRect.top;
      var dx = Math.max(30, Math.min(90, (x2 - x1) * 0.45));
      var p = document.createElementNS(svgNS, 'path');
      p.setAttribute('d', 'M' + x1 + ',' + y1 + ' C' + (x1 + dx) + ',' + y1 + ' ' + (x2 - dx) + ',' + y2 + ' ' + x2 + ',' + y2);
      p.setAttribute('fill', 'none');
      p.setAttribute('stroke', '#dfa63f');
      p.setAttribute('stroke-width', '1');
      p.setAttribute('opacity', '.55');
      svg.appendChild(p);
      var c1 = document.createElementNS(svgNS, 'circle');
      c1.setAttribute('cx', x1); c1.setAttribute('cy', y1); c1.setAttribute('r', '2.4');
      c1.setAttribute('fill', '#dfa63f'); c1.setAttribute('opacity', '.75');
      svg.appendChild(c1);
    }
  }

  function layout() {
    var panel = document.querySelector('.arole.on');
    if (!panel) return;
    var rows = panel.querySelectorAll('.arow');
    for (var i = 0; i < rows.length; i++) layoutRow(rows[i]);
  }

  var reTimer = null;
  window.addEventListener('resize', function () {
    clearTimeout(reTimer);
    reTimer = setTimeout(function () { if (document.querySelector('.anno-page')) layout(); }, 140);
  });

  function jumpTo(code) {
    var panel = document.querySelector('.arole.on');
    if (!panel) return;
    var rows = panel.querySelectorAll('.arow');
    for (var i = 0; i < rows.length; i++) {
      var b = rows[i].querySelector('.a-cap b');
      if (!b || b.textContent !== code) continue;
      rows[i].scrollIntoView({ behavior: 'smooth', block: 'start' });
      rows[i].classList.remove('a-flash');
      void rows[i].offsetWidth;
      rows[i].classList.add('a-flash');
      (function (r) { setTimeout(function () { r.classList.remove('a-flash'); }, 1700); })(rows[i]);
      var items = document.querySelectorAll('.nav-item');
      for (var k = 0; k < items.length; k++) items[k].classList.toggle('on', items[k].getAttribute('data-jump') === code);
      return;
    }
  }

  document.addEventListener('click', function (e) {
    var jp = e.target;
    while (jp && jp !== document) {
      if (jp.getAttribute && jp.getAttribute('data-jump')) break;
      jp = jp.parentNode;
    }
    if (jp && jp !== document) {
      e.preventDefault();
      jumpTo(jp.getAttribute('data-jump'));
      return;
    }
    var t = e.target;
    while (t && t !== document) {
      if (t.getAttribute && t.getAttribute('data-anrole')) break;
      t = t.parentNode;
    }
    if (!t || t === document) return;
    var k = t.getAttribute('data-anrole');
    if (k === curTab) return;
    curTab = k;
    var btns = document.querySelectorAll('[data-anrole]');
    for (var i = 0; i < btns.length; i++) btns[i].classList.toggle('on', btns[i].getAttribute('data-anrole') === k);
    var panels = document.querySelectorAll('[data-arole-panel]');
    for (var j = 0; j < panels.length; j++) panels[j].classList.toggle('on', panels[j].getAttribute('data-arole-panel') === k);
    var groups = document.querySelectorAll('[data-navrole]');
    for (var n = 0; n < groups.length; n++) groups[n].classList.toggle('on', groups[n].getAttribute('data-navrole') === k);
    layout();
  });

  window.pagesAnno = { layout: layout, count: SCREENS.length };
})();

