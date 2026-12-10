/* 寺院数字化平台一期方案原型 —— 示例数据（全部为虚构样例） */
window.DB = {
  meta: {
    version: '寺院数字化综合管理平台一期方案',
    date: '2026-11-27',
    org: '福州市民族与宗教事务局',
    scope: '一期：3 条主线 + 地基（寺院档案 / 法会活动 / 功德台账 / 权限与审核）'
  },

  /* ============ 寺院档案 ============ */
  temples: [
    {
      id: 'JKT-FZ-001', name: '福州西禅寺', short: '西禅寺',
      grade: '省重点寺院', district: '鼓楼区', addr: '福州市鼓楼区工业路 455 号',
      legal: '释明某', legalPhone: '0591-8888 0001',
      founded: '唐咸通八年（867 年）', area: '约 120 亩',
      status: '已纳管', statusKey: 'done',
      registeredAt: '2026-11-20', verifiedBy: '福州市民宗局李某某',
      certs: [
        { name: '宗教活动场所登记证', no: '闽宗场字第 3501020001 号', exp: '2028-06-30', state: '有效' },
        { name: '宗教活动场所统一社会信用代码证', no: '71350102MC0000001X', exp: '长期', state: '有效' },
        { name: '建设工程消防验收意见书', no: '榕公消验字〔2019〕第 0087 号', exp: '长期', state: '有效' }
      ],
      buildings: [
        { name: '大雄宝殿', year: '清光绪年间', area: '860 ㎡', risk: '文保建筑二级', checked: '2026-11-18' },
        { name: '天王殿', year: '1992 年重建', area: '320 ㎡', risk: '普通', checked: '2026-11-18' },
        { name: '法堂（含讲堂）', year: '2005 年', area: '540 ㎡', risk: '人员密集', checked: '2026-11-18' },
        { name: '僧寮 A 栋', year: '1998 年', area: '720 ㎡', risk: '住宿，消防重点', checked: '2026-11-18' }
      ],
      staff: [
        { name: '释明某', role: '住持', cert: '宗教教职人员证 3501020001', state: '在职' },
        { name: '释某某', role: '监院', cert: '宗教教职人员证 3501020002', state: '在职' },
        { name: '释某某', role: '知客', cert: '宗教教职人员证 3501020007', state: '在职' },
        { name: '释某某', role: '维那', cert: '宗教教职人员证 3501020011', state: '已离寺，2026-10-12 报备' }
      ],
      finance: { account: '中国银行福州鼓楼支行 4188 **** 6621', accountName: '福州西禅寺', isolated: true }
    },
    {
      id: 'JKT-FZ-002', name: '福州涌泉寺', short: '涌泉寺',
      grade: '全国重点寺院', district: '晋安区', addr: '福州市晋安区鼓山涌泉寺',
      legal: '释某某', legalPhone: '0591-8888 0002',
      founded: '唐建中四年（783 年）', area: '约 180 亩',
      status: '已纳管', statusKey: 'done',
      registeredAt: '2026-11-21', verifiedBy: '福州市民宗局李某某',
      certs: [{ name: '宗教活动场所登记证', no: '闽宗场字第 3501110002 号', exp: '2027-12-31', state: '有效' }],
      buildings: [{ name: '大雄宝殿', year: '清', area: '980 ㎡', risk: '文保建筑一级', checked: '2026-11-19' }],
      staff: [{ name: '释某某', role: '住持', cert: '宗教教职人员证 3501110002', state: '在职' }],
      finance: { account: '中国银行福州晋安支行 4188 **** 7732', accountName: '福州涌泉寺', isolated: true }
    },
    {
      id: 'JKT-FZ-003', name: '福州开元寺', short: '开元寺',
      grade: '省重点寺院', district: '鼓楼区', addr: '福州市鼓楼区开元路 78 号',
      legal: '释某某', legalPhone: '0591-8888 0003',
      founded: '南朝梁太清三年（549 年）', area: '约 60 亩',
      status: '待审核', statusKey: 'wait',
      registeredAt: '2026-11-26', verifiedBy: '—',
      certs: [{ name: '宗教活动场所登记证', no: '闽宗场字第 3501020003 号', exp: '2029-03-31', state: '有效' }],
      buildings: [{ name: '药师殿', year: '2003 年', area: '280 ㎡', risk: '普通', checked: '' }],
      staff: [{ name: '释某某', role: '住持', cert: '宗教教职人员证 3501020003', state: '在职' }],
      finance: { account: '中国银行福州鼓楼支行 4188 **** 9011', accountName: '福州开元寺', isolated: true }
    },
    {
      id: 'JKT-FZ-004', name: '福州地藏寺', short: '地藏寺',
      grade: '一般寺院', district: '台江区', addr: '福州市台江区金屏巷 12 号',
      legal: '释某某', legalPhone: '0591-8888 0004',
      founded: '清同治年间', area: '约 12 亩',
      status: '已退回', statusKey: 'reject',
      registeredAt: '2026-11-24', verifiedBy: '台江区民宗局陈某某',
      certs: [{ name: '宗教活动场所登记证', no: '闽宗场字第 3501030004 号', exp: '2026-12-31', state: '即将到期' }],
      buildings: [{ name: '大雄宝殿', year: '1988 年', area: '210 ㎡', risk: '普通', checked: '' }],
      staff: [],
      finance: { account: '未登记', accountName: '—', isolated: false }
    }
  ],

  /* ============ 寺院管理：主账号与在册人员（按场所编号归集，监管只读） ============ */
  templeMgmt: {
    'JKT-FZ-001': {
      account: { status: '已开通', phone: '138****0001', openedAt: '2026-11-21 10:00', holder: '释明某' },
      people: [
        { name: '释明某', kind: '住持', role: '场所负责人', cert: '宗教教职人员证 3501020001', phone: '138****0001', acct: '已开通', state: '在职' },
        { name: '释某某', kind: '教职人员', role: '监院', cert: '宗教教职人员证 3501020002', phone: '138****0112', acct: '已开通', state: '在职' },
        { name: '释某某', kind: '教职人员', role: '知客', cert: '宗教教职人员证 3501020007', phone: '138****0137', acct: '已开通', state: '在职' },
        { name: '张某某', kind: '工作人员', role: '客堂', cert: '—', phone: '139****2201', acct: '已开通', state: '在职' },
        { name: '李某某', kind: '工作人员', role: '财务', cert: '—', phone: '139****3312', acct: '已开通', state: '在职' }
      ],
      logs: [
        { t: '主账号生成并开通', d: '2026-11-21 10:00　档案核验通过后系统生成，发放至负责人核验手机' },
        { t: '在册人员备案 5 人', d: '2026-11-22 09:20　住持录入，教职人员证号随档核验' }
      ]
    },
    'JKT-FZ-002': {
      account: { status: '已开通', phone: '138****0002', openedAt: '2026-11-22 15:30', holder: '释某某' },
      people: [
        { name: '释某某', kind: '住持', role: '场所负责人', cert: '宗教教职人员证 3501110002', phone: '138****0002', acct: '已开通', state: '在职' },
        { name: '释某某', kind: '教职人员', role:'监院', cert: '宗教教职人员证 3501110008', phone: '138****0218', acct: '已开通', state: '在职' }
      ],
      logs: [{ t: '主账号生成并开通', d: '2026-11-22 15:30　档案核验通过后系统生成' }]
    },
    'JKT-FZ-003': {
      account: { status: '待核验', phone: '138****0003', openedAt: '—', holder: '释某某' },
      people: [
        { name: '释某某', kind: '住持', role: '场所负责人', cert: '宗教教职人员证 3501020003', phone: '138****0003', acct: '待核验', state: '待核验' }
      ],
      logs: [{ t: '场所档案提交，主账号待核验', d: '2026-11-26 16:40　核验通过后开通' }]
    },
    'JKT-FZ-004': {
      account: { status: '停用', phone: '138****0004', openedAt: '2026-11-10 09:00', holder: '—' },
      people: [],
      logs: [{ t: '主账号停用', d: '2026-11-24 17:10　场所整改中，暂停平台权限' }]
    }
  },

  /* ============ 法会 / 活动 ============ */
  activities: [
    {
      id: 'ACT-2026-018', initiator: '释明某', name: '丙午年新春祈福法会', temple: '福州西禅寺', templeId: 'JKT-FZ-001',
      type: '法会', startAt: '2026-12-08 09:00', endAt: '2026-12-08 11:30',
      place: '大雄宝殿前广场', capacity: 300, signed: 186,
      needReport: true, status: '待发布', statusKey: 'ready',
      reportNo: 'BA-2026-1103', reportAt: '2026-11-25 10:12', reviewer: '鼓楼区民宗局 王某某',
      publishedAt: '—', desc: '礼《药师宝忏》，祈愿国泰民安、风调雨顺。',
      enrolled: 186
    },
    {
      id: 'ACT-2026-019', initiator: '释觉某', name: '周末禅修体验（第 12 期）', temple: '福州西禅寺', templeId: 'JKT-FZ-001',
      type: '禅修', startAt: '2026-12-13 08:30', endAt: '2026-12-13 16:00',
      place: '法堂', capacity: 60, signed: 41,
      needReport: false, status: '已发布', statusKey: 'live',
      reportNo: '—', reportAt: '—', reviewer: '无需报备（非大型宗教活动）',
      publishedAt: '2026-11-24 15:40', desc: '一日禅，含坐禅、行禅、过堂，需全程参加。',
      enrolled: 41
    },
    {
      id: 'ACT-2026-020', initiator: '释觉某', name: '腊八施粥（民俗文化日）', temple: '福州西禅寺', templeId: 'JKT-FZ-001',
      type: '民俗活动', startAt: '2027-01-26 06:00', endAt: '2027-01-26 12:00',
      place: '山门口', capacity: 800, signed: 0,
      needReport: true, status: '待报备', statusKey: 'wait',
      reportNo: '—', reportAt: '—', reviewer: '—',
      publishedAt: '—', desc: '腊八节施粥，预计人流较大，需事前报备并做限流。',
      enrolled: 0
    },
    {
      id: 'ACT-2026-021', initiator: '释真某', name: '每月朔望日诵经（12 月）', temple: '福州西禅寺', templeId: 'JKT-FZ-001',
      type: '日常法务', startAt: '2026-12-15 07:00', endAt: '2026-12-15 08:30',
      place: '大雄宝殿', capacity: 120, signed: 0,
      needReport: false, status: '草稿', statusKey: 'draft',
      reportNo: '—', reportAt: '—', reviewer: '—',
      publishedAt: '—', desc: '常规法务活动。', enrolled: 0
    },
    {
      id: 'ACT-2026-011', initiator: '释某某', name: '盂兰盆法会', temple: '福州涌泉寺', templeId: 'JKT-FZ-002',
      type: '法会', startAt: '2026-11-20 09:00', endAt: '2026-11-20 11:00',
      place: '大雄宝殿', capacity: 500, signed: 468,
      needReport: true, status: '已结束', statusKey: 'done',
      reportNo: 'BA-2026-0987', reportAt: '2026-11-10 09:30', reviewer: '晋安区民宗局 张某某',
      publishedAt: '2026-11-11 10:00', desc: '人流峰值 468 人，未超 500 人上限，现场无异常。', enrolled: 468
    },
    {
      id: 'ACT-2026-010', initiator: '释明某', name: '观音诞祈福法会', temple: '福州西禅寺', templeId: 'JKT-FZ-001',
      type: '法会', startAt: '2026-11-08 09:00', endAt: '2026-11-08 11:30',
      place: '大雄宝殿前广场', capacity: 300, signed: 254,
      needReport: true, status: '已结束', statusKey: 'done',
      reportNo: 'BA-2026-1055', reportAt: '2026-10-30 14:20', reviewer: '鼓楼区民宗局 王某某',
      publishedAt: '2026-11-01 09:00', desc: '观音诞辰祈福法会，已结束并归档。', enrolled: 254
    },
    {
      id: 'ACT-2026-022', initiator: '释明某', name: '冬至祭祖普佛法会', temple: '福州西禅寺', templeId: 'JKT-FZ-001',
      type: '法会', startAt: '2026-12-21 09:00', endAt: '2026-12-21 11:00',
      place: '大雄宝殿前广场', capacity: 200, signed: 0,
      needReport: true, status: '已退回', statusKey: 'reject',
      reportNo: 'BA-2026-1121', reportAt: '2026-11-28 15:20', reviewer: '鼓楼区民宗局 王某某',
      rejectReason: '安全保障方案未包含医疗救护配置', rejectMats: ['安全保障方案'], rejectAt: '2026-11-29 10:05',
      publishedAt: '—', desc: '冬至祭祖普佛，需事前报备。', enrolled: 0
    },
    {
      id: 'ACT-2026-023', initiator: '释真某', name: '药师佛圣诞祈福法会', temple: '福州西禅寺', templeId: 'JKT-FZ-001',
      type: '法会', startAt: '2026-12-28 09:00', endAt: '2026-12-28 11:30',
      place: '大雄宝殿前广场', capacity: 300, signed: 0,
      needReport: true, status: '待审核', statusKey: 'wait',
      reportNo: 'BA-2026-1128', reportAt: '2026-11-25 18:00', reviewer: '—',
      publishedAt: '—', desc: '药师佛圣诞祈福法会，预计 300 人。', enrolled: 0
    }
  ],

  /* 报名名单（西禅寺新春祈福法会） */
  enrollments: [
    { name: '林某某', phone: '138****6621', real: true, at: '2026-11-26 09:12', checked: true, checkAt: '2026-12-08 09:03' },
    { name: '陈某某', phone: '139****3312', real: true, at: '2026-11-26 10:33', checked: true, checkAt: '2026-12-08 09:05' },
    { name: '黄某某', phone: '137****8890', real: true, at: '2026-11-26 14:20', checked: false, checkAt: '—' },
    { name: '吴某某', phone: '135****1123', real: true, at: '2026-11-26 18:41', checked: false, checkAt: '—' },
    { name: '郑某某', phone: '136****5567', real: true, at: '2026-11-27 08:02', checked: false, checkAt: '—' }
  ],

  /* ============ 功德 / 资金台账 ============ */
  ledgers: [
    { id: 'GD-2026-1102', date: '2026-11-27', kind: '布施', channel: '对公账户转账', amount: 2000.00, donor: '林某某（自愿）', payer: '林某某', voucher: '银转 20261127-0041', note: '扫码引导后自行转账', sync: '已对账' },
    { id: 'GD-2026-1101', date: '2026-11-27', kind: '布施', channel: '线下功德箱', amount: 3860.50, donor: '匿名', payer: '—', voucher: '现金解款单 0087', note: '当日功德箱清点（2 人监点）', sync: '已对账' },
    { id: 'GD-2026-1098', date: '2026-11-26', kind: '法会随喜', channel: '对公账户转账', amount: 12000.00, donor: '某居士（自愿）', payer: '某居士', voucher: '银转 20261126-0117', note: '新春祈福法会随喜', sync: '已对账' },
    { id: 'GD-2026-1097', date: '2026-11-26', kind: '布施', channel: '对公账户转账', amount: 500.00, donor: '陈某某（自愿）', payer: '陈某某', voucher: '银转 20261126-0093', note: '', sync: '待对账' },
    { id: 'GD-2026-1095', date: '2026-11-25', kind: '布施', channel: '线下功德箱', amount: 2210.00, donor: '匿名', payer: '—', voucher: '现金解款单 0086', note: '当日功德箱清点', sync: '已对账' },
    { id: 'GD-2026-1090', date: '2026-11-24', kind: '其他', channel: '对公账户转账', amount: 50000.00, donor: '某公司（定向捐赠）', payer: '福建某建设有限公司', voucher: '银转 20261124-0003', note: '定向用于大殿修缮', sync: '已对账' }
  ],

  budget: { month: 186420.00, lastMonth: 152300.00, count: 1284, avg: 145.2 },

  /* ============ 物联网设备（演示数据） ============ */
  devices: [
    { id: 'IOT-FZ-0101', temple: '福州西禅寺', type: '人流计数', model: '客流统计一体机', loc: '山门入口', bind: '丙午年新春祈福法会', comm: '4G', status: '在线', last: '2026-11-27 15:29', reading: '当前在场 186 人 / 上限 300 人', reports: [
      { at: '2026-11-27 15:29', text: '在场人数 186' }, { at: '2026-11-27 15:28', text: '在场人数 183' }, { at: '2026-11-27 15:27', text: '在场人数 179' }],
      alarms: [{ at: '2026-11-20 11:02', text: '接近上限 90%，提示分流', state: '已处置', by: '西禅寺 法务组 释明安', doneAt: '2026-11-20 11:35' }] },
    { id: 'IOT-FZ-0102', temple: '福州西禅寺', type: '人流计数', model: '客流统计一体机', loc: '大雄宝殿', bind: '丙午年新春祈福法会', comm: '4G', status: '在线', last: '2026-11-27 15:29', reading: '当前在场 74 人 / 上限 200 人', reports: [
      { at: '2026-11-27 15:29', text: '在场人数 74' }, { at: '2026-11-27 15:28', text: '在场人数 71' }], alarms: [] },
    { id: 'IOT-FZ-0103', temple: '福州西禅寺', type: '人流计数', model: '闸机客流传感器', loc: '天王殿侧门', bind: '—', comm: 'NB-IoT', status: '离线', last: '2026-11-27 13:42', reading: '设备离线，最后数据：在场 12 人', reports: [
      { at: '2026-11-27 13:42', text: '在场人数 12' }, { at: '2026-11-27 13:41', text: '在场人数 12' }],
      alarms: [{ at: '2026-11-27 13:42', text: '设备离线超过 30 分钟', state: '待处置' }] },
    { id: 'IOT-FZ-0201', temple: '福州西禅寺', type: '消防监测', model: '无线烟感探测器', loc: '大雄宝殿', bind: '—', comm: 'NB-IoT', status: '在线', last: '2026-11-27 15:28', reading: '烟雾浓度正常，电量为 82%', reports: [
      { at: '2026-11-27 15:28', text: '烟雾 0.3 %obs/m，正常' }, { at: '2026-11-27 14:28', text: '烟雾 0.3 %obs/m，正常' }], alarms: [] },
    { id: 'IOT-FZ-0202', temple: '福州西禅寺', type: '消防监测', model: '消防水压传感器', loc: '藏经楼', bind: '—', comm: 'NB-IoT', status: '故障', last: '2026-11-27 11:05', reading: '水压 0.18 MPa，低于阈值', reports: [
      { at: '2026-11-27 11:05', text: '水压 0.18 MPa' }, { at: '2026-11-27 10:05', text: '水压 0.21 MPa' }],
      alarms: [{ at: '2026-11-27 11:05', text: '水压低于 0.20 MPa 阈值', state: '待处置' }] },
    { id: 'IOT-FZ-0104', temple: '福州西禅寺', type: '人流计数', model: '客流统计一体机', loc: '法堂', bind: '周末禅修体验', comm: 'WiFi', status: '在线', last: '2026-11-27 15:29', reading: '当前在场 41 人 / 上限 60 人', reports: [
      { at: '2026-11-27 15:29', text: '在场人数 41' }, { at: '2026-11-27 15:28', text: '在场人数 40' }], alarms: [] },
    { id: 'IOT-YQ-0201', temple: '福州涌泉寺', type: '消防监测', model: '无线烟感探测器', loc: '藏经阁', bind: '—', comm: 'NB-IoT', status: '离线', last: '2026-11-27 09:18', reading: '设备离线，最后数据：烟雾正常', reports: [
      { at: '2026-11-27 09:18', text: '烟雾 0.2 %obs/m，正常' }],
      alarms: [{ at: '2026-11-27 09:18', text: '设备离线超过 30 分钟', state: '待处置' }] },
    { id: 'IOT-DZ-0101', temple: '福州地藏寺', type: '人流计数', model: '客流统计一体机', loc: '山门入口', bind: '—', comm: '4G', status: '在线', last: '2026-11-27 15:28', reading: '当前在场 23 人 / 上限 150 人', reports: [
      { at: '2026-11-27 15:28', text: '在场人数 23' }], alarms: [] }
  ],

  /* 物联网平台接口返回的可接入设备，寺院端点新增时拉取 */
  iotCandidates: [
    { id: 'IOT-FZ-0101', type: '人流计数', model: '客流统计一体机', comm: '4G', lastSeen: '2026-11-27 15:29' },
    { id: 'IOT-FZ-0105', type: '人流计数', model: '客流统计一体机', comm: '4G', lastSeen: '2026-11-27 15:27' },
    { id: 'IOT-FZ-0106', type: '人流计数', model: '闸机客流传感器', comm: 'NB-IoT', lastSeen: '2026-11-27 15:26' },
    { id: 'IOT-FZ-0203', type: '消防监测', model: '无线烟感探测器', comm: 'NB-IoT', lastSeen: '2026-11-27 15:25' },
    { id: 'IOT-FZ-0204', type: '消防监测', model: '消防水压传感器', comm: 'NB-IoT', lastSeen: '2026-11-27 15:24' },
    { id: 'IOT-FZ-0205', type: '消防监测', model: '智能烟感探测器', comm: 'WiFi', lastSeen: '2026-11-27 15:22' }
  ],

  /* ============ 监管看板 ============ */
  gov: {
    temples: 10, templesDone: 7, templesWait: 2, templesReject: 1,
    acts: 23, actsWait: 3, actsLive: 5, actsMonth: 18,
    warn: 1, cashMonth: 1286400.00
  },

  roles: {
    g: [
      { id: 'g-admin', name: '省民宗委超管', desc: '全省数据，可发放账号、配置分级权限' },
      { id: 'g-city', name: '市民宗局监管员', desc: '本市全部寺院与活动，可审核报备、处置预警' },
      { id: 'g-county', name: '区县民宗局监管员', desc: '本辖区寺院与活动，可初审报备' },
      { id: 'g-grid', name: '街道网格员', desc: '只能报送线索与现场情况，不能审核' }
    ],
    b: [
      { id: 'b-abbot', name: '住持 / 场所负责人', desc: '本寺全部数据，可审批内部事项' },
      { id: 'b-finance', name: '财务', desc: '资金台账、对账、报表；不能改活动' },
      { id: 'b-hall', name: '客堂', desc: '活动、报名、签到；**看不到财务**' },
      { id: 'b-asset', name: '物资管理员', desc: '物资出入库；二期功能，本期仅占位' },
      { id: 'b-clergy', name: '教职人员', desc: '只看本人信息与法务安排；**看不到财务**' }
    ],
    c: [
      { id: 'c-guest', name: '游客（未登录）', desc: '只看公开内容，不能预约、不能报名' },
      { id: 'c-anon', name: '未实名用户', desc: '可入寺预约、可看活动，**不能报名**' },
      { id: 'c-real', name: '已实名信众', desc: '可报名、可签到、可看本人布施记录' }
    ],
    a: [
      { id: 'a-admin', name: '平台超级管理员', desc: '管理全部寺院、平台账号与系统配置' }
    ]
  },

  /* ============ 引导脚本 ============ */
  tour: [
    { p: 'cover', page: 'cover', t: '一句话说清这次要干什么', d: '一期只做 3 条主线：寺院档案、法会活动、功德台账。这份原型把它们做成能点的界面，今天先走一遍。' },
    { p: 'b', page: 'b-home', t: '① 寺院端：一天的工作从工作台开始', d: '住持/负责人登录后看到本寺待办：1 个活动待报备、2 笔流水待对账、1 条证照将到期。' },
    { p: 'b', page: 'b-temple', t: '② 补全寺院档案（主线 1）', d: '证照、建筑、教职人员三类底数。档案是后面所有模块的数据源头——没有档案，活动报备和资金监管都无从谈起。' },
    { p: 'g', page: 'g-temple', t: '③ 监管端核验并纳管（同一份数据，换个视角）', d: '寺院提交的档案，在这里变成一条待审核记录。审核通过后生成电子档案，一寺一档就此建立。' },
    { p: 'b', page: 'b-act-new', t: '④ 寺院发起一场法会（主线 2）', d: '填活动信息，系统自动判断"是否需要事前报备"——这是合规的关键卡点，不能靠人记。' },
    { p: 'g', page: 'g-act', t: '⑤ 监管端审核报备', d: '审核通过才允许发布。这就是"事前报备"落地的那一步，全程留痕，可追溯谁在什么时候批的。' },
    { p: 'c', page: 'c-home', t: '⑥ 小程序首页：一屏八个高频入口', d: '预约、报名、布施、寺院介绍、祈福灯、名额时段、签到、记录，两行四列一屏放下。消息升为底部第四个 tab，其余都收在「我的」。' },
    { p: 'c', page: 'c-act-detail', t: '⑦ 活动报名：实名门槛做在按钮上', d: '未实名点报名不是报错，而是引导去实名。这是产品细节，也是权限清单落地的地方。' },
    { p: 'c', page: 'c-act', t: '⑧ 活动：列表、报名、签到一条链路', d: '不另设签到入口——报名之后列表里就是「去签到」。现场人数实时上报，超过上限 90% 推送提示。' },
    { p: 'c', page: 'c-give', t: '⑨ 布施只有引导，平台不代收（主线 3）', d: '这是整个项目最硬的一条红线：不做网上功德箱。小程序只展示寺院对公账户和线下功德箱位置，钱一分不经过平台。' },
    { p: 'b', page: 'b-ledger', t: '⑩ 寺院自己记账，平台只做电子功德簿', d: '流水由寺院财务登记或银行流水导入，平台不碰钱，只保证账可查、可对、可上报。' },
    { p: 'g', page: 'g-cash', t: '⑪ 监管端只读，看得到但改不了', d: '监管能看流水，但不能改寺院原始账。这条边界写进了权限设计。' },
    { p: 'b', page: 'b-home', t: '⑫ 换个角色，菜单就变了', d: '把左侧身份切到"客堂"——财务菜单直接消失。权限不是一张矩阵表，是登录后就看不见。' }
  ]
};
