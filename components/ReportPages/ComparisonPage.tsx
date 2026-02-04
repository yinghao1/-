import { defineComponent, computed } from 'vue';
import { ReportData } from '../../types';

export default defineComponent({
  name: 'ComparisonPage',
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
    // 高频异常 Top 5 趋势数据
    const trendData = computed(() => [
      { name: '屈光不正', rate2024: '84.1%', rate2025: '85.87%', trend: 'up' },
      { name: '脂肪肝', rate2024: '68.5%', rate2025: '71.01%', trend: 'up' },
      { name: '甲状腺结节', rate2024: '55.2%', rate2025: '57.97%', trend: 'up' },
      { name: '铁蛋白升高', rate2024: '50.1%', rate2025: '49.28%', trend: 'down' },
      { name: '总胆固醇升高', rate2024: '45.3%', rate2025: '47.46%', trend: 'up' },
    ]);

    // A/B类对比数据
    const abCompareData = computed(() => [
      { category: 'A类', year2024: 1, year2025: 2 },
      { category: 'B类', year2024: 3, year2025: 4 },
    ]);

    return { trendData, abCompareData };
  },
  template: `
    <div class="w-full h-full p-12 flex flex-col relative bg-white">
      <!-- Header Decoration -->
      <div class="absolute top-0 left-0 w-full h-[80px] bg-gradient-to-r from-blue-50 to-white border-b border-blue-100 flex items-center px-12">
        <h2 class="text-2xl font-bold text-slate-800 flex items-center gap-4">
           <span class="text-blue-600 text-4xl font-black">5</span> 异常分析
        </h2>
        <div class="ml-auto text-blue-300">
             <svg class="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" /></svg>
        </div>
      </div>

      <!-- Content Section -->
      <div class="mt-[80px] flex-1 overflow-y-auto">
        <!-- Page Title -->
        <h3 class="text-xl font-bold text-slate-800 mb-6">五、往期体检对比</h3>

        <!-- Summary Box -->
        <div class="bg-gray-50 border border-gray-200 rounded-lg p-4 mb-6">
          <p class="text-sm text-gray-700 leading-relaxed">与 2024 年体检数据相比，本次体检异常检出率略有上升（+1.52%）。代谢类指标（脂肪肝、胆固醇）呈现持续上升趋势，提示员工生活方式干预需进一步加强。重阳人数较去年增加 2 人，需引起重视。</p>
        </div>

        <!-- Stats Cards -->
        <div class="grid grid-cols-2 gap-4 mb-6">
          <div class="bg-white border border-gray-200 rounded-lg p-4 text-center">
            <p class="text-sm text-gray-500 mb-2">异常检出率变化</p>
            <p class="text-3xl font-black text-red-500 flex items-center justify-center gap-2">
              98.12%
              <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6" /></svg>
            </p>
            <p class="text-xs text-gray-400 mt-1">2024 (98.12%) vs 2025 (99.64%)</p>
          </div>
          <div class="bg-white border border-gray-200 rounded-lg p-4 text-center">
            <p class="text-sm text-gray-500 mb-2">重阳人数变化</p>
            <p class="text-3xl font-black text-red-500 flex items-center justify-center gap-2">
              +2
              <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6" /></svg>
            </p>
            <p class="text-xs text-gray-400 mt-1">2024 (4人) vs 2025 (6人)</p>
          </div>
        </div>

        <!-- A/B类对比图表 -->
        <div v-if="showCharts" class="mb-6">
          <p class="text-sm font-medium text-gray-700 mb-3">两年重阳 A/B 类对比</p>
          <div class="bg-white border border-gray-100 rounded-lg p-4">
            <!-- Chart Area -->
            <div class="h-40 flex items-end justify-center gap-16 border-b border-gray-200 pb-4 relative">
              <!-- Y-Axis Labels -->
              <div class="absolute left-0 top-0 bottom-4 w-6 flex flex-col justify-between text-xs text-gray-400">
                <span>4</span>
                <span>3</span>
                <span>2</span>
                <span>1</span>
                <span>0</span>
              </div>

              <!-- Y-Axis Grid -->
              <div class="absolute left-8 right-0 top-0 bottom-4 flex flex-col justify-between pointer-events-none">
                <div class="w-full h-px border-t border-dashed border-gray-200"></div>
                <div class="w-full h-px border-t border-dashed border-gray-200"></div>
                <div class="w-full h-px border-t border-dashed border-gray-200"></div>
                <div class="w-full h-px border-t border-dashed border-gray-200"></div>
                <div class="w-full h-px border-t border-gray-200"></div>
              </div>

              <!-- Bars -->
              <div v-for="item in abCompareData" :key="item.category" class="flex flex-col items-center z-10">
                <div class="flex items-end gap-2 h-32">
                  <!-- 2024 Bar -->
                  <div class="w-10 bg-gray-400 rounded-t relative" :style="{ height: (item.year2024 / 4 * 100) + '%' }">
                    <span class="absolute -top-5 left-1/2 -translate-x-1/2 text-xs text-gray-500">{{ item.year2024 }}</span>
                  </div>
                  <!-- 2025 Bar -->
                  <div class="w-10 bg-red-500 rounded-t relative" :style="{ height: (item.year2025 / 4 * 100) + '%' }">
                    <span class="absolute -top-5 left-1/2 -translate-x-1/2 text-xs text-red-500">{{ item.year2025 }}</span>
                  </div>
                </div>
                <span class="text-xs text-gray-500 mt-2">{{ item.category }}</span>
              </div>
            </div>

            <!-- Legend -->
            <div class="flex items-center justify-center gap-6 mt-4">
              <div class="flex items-center gap-2">
                <div class="w-4 h-4 bg-gray-400 rounded-sm"></div>
                <span class="text-sm text-gray-600">2024年</span>
              </div>
              <div class="flex items-center gap-2">
                <div class="w-4 h-4 bg-red-500 rounded-sm"></div>
                <span class="text-sm text-gray-600">2025年</span>
              </div>
            </div>
          </div>
        </div>

        <!-- 高频异常 Top 5 趋势表 -->
        <div>
          <p class="text-sm font-medium text-gray-700 mb-3">高频异常 Top 5 趋势</p>
          <div class="border border-gray-200 rounded-lg overflow-hidden">
            <table class="w-full text-sm">
              <thead class="bg-gray-50">
                <tr>
                  <th class="py-2 px-4 text-left font-medium text-gray-600 border-b border-gray-200">异常名称</th>
                  <th class="py-2 px-4 text-center font-medium text-gray-600 border-b border-gray-200">2024年</th>
                  <th class="py-2 px-4 text-center font-medium text-gray-600 border-b border-gray-200">2025年</th>
                  <th class="py-2 px-4 text-center font-medium text-gray-600 border-b border-gray-200">趋势</th>
                </tr>
              </thead>
              <tbody>
                <tr v-for="item in trendData" :key="item.name" class="border-b border-gray-100 last:border-b-0">
                  <td class="py-3 px-4 text-gray-700 font-medium">{{ item.name }}</td>
                  <td class="py-3 px-4 text-center text-gray-500">{{ item.rate2024 }}</td>
                  <td class="py-3 px-4 text-center text-red-500 font-medium">{{ item.rate2025 }}</td>
                  <td class="py-3 px-4 text-center">
                    <svg v-if="item.trend === 'up'" class="w-5 h-5 mx-auto text-red-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6" />
                    </svg>
                    <svg v-else class="w-5 h-5 mx-auto text-green-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13 17h8m0 0v-8m0 8l-8-8-4 4-6-6" />
                    </svg>
                  </td>
                </tr>
              </tbody>
            </table>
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
