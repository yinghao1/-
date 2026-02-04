import { defineComponent, ref, computed } from 'vue';
import Sidebar from './components/Sidebar';
import GroupListView from './components/GroupListView';
import ReportView from './components/ReportView';
import { INITIAL_REPORT_DATA, MOCK_UNITS } from './constants';
import { X } from 'lucide-vue-next';

export default defineComponent({
  name: 'App',
  components: {
    Sidebar,
    GroupListView,
    ReportView,
    X
  },
  setup() {
    const currentView = ref<'list' | 'report'>('list');
    const selectedUnitId = ref<string>('1');
    const showUnsavedDialog = ref(false);
    const pendingUnitId = ref<string | null>(null);

    // Dynamically find the current unit based on selection
    const currentUnit = computed(() => {
      return MOCK_UNITS.find(u => u.id === selectedUnitId.value) || MOCK_UNITS[0];
    });

    const handleSelectUnit = (id: string) => {
      // 如果当前在报告视图且选择的是不同的单位，显示确认弹窗
      if (currentView.value === 'report' && id !== selectedUnitId.value) {
        pendingUnitId.value = id;
        showUnsavedDialog.value = true;
        return;
      }
      selectedUnitId.value = id;
    };

    const handleConfirmLeave = () => {
      if (pendingUnitId.value) {
        selectedUnitId.value = pendingUnitId.value;
        currentView.value = 'list';
      }
      showUnsavedDialog.value = false;
      pendingUnitId.value = null;
    };

    const handleCancelLeave = () => {
      showUnsavedDialog.value = false;
      pendingUnitId.value = null;
    };

    const handleViewReport = () => {
      currentView.value = 'report';
    };

    const handleBack = () => {
      currentView.value = 'list';
    };

    return {
      currentView,
      selectedUnitId,
      currentUnit,
      showUnsavedDialog,
      INITIAL_REPORT_DATA,
      handleSelectUnit,
      handleViewReport,
      handleBack,
      handleConfirmLeave,
      handleCancelLeave
    };
  },
  template: `
    <div class="flex h-screen w-full bg-white text-slate-800 font-sans">
      <Sidebar
        :selectedUnitId="selectedUnitId"
        @select-unit="handleSelectUnit"
      />
      <template v-if="currentView === 'list'">
        <GroupListView
          :unit="currentUnit"
          @view-report="handleViewReport"
        />
      </template>
      <div v-else class="flex-1 h-full overflow-hidden">
        <ReportView
          :initialData="INITIAL_REPORT_DATA"
          @back="handleBack"
        />
      </div>

      <!-- 未保存修改确认弹窗 -->
      <div v-if="showUnsavedDialog" class="fixed inset-0 z-[200] flex items-center justify-center">
        <!-- 遮罩层 -->
        <div class="absolute inset-0 bg-black/50" @click="handleCancelLeave"></div>

        <!-- 弹窗内容 -->
        <div class="relative bg-white rounded-lg shadow-2xl w-[420px] overflow-hidden">
          <!-- 标题栏 -->
          <div class="flex items-center justify-between px-6 py-4 border-b border-gray-100">
            <div class="flex items-center gap-3">
              <div class="w-6 h-6 rounded-full bg-orange-100 flex items-center justify-center">
                <svg class="w-4 h-4 text-orange-500" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5">
                  <path stroke-linecap="round" stroke-linejoin="round" d="M12 9v2m0 4h.01" />
                  <circle cx="12" cy="12" r="10" stroke-width="2" />
                </svg>
              </div>
              <span class="text-base font-semibold text-gray-900">存在未保存的修改</span>
            </div>
            <button @click="handleCancelLeave" class="text-gray-400 hover:text-gray-600 transition-colors">
              <X :size="20" />
            </button>
          </div>

          <!-- 内容区 -->
          <div class="px-6 py-5">
            <p class="text-sm text-gray-600 leading-relaxed">
              您正在编辑的内容尚未保存。离开将导致修改丢失，是否确认离开？
            </p>
          </div>

          <!-- 按钮区 -->
          <div class="flex justify-end gap-3 px-6 py-4 bg-gray-50 border-t border-gray-100">
            <button
              @click="handleCancelLeave"
              class="px-5 py-2 text-sm font-medium text-gray-700 bg-white border border-gray-300 rounded-md hover:bg-gray-50 transition-colors"
            >
              取消
            </button>
            <button
              @click="handleConfirmLeave"
              class="px-5 py-2 text-sm font-medium text-white bg-blue-600 rounded-md hover:bg-blue-700 transition-colors"
            >
              确定
            </button>
          </div>
        </div>
      </div>
    </div>
  `
});
