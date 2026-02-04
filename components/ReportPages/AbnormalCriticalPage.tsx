import { defineComponent, computed } from 'vue';
import { ReportData } from '../../types';

export default defineComponent({
  name: 'AbnormalCriticalPage',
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
    // 重大异常明细数据
    const criticalItems = computed(() => [
      { id: 1, category: 'A', name: '高血压3级', count: 1 },
      { id: 2, category: 'A', name: '重度贫血', count: 1 },
      { id: 3, category: 'B', name: 'fPSA/总PSA比值降低', count: 3 },
      { id: 4, category: 'B', name: '丙氨酸转氨酶升高', count: 2 },
      { id: 5, category: 'B', name: '甲状腺结节 4A类', count: 2 },
      { id: 6, category: 'B', name: '鳞状细胞癌抗原升高', count: 1 },
    ]);

    // A/B类异常占比
    const categoryRates = computed(() => [
      { name: 'A类异常', rate: 0.72, color: 'bg-red-400' },
      { name: 'B类异常', rate: 1.45, color: 'bg-red-500' },
    ]);

    return { criticalItems, categoryRates };
  },
  template: `
    <div class="w-full h-full p-12 flex flex-col relative bg-white">
      <!-- Header Decoration -->
      <div class="absolute top-0 left-0 w-full h-[80px] bg-gradient-to-r from-blue-50 to-white border-b border-blue-100 flex items-center px-12">
        <h2 class="text-2xl font-bold text-slate-800 flex items-center gap-4">
           <span class="text-blue-600 text-4xl font-black">5</span> 异常分析
        </h2>
        <div class="ml-auto text-blue-300">
             <svg class="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" /></svg>
        </div>
      </div>

      <!-- Content Section -->
      <div class="mt-[80px] flex-1 overflow-y-auto">
        <!-- Page Title -->
        <h3 class="text-xl font-bold text-red-600 mb-6">四、异常结果深度分析 (重大)</h3>

        <!-- 4.2 重大异常概况 -->
        <div class="mb-6">
          <h4 class="font-bold text-base text-slate-800 mb-3">4.2 重大异常概况 (总检出率 2.17%)</h4>

          <!-- Warning Box -->
          <div class="bg-red-50 border border-red-100 rounded-lg p-4 mb-4">
            <p class="text-sm text-red-700 leading-relaxed">重要异常结果指的是体检中发现的具有重要临床意义的异常检查结果。本次检出 A 类异常（急急值）2 例，B 类异常（重大阳性）4 例，均已通知到人。</p>
          </div>

          <!-- 检出明细表 -->
          <div class="mb-6">
            <p class="text-sm font-medium text-gray-700 mb-2">检出明细表</p>
            <div class="border border-gray-200 rounded-lg overflow-hidden">
              <table class="w-full text-sm">
                <thead class="bg-gray-50">
                  <tr>
                    <th class="py-2 px-4 text-left font-medium text-gray-600 border-b border-gray-200">序号</th>
                    <th class="py-2 px-4 text-center font-medium text-gray-600 border-b border-gray-200">分类</th>
                    <th class="py-2 px-4 text-left font-medium text-gray-600 border-b border-gray-200">异常名称</th>
                    <th class="py-2 px-4 text-center font-medium text-gray-600 border-b border-gray-200">人数</th>
                  </tr>
                </thead>
                <tbody>
                  <tr v-for="item in criticalItems" :key="item.id" class="border-b border-gray-100 last:border-b-0">
                    <td class="py-3 px-4 text-gray-600">{{ item.id }}</td>
                    <td class="py-3 px-4 text-center">
                      <span :class="['font-bold', item.category === 'A' ? 'text-red-600' : 'text-orange-500']">{{ item.category }}</span>
                    </td>
                    <td class="py-3 px-4 text-gray-700">{{ item.name }}</td>
                    <td class="py-3 px-4 text-center text-gray-600">{{ item.count }}</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>

          <!-- A/B类异常占比图表 -->
          <div v-if="showCharts" class="bg-red-50 border border-red-100 rounded-lg p-6">
            <div class="space-y-4">
              <div v-for="item in categoryRates" :key="item.name" class="flex items-center gap-4">
                <span class="text-sm text-red-600 font-medium w-16 shrink-0">{{ item.name }}</span>
                <div class="flex-1 flex items-center gap-3">
                  <div class="flex-1 bg-red-100 rounded-full h-6 overflow-hidden">
                    <div :class="[item.color, 'h-full rounded-full transition-all']" :style="{ width: (item.rate / 2 * 100) + '%' }"></div>
                  </div>
                  <span class="text-sm text-gray-600 font-medium w-12">{{ item.rate }}%</span>
                </div>
              </div>
            </div>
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
