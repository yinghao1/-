import { defineComponent, ref, reactive, computed, nextTick } from 'vue';
import { ReportData, ReportTab } from '../types';
import { FileText, Printer, Eye, EyeOff, Save, ArrowLeft, RefreshCw, Download } from 'lucide-vue-next';
import html2canvas from 'html2canvas';
import { jsPDF } from 'jspdf';
import CoverPage from './ReportPages/CoverPage';
import PrefacePage from './ReportPages/PrefacePage';
import OverviewPage from './ReportPages/OverviewPage';
import StructurePage from './ReportPages/StructurePage';
import CompletionPage from './ReportPages/CompletionPage';
import AbnormalPage from './ReportPages/AbnormalPage';
import AbnormalCriticalPage from './ReportPages/AbnormalCriticalPage';
import ComparisonPage from './ReportPages/ComparisonPage';
import AdvicePage from './ReportPages/AdvicePage';
import ConclusionPage from './ReportPages/ConclusionPage';

export default defineComponent({
  name: 'ReportView',
  components: {
    FileText, Printer, Eye, EyeOff, Save, ArrowLeft, RefreshCw, Download,
    CoverPage, PrefacePage, OverviewPage, StructurePage, CompletionPage,
    AbnormalPage, AbnormalCriticalPage, ComparisonPage, AdvicePage, ConclusionPage
  },
  props: {
    initialData: {
      type: Object as () => ReportData,
      required: true
    }
  },
  emits: ['back'],
  setup(props, { emit }) {
    const data = reactive<ReportData>({ ...props.initialData });
    const activeTab = ref<ReportTab>(ReportTab.COVER);
    const isPreviewMode = ref(false);
    const isSaving = ref(false);
    const isDownloading = ref(false);
    const showOverviewCharts = ref(true); // 报告综述图表显示状态
    const showStructureList = ref(true); // 人员结构列表显示状态
    const showCompletionCharts = ref(true); // 体检完成情况图表显示状态
    const showAbnormalCharts = ref(true); // 异常分析图表显示状态
    const showToast = ref(false); // Toast 提示显示状态
    const toastMessage = ref(''); // Toast 消息内容

    // Tab 与页面 ID 的映射
    const TAB_PAGE_MAP: Record<ReportTab, string[]> = {
      [ReportTab.COVER]: ['page-cover'],
      [ReportTab.PREFACE]: ['page-preface'],
      [ReportTab.OVERVIEW]: ['page-overview'],
      [ReportTab.STRUCTURE]: ['page-structure'],
      [ReportTab.COMPLETION]: ['page-completion'],
      [ReportTab.ABNORMAL]: ['page-abnormal', 'page-abnormal-critical', 'page-comparison'],
      [ReportTab.ADVICE]: ['page-advice'],
      [ReportTab.CONCLUSION]: ['page-conclusion'],
    };

    const TABS = [
      { id: ReportTab.COVER, label: '封面信息' },
      { id: ReportTab.PREFACE, label: '前言' },
      { id: ReportTab.OVERVIEW, label: '报告综述' },
      { id: ReportTab.STRUCTURE, label: '人员结构' },
      { id: ReportTab.COMPLETION, label: '体检完成情况' },
      { id: ReportTab.ABNORMAL, label: '异常分析' },
      { id: ReportTab.ADVICE, label: '健康建议' },
      { id: ReportTab.CONCLUSION, label: '结束语' },
    ];

    // 处理 Tab 点击，预览模式下滚动到对应页面
    const handleTabClick = (tabId: ReportTab) => {
      activeTab.value = tabId;
      if (isPreviewMode.value) {
        nextTick(() => {
          const pageIds = TAB_PAGE_MAP[tabId];
          if (pageIds && pageIds.length > 0) {
            const element = document.getElementById(pageIds[0]);
            if (element) {
              element.scrollIntoView({ behavior: 'smooth', block: 'start' });
            }
          }
        });
      }
    };

    const isPrinting = ref(false);

    const handlePrint = async () => {
      if (isPrinting.value) return;
      isPrinting.value = true;

      // 保存当前模式状态
      const wasPreviewMode = isPreviewMode.value;

      try {
        // 切换到预览模式以确保所有页面都被渲染
        if (!wasPreviewMode) {
          isPreviewMode.value = true;
          await nextTick();
          await new Promise(resolve => setTimeout(resolve, 200));
        }

        const pages = document.querySelectorAll('.preview-page');
        if (pages.length === 0) {
          alert('没有找到可打印的页面');
          return;
        }

        // 创建打印专用容器
        const printContainer = document.createElement('div');
        printContainer.id = 'print-images-container';
        printContainer.style.cssText = 'position: fixed; top: 0; left: 0; width: 210mm; background: white; z-index: 10000;';

        // 显示加载提示
        toastMessage.value = '正在准备打印...';
        showToast.value = true;

        // 将每个页面转换为图片
        for (let i = 0; i < pages.length; i++) {
          const page = pages[i] as HTMLElement;

          const canvas = await html2canvas(page, {
            scale: 2,
            useCORS: true,
            allowTaint: true,
            backgroundColor: '#ffffff',
            logging: false,
            width: page.offsetWidth,
            height: page.offsetHeight
          });

          const imgWrapper = document.createElement('div');
          imgWrapper.className = 'print-page-image';
          imgWrapper.style.cssText = 'width: 210mm; height: 297mm; page-break-after: always; break-after: page; overflow: hidden; margin: 0; padding: 0;';

          const img = document.createElement('img');
          img.src = canvas.toDataURL('image/png');
          img.style.cssText = 'width: 100%; height: 100%; object-fit: contain;';

          imgWrapper.appendChild(img);
          printContainer.appendChild(imgWrapper);
        }

        // 最后一页不需要分页
        const lastPage = printContainer.lastElementChild as HTMLElement;
        if (lastPage) {
          lastPage.style.pageBreakAfter = 'auto';
          lastPage.style.breakAfter = 'auto';
        }

        // 隐藏原始内容，显示图片容器
        document.body.appendChild(printContainer);
        showToast.value = false;

        // 等待图片加载完成
        await new Promise(resolve => setTimeout(resolve, 100));

        // 执行打印
        window.print();

        // 打印后移除临时容器
        printContainer.remove();

      } catch (error) {
        console.error('打印准备失败:', error);
        alert('打印准备失败，请重试');
      } finally {
        // 打印后恢复原来的模式
        if (!wasPreviewMode) {
          isPreviewMode.value = false;
        }
        isPrinting.value = false;
      }
    };

    const handleSave = () => {
      isSaving.value = true;
      setTimeout(() => {
        isSaving.value = false;
        toastMessage.value = '数据保存成功';
        showToast.value = true;
        setTimeout(() => {
          showToast.value = false;
        }, 2000);
      }, 500);
    };

    // PDF 下载功能
    const handleDownloadPDF = async () => {
      if (isDownloading.value) return;
      isDownloading.value = true;

      try {
        const pages = document.querySelectorAll('.preview-page');
        if (pages.length === 0) {
          alert('没有找到可导出的页面');
          return;
        }

        // A4 尺寸 (mm)
        const a4Width = 210;
        const a4Height = 297;

        const pdf = new jsPDF({
          orientation: 'portrait',
          unit: 'mm',
          format: 'a4'
        });

        for (let i = 0; i < pages.length; i++) {
          const page = pages[i] as HTMLElement;

          // 使用 html2canvas 将页面转换为图片
          const canvas = await html2canvas(page, {
            scale: 2, // 提高清晰度
            useCORS: true,
            allowTaint: true,
            backgroundColor: '#ffffff',
            logging: false
          });

          const imgData = canvas.toDataURL('image/jpeg', 0.95);

          // 计算图片在 PDF 中的尺寸
          const imgWidth = a4Width;
          const imgHeight = (canvas.height * a4Width) / canvas.width;

          if (i > 0) {
            pdf.addPage();
          }

          pdf.addImage(imgData, 'JPEG', 0, 0, imgWidth, Math.min(imgHeight, a4Height));
        }

        // 生成文件名
        const fileName = `${data.unitName}_体检报告_${new Date().toISOString().slice(0, 10)}.pdf`;
        pdf.save(fileName);
      } catch (error) {
        console.error('PDF 生成失败:', error);
        alert('PDF 生成失败，请重试');
      } finally {
        isDownloading.value = false;
      }
    };

    const handleDataUpdate = (field: keyof ReportData, value: any) => {
      if (isPreviewMode.value) return;
      (data as any)[field] = value;
    };

    // 获取当前tab的索引
    const currentTabIndex = computed(() => {
      return TABS.findIndex(tab => tab.id === activeTab.value);
    });

    // 是否是第一个tab
    const isFirstTab = computed(() => currentTabIndex.value === 0);

    // 是否是最后一个tab
    const isLastTab = computed(() => currentTabIndex.value === TABS.length - 1);

    // 上一步
    const goToPrevTab = () => {
      if (!isFirstTab.value) {
        activeTab.value = TABS[currentTabIndex.value - 1].id;
      }
    };

    // 下一步
    const goToNextTab = () => {
      if (!isLastTab.value) {
        activeTab.value = TABS[currentTabIndex.value + 1].id;
      }
    };

    // 数据更新处理
    const handleRefreshData = () => {
      toastMessage.value = '数据更新成功';
      showToast.value = true;
      setTimeout(() => {
        showToast.value = false;
      }, 2000);
    };

    return {
      ReportTab,
      data,
      activeTab,
      isPreviewMode,
      isSaving,
      isDownloading,
      isPrinting,
      showOverviewCharts,
      showStructureList,
      showCompletionCharts,
      showAbnormalCharts,
      showToast,
      toastMessage,
      TABS,
      handlePrint,
      handleSave,
      handleDataUpdate,
      handleTabClick,
      handleDownloadPDF,
      handleRefreshData,
      emit,
      isFirstTab,
      isLastTab,
      goToPrevTab,
      goToNextTab
    };
  },
  template: `
    <div class="flex flex-col h-full bg-gray-100 relative">
      <!-- Toast 提示 -->
      <transition name="toast">
        <div v-if="showToast" class="fixed top-20 left-1/2 -translate-x-1/2 z-[100] bg-green-500 text-white px-6 py-3 rounded-lg shadow-lg flex items-center gap-2">
          <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7"></path>
          </svg>
          {{ toastMessage }}
        </div>
      </transition>

      <!-- Top Navigation Bar - No Print -->
      <div class="bg-white border-b border-gray-200 px-6 py-3 flex items-center justify-between no-print shadow-sm z-50">
        <div class="flex items-center gap-4">
          <button @click="emit('back')" class="text-gray-500 hover:text-gray-800">
            <ArrowLeft :size="20" />
          </button>
          <div class="flex items-center gap-2">
            <FileText class="text-blue-600" :size="20" />
            <span class="font-bold text-gray-800">团检报告</span>
            <span class="text-xs bg-gray-100 text-gray-500 px-2 py-0.5 rounded-lg">MVP 1.5</span>
          </div>
        </div>

        <!-- Tab Navigation -->
        <div class="flex items-center rounded-lg p-1 gap-1 overflow-x-auto max-w-2xl" style="background-color: #F4F5F7;">
          <button
            v-for="tab in TABS"
            :key="tab.id"
            @click="handleTabClick(tab.id)"
            :class="['px-3 py-1.5 text-sm font-medium rounded-lg whitespace-nowrap transition-all',
              activeTab === tab.id
                ? 'bg-white text-blue-600 shadow-sm'
                : 'text-gray-600 hover:bg-gray-200']"
          >
            {{ tab.label }}
          </button>
        </div>

        <!-- Actions -->
        <div class="flex items-center gap-[10px]">
           <button
              v-if="isPreviewMode"
              @click="isPreviewMode = false"
              class="bg-green-600 hover:bg-green-700 text-white px-4 py-2 rounded text-sm flex items-center gap-2 shadow-sm transition-colors"
           >
              <EyeOff :size="16" /> 退出预览
           </button>
           <button
              v-else
              @click="isPreviewMode = true"
              class="bg-green-600 hover:bg-green-700 text-white px-4 py-2 rounded text-sm flex items-center gap-2 shadow-sm transition-colors"
           >
              <Eye :size="16" /> 预览
           </button>

           <button
              v-if="isPreviewMode"
              @click="handleDownloadPDF"
              :disabled="isDownloading"
              :class="[
                'px-4 py-2 rounded text-sm flex items-center gap-2 shadow-sm transition-colors',
                isDownloading
                  ? 'bg-orange-400 cursor-wait text-white'
                  : 'bg-orange-500 hover:bg-orange-600 text-white'
              ]"
           >
              <Download :size="16" /> {{ isDownloading ? '生成中...' : '下载' }}
           </button>

           <button
             @click="handlePrint"
             :disabled="isPrinting"
             :class="[
               'px-4 py-2 rounded text-sm flex items-center gap-2 shadow-sm transition-colors',
               isPrinting
                 ? 'bg-blue-400 cursor-wait text-white'
                 : 'bg-blue-600 hover:bg-blue-700 text-white'
             ]"
           >
             <Printer :size="16" /> {{ isPrinting ? '准备中...' : '打印' }}
           </button>
        </div>
      </div>

      <div class="flex flex-1 overflow-hidden">
        <!-- Main Content (Canvas) -->
        <div class="flex-1 overflow-y-auto bg-gray-100 py-8 flex justify-center">

          <!-- 预览模式：显示所有A4页面垂直排列 -->
          <div v-if="isPreviewMode" class="flex flex-col gap-8">
            <!-- 封面 -->
            <div id="page-cover" class="print-content a4-paper shadow-lg relative preview-page">
              <CoverPage :data="data" />
            </div>
            <!-- 前言 -->
            <div id="page-preface" class="print-content a4-paper shadow-lg relative preview-page">
              <PrefacePage :data="data" />
            </div>
            <!-- 报告综述 -->
            <div id="page-overview" class="print-content a4-paper shadow-lg relative preview-page">
              <OverviewPage :data="data" :showCharts="showOverviewCharts" />
            </div>
            <!-- 人员结构 -->
            <div id="page-structure" class="print-content a4-paper shadow-lg relative preview-page">
              <StructurePage :data="data" :showCharts="showStructureList" />
            </div>
            <!-- 体检完成情况 -->
            <div id="page-completion" class="print-content a4-paper shadow-lg relative preview-page">
              <CompletionPage :data="data" :showCharts="showCompletionCharts" />
            </div>
            <!-- 异常分析（3页） -->
            <div id="page-abnormal" class="print-content a4-paper shadow-lg relative preview-page">
              <AbnormalPage :data="data" :showCharts="showAbnormalCharts" />
            </div>
            <div id="page-abnormal-critical" class="print-content a4-paper shadow-lg relative preview-page">
              <AbnormalCriticalPage :data="data" :showCharts="showAbnormalCharts" />
            </div>
            <div id="page-comparison" class="print-content a4-paper shadow-lg relative preview-page">
              <ComparisonPage :data="data" :showCharts="showAbnormalCharts" />
            </div>
            <!-- 健康建议 -->
            <div id="page-advice" class="print-content a4-paper shadow-lg relative preview-page">
              <AdvicePage :data="data" />
            </div>
            <!-- 结束语 -->
            <div id="page-conclusion" class="print-content a4-paper shadow-lg relative preview-page">
              <ConclusionPage :data="data" />
            </div>
          </div>

          <!-- 编辑模式：根据当前tab显示对应页面 -->
          <template v-else>
            <!-- 异常分析标签页：显示三个垂直堆叠的A4页面 -->
            <div v-if="activeTab === ReportTab.ABNORMAL" class="flex flex-col gap-8">
              <div class="print-content a4-paper shadow-lg relative group editing" style="display: flex;flex-direction: column;">
                <AbnormalPage :data="data" :showCharts="showAbnormalCharts" style="flex: 1"/>
              </div>
              <div class="print-content a4-paper shadow-lg relative group editing">
                <AbnormalCriticalPage :data="data" :showCharts="showAbnormalCharts" />
              </div>
              <div class="print-content a4-paper shadow-lg relative group editing">
                <ComparisonPage :data="data" :showCharts="showAbnormalCharts" />
              </div>
            </div>

            <!-- 其他标签页：单个A4页面 -->
            <div v-else class="print-content a4-paper shadow-lg relative group editing">
               <!-- Content Switching -->
               <CoverPage v-if="activeTab === ReportTab.COVER" :data="data" />
               <PrefacePage v-else-if="activeTab === ReportTab.PREFACE" :data="data" />
               <OverviewPage v-else-if="activeTab === ReportTab.OVERVIEW" :data="data" :showCharts="showOverviewCharts" />
               <StructurePage v-else-if="activeTab === ReportTab.STRUCTURE" :data="data" :showCharts="showStructureList" />
               <CompletionPage v-else-if="activeTab === ReportTab.COMPLETION" :data="data" :showCharts="showCompletionCharts" />
               <AdvicePage v-else-if="activeTab === ReportTab.ADVICE" :data="data" />
               <ConclusionPage v-else-if="activeTab === ReportTab.CONCLUSION" :data="data" />

               <!-- Fallback for unimplemented tabs -->
               <div v-else class="w-full h-full flex items-center justify-center text-gray-400 flex-col gap-4">
                    <FileText :size="48" />
                    <p>该页面内容需根据业务逻辑自动补全</p>
               </div>
            </div>
          </template>
        </div>

        <!-- Right Sidebar - Edit Controls (Only in Edit Mode) -->
        <div v-if="!isPreviewMode" class="w-[360px] shrink-0 bg-white border-l border-gray-200 h-full overflow-y-auto p-[16px] no-print z-40 shadow-xl">
            <h3 class="font-bold text-gray-800 mb-6 flex items-center gap-2">
              <span class="w-1 h-4 bg-blue-600 rounded-full"></span>
              页面配置
            </h3>

            <div v-if="activeTab === ReportTab.COVER" class="space-y-4">
                  <div>
                    <label class="block text-sm font-medium text-gray-700 mb-1">报告名称</label>
                    <input
                      type="text"
                      v-model="data.coverTitle"
                      class="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm focus:ring-2 focus:ring-blue-500 outline-none"
                    />
                  </div>
                  <div>
                    <label class="block text-sm font-medium text-gray-700 mb-1">单位名称</label>
                    <input
                      type="text"
                      v-model="data.unitName"
                      class="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm focus:ring-2 focus:ring-blue-500 outline-none"
                    />
                  </div>
                  <div>
                    <label class="block text-sm font-medium text-gray-700 mb-1">体检日期</label>
                    <div class="relative">
                       <input
                        type="date"
                        v-model="data.checkDateStart"
                        class="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm focus:ring-2 focus:ring-blue-500 outline-none"
                       />
                    </div>
                  </div>
                  <div>
                    <label class="block text-sm font-medium text-gray-700 mb-1">团体/任务单号</label>
                    <input
                      type="text"
                      v-model="data.reportSerial"
                      class="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm focus:ring-2 focus:ring-blue-500 outline-none"
                    />
                  </div>
                  <div>
                    <label class="block text-sm font-medium text-gray-700 mb-1">编制单位</label>
                    <input
                      type="text"
                      v-model="data.compileUnit"
                      class="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm focus:ring-2 focus:ring-blue-500 outline-none"
                    />
                  </div>
                  <div>
                    <label class="block text-sm font-medium text-gray-700 mb-1">编制日期</label>
                    <div class="relative">
                       <input
                        type="date"
                        v-model="data.reportDate"
                        class="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm focus:ring-2 focus:ring-blue-500 outline-none"
                       />
                    </div>
                  </div>
                  <div>
                    <label class="block text-sm font-medium text-gray-700 mb-1">单位地址</label>
                    <input
                      type="text"
                      v-model="data.unitAddress"
                      class="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm focus:ring-2 focus:ring-blue-500 outline-none"
                    />
                  </div>
                  <div>
                    <label class="block text-sm font-medium text-gray-700 mb-1">体检预约电话</label>
                    <input
                      type="text"
                      v-model="data.appointmentPhone"
                      class="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm focus:ring-2 focus:ring-blue-500 outline-none"
                    />
                  </div>
            </div>

            <div v-if="activeTab === ReportTab.OVERVIEW" class="space-y-4">
                  <div class="p-4 bg-blue-50 rounded-lg border border-blue-100 mb-4">
                    <p class="text-xs text-blue-700">当前页面：报告综述</p>
                  </div>
                  <div
                    @click="showOverviewCharts = true"
                    :class="[
                      'border rounded-lg p-3 cursor-pointer transition-all',
                      showOverviewCharts
                        ? 'border-blue-500 bg-blue-50'
                        : 'border-gray-200 hover:border-gray-300'
                    ]"
                  >
                     <div class="flex justify-between items-center">
                        <span class="text-sm font-medium">显示图表</span>
                        <div :class="[
                          'w-4 h-4 rounded-full border-2 flex items-center justify-center',
                          showOverviewCharts
                            ? 'border-blue-500 bg-blue-500'
                            : 'border-gray-300'
                        ]">
                          <div v-if="showOverviewCharts" class="w-2 h-2 bg-white rounded-full"></div>
                        </div>
                     </div>
                  </div>
                  <div
                    @click="showOverviewCharts = false"
                    :class="[
                      'border rounded-lg p-3 cursor-pointer transition-all',
                      !showOverviewCharts
                        ? 'border-blue-500 bg-blue-50'
                        : 'border-gray-200 hover:border-gray-300'
                    ]"
                  >
                     <div class="flex justify-between items-center">
                        <span class="text-sm font-medium">隐藏图表</span>
                        <div :class="[
                          'w-4 h-4 rounded-full border-2 flex items-center justify-center',
                          !showOverviewCharts
                            ? 'border-blue-500 bg-blue-500'
                            : 'border-gray-300'
                        ]">
                          <div v-if="!showOverviewCharts" class="w-2 h-2 bg-white rounded-full"></div>
                        </div>
                     </div>
                  </div>
            </div>

            <div v-if="activeTab === ReportTab.STRUCTURE" class="space-y-4">
                  <div class="p-4 bg-blue-50 rounded-lg border border-blue-100 mb-4">
                    <p class="text-xs text-blue-700">当前图表：参检人员年龄分布图表</p>
                  </div>
                  <div
                    @click="showStructureList = true"
                    :class="[
                      'border rounded-lg p-3 cursor-pointer transition-all',
                      showStructureList
                        ? 'border-blue-500 bg-blue-50'
                        : 'border-gray-200 hover:border-gray-300'
                    ]"
                  >
                     <div class="flex justify-between items-center">
                        <span class="text-sm font-medium">显示列表</span>
                        <div :class="[
                          'w-4 h-4 rounded-full border-2 flex items-center justify-center',
                          showStructureList
                            ? 'border-blue-500 bg-blue-500'
                            : 'border-gray-300'
                        ]">
                          <div v-if="showStructureList" class="w-2 h-2 bg-white rounded-full"></div>
                        </div>
                     </div>
                  </div>
                  <div
                    @click="showStructureList = false"
                    :class="[
                      'border rounded-lg p-3 cursor-pointer transition-all',
                      !showStructureList
                        ? 'border-blue-500 bg-blue-50'
                        : 'border-gray-200 hover:border-gray-300'
                    ]"
                  >
                     <div class="flex justify-between items-center">
                        <span class="text-sm font-medium">隐藏</span>
                        <div :class="[
                          'w-4 h-4 rounded-full border-2 flex items-center justify-center',
                          !showStructureList
                            ? 'border-blue-500 bg-blue-500'
                            : 'border-gray-300'
                        ]">
                          <div v-if="!showStructureList" class="w-2 h-2 bg-white rounded-full"></div>
                        </div>
                     </div>
                  </div>
            </div>

            <div v-if="activeTab === ReportTab.COMPLETION" class="space-y-4">
                  <div class="p-4 bg-blue-50 rounded-lg border border-blue-100 mb-4">
                    <p class="text-xs text-blue-700">当前图表：项目完成率柱状图</p>
                  </div>
                  <div
                    @click="showCompletionCharts = true"
                    :class="[
                      'border rounded-lg p-3 cursor-pointer transition-all',
                      showCompletionCharts
                        ? 'border-blue-500 bg-blue-50'
                        : 'border-gray-200 hover:border-gray-300'
                    ]"
                  >
                     <div class="flex justify-between items-center">
                        <span class="text-sm font-medium">显示图表</span>
                        <div :class="[
                          'w-4 h-4 rounded-full border-2 flex items-center justify-center',
                          showCompletionCharts
                            ? 'border-blue-500 bg-blue-500'
                            : 'border-gray-300'
                        ]">
                          <div v-if="showCompletionCharts" class="w-2 h-2 bg-white rounded-full"></div>
                        </div>
                     </div>
                  </div>
                  <div
                    @click="showCompletionCharts = false"
                    :class="[
                      'border rounded-lg p-3 cursor-pointer transition-all',
                      !showCompletionCharts
                        ? 'border-blue-500 bg-blue-50'
                        : 'border-gray-200 hover:border-gray-300'
                    ]"
                  >
                     <div class="flex justify-between items-center">
                        <span class="text-sm font-medium">隐藏图表</span>
                        <div :class="[
                          'w-4 h-4 rounded-full border-2 flex items-center justify-center',
                          !showCompletionCharts
                            ? 'border-blue-500 bg-blue-500'
                            : 'border-gray-300'
                        ]">
                          <div v-if="!showCompletionCharts" class="w-2 h-2 bg-white rounded-full"></div>
                        </div>
                     </div>
                  </div>
            </div>

            <div v-if="activeTab === ReportTab.ABNORMAL" class="space-y-4">
                  <div class="p-4 bg-blue-50 rounded-lg border border-blue-100 mb-4">
                    <p class="text-xs text-blue-700">当前页面：异常分析（共3页）</p>
                  </div>
                  <div
                    @click="showAbnormalCharts = true"
                    :class="[
                      'border rounded-lg p-3 cursor-pointer transition-all',
                      showAbnormalCharts
                        ? 'border-blue-500 bg-blue-50'
                        : 'border-gray-200 hover:border-gray-300'
                    ]"
                  >
                     <div class="flex justify-between items-center">
                        <span class="text-sm font-medium">显示图表</span>
                        <div :class="[
                          'w-4 h-4 rounded-full border-2 flex items-center justify-center',
                          showAbnormalCharts
                            ? 'border-blue-500 bg-blue-500'
                            : 'border-gray-300'
                        ]">
                          <div v-if="showAbnormalCharts" class="w-2 h-2 bg-white rounded-full"></div>
                        </div>
                     </div>
                  </div>
                  <div
                    @click="showAbnormalCharts = false"
                    :class="[
                      'border rounded-lg p-3 cursor-pointer transition-all',
                      !showAbnormalCharts
                        ? 'border-blue-500 bg-blue-50'
                        : 'border-gray-200 hover:border-gray-300'
                    ]"
                  >
                     <div class="flex justify-between items-center">
                        <span class="text-sm font-medium">隐藏图表</span>
                        <div :class="[
                          'w-4 h-4 rounded-full border-2 flex items-center justify-center',
                          !showAbnormalCharts
                            ? 'border-blue-500 bg-blue-500'
                            : 'border-gray-300'
                        ]">
                          <div v-if="!showAbnormalCharts" class="w-2 h-2 bg-white rounded-full"></div>
                        </div>
                     </div>
                  </div>
            </div>

            <div v-if="activeTab === ReportTab.ADVICE" class="space-y-4">
                  <div class="p-4 bg-blue-50 rounded-lg border border-blue-100 mb-4">
                    <p class="text-xs text-blue-700">当前页面：健康建议内容编辑</p>
                  </div>
                  <div>
                    <label class="block text-sm font-medium text-gray-700 mb-1">A. 重点人群干预策略标题</label>
                    <input
                      type="text"
                      v-model="data.adviceStrategyTitle"
                      class="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm focus:ring-2 focus:ring-blue-500 outline-none"
                    />
                  </div>
                  <div>
                    <label class="block text-sm font-medium text-gray-700 mb-1">A. 重点人群干预策略内容</label>
                    <p class="text-xs text-gray-500 mb-2">每行一条建议</p>
                    <textarea
                      v-model="data.adviceStrategyContent"
                      class="w-full border border-gray-300 rounded px-3 py-2 text-sm focus:ring-2 focus:ring-blue-500 outline-none resize-none h-[180px]"
                    ></textarea>
                  </div>
                  <div>
                    <label class="block text-sm font-medium text-gray-700 mb-1">B. 职场健康促进计划标题</label>
                    <input
                      type="text"
                      v-model="data.advicePlanTitle"
                      class="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm focus:ring-2 focus:ring-blue-500 outline-none"
                    />
                  </div>
                  <div>
                    <label class="block text-sm font-medium text-gray-700 mb-1">B. 职场健康促进计划内容</label>
                    <p class="text-xs text-gray-500 mb-2">每行一条建议</p>
                    <textarea
                      v-model="data.advicePlanContent"
                      class="w-full border border-gray-300 rounded px-3 py-2 text-sm focus:ring-2 focus:ring-blue-500 outline-none resize-none h-[180px]"
                    ></textarea>
                  </div>
            </div>

            <div v-if="activeTab === ReportTab.PREFACE" class="space-y-4">
                  <div class="p-4 bg-blue-50 rounded-lg border border-blue-100 mb-4">
                    <p class="text-xs text-blue-700">当前页面：前言内容编辑</p>
                  </div>
                  <div>
                    <label class="block text-sm font-medium text-gray-700 mb-1">前言内容</label>
                    <p class="text-xs text-gray-500 mb-2">段落之间请用空行分隔</p>
                    <textarea
                      v-model="data.prefaceContent"
                      class="w-full border border-gray-300 rounded px-3 py-2 text-sm focus:ring-2 focus:ring-blue-500 outline-none resize-none h-[600px]"
                    ></textarea>
                  </div>
            </div>

            <div v-if="activeTab === ReportTab.CONCLUSION" class="space-y-4">
                  <div class="p-4 bg-blue-50 rounded-lg border border-blue-100 mb-4">
                    <p class="text-xs text-blue-700">当前页面：结束语内容编辑</p>
                  </div>
                  <div>
                    <label class="block text-sm font-medium text-gray-700 mb-1">结束语内容</label>
                    <p class="text-xs text-gray-500 mb-2">段落之间请用空行分隔</p>
                    <textarea
                      v-model="data.conclusionText"
                      class="w-full border border-gray-300 rounded px-3 py-2 text-sm focus:ring-2 focus:ring-blue-500 outline-none resize-none h-[600px]"
                    ></textarea>
                  </div>
            </div>
        </div>
      </div>
      
      <!-- Footer Navigation (only in Edit Mode) -->
      <div v-if="!isPreviewMode" class="bg-white border-t border-gray-200 px-6 flex items-center justify-between no-print h-14">
         <div @click="handleRefreshData" class="flex items-center gap-2 text-sm cursor-pointer group">
            <RefreshCw :size="14" class="text-blue-500"/>
            <span class="text-blue-500 group-hover:underline">数据更新</span>
            <span class="text-gray-400 ml-2">最后更新时间：2025.12.30</span>
         </div>
         
         <div class="flex gap-2">
           <button
             @click="handleSave"
             :disabled="isSaving"
             :class="[
               'px-4 py-1.5 border rounded text-sm transition-colors flex items-center gap-1',
               isSaving
                 ? 'border-gray-200 text-gray-400 cursor-wait bg-gray-50'
                 : 'border-green-500 text-green-600 hover:bg-green-50 bg-white'
             ]"
           >
             <Save :size="14"/>
             {{ isSaving ? '保存中...' : '保存' }}
           </button>
           <button
             @click="goToPrevTab"
             :disabled="isFirstTab"
             :class="[
               'px-4 py-1.5 border rounded text-sm transition-colors',
               isFirstTab
                 ? 'border-gray-200 text-gray-400 cursor-not-allowed bg-gray-50'
                 : 'border-gray-300 text-gray-700 hover:bg-gray-50 bg-white'
             ]"
           >
             上一步
           </button>
           <button 
             @click="goToNextTab"
             :disabled="isLastTab"
             :class="[
               'px-4 py-1.5 rounded text-sm transition-colors',
               isLastTab 
                 ? 'bg-gray-300 text-gray-500 cursor-not-allowed' 
                 : 'bg-blue-600 text-white hover:bg-blue-700'
             ]"
           >
             {{ isPreviewMode ? '查看预览' : '下一步' }}
           </button>
         </div>
      </div>
    </div>
  `
});