import { Unit, Person, ReportData, AgeStat } from './types';

export const MOCK_UNITS: Unit[] = [
  { id: '1', name: '北京中航有限责任公司', serialNumber: '857392', isActive: true, initiator: '王建国', applicationDate: '2025-01-10' },
  { id: '2', name: '天津渤海航空物流有限公司', serialNumber: '2935', isActive: false, initiator: '李秀英', applicationDate: '2025-01-11' },
  { id: '3', name: '郑州中原航空港发展有限公司', serialNumber: '2936', isActive: false, initiator: '张伟', applicationDate: '2025-01-12' },
  { id: '4', name: '重庆西部航空产业有限公司', serialNumber: '2937', isActive: true, initiator: '赵丽', applicationDate: '2025-01-12' },
  { id: '5', name: '成都西南航空技术有限公司', serialNumber: '2938', isActive: false, initiator: '王强', applicationDate: '2025-01-13' },
  { id: '6', name: '深圳航空国际旅行社有限公司', serialNumber: '2939', isActive: true, initiator: '刘敏', applicationDate: '2025-01-14' },
  { id: '7', name: '广州南方航空发展有限公司', serialNumber: '2940', isActive: false, initiator: '陈静', applicationDate: '2025-01-14' },
  { id: '8', name: '上海东方航空食品有限公司', serialNumber: '2941', isActive: true, initiator: '杨洋', applicationDate: '2025-01-15' },
  { id: '9', name: '武汉天河机场集团有限公司', serialNumber: '2942', isActive: false, initiator: '徐明', applicationDate: '2025-01-15' },
  { id: '10', name: '西安咸阳国际机场股份有限公司', serialNumber: '2943', isActive: true, initiator: '周杰', applicationDate: '2025-01-16' },
  { id: '11', name: '杭州萧山国际机场有限公司', serialNumber: '2944', isActive: false, initiator: '吴刚', applicationDate: '2025-01-16' },
];

export const MOCK_PERSONS: Person[] = Array.from({ length: 11 }).map((_, i) => ({
  id: String(i + 1),
  unitName: '北京中航有限责任公司',
  name: ['孙佳琪', '刘海峰', '张晓燕', '王建国', '赵丽颖', '钱程远', '周冬雨', '吴亦凡', '郑爽秋', '冯绍峰', '冯绍峰'][i],
  age: 35,
  gender: i % 3 === 0 ? '女' : '男',
  package: i % 3 === 0 ? '女-普' : '男-普',
  status: '已完成',
  participationStatus: i < 2 ? '未参加' : '已参加',
}));

export const INITIAL_REPORT_DATA: ReportData = {
  unitId: '1',
  unitName: 'XX市供电局',
  coverTitle: '2025年度XX市供电局职工健康体检',
  reportSerial: 'TJ-2025-001',
  checkDateStart: '2025-11-11',
  checkDateEnd: '2025-11-15',
  reportDate: '2025-12-01',
  totalPeople: 283,
  completedPeople: 203,
  notCompletedPeople: 18,
  compileUnit: '温州医科大学附属第一医院体检中心',
  unitAddress: '浙江省温州市瓯海区南白象街道',
  appointmentPhone: '0577 - 55578888',
  prefaceContent: `本报告旨在为您提供贵单位员工健康体检结果的系统性分析与解读，帮助管理者全面了解团队整体健康状况、主要异常发现及相关健康风险，并为后续健康管理提供科学依据与可行建议。

报告主要包含以下四个部分：基本资料、体检完成情况、异常结果检出统计、健康问题分析及保健建议。我们将通过数据统计与专业知识说明，揭示当前员工健康的主要特点与潜在问题，同时提供相应的健康促进方向与日常保健指导。

定期健康检查不仅是发现疾病的途径，更是推动健康促进的起点。我们坚信，通过落实以"合理运动、均衡饮食、良好作息"为核心的一级预防策略，能够有效提升全员健康水平，降低疾病发生风险。`,
  conclusionText: `守护健康是一项系统工程,离不开科学的理念、积极的生活方式和持续的健康管理。现代生活节奏加快,工作压力与环境变化对身心健康的影响日益凸显,主动关注健康、实施早期干预,已成为维护个人与团队活力的重要基石。

世界卫生组织(WHO)倡导"21世纪的医学,不应该继续以疾病为主要领域,应当以人的健康作为医学的主要发展方向。"。我们深信,定期健康检查并非仅仅为了发现疾病,更是通往全面健康管理的起点。通过专业评估与个性化指导,许多潜在风险可以被及时识别并得以干预,从而真正实现从被动治疗到主动健康的转变。

温州医科大学附属第一医院体检中心秉承"以人为本,预防为先"的服务宗旨,依托完善的医疗资源与专业团队,致力于为贵单位提供精准、高效、温馨的健康管理服务。我们愿与您携手,共同构筑坚实的健康防线,助力每一位员工以最佳状态投入工作与生活。

在此,衷心感谢贵单位一直以来的信任与支持。健康之路,我们相伴同行。欢迎您随时提出宝贵意见与建议,我们将不断优化服务,为您您的健康保驾护航。`,
  ageStats: [
    { range: '21-30', male: 11, female: 3, total: 14, malePercent: 5.85, femalePercent: 3.41, totalPercent: 5.07 },
    { range: '31-40', male: 36, female: 20, total: 56, malePercent: 19.15, femalePercent: 22.73, totalPercent: 20.29 },
    { range: '41-50', male: 55, female: 38, total: 93, malePercent: 29.26, femalePercent: 43.18, totalPercent: 33.7 },
    { range: '51-60', male: 58, female: 23, total: 81, malePercent: 30.85, femalePercent: 26.14, totalPercent: 29.35 },
    { range: '60岁及以上', male: 28, female: 4, total: 32, malePercent: 14.89, femalePercent: 4.55, totalPercent: 11.59 },
  ],
  // 健康建议
  adviceStrategyTitle: '重点人群干预策略',
  adviceStrategyContent: `建议针对本次检出的 6 名重大阳性人员建立"红名单"专项档案。
1. 落实复查追踪机制，由医务室每季度跟进一次复查结果。
2. 对于高血压 3 级等高危人员，建议调整作业岗位，避免高空及高强度作业。
3. 开通就医绿色通道，协助员工快速对接三甲医院专科资源。`,
  advicePlanTitle: '职场健康促进计划',
  advicePlanContent: `建议针对高发的颈椎/代谢问题，开展工间操及食堂膳食优化：
1. 膳食干预：建议食堂减少油盐使用，增设"轻食窗口"，提供杂粮主食与深色蔬菜。
2. 运动促进：每日下午 15:00 设立 15 分钟工间操时间，鼓励员工通过"健步走"打卡兑换劳保用品。
3. 健康宣教：每季度举办一次"代谢综合征防治"专题讲座，提升全员健康素养。`
};