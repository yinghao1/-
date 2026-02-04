import { defineComponent, ref, computed } from 'vue';
import { Search, Clock, ChevronDown, ChevronUp } from 'lucide-vue-next';
import { MOCK_UNITS } from '../constants';

export default defineComponent({
  name: 'Sidebar',
  components: { Search, Clock, ChevronDown, ChevronUp },
  props: {
    selectedUnitId: {
      type: String,
      required: true
    }
  },
  emits: ['select-unit'],
  setup(props, { emit }) {
    const searchQuery = ref('');
    const dateQuery = ref('');
    const initiatorQuery = ref('');
    const statusQuery = ref('all');
    const isExpanded = ref(false);

    const filteredUnits = computed(() => {
      return MOCK_UNITS.filter(unit => {
        const matchesSearch = unit.name.includes(searchQuery.value) || unit.serialNumber.includes(searchQuery.value);
        const matchesDate = !dateQuery.value || (unit.applicationDate && unit.applicationDate.includes(dateQuery.value));
        const matchesInitiator = !initiatorQuery.value || (unit.initiator && unit.initiator.includes(initiatorQuery.value));
        const matchesStatus = statusQuery.value === 'all' 
          ? true 
          : statusQuery.value === 'active' ? unit.isActive 
          : !unit.isActive;

        return matchesSearch && matchesDate && matchesInitiator && matchesStatus;
      });
    });

    const toggleExpand = () => {
      isExpanded.value = !isExpanded.value;
    };

    return { 
      searchQuery,
      dateQuery,
      initiatorQuery,
      statusQuery,
      filteredUnits,
      isExpanded,
      toggleExpand,
      emit
    };
  },
  template: `
    <div class="w-72 bg-white border-r border-gray-200 h-screen flex flex-col">
      <!-- Top Filters Area -->
      <div class="p-4 pb-0 space-y-4 border-b border-gray-200 shadow-sm z-10 transition-all duration-300">
        <!-- Search Input -->
        <div class="relative">
          <input
            v-model="searchQuery"
            type="text"
            placeholder="请输入机构名称"
            class="w-full pl-3 pr-10 py-1.5 border border-gray-300 rounded text-sm focus:outline-none focus:ring-1 focus:ring-blue-500"
          />
          <button class="absolute right-0 top-0 h-full w-10 bg-blue-500 text-white rounded-r flex items-center justify-center">
            <Search :size="16" />
          </button>
        </div>
        
        <!-- Application Time -->
        <div class="flex items-center gap-2">
           <span class="text-sm text-gray-500 w-16 shrink-0 text-right">申请时间</span>
           <div class="relative flex-1">
             <input 
               v-model="dateQuery"
               type="text" 
               placeholder="2025-01-01" 
               class="w-full pl-2 pr-6 py-1.5 border border-gray-300 rounded text-sm focus:outline-none focus:border-blue-400" 
             />
             <Clock class="absolute right-2 top-2 text-gray-400" :size="14" />
           </div>
        </div>

        <!-- Collapsible Section -->
        <div v-if="isExpanded" class="space-y-4">
            <!-- Initiator -->
            <div class="flex items-center gap-2">
            <span class="text-sm text-gray-500 w-16 shrink-0 text-right">发起人</span>
            <input 
                v-model="initiatorQuery"
                type="text" 
                placeholder="请输入发起人" 
                class="flex-1 px-2 py-1.5 border border-gray-300 rounded text-sm focus:outline-none focus:border-blue-400" 
            />
            </div>

            <!-- Status -->
            <div class="flex items-center gap-2">
            <span class="text-sm text-gray-500 w-16 shrink-0 text-right">状态</span>
            <div class="relative flex-1">
                <select 
                v-model="statusQuery"
                class="w-full px-2 py-1.5 border border-gray-300 rounded text-sm bg-gray-50 text-gray-600 focus:outline-none appearance-none"
                >
                <option value="all">全部状态</option>
                <option value="active">进行中</option>
                <option value="inactive">已结束</option>
                </select>
                <ChevronDown class="absolute right-2 top-2 text-gray-400 pointer-events-none" :size="14" />
            </div>
            </div>
        </div>

        <!-- Toggle Button -->
        <div class="flex justify-center pt-1 border-t border-dashed border-gray-100 mt-2">
            <button 
                @click="toggleExpand" 
                class="text-gray-400 hover:text-blue-500 transition-colors p-1"
                :title="isExpanded ? '收起筛选' : '展开筛选'"
            >
                <ChevronUp v-if="isExpanded" :size="16" />
                <ChevronDown v-else :size="16" />
            </button>
        </div>
      </div>

      <!-- Unit List -->
      <div class="flex-1 overflow-y-auto">
        <div class="px-4 py-2 text-sm font-bold text-gray-500 bg-gray-50 border-b border-gray-100 flex justify-between items-center sticky top-0">
           <span>单位列表</span>
           <span class="font-normal text-gray-400">{{ filteredUnits.length }} 条</span>
        </div>
        <ul v-if="filteredUnits.length > 0">
          <li 
            v-for="unit in filteredUnits"
            :key="unit.id"
            @click="emit('select-unit', unit.id)"
            :class="['px-4 py-3 cursor-pointer border-b border-gray-50 hover:bg-gray-50 transition-colors',
              unit.id === selectedUnitId ? 'bg-blue-50 border-l-4 border-l-blue-500 rounded-l' : 'border-l-4 border-l-transparent']"
          >
            <div :class="['text-sm font-medium', unit.id === selectedUnitId ? 'text-blue-600' : 'text-gray-700']">
              {{ unit.name }}
            </div>
            <div class="flex justify-between items-center mt-1">
               <div class="text-xs text-gray-400">流水号：{{ unit.serialNumber }}</div>
               <div class="text-xs px-1.5 py-0.5 rounded" :class="unit.isActive ? 'bg-green-100 text-green-700' : 'bg-gray-100 text-gray-500'">
                  {{ unit.isActive ? '进行中' : '已结束' }}
               </div>
            </div>
            <div class="flex justify-between items-center mt-1 text-xs text-gray-400">
               <span>{{ unit.initiator }}</span>
               <span>{{ unit.applicationDate }}</span>
            </div>
          </li>
        </ul>
        <div v-else class="p-8 text-center text-gray-400 text-sm">
           未找到匹配的单位
        </div>
      </div>
    </div>
  `
});