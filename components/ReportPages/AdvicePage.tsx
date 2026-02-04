import { defineComponent, computed } from 'vue';
import { ReportData } from '../../types';

export default defineComponent({
  name: 'AdvicePage',
  props: {
    data: {
      type: Object as () => ReportData,
      required: true
    }
  },
  setup(props) {
    // 解析策略内容为数组
    const strategyLines = computed(() => {
      return props.data.adviceStrategyContent?.split('\n').filter(line => line.trim()) || [];
    });

    // 解析计划内容为数组
    const planLines = computed(() => {
      return props.data.advicePlanContent?.split('\n').filter(line => line.trim()) || [];
    });

    return { strategyLines, planLines };
  },
  template: `
    <div class="w-full h-full p-12 flex flex-col relative bg-white">
      <!-- Header Decoration -->
      <div class="absolute top-0 left-0 w-full h-[80px] bg-gradient-to-r from-blue-50 to-white border-b border-blue-100 flex items-center px-12">
        <h2 class="text-2xl font-bold text-slate-800 flex items-center gap-4">
           <span class="text-blue-600 text-4xl font-black">6</span> 健康建议
        </h2>
        <div class="ml-auto text-blue-300">
             <svg class="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" /></svg>
        </div>
      </div>

      <!-- Content Section -->
      <div class="mt-[80px] flex-1 flex flex-col min-h-0">
        <!-- Page Title -->
        <h3 class="text-xl font-bold text-slate-800 mb-8">五、企业健康管理方案</h3>

        <!-- A. 重点人群干预策略 -->
        <div class="bg-red-50 border border-red-100 rounded-lg p-6 mb-6 flex-1 flex flex-col">
          <div class="flex items-center gap-3 mb-4">
            <span class="w-7 h-7 rounded-full bg-red-100 text-red-600 flex items-center justify-center text-sm font-bold">A</span>
            <h4 class="text-lg font-bold text-red-600">{{ data.adviceStrategyTitle }}</h4>
          </div>
          <div class="space-y-2 text-sm text-gray-700 leading-relaxed flex-1">
            <p v-for="(line, index) in strategyLines" :key="'s-' + index" :class="index === 0 ? 'mb-2' : ''">{{ line }}</p>
          </div>
        </div>

        <!-- B. 职场健康促进计划 -->
        <div class="bg-green-50 border border-green-100 rounded-lg p-6 flex-1 flex flex-col">
          <div class="flex items-center gap-3 mb-4">
            <span class="w-7 h-7 rounded-full bg-green-100 text-green-600 flex items-center justify-center text-sm font-bold">B</span>
            <h4 class="text-lg font-bold text-green-600">{{ data.advicePlanTitle }}</h4>
          </div>
          <div class="space-y-2 text-sm text-gray-700 leading-relaxed flex-1">
            <p v-for="(line, index) in planLines" :key="'p-' + index" :class="index === 0 ? 'mb-2' : ''">{{ line }}</p>
          </div>
        </div>
      </div>

      <!-- Footer Section -->
      <div class="absolute bottom-[30px] left-12 right-12">
        <div class="flex justify-between text-sm text-slate-400">
          <span>{{ data.unitName }}</span>
          <span>ADVICE</span>
        </div>
      </div>
    </div>
  `
});
