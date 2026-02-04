import { defineComponent } from 'vue';
import { ReportData } from '../../types';

export default defineComponent({
  name: 'CoverPage',
  props: {
    data: {
      type: Object as () => ReportData,
      required: true
    }
  },
  template: `
    <div class="relative w-full h-full flex flex-col items-center">
      <!-- Header Background -->
      <div class="absolute top-0 w-full h-[35%] bg-gradient-to-b from-blue-400 via-blue-200 to-white opacity-80 z-0 rounded-t-lg">
        <div class="absolute inset-0 opacity-10 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')]"></div>
      </div>

      <!-- Content -->
      <div class="relative z-10 w-full h-full flex flex-col items-center pt-16 px-16">
        <!-- Logo Area -->
        <div class="flex flex-col items-center text-white">
          <div class="w-20 h-20 rounded-full border-4 border-white/50 flex items-center justify-center mb-3 bg-blue-600/30 backdrop-blur-sm">
             <svg class="w-10 h-10 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19.428 15.428a2 2 0 00-1.022-.547l-2.384-.477a6 6 0 00-3.86.517l-.318.158a6 6 0 01-3.86.517L6.05 15.21a2 2 0 00-1.806.547M8 4h8l-1 1v5.172a2 2 0 00.586 1.414l5 5c1.26 1.26.367 3.414-1.415 3.414H4.828c-1.782 0-2.674-2.154-1.414-3.414l5-5A2 2 0 009 10.172V5L8 4z" /></svg>
          </div>
          <h2 class="text-lg font-medium tracking-wide text-black">温州医科大学 第一临床医学院</h2>
          <p class="text-xs opacity-90 mt-1 text-black">First Clinical Medical College of Wenzhou Medical University</p>
        </div>

        <!-- Title -->
        <div class="text-center flex-1 flex flex-col justify-center my-[80px]">
          <h1 class="text-2xl font-bold text-slate-800 mb-1">{{ data.unitName }}</h1>
          <h1 class="text-[32px] font-black text-slate-800 tracking-wider w-[550px] mx-auto leading-tight">{{ data.coverTitle }}</h1>
        </div>

        <!-- Info Box -->
        <div class="bg-slate-50/50 backdrop-blur-sm p-8 mx-auto w-full max-w-3xl border border-slate-100 mb-[80px]">
           <div class="space-y-4">
              <div class="flex items-center whitespace-nowrap">
                <span class="text-slate-500 text-right pr-4 w-[120px] flex-shrink-0 text-sm">单位名称：</span>
                <span class="text-slate-900 font-bold text-base truncate">{{ data.unitName }}</span>
              </div>
              <div class="flex items-center whitespace-nowrap">
                <span class="text-slate-500 text-right pr-4 w-[120px] flex-shrink-0 text-sm">体检日期：</span>
                <span class="text-slate-900 font-medium text-sm">{{ data.checkDateStart }} ~ {{ data.checkDateEnd }}</span>
              </div>
              <div class="flex items-center whitespace-nowrap">
                <span class="text-slate-500 text-right pr-4 w-[120px] flex-shrink-0 text-sm">团体/任务单号：</span>
                <span class="text-slate-900 font-medium text-sm">{{ data.reportSerial }}</span>
              </div>
              <div class="flex items-center whitespace-nowrap">
                <span class="text-slate-500 text-right pr-4 w-[120px] flex-shrink-0 text-sm">编制单位：</span>
                <span class="text-slate-900 font-medium text-sm">{{ data.compileUnit }}</span>
              </div>
              <div class="flex items-center whitespace-nowrap">
                <span class="text-slate-500 text-right pr-4 w-[120px] flex-shrink-0 text-sm">编制日期：</span>
                <span class="text-slate-900 font-medium text-sm">{{ data.reportDate }}</span>
              </div>
           </div>
        </div>
      </div>

      <!-- Footer - 固定在 A4 页面底部 30px 位置，z-50 确保在最上层 -->
      <div class="absolute bottom-[30px] left-12 right-12 flex justify-between text-xs text-gray-500 z-50">
         <span class="relative z-50">单位地址：{{ data.unitAddress }}</span>
         <span class="relative z-50">体检预约电话：{{ data.appointmentPhone }}</span>
      </div>
    </div>
  `
});
