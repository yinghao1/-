export interface Unit {
  id: string;
  name: string;
  serialNumber: string;
  isActive: boolean;
  initiator?: string;
  applicationDate?: string;
}

export interface Person {
  id: string;
  unitName: string;
  name: string;
  age: number;
  gender: '男' | '女';
  package: string;
  status: '已完成' | '未完成';
  participationStatus: '未参加' | '已参加';
}

export interface ReportData {
  unitId: string;
  unitName: string;
  reportSerial: string;
  checkDateStart: string;
  checkDateEnd: string;
  reportDate: string;
  totalPeople: number;
  completedPeople: number;
  notCompletedPeople: number;
  ageStats: AgeStat[];
  conclusionText: string;
  coverTitle: string;
  // 前言内容（多段落使用换行分隔）
  prefaceContent: string;
  // 封面信息
  compileUnit: string;      // 编制单位
  unitAddress: string;      // 单位地址
  appointmentPhone: string; // 体检预约电话
  // 健康建议
  adviceStrategyTitle: string;   // 重点人群干预策略标题
  adviceStrategyContent: string; // 重点人群干预策略内容
  advicePlanTitle: string;       // 职场健康促进计划标题
  advicePlanContent: string;     // 职场健康促进计划内容
}

export interface AgeStat {
  range: string;
  male: number;
  female: number;
  total: number;
  malePercent: number;
  femalePercent: number;
  totalPercent: number;
}

export enum ReportTab {
  COVER = 'cover',
  PREFACE = 'preface',
  OVERVIEW = 'overview',
  STRUCTURE = 'structure', // Age structure etc
  COMPLETION = 'completion',
  ABNORMAL = 'abnormal',
  ADVICE = 'advice',
  CONCLUSION = 'conclusion',
}