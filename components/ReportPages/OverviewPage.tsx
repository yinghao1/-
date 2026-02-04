import { defineComponent, ref } from 'vue';
import { ReportData } from '../../types';

export default defineComponent({
  name: 'OverviewPage',
  props: {
    data: {
      type: Object as () => ReportData,
      required: true
    },
    showCharts: {
      type: Boolean,
      default: true
    }
  },
  setup() {
    return {};
  },
  template: `
    <div class="w-full h-full p-12 flex flex-col relative bg-white">
      <!-- Header Decoration -->
      <div class="absolute top-0 left-0 w-full h-[80px] bg-gradient-to-r from-blue-50 to-white border-b border-blue-100 flex items-center px-12">
        <h2 class="text-2xl font-bold text-slate-800 flex items-center gap-4">
           <span class="text-blue-600 text-4xl font-black">2</span> 报告综述
        </h2>
        <div class="ml-auto text-blue-300">
             <svg class="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" /></svg>
        </div>
      </div>

      <!-- Content Section -->
      <div class="mt-[80px] flex-1 overflow-y-auto">
        <!-- Page Title -->
        <h3 class="text-xl font-bold text-slate-800 mb-6">一、报告综述</h3>

        <!-- Stats Cards -->
        <div class="grid grid-cols-3 gap-4 mb-6">
          <div class="bg-gray-50 rounded-lg p-4 text-center border border-gray-100">
            <p class="text-sm text-gray-500 mb-2">参检率</p>
            <p class="text-3xl font-black text-blue-600">96.17%</p>
          </div>
          <div class="bg-gray-50 rounded-lg p-4 text-center border border-gray-100">
            <p class="text-sm text-gray-500 mb-2">异常率</p>
            <p class="text-3xl font-black text-orange-500">99.64%</p>
          </div>
          <div class="bg-gray-50 rounded-lg p-4 text-center border border-gray-100">
            <p class="text-sm text-gray-500 mb-2">重阳人数</p>
            <p class="text-3xl font-black text-red-500">6</p>
          </div>
        </div>

        <!-- Charts Section -->
        <div v-if="showCharts" class="grid grid-cols-3 gap-4 mb-6">
          <!-- 总体完成进度 - 环形图 -->
          <div class="bg-white rounded-lg p-4 border border-gray-100">
            <p class="text-sm text-gray-600 text-center mb-3">总体完成进度</p>
            <div class="relative w-24 h-24 mx-auto">
              <svg class="w-full h-full transform -rotate-90" viewBox="0 0 36 36">
                <circle cx="18" cy="18" r="15.9" fill="none" stroke="#e5e7eb" stroke-width="3"/>
                <circle cx="18" cy="18" r="15.9" fill="none" stroke="#3b82f6" stroke-width="3" stroke-dasharray="96, 100" stroke-linecap="round"/>
              </svg>
              <div class="absolute inset-0 flex items-center justify-center">
                <span class="text-xs text-gray-600">96%</span>
              </div>
            </div>
            <div class="flex justify-center gap-4 mt-2 text-xs">
              <span class="flex items-center gap-1"><span class="w-2 h-2 bg-blue-500 rounded-full"></span>96</span>
              <span class="flex items-center gap-1"><span class="w-2 h-2 bg-red-400 rounded-full"></span>4</span>
            </div>
          </div>

          <!-- 套餐完成分布 - 横向条形图 -->
          <div class="bg-white rounded-lg p-4 border border-gray-100">
            <p class="text-sm text-gray-600 text-center mb-3">套餐完成分布</p>
            <div class="space-y-3">
              <div class="flex items-center gap-2">
                <span class="text-xs text-gray-500 w-12 shrink-0">男<br/><span class="text-[10px]">(00072612)</span></span>
                <div class="flex-1 bg-gray-100 rounded-full h-4 overflow-hidden">
                  <div class="bg-blue-500 h-full rounded-full" style="width: 95%"></div>
                </div>
              </div>
              <div class="flex items-center gap-2">
                <span class="text-xs text-gray-500 w-12 shrink-0">女未婚<br/><span class="text-[10px]">(00072124)</span></span>
                <div class="flex-1 bg-gray-100 rounded-full h-4 overflow-hidden">
                  <div class="bg-blue-500 h-full rounded-full" style="width: 70%"></div>
                </div>
              </div>
              <div class="flex items-center gap-2">
                <span class="text-xs text-gray-500 w-12 shrink-0">女已婚<br/><span class="text-[10px]">(00002125)</span></span>
                <div class="flex-1 bg-gray-100 rounded-full h-4 overflow-hidden">
                  <div class="bg-blue-500 h-full rounded-full" style="width: 88%"></div>
                </div>
                <span class="text-xs text-gray-400">88</span>
              </div>
            </div>
          </div>

          <!-- A/B类危机值分布 - 柱状图 -->
          <div class="bg-white rounded-lg p-4 border border-gray-100">
            <p class="text-sm text-gray-600 text-center mb-3">A/B类危机值分布</p>
            <div class="flex items-end justify-center gap-8 h-20">
              <div class="flex flex-col items-center">
                <span class="text-xs text-blue-600 font-bold mb-1">2</span>
                <div class="w-10 bg-blue-500 rounded-t" style="height: 40px"></div>
                <span class="text-xs text-gray-500 mt-1">A类</span>
              </div>
              <div class="flex flex-col items-center">
                <span class="text-xs text-red-500 font-bold mb-1">4</span>
                <div class="w-10 bg-red-500 rounded-t" style="height: 60px"></div>
                <span class="text-xs text-gray-500 mt-1">B类</span>
              </div>
            </div>
          </div>
        </div>

        <!-- Text Content -->
        <div class="space-y-4 text-sm text-gray-700 leading-relaxed">
          <div>
            <h4 class="font-bold text-blue-600 mb-2">1.1 参检情况</h4>
            <p class="text-justify">本次体检计划应检 287 人，实检 276 人，参检率为 96.17%。整体参检配合度较高，体现了单位对员工健康的重视。未参检人员主要集中在出差及驻外人员，建议后续安排补检。</p>
          </div>

          <div>
            <h4 class="font-bold text-blue-600 mb-2">1.2 异常检出</h4>
            <p class="text-justify">本次体检结果显示，异常检出率高达 99.64%（共 275 人检出至少一项异常）。主要健康问题集中在代谢类（血脂、脂肪肝、尿酸）及甲状腺相关指标，呈现出"高代谢风险"与"年龄正相关"的特点。</p>
          </div>

          <!-- Risk Alert Box -->
          <div class="bg-red-50 border border-red-100 rounded-lg p-4">
            <h4 class="font-bold text-red-600 mb-2">1.3 风险提示</h4>
            <p class="text-justify text-red-700">需重点关注 6 例重大阳性结果，其中包含高血压危象及疑似恶性占位病变，已第一时间启动危急值报告流程。此外，心血管疾病风险在 45 岁以上男性群体中显著升高，需引起管理层高度重视。</p>
          </div>
        </div>
      </div>

      <!-- Footer Section -->
      <div class="absolute bottom-[30px] left-12 right-12">
        <div class="flex justify-between text-sm text-slate-400">
          <span>{{ data.unitName }} · 2025</span>
          <span>Confidential</span>
        </div>
      </div>
    </div>
  `
});
