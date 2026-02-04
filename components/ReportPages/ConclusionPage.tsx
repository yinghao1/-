import { defineComponent, computed } from 'vue';
import { ReportData } from '../../types';

export default defineComponent({
  name: 'ConclusionPage',
  props: {
    data: {
      type: Object as () => ReportData,
      required: true
    }
  },
  setup(props) {
    const paragraphs = computed(() => props.data.conclusionText.split('\n\n'));
    return { paragraphs };
  },
  template: `
    <div class="w-full h-full p-12 flex flex-col relative bg-white">
      <!-- Header Decoration -->
      <div class="absolute top-0 left-0 w-full h-[80px] bg-gradient-to-r from-blue-50 to-white border-b border-blue-100 flex items-center px-12">
        <h2 class="text-2xl font-bold text-slate-800 flex items-center gap-4">
           <span class="text-blue-600 text-4xl font-black">7</span> 结束语
        </h2>
        <div class="ml-auto text-blue-300">
             <svg class="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M19 20H5a2 2 0 01-2-2V6a2 2 0 012-2h10a2 2 0 012 2v1m2 13a2 2 0 01-2-2V7m2 13a2 2 0 002-2V9a2 2 0 00-2-2h-2m-4-3H9M7 16h6M7 8h6v4H7V8z" /></svg>
        </div>
      </div>

      <div class="mt-20 flex-1 px-8 flex flex-col">
        <div class="space-y-8 text-justify leading-loose text-slate-700 flex-1 flex flex-col justify-center">
          <p v-for="(para, idx) in paragraphs" :key="idx" class="indent-8 text-[15px]">
            {{ para }}
          </p>
        </div>
      </div>

      <!-- Footer Section -->
      <div class="absolute bottom-[30px] left-12 right-12">
        <div class="flex justify-between text-sm text-slate-400">
          <span>{{ data.unitName }}</span>
          <span>CONCLUSION</span>
        </div>
      </div>
    </div>
  `
});