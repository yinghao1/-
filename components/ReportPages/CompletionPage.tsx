import { defineComponent, computed } from 'vue';
import { ReportData } from '../../types';

export default defineComponent({
  name: 'CompletionPage',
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
    // 项目完成率数据（Top 10 低→高）
    const completionRates = computed(() => [
      { name: '白带常规', rate: 86.81 },
      { name: '妇科检查', rate: 87.91 },
      { name: '一般检查', rate: 96.17 },
      { name: '内科', rate: 96.17 },
      { name: '外科', rate: 96.17 },
      { name: '眼科', rate: 96.17 },
      { name: '耳鼻喉科', rate: 96.17 },
      { name: '口腔科', rate: 96.17 },
      { name: '心电图', rate: 96.17 },
      { name: '腹部彩超', rate: 96.17 },
    ]);

    // 套餐数据
    const packages = computed(() => [
      {
        name: '男',
        code: '0000072612',
        count: 188,
        items: '一般检查、内科、外科、眼科、耳鼻喉科、口腔科、血常规、尿二项、肝功四项、肾功能全套、血脂四项、空腹血糖、糖化血红蛋白、血清总胆红素、甲胎蛋白(AFP)、癌胚抗原(CEA)、EB病毒二项、风湿三项、电解质、血流变、脂蛋白a、甲功五项、HIV抗体、心电图、腹部彩超(肝胆胰脾)、双肾彩超、前列腺肪彩超、甲状腺彩超、颈动脉彩超、颈部淋巴结彩超、胸部正位、碳14呼气试验。'
      },
      {
        name: '女未婚',
        code: '0000072124',
        count: 8,
        items: '一般检查、内科、外科、眼科、耳鼻喉科、口腔科、血常规、尿二项、肝功四项、肾功能全套、血脂四项、空腹血糖、糖化血红蛋白、血清总胆红素、甲胎蛋白(AFP)、癌胚抗原(CEA)、EB病毒二项、风湿三项、电解质、血流变、脂蛋白a、甲功五项、HIV抗体、心电图、腹部彩超(肝胆胰脾)、双肾彩超、膀胱彩超、子宫附件彩超(腹部)、乳腺彩超、腋窝淋巴结彩超、甲状腺彩超、颈动脉彩超、颈部淋巴结彩超、胸部正位、碳14呼气试验。'
      },
      {
        name: '女已婚',
        code: '0000002125',
        count: 80,
        items: '一般检查、内科、外科、眼科、耳鼻喉科、口腔科、妇科检查、白带常规、液基薄层细胞学(TCT)、血常规、尿二项、肝功四项、肾功能全套、血脂四项、空腹血糖、糖化血红蛋白、血清总胆红素、甲胎蛋白(AFP)、癌胚抗原(CEA)、EB病毒二项、风湿三项、电解质、血流变、脂蛋白a、甲功五项、HIV抗体、心电图、腹部彩超(肝胆胰脾)、双肾彩超、膀胱彩超、子宫附件彩超(阴道)、乳腺彩超、腋窝淋巴结彩超、甲状腺彩超、颈动脉彩超、颈部淋巴结彩超、胸部正位、碳14呼气试验。'
      }
    ]);

    return { completionRates, packages };
  },
  template: `
    <div class="w-full h-full p-12 flex flex-col relative bg-white">
      <!-- Header Decoration -->
      <div class="absolute top-0 left-0 w-full h-[80px] bg-gradient-to-r from-blue-50 to-white border-b border-blue-100 flex items-center px-12">
        <h2 class="text-2xl font-bold text-slate-800 flex items-center gap-4">
           <span class="text-blue-600 text-4xl font-black">4</span> 体检完成情况
        </h2>
        <div class="ml-auto text-blue-300">
             <svg class="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-6 9l2 2 4-4" /></svg>
        </div>
      </div>

      <!-- Content Section -->
      <div class="mt-[80px] flex-1 overflow-y-auto">
        <!-- Page Title -->
        <h3 class="text-xl font-bold text-slate-800 mb-6">三、体检完成情况</h3>

        <!-- 3.1 体检套餐 Section -->
        <div class="mb-6">
          <div class="flex items-center gap-2 mb-4">
            <div class="w-1 h-5 bg-blue-600 rounded-full"></div>
            <h4 class="font-bold text-base text-slate-800">3.1 体检套餐</h4>
          </div>

          <!-- Package Cards -->
          <div class="space-y-3">
            <div v-for="pkg in packages" :key="pkg.code" class="bg-white border border-gray-200 rounded-lg p-4">
              <div class="flex justify-between items-start mb-2">
                <div>
                  <span class="font-bold text-slate-800">{{ pkg.name }}</span>
                  <span class="text-gray-500 text-sm ml-2">({{ pkg.code }})</span>
                </div>
                <span class="text-blue-600 font-bold">{{ pkg.count }}人</span>
              </div>
              <p class="text-xs text-gray-500 leading-relaxed">{{ pkg.items }}</p>
            </div>
          </div>
        </div>

        <!-- 3.2 项目完成率 Section -->
        <div class="mb-4">
          <div class="flex items-center gap-2 mb-3">
            <div class="w-1 h-5 bg-blue-600 rounded-full"></div>
            <h4 class="font-bold text-base text-slate-800">3.2 项目完成率 (Top 10 低→高)</h4>
          </div>

          <p class="text-sm text-gray-600 mb-4 leading-relaxed">贵单位本次体检共设定了3个套餐，整体覆盖了临床基础检查及重点癌症筛查。除部分女性专项检查因生理期原因完成率稍低外，核心项目（如胸部CT、生化全套）的完成情况良好，数据具备统计学意义。</p>

          <!-- Bar Chart -->
          <div v-if="showCharts" class="bg-white border border-gray-100 rounded-lg p-4">
            <div class="h-48 flex items-end justify-between gap-2 relative">
              <!-- Y-Axis Labels -->
              <div class="absolute left-0 top-0 bottom-8 w-8 flex flex-col justify-between text-xs text-gray-400">
                <span>100</span>
                <span>90</span>
                <span>80</span>
                <span>70</span>
                <span>60</span>
              </div>

              <!-- Bars Container -->
              <div class="flex-1 ml-10 h-full flex items-end justify-between gap-1 border-b border-gray-200 pb-2 relative">
                <!-- Y-Axis Grid Lines -->
                <div class="absolute inset-0 flex flex-col justify-between pointer-events-none">
                  <div class="w-full h-px bg-gray-100"></div>
                  <div class="w-full h-px bg-gray-100"></div>
                  <div class="w-full h-px bg-gray-100"></div>
                  <div class="w-full h-px bg-gray-100"></div>
                  <div class="w-full h-px bg-transparent"></div>
                </div>

                <!-- Bars -->
                <div v-for="item in completionRates" :key="item.name" class="flex-1 flex flex-col items-center h-full justify-end z-10">
                  <span class="text-[10px] text-blue-600 font-medium mb-1">{{ item.rate }}%</span>
                  <div
                    class="w-full max-w-[32px] bg-blue-500 rounded-t transition-all hover:bg-blue-600"
                    :style="{ height: ((item.rate - 60) / 40 * 100) + '%' }"
                  ></div>
                </div>
              </div>
            </div>

            <!-- X-Axis Labels -->
            <div class="ml-10 flex justify-between gap-1 pt-2">
              <div v-for="item in completionRates" :key="item.name" class="flex-1 text-center">
                <span class="text-[9px] text-gray-500 writing-mode-vertical">{{ item.name }}</span>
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
