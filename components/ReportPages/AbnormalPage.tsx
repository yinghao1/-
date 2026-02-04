import { defineComponent, computed } from 'vue';
import { ReportData } from '../../types';

export default defineComponent({
  name: 'AbnormalPage',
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
    // 总体 Top 10 数据
    const topTenData = computed(() => [
      { name: '屈光不正', male: 237, female: 0 },
      { name: '脂肪肝', male: 196, female: 160 },
      { name: '铁蛋白升高', male: 136, female: 131 },
      { name: '超重', male: 111, female: 107 },
      { name: 'HDL-C偏低', male: 94, female: 92 },
      { name: '前列腺钙化灶', male: 64, female: 0 },
    ]);

    // 男性特有 Top 5
    const maleTopFive = computed(() => [
      { name: '前列腺钙化灶', rate: 34.04 },
      { name: '前列腺增生', rate: 25.53 },
      { name: '前列腺囊肿', rate: 6.38 },
      { name: '精索静脉曲张', rate: 2.66 },
      { name: '睾丸鞘膜积液', rate: 1.06 },
    ]);

    // 女性特有 Top 5
    const femaleTopFive = computed(() => [
      { name: '乳腺结节', rate: 54.55 },
      { name: '宫颈糜烂', rate: 37.5 },
      { name: '子宫肌瘤', rate: 29.55 },
      { name: '阴道炎', rate: 20.45 },
      { name: '宫颈炎', rate: 13.64 },
    ]);

    // 计算最大值用于图表比例
    const maxTopTenValue = computed(() => {
      const allValues = topTenData.value.flatMap(d => [d.male, d.female]);
      return Math.max(...allValues);
    });

    return { topTenData, maleTopFive, femaleTopFive, maxTopTenValue };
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
        <h3 class="text-xl font-bold text-slate-800 mb-6">四、异常结果深度分析 (高频)</h3>

        <!-- 4.1.1 总体 Top 10 -->
        <div class="mb-6">
          <h4 class="font-bold text-base text-slate-800 mb-2">4.1.1 总体 Top 10</h4>
          <p class="text-sm text-gray-600 mb-4 leading-relaxed">团体检出率最高的前三位依次为屈光不正、脂肪肝和甲状腺结节。值得注意的是，代谢相关指标占据了 Top 10 中的半壁江山。</p>

          <!-- Top 10 Chart -->
          <div v-if="showCharts" class="bg-white border border-gray-100 rounded-lg p-4 mb-6">
            <!-- Legend -->
            <div class="flex items-center justify-center gap-6 mb-4">
              <div class="flex items-center gap-2">
                <div class="w-4 h-4 bg-blue-500 rounded-sm"></div>
                <span class="text-sm text-gray-600">男性</span>
              </div>
              <div class="flex items-center gap-2">
                <div class="w-4 h-4 bg-pink-400 rounded-sm"></div>
                <span class="text-sm text-gray-600">女性</span>
              </div>
            </div>

            <!-- Horizontal Bar Chart -->
            <div class="space-y-3">
              <div v-for="item in topTenData" :key="item.name" class="flex items-center gap-3">
                <span class="text-xs text-gray-600 w-20 text-right shrink-0">{{ item.name }}</span>
                <div class="flex-1 flex flex-col gap-1">
                  <!-- Male Bar -->
                  <div v-if="item.male > 0" class="flex items-center gap-2">
                    <div class="h-4 bg-blue-500 rounded-r transition-all" :style="{ width: (item.male / maxTopTenValue * 100) + '%' }"></div>
                    <span class="text-xs text-gray-500">{{ item.male }}人</span>
                  </div>
                  <!-- Female Bar -->
                  <div v-if="item.female > 0" class="flex items-center gap-2">
                    <div class="h-4 bg-pink-400 rounded-r transition-all" :style="{ width: (item.female / maxTopTenValue * 100) + '%' }"></div>
                    <span class="text-xs text-gray-500">{{ item.female }}人</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        <!-- Bottom Two Sections -->
        <div v-if="showCharts" class="grid grid-cols-2 gap-4">
          <!-- 4.1.2 男性特有 Top 5 -->
          <div class="bg-white border border-gray-100 rounded-lg p-4">
            <h4 class="font-bold text-sm text-slate-800 mb-2">4.1.2 男性特有 Top 5</h4>
            <p class="text-xs text-gray-500 mb-3 leading-relaxed">男性群体中，前列腺相关问题（钙化灶、增生）随年龄增长检出率显著上升。</p>

            <div class="space-y-2">
              <div v-for="item in maleTopFive" :key="item.name" class="flex items-center gap-2">
                <span class="text-[10px] text-gray-500 w-16 text-right shrink-0">{{ item.name }}</span>
                <div class="flex-1 flex items-center gap-2">
                  <div class="h-3 bg-blue-500 rounded-r" :style="{ width: (item.rate / 40 * 100) + '%' }"></div>
                  <span class="text-[10px] text-gray-500">{{ item.rate }}%</span>
                </div>
              </div>
            </div>
          </div>

          <!-- 4.1.3 女性特有 Top 5 -->
          <div class="bg-white border border-gray-100 rounded-lg p-4">
            <h4 class="font-bold text-sm text-slate-800 mb-2">4.1.3 女性特有 Top 5</h4>
            <p class="text-xs text-gray-500 mb-3 leading-relaxed">女性群体需重点关注乳腺及妇科相关问题。乳腺结节检出率较高，建议定期进行乳腺超声复查。</p>

            <div class="space-y-2">
              <div v-for="item in femaleTopFive" :key="item.name" class="flex items-center gap-2">
                <span class="text-[10px] text-gray-500 w-12 text-right shrink-0">{{ item.name }}</span>
                <div class="flex-1 flex items-center gap-2">
                  <div class="h-3 bg-pink-400 rounded-r" :style="{ width: (item.rate / 60 * 100) + '%' }"></div>
                  <span class="text-[10px] text-gray-500">{{ item.rate }}%</span>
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
