import { defineComponent, ref, computed } from 'vue';
import { Unit, Person } from '../types';
import { MOCK_PERSONS } from '../constants';
import { Building2, User, ChevronLeft, ChevronRight } from 'lucide-vue-next';

// 生成更多假数据
const generateMockData = (): Person[] => {
  const names = ['孙佳琪', '刘海峰', '张晓燕', '王建国', '赵丽颖', '钱程远', '周冬雨', '吴亦凡', '郑爽秋', '冯绍峰', '李明', '张伟', '王芳', '刘洋', '陈静', '杨帆', '赵敏', '黄磊', '周杰', '吴刚'];
  const baseData: Person[] = [...MOCK_PERSONS];
  
  // 生成更多数据以达到分页效果
  for (let i = 11; i <= 50; i++) {
    const gender: '男' | '女' = i % 3 === 0 ? '女' : '男';
    baseData.push({
      id: String(i),
      unitName: '北京中航有限责任公司',
      name: names[i % names.length] + (i > 20 ? String(i) : ''),
      age: 30 + (i % 20),
      gender: gender,
      package: i % 3 === 0 ? '女-普' : '男-普',
      status: i % 5 === 0 ? '未完成' : '已完成',
      participationStatus: i % 10 < 2 ? '未参加' : '已参加',
    });
  }
  return baseData;
};

const ALL_PERSONS = generateMockData();

