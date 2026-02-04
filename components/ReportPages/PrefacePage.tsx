import { defineComponent, computed } from 'vue';
import { ReportData } from '../../types';

export default defineComponent({
  name: 'PrefacePage',
  props: {
    data: {
      type: Object as () => ReportData,
      required: true
    }
  },
  setup(props) {
    const paragraphs = computed(() => {
      return props.data.prefaceContent?.split('\n\n').filter(p => p.trim()) || [];
    });
    return { paragraphs };
  },
  template: `
    <div class="w-full h-full p-12 flex flex-col relative bg-white">
      <!-- Header Decoration - 复用 StructurePage 样式 -->
      <div class="absolute top-0 left-0 w-full h-[80px] bg-gradient-to-r from-blue-50 to-white border-b border-blue-100 flex items-center px-12">
        <h2 class="text-2xl font-bold text-slate-800 flex items-center gap-4">
           <span class="text-blue-600 text-4xl font-black">1</span> 前言
        </h2>
        <div class="ml-auto text-blue-300">
             <svg class="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M10 6H5a2 2 0 00-2 2v9a2 2 0 002 2h14a2 2 0 002-2V8a2 2 0 00-2-2h-5m-4 0V5a2 2 0 114 0v1m-4 0a2 2 0 104 0m-5 8a2 2 0 100-4 2 2 0 000 4zm0 0c1.306 0 2.417.835 2.83 2M9 14a3.001 3.001 0 00-2.83 2M15 11h3m-3 4h2" /></svg>
        </div>
      </div>

      <!-- Content Section -->
      <div class="mt-20 flex-1">
        <!-- Title -->
        <h2 class="text-3xl font-bold text-slate-800 mb-6">前言</h2>

        <!-- Paragraphs -->
        <div class="space-y-8 text-base text-slate-700 leading-relaxed">
          <p v-for="(paragraph, index) in paragraphs" :key="index" class="text-justify indent-8">{{ paragraph }}</p>
        </div>
      </div>

      <!-- Footer Section -->
      <div class="absolute bottom-[30px] left-12 right-12">
        <div class="flex justify-between text-sm text-slate-400">
          <span>{{ data.unitName }}</span>
          <span>PREFACE</span>
        </div>
      </div>
    </div>
  `
});
