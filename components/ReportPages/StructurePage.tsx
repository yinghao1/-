import { defineComponent, computed } from 'vue';
import { ReportData } from '../../types';

export default defineComponent({
  name: 'StructurePage',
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
  setup(props) {
    const maxVal = computed(() => {
        const vals = props.data.ageStats.flatMap(s => [s.male, s.female, s.total]);
        return Math.max(...vals) * 1.1; // 10% padding
    });
    
    return { maxVal };
  },
  template: `
    <div class="w-full h-full p-12 flex flex-col relative bg-white">
      <!-- Header Decoration -->
      <div class="absolute top-0 left-0 w-full h-[80px] bg-gradient-to-r from-blue-50 to-white border-b border-blue-100 flex items-center px-12">
        <h2 class="text-2xl font-bold text-slate-800 flex items-center gap-4">
           <span class="text-blue-600 text-4xl font-black">3</span> 人员结构
        </h2>
        <div class="ml-auto text-blue-300">
             <svg class="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M10 6H5a2 2 0 00-2 2v9a2 2 0 002 2h14a2 2 0 002-2V8a2 2 0 00-2-2h-5m-4 0V5a2 2 0 114 0v1m-4 0a2 2 0 104 0m-5 8a2 2 0 100-4 2 2 0 000 4zm0 0c1.306 0 2.417.835 2.83 2M9 14a3.001 3.001 0 00-2.83 2M15 11h3m-3 4h2" /></svg>
        </div>
      </div>

      <div class="mt-20 flex-1">
        <div class="mb-6 flex items-center gap-2">
            <span class="bg-blue-600 text-white font-bold px-2 py-1 rounded-lg text-sm">1.2</span>
            <h3 class="font-bold text-lg text-slate-800">参检人员年龄分布</h3>
        </div>

        <p class="text-sm text-gray-600 mb-4">参检人员年龄分布：</p>

        <!-- Table -->
        <div class="w-full mb-8 border border-gray-200">
           <table class="w-full text-center text-sm">
              <thead class="bg-blue-50/50 text-slate-700 font-medium">
                 <tr>
                    <th rowSpan="2" class="py-2 border-r border-b border-blue-100">年龄段</th>
                    <th colSpan="3" class="py-2 border-r border-b border-blue-100">人数</th>
                    <th colSpan="3" class="py-2 border-b border-blue-100">百分比</th>
                 </tr>
                 <tr>
                    <th class="py-2 border-r border-blue-100 bg-blue-50">男性</th>
                    <th class="py-2 border-r border-blue-100 bg-blue-50">女性</th>
                    <th class="py-2 border-r border-blue-100 bg-blue-50">合计</th>
                    <th class="py-2 border-r border-blue-100 bg-blue-50">男性</th>
                    <th class="py-2 border-r border-blue-100 bg-blue-50">女性</th>
                    <th class="py-2 border-blue-100 bg-blue-50">合计</th>
                 </tr>
              </thead>
              <tbody>
                 <tr v-for="(row, i) in data.ageStats" :key="i" :class="i % 2 === 0 ? 'bg-white' : 'bg-gray-50'">
                    <td class="py-3 border-r border-gray-100 text-gray-700">{{ row.range }}</td>
                    <td class="py-3 border-r border-gray-100">{{ row.male }}</td>
                    <td class="py-3 border-r border-gray-100">{{ row.female }}</td>
                    <td class="py-3 border-r border-gray-100">{{ row.total }}</td>
                    <td class="py-3 border-r border-gray-100">{{ row.malePercent }}%</td>
                    <td class="py-3 border-r border-gray-100">{{ row.femalePercent }}%</td>
                    <td class="py-3 border-r border-gray-100">{{ row.totalPercent }}%</td>
                 </tr>
                 <tr class="bg-gray-50 font-bold border-t border-gray-200">
                    <td class="py-3 border-r border-gray-200">全年龄段合计</td>
                    <td class="py-3 border-r border-gray-200">188</td>
                    <td class="py-3 border-r border-gray-200">88</td>
                    <td class="py-3 border-r border-gray-200">276</td>
                    <td class="py-3 border-r border-gray-200">100%</td>
                    <td class="py-3 border-r border-gray-200">100%</td>
                    <td class="py-3 border-r border-gray-200">100%</td>
                 </tr>
              </tbody>
           </table>
        </div>

        <!-- Custom HTML Chart -->
        <div v-if="showCharts" class="h-80 w-full mb-8 flex flex-col p-4 border border-gray-100 rounded-lg">
             <div class="flex-1 flex items-end justify-between gap-2 border-b border-gray-200 pb-2 relative">
                 <!-- Y-Axis Lines (Background) -->
                 <div class="absolute inset-0 flex flex-col justify-between pointer-events-none">
                    <div class="w-full h-px bg-gray-100"></div>
                    <div class="w-full h-px bg-gray-100"></div>
                    <div class="w-full h-px bg-gray-100"></div>
                    <div class="w-full h-px bg-gray-100"></div>
                    <div class="w-full h-px bg-transparent"></div>
                 </div>

                 <div v-for="stat in data.ageStats" :key="stat.range" class="flex-1 flex flex-col items-center h-full justify-end z-10 group/item">
                     <div class="flex items-end gap-1 w-full justify-center h-full px-2">
                        <!-- Male -->
                        <div class="w-1/3 bg-blue-600 rounded-t-sm transition-all hover:bg-blue-700 relative group" :style="{ height: (stat.male / maxVal * 100) + '%' }">
                            <span class="absolute -top-6 left-1/2 -translate-x-1/2 text-xs bg-gray-800 text-white px-1 rounded opacity-0 group-hover:opacity-100 transition-opacity">{{stat.male}}</span>
                        </div>
                        <!-- Female -->
                        <div class="w-1/3 bg-red-400 rounded-t-sm transition-all hover:bg-red-500 relative group" :style="{ height: (stat.female / maxVal * 100) + '%' }">
                             <span class="absolute -top-6 left-1/2 -translate-x-1/2 text-xs bg-gray-800 text-white px-1 rounded opacity-0 group-hover:opacity-100 transition-opacity">{{stat.female}}</span>
                        </div>
                        <!-- Total -->
                        <div class="w-1/3 bg-teal-400 rounded-t-sm transition-all hover:bg-teal-500 relative group" :style="{ height: (stat.total / maxVal * 100) + '%' }">
                             <span class="absolute -top-6 left-1/2 -translate-x-1/2 text-xs bg-gray-800 text-white px-1 rounded opacity-0 group-hover:opacity-100 transition-opacity">{{stat.total}}</span>
                        </div>
                     </div>
                 </div>
             </div>
             <!-- X-Axis Labels -->
             <div class="flex justify-between gap-2 pt-2">
                 <div v-for="stat in data.ageStats" :key="stat.range" class="flex-1 text-center text-xs text-gray-500">
                     {{ stat.range }}
                 </div>
             </div>
             <!-- Legend -->
             <div class="flex items-center justify-center gap-6 mt-4">
                 <div class="flex items-center gap-2"><div class="w-3 h-3 bg-blue-600 rounded-sm"></div><span class="text-sm text-gray-600">男性</span></div>
                 <div class="flex items-center gap-2"><div class="w-3 h-3 bg-red-400 rounded-sm"></div><span class="text-sm text-gray-600">女性</span></div>
                 <div class="flex items-center gap-2"><div class="w-3 h-3 bg-teal-400 rounded-sm"></div><span class="text-sm text-gray-600">全部</span></div>
             </div>
        </div>

        <div class="text-sm text-gray-600 leading-relaxed border-t border-gray-100 pt-4">
           <p>本次团体体检涉及人员的年龄数据统计显示：男性群体平均年龄为 50 岁，女性群体平均年龄为 48 岁，团体整体平均年龄为 49 岁；年龄分布方面，男性最大年龄为 86 岁，女性最大年龄为 75 岁，团体人员最大年龄为 86 岁；男性与女性的最小年龄一致，均为 23 岁，团体人员最小年龄为 23 岁。</p>
        </div>
      </div>

      <!-- Footer Section -->
      <div class="absolute bottom-[30px] left-12 right-12">
        <div class="flex justify-between text-sm text-slate-400">
          <span>{{ data.unitName }}</span>
          <span>STRUCTURE</span>
        </div>
      </div>
    </div>
  `
});