export default defineComponent({
  name: 'GroupListView',
  components: { Building2, User, ChevronLeft, ChevronRight },
  props: {
    unit: {
      type: Object as () => Unit,
      required: true
    }
  },
  emits: ['view-report'],
  setup(props, { emit }) {
    const showNotAttended = ref(true);
    const showAttended = ref(true);
    const currentPage = ref(1);
    const pageSize = ref(10);
    
    const filteredPersons = computed(() => {
      return ALL_PERSONS.filter(person => {
        if (person.participationStatus === '未参加') {
          return showNotAttended.value;
        }
        return showAttended.value;
      });
    });
    
    const totalCount = computed(() => filteredPersons.value.length);
    
    const totalPages = computed(() => Math.ceil(totalCount.value / pageSize.value) || 1);
    
    const paginatedPersons = computed(() => {
      const start = (currentPage.value - 1) * pageSize.value;
      const end = start + pageSize.value;
      return filteredPersons.value.slice(start, end);
    });
    
    const startIndex = computed(() => {
      if (totalCount.value === 0) return 0;
      return (currentPage.value - 1) * pageSize.value + 1;
    });
    
    const endIndex = computed(() => {
      return Math.min(currentPage.value * pageSize.value, totalCount.value);
    });
    
    const notAttendedCount = computed(() => ALL_PERSONS.filter(p => p.participationStatus === '未参加').length);
    const attendedCount = computed(() => ALL_PERSONS.filter(p => p.participationStatus === '已参加').length);
    
    const goToPage = (page: number | string) => {
      const pageNum = typeof page === 'string' ? parseInt(page, 10) : page;
      if (pageNum >= 1 && pageNum <= totalPages.value) {
        currentPage.value = pageNum;
      }
    };
    
    const goToPrevPage = () => {
      if (currentPage.value > 1) {
        currentPage.value--;
      }
    };
    
    const goToNextPage = () => {
      if (currentPage.value < totalPages.value) {
        currentPage.value++;
      }
    };
    
    const handleFilterChange = () => {
      currentPage.value = 1;
    };
    
    const pageNumbers = computed(() => {
      const pages: (number | string)[] = [];
      const total = totalPages.value;
      const current = currentPage.value;
      
      if (total <= 7) {
        for (let i = 1; i <= total; i++) {
          pages.push(i);
        }
      } else {
        if (current <= 4) {
          for (let i = 1; i <= 5; i++) {
            pages.push(i);
          }
          pages.push('...');
          pages.push(total);
        } else if (current >= total - 3) {
          pages.push(1);
          pages.push('...');
          for (let i = total - 4; i <= total; i++) {
            pages.push(i);
          }
        } else {
          pages.push(1);
          pages.push('...');
          for (let i = current - 1; i <= current + 1; i++) {
            pages.push(i);
          }
          pages.push('...');
          pages.push(total);
        }
      }
      return pages;
    });
    
    return { 
      emit, 
      showNotAttended, 
      showAttended, 
      paginatedPersons,
      totalCount,
      startIndex,
      endIndex,
      currentPage,
      totalPages,
      notAttendedCount,
      attendedCount,
      goToPage,
      goToPrevPage,
      goToNextPage,
      handleFilterChange,
      pageNumbers
    };
  },
  template: `
    <div class="flex-1 h-screen overflow-y-auto p-4" style="background: linear-gradient(0deg, #fff4ee, #eef5ff), #fff;">
      <div class="flex justify-between items-center mb-4">
        <div class="flex items-center gap-3">
          <Building2 class="text-blue-600" :size="24" />
          <h1 class="text-xl font-bold text-gray-800">
            {{ unit.name }}
            <span class="ml-3 text-sm font-normal text-gray-500">流水号：{{ unit.serialNumber }}</span>
          </h1>
        </div>
        <button class="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded text-sm flex items-center gap-2 shadow-sm transition-colors">
          + 新增团检报告生成
        </button>
      </div>

      <div class="bg-white shadow-sm border-b border-gray-200 rounded-t-md">
        <div class="flex gap-8 px-6">
          <button class="relative py-3 text-sm font-medium text-blue-600 bg-white">
            人员列表
            <span class="absolute bottom-0 left-1/2 -translate-x-1/2 w-8 h-1 bg-blue-600 rounded-full"></span>
          </button>
          <button class="relative py-3 text-sm font-medium text-gray-600 hover:text-gray-800 bg-white">
            团报详情
          </button>
        </div>
      </div>

      <div class="bg-white p-4 shadow-sm mb-4 rounded-b-md">
        <h3 class="text-base font-bold text-gray-800 mb-4">基本信息</h3>
        <div class="grid grid-cols-2 gap-y-4 text-sm text-gray-600">
          <div class="flex"><span class="w-[108px] text-gray-900 font-medium">报告编号：</span>{{ unit.serialNumber }}</div>
          <div class="flex"><span class="w-[108px] text-gray-900 font-medium">体检类别：</span>健康体检</div>
          <div class="flex"><span class="w-[108px] text-gray-900 font-medium">单位/机构名称：</span>{{ unit.name }}</div>
          <div class="flex"><span class="w-[108px] text-gray-900 font-medium">体检日期：</span>2025.01.12</div>
          <div class="flex"><span class="w-[108px] text-gray-900 font-medium">体检人数：</span>{{ totalCount }}</div>
          <div class="flex items-center">
             <span class="w-[108px] text-gray-900 font-medium">体检项目：</span>
             <span class="text-blue-500 cursor-pointer hover:underline px-[10px]">男-常规</span>
             <span class="text-blue-200 px-[10px]">|</span>
             <span class="text-blue-500 cursor-pointer hover:underline px-[10px]">女-已婚</span>
             <span class="text-blue-200 px-[10px]">|</span>
             <span class="text-blue-500 cursor-pointer hover:underline px-[10px]">女-未婚</span>
          </div>
        </div>
      </div>

      <div class="bg-white rounded-md shadow-sm">
        <div class="px-4 py-4 border-b border-gray-100 flex items-center justify-between">
           <div class="flex items-center gap-2">
             <div class="bg-blue-500 p-1 rounded text-white"><User :size="16"/></div>
             <span class="font-bold text-gray-800">体检人员</span>
             <div 
               class="flex items-center gap-2 ml-6 text-sm text-gray-600 cursor-pointer select-none"
               @click="showNotAttended = !showNotAttended; handleFilterChange()"
             >
               <input 
                 type="checkbox" 
                 class="rounded text-blue-600 cursor-pointer" 
                 v-model="showNotAttended"
                 @click.stop
               /> 未参加 {{ notAttendedCount }}
             </div>
             <div 
               class="flex items-center gap-2 ml-4 text-sm text-gray-600 cursor-pointer select-none"
               @click="showAttended = !showAttended; handleFilterChange()"
             >
               <input 
                 type="checkbox" 
                 class="rounded text-blue-600 cursor-pointer" 
                 v-model="showAttended"
                 @click.stop
               /> 已参加 {{ attendedCount }}
             </div>
           </div>
        </div>
        
        <table class="w-full text-sm text-left text-gray-600">
          <thead class="bg-gray-50 text-gray-900 font-medium">
            <tr>
              <th class="px-4 py-3 text-center w-[80px]">序号</th>
              <th class="px-4 py-3">所属机构</th>
              <th class="px-4 py-3">姓名</th>
              <th class="px-4 py-3">年龄</th>
              <th class="px-4 py-3">套餐</th>
              <th class="px-4 py-3 text-center w-[100px]">参加状态</th>
              <th class="px-4 py-3">状态</th>
              <th class="px-4 py-3 text-center w-[80px]">操作</th>
            </tr>
          </thead>
          <tbody>
            <tr v-if="paginatedPersons.length === 0" class="border-b border-gray-100">
              <td colspan="8" class="px-4 py-8 text-center text-gray-500">
                暂无数据
              </td>
            </tr>
            <tr v-for="(person, index) in paginatedPersons" :key="person.id" class="border-b border-gray-100 hover:bg-gray-50">
              <td class="px-4 py-4 text-center w-[80px]">{{ startIndex + index }}</td>
              <td class="px-4 py-4">{{ person.unitName }}</td>
              <td class="px-4 py-4 text-gray-900">{{ person.name }}</td>
              <td class="px-4 py-4">{{ person.age }} 岁</td>
              <td class="px-4 py-4">{{ person.package }}</td>
              <td class="px-4 py-4 text-center w-[100px]">
                <span 
                  :class="person.participationStatus === '已参加' ? 'text-green-600 bg-green-50 border-green-200' : 'text-gray-600 bg-gray-50 border-gray-200'"
                  class="px-2 py-0.5 rounded text-xs border"
                >
                  {{ person.participationStatus }}
                </span>
              </td>
              <td class="px-4 py-4">
                <span 
                  :class="person.status === '已完成' ? 'text-green-600 bg-green-50 border-green-200' : 'text-orange-600 bg-orange-50 border-orange-200'"
                  class="px-2 py-0.5 rounded text-xs border"
                >
                  {{ person.status }}
                </span>
              </td>
              <td class="px-4 py-4 text-center w-[80px]">
                <button 
                  @click="emit('view-report')" 
                  class="text-blue-600 hover:text-blue-800 font-medium"
                >
                  查看
                </button>
              </td>
            </tr>
          </tbody>
        </table>
        
        <div class="px-4 py-4 border-t border-gray-100 flex items-center justify-end gap-4 text-sm text-gray-600">
           <span>第 {{ startIndex }}-{{ endIndex }} 条 / 共 {{ totalCount }}条</span>
           <div class="flex gap-1">
              <button 
                class="w-8 h-8 flex items-center justify-center border rounded hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed"
                :disabled="currentPage === 1"
                @click="goToPrevPage"
              >
                <ChevronLeft :size="16" />
              </button>
              <template v-for="page in pageNumbers" :key="page">
                <span 
                  v-if="page === '...'"
                  class="w-8 h-8 flex items-center justify-center"
                >
                  {{ page }}
                </span>
                <button 
                  v-else
                  :class="page === currentPage ? 'bg-blue-500 text-white border-blue-500' : 'hover:bg-gray-50'"
                  class="w-8 h-8 flex items-center justify-center border rounded"
                  @click="goToPage(page)"
                >
                  {{ page }}
                </button>
              </template>
              <button 
                class="w-8 h-8 flex items-center justify-center border rounded hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed"
                :disabled="currentPage === totalPages"
                @click="goToNextPage"
              >
                <ChevronRight :size="16" />
              </button>
           </div>
           <select class="border rounded px-2 py-1">
             <option>10条/页</option>
           </select>
        </div>
      </div>
    </div>
  `
});
